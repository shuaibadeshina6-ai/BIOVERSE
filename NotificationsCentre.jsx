import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  BellRing,
  Check,
  CheckCheck,
  Clock,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  BookOpen,
  Microscope,
  Award,
  Users,
  MessageCircle,
  FileText,
  X,
  ChevronRight,
  Inbox,
  AlertCircle,
} from "lucide-react";

import {
  getNotifications,
  getNotificationPreferences,
  markNotificationRead,
  markAllNotificationsRead,
  updateNotificationPreferences,
  getNotificationCategory,
  subscribeToNotifications,
} from "../services/notificationService";

import "./notificationsCentre.css";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "system", label: "System" },
  { id: "research", label: "Research" },
  { id: "achievements", label: "Achievements" },
  { id: "community", label: "Community" },
];

const CATEGORY_DETAILS = {
  system: {
    label: "System",
    icon: ShieldCheck,
  },
  mentions: {
    label: "Mentions",
    icon: MessageCircle,
  },
  research: {
    label: "Research",
    icon: Microscope,
  },
  community: {
    label: "Community",
    icon: Users,
  },
  achievements: {
    label: "Achievements",
    icon: Award,
  },
  contributions: {
    label: "Contributions",
    icon: FileText,
  },
};

function formatNotificationDate(dateValue) {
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
    year:
      date.getFullYear() !== now.getFullYear()
        ? "numeric"
        : undefined,
  });
}

function getCategoryIcon(category) {
  return CATEGORY_DETAILS[category]?.icon || Bell;
}

function getNotificationDestination(notification) {
  const actionUrl = notification?.metadata?.action_url;

  if (
    typeof actionUrl === "string" &&
    actionUrl.startsWith("/") &&
    !actionUrl.startsWith("//")
  ) {
    return actionUrl;
  }

  return null;
}

export default function NotificationsCentre() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [preferences, setPreferences] = useState(null);

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);
  const [savingPreferences, setSavingPreferences] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPreferences, setShowPreferences] = useState(false);

  const unreadCount = useMemo(
    () =>
      notifications.filter(
        (notification) => !notification.is_read
      ).length,
    [notifications]
  );

  const loadNotifications = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      setError("");

      const [notificationData, preferenceData] =
        await Promise.all([
          getNotifications({ limit: 100 }),
          getNotificationPreferences(),
        ]);

      setNotifications(notificationData);
      setPreferences(preferenceData);
    } catch (err) {
      console.error("Notifications loading error:", err);

      setError(
        err?.message ||
          "Unable to load your notifications. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();

    let unsubscribe;

    subscribeToNotifications(
      () => {
        loadNotifications(false);
      }
    )
      .then((cleanup) => {
        unsubscribe = cleanup;
      })
      .catch((err) => {
        console.warn(
          "Notification real-time subscription unavailable:",
          err?.message
        );
      });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [loadNotifications]);

  const filteredNotifications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return notifications.filter((notification) => {
      const category =
        getNotificationCategory(notification);

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "unread" &&
          !notification.is_read) ||
        category === activeFilter ||
        (activeFilter === "community" &&
          category === "mentions");

      const matchesSearch =
        !query ||
        String(notification.title || "")
          .toLowerCase()
          .includes(query) ||
        String(notification.message || "")
          .toLowerCase()
          .includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [notifications, activeFilter, searchQuery]);

  const handleOpenNotification = async (notification) => {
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
      }

      const destination =
        getNotificationDestination(notification);

      if (destination) {
        navigate(destination);
      }
    } catch (err) {
      console.error("Notification update error:", err);
      setError(
        err?.message || "Unable to open this notification."
      );
    }
  };

  const handleMarkAllRead = async () => {
    if (!unreadCount || markingAll) return;

    try {
      setMarkingAll(true);
      setError("");
      setSuccessMessage("");

      await markAllNotificationsRead();

      setNotifications((current) =>
        current.map((item) => ({
          ...item,
          is_read: true,
        }))
      );

      setSuccessMessage("All notifications marked as read.");
    } catch (err) {
      setError(
        err?.message ||
          "Unable to mark notifications as read."
      );
    } finally {
      setMarkingAll(false);
    }
  };

  const handlePreferenceChange = async (key, value) => {
    if (!preferences || savingPreferences) return;

    const previousPreferences = preferences;

    const updatedPreferences = {
      ...preferences,
      [key]: value,
    };

    setPreferences(updatedPreferences);
    setSavingPreferences(true);
    setError("");

    try {
      const saved = await updateNotificationPreferences({
        [key]: value,
      });

      setPreferences(saved);
    } catch (err) {
      setPreferences(previousPreferences);

      setError(
        err?.message ||
          "Unable to save notification preferences."
      );
    } finally {
      setSavingPreferences(false);
    }
  };

  const handleCategoryChange = async (category, enabled) => {
    if (!preferences || savingPreferences) return;

    const previousPreferences = preferences;

    const updatedCategories = {
      ...preferences.category_preferences,
      [category]: enabled,
    };

    setPreferences({
      ...preferences,
      category_preferences: updatedCategories,
    });

    setSavingPreferences(true);
    setError("");

    try {
      const saved = await updateNotificationPreferences({
        category_preferences: updatedCategories,
      });

      setPreferences(saved);
    } catch (err) {
      setPreferences(previousPreferences);

      setError(
        err?.message ||
          "Unable to update category preferences."
      );
    } finally {
      setSavingPreferences(false);
    }
  };

  const handleRefresh = () => {
    loadNotifications(false);
  };

  return (
    <main className="nc-page">
      <section className="nc-header">
        <div className="nc-heading">
          <div className="nc-heading-icon">
            <BellRing size={25} />
          </div>

          <div>
            <span className="nc-eyebrow">
              BIOVERSE COMMUNICATIONS
            </span>

            <h1>Notifications Centre</h1>

            <p>
              Stay informed about your learning, research
              and activities across BIOVERSE.
            </p>
          </div>
        </div>

        <div className="nc-header-actions">
          <button
            type="button"
            className="nc-action-button"
            onClick={() =>
              setShowPreferences((current) => !current)
            }
          >
            {showPreferences ? (
              <X size={17} />
            ) : (
              <Settings2 size={17} />
            )}

            <span>Preferences</span>
          </button>

          <button
            type="button"
            className="nc-icon-button"
            onClick={handleRefresh}
            disabled={refreshing}
            aria-label="Refresh notifications"
            title="Refresh notifications"
          >
            <RefreshCw
              size={18}
              className={refreshing ? "nc-spin" : ""}
            />
          </button>
        </div>
      </section>

      {error && (
        <div className="nc-alert nc-alert-error">
          <AlertCircle size={18} />
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="nc-alert nc-alert-success">
          <Check size={18} />
          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss message"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <section className="nc-overview">
        <div className="nc-overview-card nc-overview-primary">
          <div className="nc-overview-icon">
            <Bell size={21} />
          </div>

          <div>
            <span>Total Notifications</span>
            <strong>{notifications.length}</strong>
          </div>
        </div>

        <div className="nc-overview-card">
          <div className="nc-overview-icon nc-unread-icon">
            <Inbox size={21} />
          </div>

          <div>
            <span>Unread Notifications</span>
            <strong>{unreadCount}</strong>
          </div>
        </div>

        <div className="nc-overview-card">
          <div className="nc-overview-icon nc-read-icon">
            <CheckCheck size={21} />
          </div>

          <div>
            <span>Read Notifications</span>
            <strong>
              {notifications.length - unreadCount}
            </strong>
          </div>
        </div>
      </section>

      {showPreferences && (
        <section className="nc-preferences">
          <div className="nc-preferences-heading">
            <div>
              <span className="nc-eyebrow">
                PERSONALISATION
              </span>

              <h2>Notification Preferences</h2>

              <p>
                Control which notifications appear in your
                BIOVERSE account.
              </p>
            </div>

            <Settings2 size={23} />
          </div>

          <div className="nc-preference-row">
            <div>
              <strong>In-app notifications</strong>
              <p>
                Receive notifications inside BIOVERSE.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={
                Boolean(preferences?.in_app_enabled)
              }
              className={`nc-switch ${
                preferences?.in_app_enabled ? "active" : ""
              }`}
              onClick={() =>
                handlePreferenceChange(
                  "in_app_enabled",
                  !preferences?.in_app_enabled
                )
              }
              disabled={savingPreferences || !preferences}
            >
              <span />
            </button>
          </div>

          <div className="nc-category-preferences">
            <h3>Notification Categories</h3>

            {Object.entries(CATEGORY_DETAILS).map(
              ([key, details]) => {
                const Icon = details.icon;

                const enabled =
                  preferences?.category_preferences?.[key] ??
                  true;

                return (
                  <div
                    className="nc-category-preference"
                    key={key}
                  >
                    <div className="nc-category-name">
                      <Icon size={17} />
                      <span>{details.label}</span>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={Boolean(enabled)}
                      className={`nc-switch ${
                        enabled ? "active" : ""
                      }`}
                      onClick={() =>
                        handleCategoryChange(key, !enabled)
                      }
                      disabled={
                        savingPreferences || !preferences
                      }
                    >
                      <span />
                    </button>
                  </div>
                );
              }
            )}
          </div>

          <div className="nc-preference-note">
            <ShieldCheck size={17} />

            <span>
              Device push notifications and email delivery
              are not yet connected. Their preferences are
              reserved for future integration.
            </span>
          </div>
        </section>
      )}

      <section className="nc-inbox">
        <div className="nc-inbox-heading">
          <div>
            <span className="nc-eyebrow">
              YOUR ACTIVITY
            </span>

            <h2>Notification Inbox</h2>

            <p>
              Your latest updates and important messages.
            </p>
          </div>

          <button
            type="button"
            className="nc-mark-all"
            onClick={handleMarkAllRead}
            disabled={!unreadCount || markingAll}
          >
            <CheckCheck size={17} />

            {markingAll ? "Updating..." : "Mark all as read"}
          </button>
        </div>

        <div className="nc-toolbar">
          <div className="nc-filters">
            {FILTERS.map((filter) => (
              <button
                type="button"
                key={filter.id}
                className={
                  activeFilter === filter.id ? "active" : ""
                }
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}

                {filter.id === "unread" && unreadCount > 0 && (
                  <span className="nc-filter-count">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="nc-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        <div className="nc-notification-list">
          {loading ? (
            <div className="nc-state">
              <RefreshCw className="nc-spin" size={27} />
              <h3>Loading notifications</h3>
              <p>Retrieving your latest BIOVERSE updates.</p>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="nc-state">
              <div className="nc-empty-icon">
                <Inbox size={32} />
              </div>

              <h3>
                {notifications.length === 0
                  ? "Your inbox is empty"
                  : "No matching notifications"}
              </h3>

              <p>
                {notifications.length === 0
                  ? "When something important happens in BIOVERSE, your notifications will appear here."
                  : "Try another category or adjust your search."}
              </p>

              {(activeFilter !== "all" || searchQuery) && (
                <button
                  type="button"
                  className="nc-reset-filter"
                  onClick={() => {
                    setActiveFilter("all");
                    setSearchQuery("");
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const category =
                getNotificationCategory(notification);

              const Icon = getCategoryIcon(category);

              return (
                <article
                  key={notification.id}
                  className={`nc-notification ${
                    notification.is_read ? "read" : "unread"
                  }`}
                  onClick={() =>
                    handleOpenNotification(notification)
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      handleOpenNotification(notification);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div className="nc-notification-icon">
                    <Icon size={21} />
                  </div>

                  <div className="nc-notification-content">
                    <div className="nc-notification-meta">
                      <span className="nc-category-label">
                        {CATEGORY_DETAILS[category]?.label ||
                          "Notification"}
                      </span>

                      <span className="nc-notification-time">
                        <Clock size={13} />

                        {formatNotificationDate(
                          notification.created_at
                        )}
                      </span>
                    </div>

                    <h3>{notification.title}</h3>

                    {notification.message && (
                      <p>{notification.message}</p>
                    )}

                    <div className="nc-notification-footer">
                      {!notification.is_read && (
                        <span className="nc-unread-label">
                          <span />
                          Unread
                        </span>
                      )}

                      {getNotificationDestination(
                        notification
                      ) && (
                        <span className="nc-view-action">
                          View details
                          <ChevronRight size={15} />
                          </span>
                      )}
                    </div>
                  </div>

                  {!notification.is_read && (
                    <span
                      className="nc-unread-indicator"
                      aria-label="Unread notification"
                    />
                  )}
                </article>
              );
            })
          )}
        </div>

        {!loading && filteredNotifications.length > 0 && (
          <div className="nc-list-footer">
            Showing {filteredNotifications.length} of{" "}
            {notifications.length} notifications
          </div>
        )}
      </section>

      <footer className="nc-footer">
        <ShieldCheck size={16} />
        <span>
          Your BIOVERSE notifications are private to your account.
        </span>
      </footer>
    </main>
  );
}