import React, { useMemo, useState } from "react";
import {
  BellRing,
  Send,
  Users,
  GraduationCap,
  Building2,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Megaphone,
} from "lucide-react";

import { supabase } from "../lib/supabaseClient.js";

export default function AdminBroadcastCentre({ users = [] }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("all");
  const [department, setDepartment] = useState("");
  const [academicLevel, setAcademicLevel] = useState("");
  const [priority, setPriority] = useState("normal");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(null);
  const [error, setError] = useState("");

  const departments = useMemo(
    () =>
      [...new Set(users.map((u) => u.department).filter(Boolean))].sort(),
    [users]
  );

  const levels = useMemo(
    () =>
      [...new Set(users.map((u) => u.academic_level).filter(Boolean))].sort(),
    [users]
  );

  const filteredUsers = users.filter((user) => {
    const term = search.toLowerCase();

    return [
      user.full_name,
      user.email,
      user.username,
      user.department,
    ]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(term));
  });

  const toggleUser = (id) => {
    setSelectedUsers((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const sendBroadcast = async (event) => {
    event.preventDefault();

    setError("");
    setNotice(null);

    if (!title.trim() || !message.trim()) {
      setError("Enter a notification title and message.");
      return;
    }

    if (audience === "selected" && !selectedUsers.length) {
      setError("Select at least one recipient.");
      return;
    }

    if (audience === "department" && !department) {
      setError("Choose a department.");
      return;
    }

    if (audience === "academic_level" && !academicLevel) {
      setError("Choose an academic level.");
      return;
    }

    const confirmed = window.confirm(
      "Send this notification to the selected audience?"
    );

    if (!confirmed) return;

    setSending(true);

    try {
      const { data, error: rpcError } = await supabase.rpc(
        "admin_send_notification",
        {
          p_title: title.trim(),
          p_message: message.trim(),
          p_audience: audience,
          p_user_ids: audience === "selected" ? selectedUsers : null,
          p_department: audience === "department" ? department : null,
          p_academic_level:
            audience === "academic_level" ? academicLevel : null,
          p_priority: priority,
        }
      );

      if (rpcError) throw rpcError;

      setNotice({
        count: data?.recipients ?? 0,
        broadcastId: data?.broadcast_id,
      });

      setTitle("");
      setMessage("");
      setSelectedUsers([]);
      setSearch("");
    } catch (err) {
      setError(err.message || "Unable to send notification.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="exec-broadcast">
      <div className="exec-section-intro">
        <span className="exec-eyebrow">OFFICIAL COMMUNICATIONS</span>
        <h2>Broadcast & Notifications</h2>
        <p>
          Send announcements and important platform updates to BIOVERSE
          members.
        </p>
      </div>

      <div className="exec-broadcast-banner">
        <div className="exec-broadcast-banner-icon">
          <Megaphone size={25} />
        </div>

        <div>
          <strong>Institutional Broadcast Centre</strong>
          <span>
            Your message will appear in recipients' BIOVERSE notification
            centre.
          </span>
        </div>

        <ShieldCheck size={22} />
      </div>

      {notice && (
        <div className="exec-broadcast-success">
          <CheckCircle2 size={20} />
          <div>
            <strong>Broadcast sent successfully</strong>
            <span>
              {notice.count} notification(s) created successfully.
            </span>
            <small>Broadcast ID: {notice.broadcastId}</small>
          </div>
        </div>
      )}

      {error && (
        <div className="exec-broadcast-error">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <form onSubmit={sendBroadcast}>
        <div className="exec-panel">
          <div className="exec-panel-heading">
            <div>
              <span className="exec-eyebrow">MESSAGE COMPOSITION</span>
              <h3>Create Announcement</h3>
            </div>
            <BellRing size={21} />
          </div>

          <label className="exec-field-label">Notification title</label>

          <input
            className="exec-select"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. BIOVERSE platform announcement"
            maxLength={150}
            required
          />

          <label className="exec-field-label">Message</label>

          <textarea
            className="exec-textarea exec-broadcast-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your official announcement here..."
            maxLength={5000}
            required
          />

          <div className="exec-broadcast-counter">
            {message.length}/5000 characters
          </div>

          <label className="exec-field-label">Notification priority</label>

          <select
            className="exec-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low priority</option>
            <option value="normal">Normal priority</option>
            <option value="high">High priority</option>
            <option value="urgent">Urgent announcement</option>
          </select>
        </div>

        <div className="exec-panel exec-broadcast-audience">
          <div className="exec-panel-heading">
            <div>
              <span className="exec-eyebrow">RECIPIENT MANAGEMENT</span>
              <h3>Select Your Audience</h3>
            </div>
            <Users size={21} />
          </div>

          <div className="exec-audience-options">
            {[
              {
                id: "all",
                title: "All Members",
                description: "Every registered BIOVERSE account.",
                icon: Users,
              },
              {
                id: "selected",
                title: "Selected Members",
                description: "Choose specific members.",
                icon: ShieldCheck,
              },
              {
                id: "department",
                title: "By Department",
                description: "Target a particular department.",
                icon: Building2,
              },
              {
                id: "academic_level",
                title: "By Academic Level",
                description: "Target a particular academic level.",
                icon: GraduationCap,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  key={item.id}
                  className={`exec-audience-card ${
                    audience === item.id ? "active" : ""
                  }`}
                  onClick={() => setAudience(item.id)}
                >
                  <Icon size={21} />
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </button>
              );
            })}
          </div>

          {audience === "department" && (
            <>
              <label className="exec-field-label">Choose department</label>

              <select
                className="exec-select"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                <option value="">Select department</option>
                {departments.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </>
          )}

          {audience === "academic_level" && (
            <>
              <label className="exec-field-label">Choose academic level</label>

              <select
                className="exec-select"
                value={academicLevel}
                onChange={(e) => setAcademicLevel(e.target.value)}
              >
                <option value="">Select academic level</option>
                {levels.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </>
          )}

          {audience === "selected" && (
            <div className="exec-recipient-picker">
              <label className="exec-field-label">
                Search members ({selectedUsers.length} selected)
              </label>

              <input
                className="exec-select"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email or department..."
              />

              <div className="exec-recipient-list">
                {filteredUsers.map((user) => (
                  <label
                    key={user.user_id}
                    className="exec-recipient-item"
                  >
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.user_id)}
                      onChange={() => toggleUser(user.user_id)}
                    />

                    <span>
                      <strong>{user.full_name || "Unnamed member"}</strong>
                      <small>{user.email}</small>
                    </span>
                  </label>
                ))}

                {!filteredUsers.length && (
                  <p className="exec-muted">No matching members found.</p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="exec-broadcast-submit">
          <div>
            <strong>Ready to distribute?</strong>
            <span>
              The system will create in-app notifications for the selected
              audience.
            </span>
          </div>

          <button
            className="exec-primary-button"
            type="submit"
            disabled={sending}
          >
            <Send size={16} />
            {sending ? "Sending..." : "Send Broadcast"}
          </button>
        </div>
      </form>
    </div>
  );
}