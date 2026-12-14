import React, { useCallback, useEffect, useState } from "react";
import {
  Mail, Phone, Send, MessageSquare,
  Clock3, CheckCircle2, RefreshCw
} from "lucide-react";

import { supabase } from "../lib/supabaseClient.js";
import "../styles/contact-admin.css";

const CATEGORIES = [
  "Technical Issue",
  "Account Problem",
  "Academic Support",
  "Report a Problem",
  "Feature Request",
  "Other",
];

const dateLabel = (value) =>
  value
    ? new Date(value).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "";

export default function ContactAdmin() {
  const [requests, setRequests] = useState([]);
  const [selected, setSelected] = useState(null);
  const [replies, setReplies] = useState([]);

  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const loadRequests = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("support_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setRequests(data || []);
      setError("");
    }

    setLoading(false);
  }, []);

  const loadReplies = useCallback(async (requestId) => {
    if (!requestId) return;

    const { data, error } = await supabase
      .from("support_replies")
      .select("*")
      .eq("request_id", requestId)
      .order("created_at", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      setReplies(data || []);
    }
  }, []);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  useEffect(() => {
    if (selected?.id) {
      loadReplies(selected.id);
    }
  }, [selected?.id, loadReplies]);

  const submitRequest = async (event) => {
    event.preventDefault();

    if (!subject.trim() || !message.trim()) return;

    setSending(true);
    setError("");
    setNotice("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Please sign in again.");
      }

      const { data, error } = await supabase
        .from("support_requests")
        .insert({
          user_id: user.id,
          subject: subject.trim(),
          category,
          message: message.trim(),
          status: "Open",
        })
        .select("*")
        .single();

      if (error) throw error;

      setRequests((current) => [data, ...current]);
      setSelected(data);
      setSubject("");
      setMessage("");
      setCategory(CATEGORIES[0]);

      setNotice(
        "Your message has been delivered to BIOVERSE Administration."
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const sendFollowUp = async (event) => {
    event.preventDefault();

    if (!selected || !reply.trim()) return;

    setSending(true);
    setError("");

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { error } = await supabase
        .from("support_replies")
        .insert({
          request_id: selected.id,
          sender_id: user.id,
          sender_role: "user",
          message: reply.trim(),
        });

      if (error) throw error;

      setReply("");
      await loadReplies(selected.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="ca-wrap">

      <header className="ca-hero">
        <div>
          <span className="ca-kicker">
            BIOVERSE SUPPORT DESK
          </span>

          <h2>Contact Admin</h2>

          <p>
            Get direct assistance from the BIOVERSE
            administration team.
          </p>
        </div>
      </header>

      <div className="ca-contact-strip">

        <a href="tel:07068185412">
          <Phone size={19} />
          <span>
            <small>Call Administrator</small>
            <strong>07068185412</strong>
          </span>
        </a>

        <a href="mailto:shuaibadeshina6@gmail.com">
          <Mail size={19} />
          <span>
            <small>Email Administrator</small>
            <strong>
              shuaibadeshina6@gmail.com
            </strong>
          </span>
        </a>

      </div>

      <div className="ca-grid">

        <form
          className="ca-card ca-form"
          onSubmit={submitRequest}
        >
          <h3>Send a Support Request</h3>

          <label>
            Subject

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="What do you need help with?"
              required
            />
          </label>

          <label>
            Category

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label>
            Message

            <textarea
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Explain your request..."
              required
            />
          </label>

          <button
            className="ca-submit"
            disabled={sending}
          >
            <Send size={17} />
            {sending ? "Sending..." : "Submit Request"}
          </button>
        </form>

        <div className="ca-card">

          <div className="ca-card-heading">
            <h3>My Support Requests</h3>

            <button
              type="button"
              onClick={loadRequests}
              className="ca-refresh"
            >
              <RefreshCw size={16} />
            </button>
          </div>

          {loading ? (
            <p>Loading requests...</p>
          ) : requests.length ? (
            requests.map((item) => (
              <button
                type="button"
                key={item.id}
                className={
                  selected?.id === item.id
                    ? "ca-request active"
                    : "ca-request"
                }
                onClick={() => setSelected(item)}
              >
                <span>
                  <strong>{item.subject}</strong>
                  <small>
                    {item.category} · {dateLabel(item.created_at)}
                  </small>
                </span>

                <span className="ca-status">
                  {item.status || "Open"}
                </span>
              </button>
            ))
          ) : (
            <p>No support requests yet.</p>
          )}

        </div>

      </div>

      {selected && (
        <div className="ca-card ca-thread">

          <h3>{selected.subject}</h3>

          <article className="ca-message ca-user-message">
            <small>Your original message</small>
            <p>{selected.message}</p>
          </article>

          {selected.response && (
            <article className="ca-message ca-admin-message">
              <small>Latest Administrator Response</small>
              <p>{selected.response}</p>
            </article>
          )}

          {replies.map((item) => (
            <article
              key={item.id}
              className={
                item.sender_role === "admin"
                  ? "ca-message ca-admin-message"
                  : "ca-message ca-user-message"
              }
            >
              <small>
                {item.sender_role === "admin"
                  ? "BIOVERSE Admin"
                  : "You"}{" "}
                · {dateLabel(item.created_at)}
              </small>

              <p>{item.message}</p>
            </article>
          ))}

          {selected.status !== "Resolved" && (
            <form
              className="ca-followup"
              onSubmit={sendFollowUp}
            >
              <textarea
                rows={3}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Send a follow-up message..."
                required
              />

              <button
                className="ca-submit"
                disabled={sending}
              >
                <Send size={16} />
                Send Reply
              </button>
            </form>
          )}

          {selected.status === "Resolved" && (
            <p className="ca-resolved">
              <CheckCircle2 size={17} />
              This request has been resolved.
            </p>
          )}

        </div>
      )}

      {notice && <p className="ca-notice">{notice}</p>}
      {error && <p className="ca-error">{error}</p>}

      <p className="ca-privacy-note">
        <Clock3 size={15} />
        Support conversations are private between
        the requesting member and authorised administrators.
      </p>

    </section>
  );
}