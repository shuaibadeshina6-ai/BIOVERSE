import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Command,
  FileText,
  Filter,
  Headphones,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Users,
  X,
  Building2,
  GraduationCap,
  UserRound,
  Eye,
  CalendarDays,
  CircleAlert,
  Inbox,
  Megaphone,
} from "lucide-react";

import { supabase } from "../lib/supabaseClient.js";
import AdminBroadcastCentre from "./AdminBroadcastCentre.jsx";
import "../styles/admin-centre.css";

const SECTIONS = [
  { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
  { id: "users", label: "User Directory", icon: Users },
  { id: "activity", label: "Activity Intelligence", icon: Activity },
  { id: "analytics", label: "Platform Analytics", icon: BarChart3 },
  { id: "support", label: "Support Inbox", icon: Headphones },
  { id: "broadcast", label: "Broadcast & Notifications", icon: Megaphone },
  { id: "audit", label: "Administrative Audit", icon: ShieldCheck },
];

const STATUS_OPTIONS = ["Open", "In Progress", "Resolved"];

function formatDate(value) {
  if (!value) return "Not available";

  return new Date(value).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function initials(name) {
  return (name || "BIOVERSE")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function StatCard({ label, value, description, icon: Icon }) {
  return (
    <article className="exec-stat-card">
      <div className="exec-stat-top">
        <span>{label}</span>
        <div className="exec-stat-icon">
          <Icon size={19} />
        </div>
      </div>

      <strong>{value}</strong>
      <small>{description}</small>
    </article>
  );
}

function EmptyState({ icon: Icon = Inbox, title, description }) {
  return (
    <div className="exec-empty">
      <Icon size={32} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function AdminCentre() {
  const [section, setSection] = useState("overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [support, setSupport] = useState([]);
  const [audit, setAudit] = useState([]);

  const [userSearch, setUserSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [reply, setReply] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [metrics, setMetrics] = useState({
    totalUsers: 0,
    activeToday: 0,
    totalActivities: 0,
    pendingSupport: 0,
    totalReports: 0,
  });

  const loadOfficeData = useCallback(async (silent = false) => {
    if (!supabase) {
      setError("BIOVERSE database connection is unavailable.");
      setLoading(false);
      return;
    }

    if (silent) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const now = new Date();
      const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
      ).toISOString();

      const [
        userResult,
        activityResult,
        supportResult,
        auditResult,
        activityCount,
        todayActivityCount,
        supportCount,
        reportCount,
      ] = await Promise.all([
        supabase.rpc("admin_get_user_directory", {
          search_term: null,
          limit_count: 200,
          offset_count: 0,
        }),

        supabase
          .from("user_activity_events")
          .select("id,user_id,event_type,event_data,created_at")
          .order("created_at", { ascending: false })
          .limit(100),

        supabase
          .from("support_requests")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(100),

        supabase
          .from("admin_audit_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(100),

        supabase
          .from("user_activity_events")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("user_activity_events")
          .select("id", { count: "exact", head: true })
          .gte("created_at", today),

        supabase
          .from("support_requests")
          .select("id", { count: "exact", head: true })
          .neq("status", "Resolved"),

        supabase
          .from("user_reports")
          .select("id", { count: "exact", head: true }),
      ]);

      const failures = [
        userResult,
        activityResult,
        supportResult,
        auditResult,
        activityCount,
        todayActivityCount,
        supportCount,
        reportCount,
      ].filter((result) => result.error);

      if (failures.length) {
        throw new Error(failures[0].error.message);
      }

      const userData = userResult.data || [];
      const activityData = activityResult.data || [];
      const supportData = supportResult.data || [];
      const auditData = auditResult.data || [];

      setUsers(userData);
      setActivities(activityData);
      setSupport(supportData);
      setAudit(auditData);

      setMetrics({
        totalUsers: userData.length,
        activeToday: new Set(
          activityData
            .filter((item) => item.created_at >= today)
            .map((item) => item.user_id)
        ).size,
        totalActivities: activityCount.count || 0,
        pendingSupport: supportCount.count || 0,
        totalReports: reportCount.count || 0,
      });
    } catch (err) {
      console.error("Executive Office loading error:", err);
      setError(err.message || "Unable to load administration data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadOfficeData();

    const channel = supabase?.channel("executive-office-updates")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "support_requests" },
        () => loadOfficeData(true)
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "user_activity_events" },
        () => loadOfficeData(true)
      )
      .subscribe();

    return () => {
      if (channel) supabase?.removeChannel(channel);
    };
  }, [loadOfficeData]);

  const filteredUsers = useMemo(() => {
    const term = userSearch.trim().toLowerCase();

    if (!term) return users;

    return users.filter((user) =>
      [
        user.full_name,
        user.username,
        user.email,
        user.institution,
        user.academic_level,
        user.programme,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term))
    );
  }, [users, userSearch]);

  const userMap = useMemo(
    () => new Map(users.map((user) => [user.user_id, user])),
    [users]
  );

  const activeSection = SECTIONS.find(
    (item) => item.id === section
  );

  const openSupportRequest = (request) => {
    setSelectedRequest(request);
    setReply("");
  };

  const sendSupportReply = async () => {
    if (!selectedRequest || !reply.trim() || !supabase) return;

    setSendingReply(true);

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Your administrator session could not be verified.");
      }

      const { error: replyError } = await supabase
        .from("support_replies")
        .insert({
          request_id: selectedRequest.id,
          sender_id: user.id,
          sender_role: "admin",
          message: reply.trim(),
        });

      if (replyError) throw replyError;

      const { error: updateError } = await supabase
        .from("support_requests")
        .update({
          response: reply.trim(),
          status: "In Progress",
          admin_id: user.id,
          last_response_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", selectedRequest.id);

      if (updateError) throw updateError;

      setReply("");
      setSelectedRequest(null);
      await loadOfficeData(true);
    } catch (err) {
      alert(err.message || "Unable to send support response.");
    } finally {
      setSendingReply(false);
    }
  };

  const changeSupportStatus = async (requestId, status) => {
    setUpdatingStatus(true);

    try {
      const { error: updateError } = await supabase
        .from("support_requests")
        .update({
          status,
          updated_at: new Date().toISOString(),
        })
        .eq("id", requestId);

      if (updateError) throw updateError;

      setSelectedRequest((current) =>
        current ? { ...current, status } : current
      );

      await loadOfficeData(true);
    } catch (err) {
      alert(err.message || "Unable to update support status.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;

    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      alert(signOutError.message);
      return;
    }

    window.location.href = "/login";
  };

  const renderOverview = () => (
    <>
      <div className="exec-welcome">
        <div>
          <span className="exec-eyebrow">INSTITUTIONAL COMMAND CENTRE</span>
          <h2>Executive Overview</h2>
          <p>
            A central intelligence view of the BIOVERSE learning ecosystem.
          </p>
        </div>

        <div className="exec-date">
          <CalendarDays size={16} />
          {new Date().toLocaleDateString([], {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      <div className="exec-stats-grid">
        <StatCard
          label="Registered Members"
          value={metrics.totalUsers}
          description="Accounts returned by the directory"
          icon={Users}
        />

        <StatCard
          label="Active Today"
          value={metrics.activeToday}
          description="Unique users with recorded activity today"
          icon={Activity}
        />

        <StatCard
          label="Recorded Activities"
          value={metrics.totalActivities}
          description="Total activity events in the database"
          icon={BarChart3}
        />

        <StatCard
          label="Pending Support"
          value={metrics.pendingSupport}
          description="Requests not marked resolved"
          icon={MessageSquare}
        />
      </div>

      <div className="exec-overview-grid">
        <section className="exec-panel exec-panel-large">
          <div className="exec-panel-heading">
            <div>
              <span className="exec-eyebrow">LIVE INTELLIGENCE</span>
              <h3>Recent Platform Activity</h3>
            </div>

            <button
              className="exec-text-button"
              onClick={() => setSection("activity")}
            >
              View activity <ChevronRight size={15} />
            </button>
          </div>

          {activities.length ? (
            <div className="exec-activity-list">
              {activities.slice(0, 7).map((item) => {
                const person = userMap.get(item.user_id);

                return (
                  <div className="exec-activity-row" key={item.id}>
                    <div className="exec-activity-icon">
                      <Activity size={17} />
                    </div>

                    <div className="exec-activity-copy">
                      <strong>
                        {person?.full_name || person?.email || "BIOVERSE member"}
                      </strong>
                      <span>
                        {item.event_type?.replaceAll("_", " ") || "Activity"}
                      </span>
                    </div>

                    <time>{formatDate(item.created_at)}</time>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon={Activity}
              title="No activity recorded"
              description="Recorded platform events will appear here."
            />
          )}
        </section>

        <section className="exec-panel">
          <div className="exec-panel-heading">
            <div>
              <span className="exec-eyebrow">OFFICIAL CORRESPONDENCE</span>
              <h3>Support Desk</h3>
            </div>
            <Headphones size={20} />
          </div>

          <div className="exec-support-summary">
            <strong>{metrics.pendingSupport}</strong>
            <span>Requests awaiting resolution</span>
          </div>

          {support.slice(0, 4).map((item) => (
            <button
              key={item.id}
              className="exec-support-preview"
              onClick={() => {
                setSection("support");
                openSupportRequest(item);
              }}
            >
              <span>{item.subject}</span>
              <small>{formatDate(item.created_at)}</small>
              <ChevronRight size={15} />
            </button>
          ))}

          <button
            className="exec-primary-button exec-full-button"
            onClick={() => setSection("support")}
          >
            Open Support Inbox
          </button>
        </section>
      </div>

      <div className="exec-panel exec-quick-access">
        <div className="exec-panel-heading">
          <div>
            <span className="exec-eyebrow">OFFICE DEPARTMENTS</span>
            <h3>Executive Access</h3>
          </div>
        </div>

        <div className="exec-quick-grid">
          {SECTIONS.filter((item) => item.id !== "overview").map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className="exec-quick-card"
                onClick={() => setSection(item.id)}
              >
                <Icon size={22} />
                <span>{item.label}</span>
                <ChevronRight size={16} />
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const renderUsers = () => (
    <>
      <div className="exec-section-intro">
        <span className="exec-eyebrow">PERSONNEL & MEMBERSHIP</span>
        <h2>User Directory</h2>
        <p>
          Search and inspect registered BIOVERSE member profiles.
        </p>
      </div>

      <div className="exec-toolbar">
        <div className="exec-search">
          <Search size={18} />
          <input
            value={userSearch}
            onChange={(event) => setUserSearch(event.target.value)}
            placeholder="Search name, email, institution or programme..."
          />
        </div>

        <span className="exec-result-count">
          {filteredUsers.length} records loaded
        </span>
      </div>

      <div className="exec-panel exec-table-panel">
        <div className="exec-table-wrap">
          <table className="exec-table">
            <thead>
              <tr>
                <th>MEMBER</th>
                <th>ACADEMIC INFORMATION</th>
                <th>REGISTERED</th>
                <th>LAST SIGN-IN</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.user_id}>
                  <td>
                    <div className="exec-member-cell">
                      {user.avatar_url ? (
                        <img src={user.avatar_url} alt="" />
                      ) : (
                        <div className="exec-avatar">
                          {initials(user.full_name || user.email)}
                        </div>
                      )}

                      <div>
                        <strong>{user.full_name || "Unnamed member"}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <strong>{user.academic_level || "Not specified"}</strong>
                    <span>
                      {user.programme || user.department || "No programme"}
                    </span>
                  </td>

                  <td>{formatDate(user.registered_at)}</td>
                  <td>{formatDate(user.last_sign_in_at)}</td>

                  <td>
                    <button
                      className="exec-icon-button"
                      onClick={() => setSelectedUser(user)}
                      aria-label="View member details"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!filteredUsers.length && (
            <EmptyState
              icon={Users}
              title="No matching members"
              description="Try another search term."
            />
          )}
        </div>
      </div>

      <p className="exec-data-note">
        The directory currently displays up to 200 most recently registered
        members. The count shown represents records loaded, not necessarily
        the platform's complete membership total.
      </p>
    </>
  );

  const renderActivity = () => (
    <>
      <div className="exec-section-intro">
        <span className="exec-eyebrow">BEHAVIOURAL INTELLIGENCE</span>
        <h2>Activity Intelligence</h2>
        <p>
          Review recorded events across the BIOVERSE platform.
        </p>
      </div>

      <div className="exec-panel">
        {activities.length ? (
          <div className="exec-timeline">
            {activities.map((item) => {
              const person = userMap.get(item.user_id);

              return (
                <article className="exec-timeline-item" key={item.id}>
                  <div className="exec-timeline-dot" />

                  <div className="exec-timeline-content">
                    <div>
                      <strong>
                        {person?.full_name || person?.email || "Unknown member"}
                      </strong>
                      <span>{item.event_type?.replaceAll("_", " ")}</span>
                    </div>

                    <time>{formatDate(item.created_at)}</time>

                    {item.event_data &&
                      Object.keys(item.event_data).length > 0 && (
                        <pre>
                          {JSON.stringify(item.event_data, null, 2)}
                        </pre>
                      )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={Activity}
            title="No recorded events"
            description="User activity events will appear here as they are recorded."
          />
        )}
      </div>
    </>
  );

    const renderAnalytics = () => (
    <>
      <div className="exec-section-intro">
        <span className="exec-eyebrow">
          INSTITUTIONAL PERFORMANCE
        </span>

        <h2>Platform Analytics</h2>

        <p>
          Operational figures derived from the current database records.
        </p>
      </div>

      <div className="exec-stats-grid">

        <StatCard
          label="Members Loaded"
          value={metrics.totalUsers}
          description="Accounts returned by the user directory"
          icon={Users}
        />

        <StatCard
          label="Active Today"
          value={metrics.activeToday}
          description="Unique users with recorded activity today"
          icon={Activity}
        />

        <StatCard
          label="Total Activities"
          value={metrics.totalActivities}
          description="Activity events recorded in the database"
          icon={BarChart3}
        />

        <StatCard
          label="Pending Support"
          value={metrics.pendingSupport}
          description="Requests not marked as resolved"
          icon={MessageSquare}
        />

        <StatCard
          label="User Reports"
          value={metrics.totalReports}
          description="Reports recorded by the platform"
          icon={FileText}
        />

      </div>

      <div className="exec-panel">

        <div className="exec-panel-heading">
          <div>
            <h3>Data Coverage</h3>

            <span className="exec-muted">
              Latest records loaded for this administrative session
            </span>
          </div>

          <BarChart3 size={20} />
        </div>

        <div className="exec-data-note">
          The user directory is limited to the latest 200 accounts.
          Activity, support and audit timelines display up to 100
          recent records each. Database totals are shown where
          exact counts are available.
        </div>

      </div>
    </>
  );
       const renderSupport = () => (
    <>
      <div className="exec-section-intro">
        <span className="exec-eyebrow">OFFICIAL CORRESPONDENCE</span>
        <h2>Support Inbox</h2>
        <p>
          Receive, review and respond to messages submitted by BIOVERSE members.
        </p>
      </div>

      <div className="exec-support-layout">
        <div className="exec-panel exec-support-list">
          <div className="exec-panel-heading">
            <div>
              <h3>Incoming Requests</h3>
              <span className="exec-muted">
                {support.length} loaded requests
              </span>
            </div>

            <Inbox size={20} />
          </div>

          {support.length ? (
            support.map((item) => {
              const person = userMap.get(item.user_id);

              return (
                <button
                  key={item.id}
                  className={`exec-support-item ${
                    selectedRequest?.id === item.id ? "active" : ""
                  }`}
                  onClick={() => openSupportRequest(item)}
                >
                  <div className="exec-support-item-top">
                    <strong>{item.subject}</strong>
                    <span
                      className={`exec-status ${
                        item.status?.toLowerCase().replaceAll(" ", "-") ||
                        "open"
                      }`}
                    >
                      {item.status || "Open"}
                    </span>
                  </div>

                  <span className="exec-support-sender">
                    {person?.full_name || person?.email || "BIOVERSE member"}
                  </span>

                  <small>{formatDate(item.created_at)}</small>
                </button>
              );
            })
          ) : (
            <EmptyState
              icon={Inbox}
              title="Inbox is clear"
              description="New member support requests will appear here."
            />
          )}
        </div>

        <div className="exec-panel exec-support-detail">
          {selectedRequest ? (
            <>
              <div className="exec-panel-heading">
                <div>
                  <span className="exec-eyebrow">SUPPORT REQUEST</span>
                  <h3>{selectedRequest.subject}</h3>
                </div>

                <button
                  className="exec-icon-button"
                  onClick={() => setSelectedRequest(null)}
                  aria-label="Close request"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="exec-request-meta">
                <span>
                  Category: {selectedRequest.category || "Other"}
                </span>
                <span>
                  Submitted: {formatDate(selectedRequest.created_at)}
                </span>
              </div>

              <div className="exec-message-card">
                <span className="exec-eyebrow">MEMBER MESSAGE</span>
                <p>{selectedRequest.message}</p>
              </div>

              {selectedRequest.response && (
                <div className="exec-response-card">
                  <span className="exec-eyebrow">LATEST ADMIN RESPONSE</span>
                  <p>{selectedRequest.response}</p>
                </div>
              )}

              <label className="exec-field-label" htmlFor="support-status">
                Request status
              </label>

              <select
                id="support-status"
                className="exec-select"
                value={selectedRequest.status || "Open"}
                disabled={updatingStatus}
                onChange={(event) =>
                  changeSupportStatus(
                    selectedRequest.id,
                    event.target.value
                  )
                }
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <label className="exec-field-label" htmlFor="support-reply">
                Send a response
              </label>

              <textarea
                id="support-reply"
                className="exec-textarea"
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                placeholder="Write an official response to this member..."
                rows={5}
              />

              <button
                className="exec-primary-button exec-full-button"
                onClick={sendSupportReply}
                disabled={sendingReply || !reply.trim()}
              >
                <Send size={16} />
                {sendingReply ? "Sending response..." : "Send Response"}
              </button>
            </>
          ) : (
            <EmptyState
              icon={MessageSquare}
              title="Select a support request"
              description="Choose a message from the inbox to review and respond."
            />
          )}
        </div>
      </div>
    </>
  );

  const renderBroadcast = () => (
    <AdminBroadcastCentre users={users} />
  );

  const renderAudit = () => (
    <>
      <div className="exec-section-intro">
        <span className="exec-eyebrow">GOVERNANCE & ACCOUNTABILITY</span>
        <h2>Administrative Audit</h2>
        <p>
          Review administrative actions recorded in the audit log.
        </p>
      </div>

      <div className="exec-panel">
        {audit.length ? (
          <div className="exec-timeline">
            {audit.map((item) => {
              const admin = userMap.get(item.admin_id);

              return (
                <article className="exec-timeline-item" key={item.id}>
                  <div className="exec-timeline-dot" />

                  <div className="exec-timeline-content">
                    <div>
                      <strong>{item.action}</strong>
                      <span>
                        Administrator:{" "}
                        {admin?.full_name || admin?.email || item.admin_id || "Unknown"}
                      </span>
                    </div>

                    <time>{formatDate(item.created_at)}</time>

                    {item.target_type && (
                      <p>
                        Target: {item.target_type}
                        {item.target_id ? ` · ${item.target_id}` : ""}
                      </p>
                    )}

                    {item.details &&
                      Object.keys(item.details).length > 0 && (
                        <pre>
                          {JSON.stringify(item.details, null, 2)}
                        </pre>
                      )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={ShieldCheck}
            title="No audit records"
            description="Recorded administrative actions will appear here."
          />
        )}
      </div>
    </>
  );

  const renderSection = () => {
    switch (section) {
      case "users":
        return renderUsers();

      case "activity":
        return renderActivity();

      case "analytics":
        return renderAnalytics();

      case "support":
        return renderSupport();

      case "broadcast":
        return renderBroadcast();

      case "audit":
        return renderAudit();

      default:
        return renderOverview();
    }
  };

  if (loading) {
    return (
      <div className="exec-loading-screen">
        <div className="exec-loader" />
        <h2>BIOVERSE Executive Office</h2>
        <p>Establishing secure administrative connection...</p>
      </div>
    );
  }

  return (
    <div className="exec-office">
      <aside className={`exec-sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="exec-brand">
          <div className="exec-brand-mark">
            <Shield size={23} />
          </div>

          <div>
            <strong>BIOVERSE</strong>
            <span>EXECUTIVE OFFICE</span>
          </div>

          <button
            className="exec-mobile-close"
            onClick={() => setMobileMenu(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="exec-sidebar-label">ADMINISTRATION</div>

        <nav className="exec-navigation">
          {SECTIONS.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`exec-nav-item ${
                  section === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setSection(item.id);
                  setMobileMenu(false);
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>

                {section === item.id && (
                  <span className="exec-nav-indicator" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="exec-sidebar-footer">
          <div className="exec-security-note">
            <ShieldCheck size={17} />
            <span>Restricted administrative access</span>
          </div>

          <button
            className="exec-signout-button"
            onClick={handleSignOut}
          >
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </aside>

      {mobileMenu && (
        <button
          className="exec-mobile-overlay"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation overlay"
        />
      )}

      <main className="exec-main">
        <header className="exec-topbar">
          <div className="exec-topbar-left">
            <button
              className="exec-menu-button"
              onClick={() => setMobileMenu(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div>
              <span className="exec-topbar-label">
                BIOVERSE / ADMINISTRATION
              </span>
              <strong>{activeSection?.label || "Executive Overview"}</strong>
            </div>
          </div>

          <div className="exec-topbar-actions">
            <span className="exec-secure-indicator">
              <span />
              Secure session
            </span>

            <button
              className="exec-icon-button"
              onClick={() => loadOfficeData(true)}
              disabled={refreshing}
              aria-label="Refresh data"
            >
              <RefreshCw
                size={18}
                className={refreshing ? "exec-spin" : ""}
              />
            </button>
          </div>
        </header>

        <div className="exec-content">
          {error && (
            <div className="exec-error-banner">
              <CircleAlert size={18} />
              <span>{error}</span>
              <button onClick={() => loadOfficeData(true)}>
                Retry
              </button>
            </div>
          )}

          {renderSection()}
        </div>

        <footer className="exec-footer">
          <span>BIOVERSE Executive Office</span>
          <span>Administrative workspace · Confidential</span>
        </footer>
      </main>

      {selectedUser && (
        <div
          className="exec-modal-backdrop"
          onClick={() => setSelectedUser(null)}
        >
          <section
            className="exec-user-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="exec-panel-heading">
              <div>
                <span className="exec-eyebrow">MEMBER RECORD</span>
                <h3>Profile Information</h3>
              </div>

              <button
                className="exec-icon-button"
                onClick={() => setSelectedUser(null)}
                aria-label="Close profile"
              >
                <X size={18} />
              </button>
            </div>

            <div className="exec-modal-member">
              {selectedUser.avatar_url ? (
                <img src={selectedUser.avatar_url} alt="" />
              ) : (
                <div className="exec-avatar exec-avatar-large">
                  {initials(selectedUser.full_name || selectedUser.email)}
                </div>
              )}

              <div>
                <h3>{selectedUser.full_name || "Unnamed member"}</h3>
                <p>{selectedUser.email}</p>
              </div>
            </div>

            <div className="exec-profile-grid">
              {[
                ["Username", selectedUser.username],
                ["Institution", selectedUser.institution],
                ["Faculty", selectedUser.faculty],
                ["Department", selectedUser.department],
                ["Programme", selectedUser.programme],
                ["Specialisation", selectedUser.specialisation],
                ["Academic Level", selectedUser.academic_level],
                ["Registration Date", formatDate(selectedUser.registered_at)],
                ["Last Sign-in", formatDate(selectedUser.last_sign_in_at)],
              ].map(([label, value]) => (
                <div className="exec-profile-field" key={label}>
                  <span>{label}</span>
                  <strong>{value || "Not provided"}</strong>
                </div>
              ))}
            </div>

            <button
              className="exec-secondary-button exec-full-button"
              onClick={() => {
                setSection("activity");
                setSelectedUser(null);
              }}
            >
              <Activity size={16} />
              View platform activity
            </button>
          </section>
        </div>
      )}
    </div>
  );
}