import React, { useEffect, useRef, useState } from "react";

import {
  UserRound,
  Camera,
  Pencil,
  Share2,
  FileText,
  Bookmark,
  History,
  FolderOpen,
  Eye,
  Download,
  Sparkles,
  Award,
  ShieldCheck,
  RefreshCw,
  X,
  Check,
  Mail,
  Building2,
  ExternalLink,
  ImagePlus,
} from "lucide-react";

import {
  getProfileOverview,
  uploadProfileAvatar,
  removeProfileAvatar,
  updateProfileDetails,
} from "../services/profileService";

import {
  getScientificResourceFileUrl,
} from "../services/scientificLibraryService";

import {
  getAchievementOverview,
} from "../services/achievementService";

import "./profileCentre.css";

// ============================================
// PROFILE TABS
// ============================================

const TABS = [
  { id: "shared", label: "My Shared PDFs", icon: FileText },
  { id: "saved", label: "Saved Collections", icon: FolderOpen },
  { id: "activity", label: "Activity History", icon: History },
  { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
];

// ============================================
// HELPERS
// ============================================

function initials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase() || "B";
}

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

// ============================================
// PROFILE AVATAR
// ============================================

function ProfileAvatar({ src, name }) {
  return (
    <div className="pc-avatar">
      {src ? (
        <img src={src} alt={`${name} profile`} />
      ) : (
        <span>{initials(name)}</span>
      )}
    </div>
  );
}

// ============================================
// RESOURCE CARD
// ============================================

function ResourceCard({ resource, onOpen }) {
  return (
    <article className="pc-resource-card">

      <div className="pc-resource-icon">
        <FileText size={23} />
      </div>

      <div className="pc-resource-body">

        <h3>
          {resource.title ||
            resource.file_name ||
            "Untitled scientific resource"}
        </h3>

        <p>
          {resource.description ||
            resource.authors ||
            "Community scientific resource"}
        </p>

        <div className="pc-resource-meta">

          <span>
            {resource.discipline || "Life Sciences"}
          </span>

          <span>
            Shared {formatDate(resource.created_at)}
          </span>

          {Number(resource.view_count) > 0 && (
            <span>
              <Eye size={13} />
              {Number(resource.view_count).toLocaleString()} views
            </span>
          )}

        </div>

        <div className="pc-resource-actions">

          <button
            type="button"
            onClick={() => onOpen(resource)}
          >
            <Download size={15} />
            Open PDF
          </button>

        </div>

      </div>

    </article>
  );
}

// ============================================
// MAIN PROFILE CENTRE
// ============================================

export default function ProfileCentre() {

  const fileInput = useRef(null);

  const [data, setData] = useState(null);

  const [achievements, setAchievements] = useState([]);

  const [activeTab, setActiveTab] = useState("shared");

  const [loading, setLoading] = useState(true);

  const [savingPhoto, setSavingPhoto] = useState(false);

  const [editing, setEditing] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const [preview, setPreview] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    professionalTitle: "",
    institution: "",
    bio: "",
  });

  // ==========================================
  // LOAD PROFILE DATA
  // ==========================================

  async function loadProfile() {

    setLoading(true);
    setError("");

    try {

      const [
        profileData,
        achievementData,
      ] = await Promise.all([

        getProfileOverview(),

        getAchievementOverview().catch(() => null),

      ]);

      setData(profileData);

      setAchievements(
        (achievementData?.achievements || [])
          .filter((item) => item.earned)
          .slice(0, 6)
      );

      setForm({
        fullName: profileData.profile.fullName || "",
        professionalTitle:
          profileData.profile.professionalTitle || "",
        institution:
          profileData.profile.institution || "",
        bio: profileData.profile.bio || "",
      });

    } catch (err) {

      setError(
        err.message || "Unable to load your profile."
      );

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  // ==========================================
  // PROFILE PHOTO UPLOAD
  // ==========================================

  async function handlePhotoChange(event) {

    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    if (
      ![
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif",
      ].includes(file.type)
    ) {
      setError("Choose a JPG, PNG, WEBP or GIF image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Your profile picture must be 5 MB or smaller.");
      return;
    }

    setPreview(URL.createObjectURL(file));

    setSavingPhoto(true);
    setError("");
    setMessage("");

    try {

      await uploadProfileAvatar(file);

      setMessage("Your profile picture has been updated.");

      await loadProfile();

    } catch (err) {

      setError(
        err.message || "Unable to upload your profile picture."
      );

    } finally {

      setSavingPhoto(false);
      setPreview("");

    }
  }

  // ==========================================
  // REMOVE PROFILE PHOTO
  // ==========================================

  async function handleRemovePhoto() {

    if (
      !window.confirm(
        "Remove your current profile picture?"
      )
    ) {
      return;
    }

    setSavingPhoto(true);
    setError("");

    try {

      await removeProfileAvatar();

      setMessage("Profile picture removed.");

      await loadProfile();

    } catch (err) {

      setError(
        err.message || "Unable to remove your profile picture."
      );

    } finally {

      setSavingPhoto(false);

    }
  }

  // ==========================================
  // SAVE PROFILE DETAILS
  // ==========================================

  async function handleSaveProfile(event) {

    event.preventDefault();

    setError("");
    setMessage("");

    try {

      await updateProfileDetails(form);

      setEditing(false);

      setMessage("Your profile details have been saved.");

      await loadProfile();

    } catch (err) {

      setError(
        err.message || "Unable to save profile details."
      );

    }
  }

  // ==========================================
  // OPEN SCIENTIFIC RESOURCE
  // ==========================================

  async function handleOpenResource(resource) {

    try {

      const url =
        await getScientificResourceFileUrl(resource);

      if (!url) {
        throw new Error(
          "This resource has no accessible PDF file."
        );
      }

      window.open(
        url,
        "_blank",
        "noopener,noreferrer"
      );

    } catch (err) {

      setError(
        err.message || "Unable to open this resource."
      );

    }
  }

  // ==========================================
  // SHARE PROFILE
  // ==========================================

  async function handleShare() {

    const url = window.location.href;

    try {

      if (navigator.share) {

        await navigator.share({
          title: "BIOVERSE Profile",
          text: "View my BIOVERSE scientific profile.",
          url,
        });

      } else {

        await navigator.clipboard.writeText(url);

        setMessage(
          "Page address copied. Public profile sharing will be enabled in a later phase."
        );

      }

    } catch (err) {

      if (err.name !== "AbortError") {
        setError("Unable to share this page.");
      }

    }
  }

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (loading) {

    return (
      <div className="pc-state">

        <RefreshCw className="pc-spin" size={28} />

        <h2>Loading your profile</h2>

        <p>
          Gathering your BIOVERSE contributions...
        </p>

      </div>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (error && !data) {

    return (
      <div className="pc-state pc-error">

        <h2>Profile unavailable</h2>

        <p>{error}</p>

        <button onClick={loadProfile}>
          Try again
        </button>

      </div>
    );
  }

  const profile = data.profile;

  const publications = data.publications || [];

  const bookmarks = data.bookmarks || [];

  const visibleResources =
    activeTab === "saved" ||
    activeTab === "bookmarks"
      ? bookmarks
      : publications;

  // ==========================================
  // MAIN INTERFACE
  // ==========================================

  return (

    <div className="pc-page">

      {/* PAGE HEADER */}

      <header className="pc-page-heading">

        <div>

          <span className="pc-eyebrow">
            BIOVERSE SCIENTIFIC KNOWLEDGE
          </span>

          <h1>USER PROFILE</h1>

          <p>
            Your academic identity, scientific contributions
            and learning footprint.
          </p>

        </div>

        <span className="pc-secure-label">
          <ShieldCheck size={16} />
          Personal workspace
        </span>

      </header>

      {/* NOTIFICATIONS */}

      {(message || error) && (

        <div className={`pc-notice ${error ? "pc-notice-error" : ""}`}>

          <span>{error || message}</span>

          <button
            type="button"
            onClick={() => {
              setMessage("");
              setError("");
            }}
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>

        </div>

      )}

      {/* TWO COLUMN LAYOUT */}

      <div className="pc-layout">

        {/* ================================== */}
        {/* LEFT PROFILE COLUMN */}
        {/* ================================== */}

        <aside className="pc-profile-column">

          <section className="pc-identity-card">

            <div className="pc-cover-pattern" />

            {/* PROFILE PICTURE */}

            <div className="pc-avatar-wrap">

              <ProfileAvatar
                src={preview || profile.avatarUrl}
                name={profile.fullName}
              />

              <span className="pc-level-ring">
                <Award size={17} />
              </span>

              <button
                type="button"
                className="pc-camera-button"
                onClick={() => fileInput.current?.click()}
                disabled={savingPhoto}
                aria-label="Upload profile picture"
              >
                {savingPhoto ? (
                  <RefreshCw className="pc-spin" size={16} />
                ) : (
                  <Camera size={17} />
                )}
              </button>

              <input
                ref={fileInput}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                hidden
                onChange={handlePhotoChange}
              />

            </div>

            {/* IDENTITY */}

            <div className="pc-identity-content">

              <span className="pc-role-pill">
                BIOVERSE MEMBER
              </span>

              <h2>{profile.fullName}</h2>

              <p className="pc-professional-title">
                {profile.professionalTitle ||
                  "Life Sciences Learner"}
              </p>

              {profile.institution && (

                <p className="pc-institution">
                  <Building2 size={14} />
                  {profile.institution}
                </p>

              )}

              {profile.bio && (

                <p className="pc-bio">
                  {profile.bio}
                </p>

              )}

              {/* PHOTO ACTIONS */}

              <div className="pc-photo-actions">

                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  disabled={savingPhoto}
                >
                  <ImagePlus size={15} />

                  {profile.avatarUrl
                    ? "Change photo"
                    : "Upload photo"}
                </button>

                {profile.avatarUrl && (

                  <button
                    type="button"
                    className="pc-text-action"
                    onClick={handleRemovePhoto}
                    disabled={savingPhoto}
                  >
                    Remove
                  </button>

                )}

              </div>

              <div className="pc-contact-line">
                <Mail size={14} />
                {profile.email}
              </div>

            </div>

            {/* STATISTICS */}

            <div className="pc-stat-grid">

              <div>
                <strong>
                  {data.statistics.sharedPDFs}
                </strong>
                <span>Shared PDFs</span>
              </div>

              <div>
                <strong>
                  {data.statistics.totalReads.toLocaleString()}
                </strong>
                <span>Reads*</span>
              </div>

              <div>
                <strong>
                  {data.statistics.savedCollections}
                </strong>
                <span>Saved items</span>
              </div>

            </div>

            <p className="pc-stat-note">
              *Read count uses available publication view data.
            </p>

            {/* ACTION BUTTONS */}

            <div className="pc-profile-buttons">

              <button
                type="button"
                className="pc-primary-button"
                onClick={() => setEditing((value) => !value)}
              >
                <Pencil size={15} />
                Edit profile
              </button>

              <button
                type="button"
                className="pc-secondary-button"
                onClick={handleShare}
              >
                <Share2 size={15} />
                Share
              </button>

            </div>

          </section>

          {/* EDIT PROFILE FORM */}

          {editing && (

            <section className="pc-edit-card">

              <div className="pc-section-title">

                <h3>Edit personal details</h3>

                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  aria-label="Close edit form"
                >
                  <X size={17} />
                </button>

              </div>

              <form onSubmit={handleSaveProfile}>

                <label>
                  Full name

                  <input
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        fullName: e.target.value,
                      })
                    }
                    required
                  />
                </label>

                <label>
                  Professional title

                  <input
                    value={form.professionalTitle}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        professionalTitle: e.target.value,
                      })
                    }
                    placeholder="e.g. Microbiology student"
                  />
                </label>

                <label>
                  Institution

                  <input
                    value={form.institution}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        institution: e.target.value,
                      })
                    }
                    placeholder="University or research institute"
                  />
                </label>

                <label>
                  Biography

                  <textarea
                    rows="4"
                    maxLength={500}
                    value={form.bio}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        bio: e.target.value,
                      })
                    }
                    placeholder="Tell the BIOVERSE community about your scientific interests..."
                  />
                </label>

                <button
                  className="pc-primary-button"
                  type="submit"
                >
                  <Check size={15} />
                  Save changes
                </button>

              </form>

            </section>

          )}

          {/* ACADEMIC BADGES */}

          <section className="pc-badges-card">

            <div className="pc-section-title">

              <h3>Academic Badges</h3>

              <Award size={19} />

            </div>

            {achievements.length ? (

              <div className="pc-badge-grid">

                {achievements.map((badge, index) => (

                  <div
                    className="pc-badge-item"
                    key={badge.id || badge.code || index}
                  >

                    <span>
                      <Award size={21} />
                    </span>

                    <strong>{badge.name}</strong>

                  </div>

                ))}

              </div>

            ) : (

              <div className="pc-empty-badges">

                <Sparkles size={20} />

                <p>
                  Your earned academic badges will appear here
                  as you reach milestones.
                </p>

              </div>

            )}

          </section>

        </aside>

        {/* ================================== */}
        {/* RIGHT CONTENT COLUMN */}
        {/* ================================== */}

        <main className="pc-content-column">

          {/* TABS */}

          <nav className="pc-tabs" aria-label="Profile content">

            {TABS.map(({ id, label, icon: Icon }) => (

              <button
                type="button"
                key={id}
                className={activeTab === id ? "active" : ""}
                onClick={() => setActiveTab(id)}
              >

                <Icon size={16} />

                <span>{label}</span>

                {id === "shared" && (
                  <small>{publications.length}</small>
                )}

                {(id === "saved" || id === "bookmarks") && (
                  <small>{bookmarks.length}</small>
                )}

              </button>

            ))}

          </nav>

          {/* CONTENT PANEL */}

          <section className="pc-content-panel">

            <div className="pc-panel-heading">

              <div>

                <span className="pc-eyebrow">
                  YOUR SCIENTIFIC FOOTPRINT
                <h2>
                  {TABS.find(
                    (tab) => tab.id === activeTab
                  )?.label}
                </h2>

                <p>
                  {activeTab === "shared"
                    ? "Scientific resources you have contributed to the BIOVERSE library."
                    : activeTab === "activity"
                    ? "A timeline of your published scientific contributions."
                    : "Resources you have saved to revisit in your learning journey."}
                </p>

              </div>

              <span className="pc-count-pill">
                {activeTab === "shared" ||
                activeTab === "activity"
                  ? publications.length
                  : bookmarks.length}{" "}
                items
              </span>

            </div>

            {/* ACTIVITY HISTORY */}

            {activeTab === "activity" ? (

              publications.length ? (

                <div className="pc-timeline">

                  {publications.map((item) => (

                    <div
                      className="pc-timeline-item"
                      key={item.id}
                    >

                      <span className="pc-timeline-dot" />

                      <div>

                        <time>
                          {formatDate(item.created_at)}
                        </time>

                        <h3>
                          Shared a scientific resource
                        </h3>

                        <p>
                          {item.title ||
                            item.file_name ||
                            "Untitled resource"}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                <div className="pc-empty-state">

                  <History size={28} />

                  <h3>Your activity will appear here</h3>

                  <p>
                    When you share scientific resources,
                    your contribution history will be
                    recorded here.
                  </p>

                </div>

              )

            ) : visibleResources.length ? (

              <div className="pc-resource-list">

                {visibleResources.map((resource) => (

                  <ResourceCard
                    key={resource.id}
                    resource={resource}
                    onOpen={handleOpenResource}
                  />

                ))}

              </div>

            ) : (

              <div className="pc-empty-state">

                {activeTab === "shared" ? (
                  <FileText size={30} />
                ) : (
                  <Bookmark size={30} />
                )}

                <h3>
                  {activeTab === "shared"
                    ? "No shared PDFs yet"
                    : "Your saved resources will appear here"}
                </h3>

                <p>
                  {activeTab === "shared"
                    ? "Your published scientific resources will be displayed here when you contribute to the BIOVERSE Library."
                    : "Save useful scientific resources from the library and they will be collected here."}
                </p>

              </div>

            )}

          </section>

          {/* IMPACT AND MILESTONES */}

          <section className="pc-impact-card">

            <div className="pc-impact-icon">
              <Award size={24} />
            </div>

            <div className="pc-impact-copy">

              <span className="pc-eyebrow">
                IMPACT & MILESTONES SPOTLIGHT
              </span>

              <h2>Your contribution matters.</h2>

              <p>
                Every resource you share helps make scientific
                knowledge more accessible. Your earned
                achievements are reflected in the Academic
                Badges panel.
              </p>

            </div>

            <a
              href="/achievements"
              className="pc-impact-link"
            >
              View milestones
              <ExternalLink size={15} />
            </a>

          </section>

        </main>

      </div>

    </div>

  );
}