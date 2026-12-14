import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  BellRing,
  Check,
  CheckCheck,
  Clock,
  Inbox,
  LoaderCircle,
  Microscope,
  Award,
  Users,
  MessageCircle,
  FileText,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import {
  getNotifications,
  getUnreadNotificationCount,
  markNotificationRead,
  markAllNotificationsRead,
  getNotificationCategory,
  subscribeToNotifications,
} from "../services/notificationService";

import "./notificationBell.css";

const CATEGORY_ICONS = {
  system: ShieldCheck,
  mentions: MessageCircle,
  research: Microscope,
  achievements: Award,
  community: Users,
  contributions: FileText,
};

function formatTime(dateValue) {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  const difference = now.getTime() - date.getTime();

  const minutes = Math.floor(difference / 60000);
  const hours = Math.floor(difference / 3600000);
  const days = Math.floor(difference / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
  });
}

function getDestination(notification) {
  const actionUrl = notification?.metadata?.action_url;

  if (
    typeof actionUrl === "string" &&
    actionUrl.startsWith("/") &&
    !actionUrl.startsWith("//")
  ) {
    return actionUrl;
  }

  return "/notifications";
}

export default function NotificationBell() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);

  const [error, setError] = useState("");

  const loadBellData = useCallback(async () => {
    try {
      const [notificationData, unreadTotal] =
        await Promise.all([
          getNotifications({ limit: 6 }),
          getUnreadNotificationCount(),
        ]);

      setNotifications(notificationData);
      setUnreadCount(unreadTotal);
      setError("");
    } catch (err) {
      console.error("Notification bell loading error:", err);
      setError("Unable to load notifications.");
    }
  }, []);

  useEffect(() => {
    loadBellData();

    let unsubscribe;

    subscribeToNotifications(() => {
      loadBellData();
    })
      .then((cleanup) => {
        unsubscribe = cleanup;
      })
      .catch((err) => {
        console.warn(
          "Notification bell realtime subscription unavailable:",
          err?.message
        );
      });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [loadBellData]);

  useEffect(() => {
    if (!isOpen) return;

    let active = true;

    const refresh = async () => {
      try {
        setLoading(true);

        const [notificationData, unreadTotal] =
          await Promise.all([
            getNotifications({ limit: 6 }),
            getUnreadNotificationCount(),
          ]);

        if (!active) return;

        setNotifications(notificationData);
        setUnreadCount(unreadTotal);
        setError("");
      } catch (err) {
        if (active) {
          setError("Unable to load notifications.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    refresh();

    return () => {
      active = false;
    };
  }, [isOpen]);

  const openNotification = async (notification) => {
    try {
      if (!notification.is_read) {
        await markNotificationRead(notification.id);

        setNotifications((current) =>
          current.map((item) =>
            item.id === notification.id
              ? { ...item, is_read: true }
              : item
          )
        );

        setUnreadCount((current) => Math.max(0, current - 1));
      }

      setIsOpen(false);
      navigate(getDestination(notification));
    } catch (err) {
      console.error("Notification opening error:", err);
      setError("Unable to open this notification.");
    }
  };

  const handleMarkAllRead = async () => {
    if (!unreadCount || markingAll) return;

    try {
      setMarkingAll(true);

      await markAllNotificationsRead();

      setNotifications((current) =>
        current.map((item) => ({
          ...item,
          is_read: true,
        }))
      );

      setUnreadCount(0);
    } catch (err) {
      console.error("Mark all notifications error:", err);
      setError("Unable to mark notifications as read.");
    } finally {
      setMarkingAll(false);
    }
  };

  const openNotificationsCentre = () => {
    setIsOpen(false);
    navigate("/notifications");
  };

  return (
    <div className="nb-wrapper">
      <button
        type="button"
        className={`nb-trigger ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((current) => !current)}
        aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title="Notifications"
      >
        {unreadCount > 0 ? (
          <BellRing size={20} />
        ) : (
          <Bell size={20} />
        )}

        {unreadCount > 0 && (
          <span className="nb-badge">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            className="nb-backdrop"
            aria-label="Close notifications"
            onClick={() => setIsOpen(false)}
          />

          <section
            className="nb-dropdown"
            role="dialog"
            aria-label="Recent notifications"
          >
            <header className="nb-header">
              <div>
                <span className="nb-eyebrow">
                  BIOVERSE UPDATES
                </span>

                <h3>Notifications</h3>

                <p>
                  {unreadCount > 0
                    ? `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`
                    : "You're all caught up."}
                </p>
              </div>

              <button
                type="button"
                className="nb-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </header>

            {unreadCount > 0 && (
              <div className="nb-toolbar">
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  disabled={markingAll}
                >
                  <CheckCheck size={14} />

                  {markingAll
                    ? "Updating..."
                    : "Mark all as read"}
                </button>
              </div>
            )}

            <div className="nb-list">
              {loading ? (
                <div className="nb-state">
                  <LoaderCircle
                    size={25}
                    className="nb-spin"
                  />
                  <span>Loading notifications...</span>
                </div>
              ) : error ? (
                <div className="nb-state nb-error">
                  {error}

                  <button
                    type="button"
                    onClick={loadBellData}
                  >
                    Try again
                  </button>
                </div>
              ) : notifications.length === 0 ? (
                <div className="nb-state">
                  <Inbox size={29} />
                  <strong>No notifications yet</strong>
                  <span>
                    Your latest BIOVERSE updates will appear here.
                  </span>
                </div>
              ) : (
                notifications.map((notification) => {
                  const category =
                    getNotificationCategory(notification);

                  const Icon =
                    CATEGORY_ICONS[category] || Bell;

                  return (
                    <button
                      type="button"
                      className={`nb-item ${
                        notification.is_read ? "read" : "unread"
                      }`}
                      key={notification.id}
                      onClick={() =>
                        openNotification(notification)
                      }
                    >
                      <span className="nb-item-icon">
                        <Icon size={17} />
                      </span>

                      <span className="nb-item-content">
                        <strong>{notification.title}</strong>

                        {notification.message && (
                          <span className="nb-message">
                            {notification.message}
                          </span>
                        )}

                        <span className="nb-time">
                          <Clock size={11} />
                          {formatTime(notification.created_at)}
                        </span>
                      </span>

                      {!notification.is_read && (
                        <span className="nb-unread-dot" />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <footer className="nb-footer">
              <button
                type="button"
                onClick={openNotificationsCentre}
              >
                View all notifications
                <ChevronRight size={16} />
              </button>
            </footer>
          </section>
        </>
      )}
    </div>
  );
}