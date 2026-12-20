import React, { useCallback, useEffect, useState } from "react";
import ContactAdmin from "./ContactAdmin.jsx";
import {
  UserRound,
  GraduationCap,
  BookOpen,
  Settings,
  Bell,
  Eye,
  EyeOff,
  ShieldCheck,
  Lock,
  Save,
  RefreshCw,
  Check,
  AlertCircle,
  HelpCircle,
  LogOut,
  Building2,
  Globe,
  Palette,
  SlidersHorizontal,
  Accessibility,
  Monitor,
  MessageCircle,
  Mail,
  Camera,
  ChevronRight,
  Database,
} from "lucide-react";

import "./settingsCentre.css";

import {
  getSettingsOverview,
  updateAccountSettings,
  updateAcademicSettings,
  updateLearningPreferences,
  updateSettingsNotifications,
  updateGeneralSettings,
  updatePrivacyPreferences,
  changeAccountPassword,
  signOutAccount,
} from "../services/settingsService";

const DISCIPLINES = [
  "Biochemistry",
  "Microbiology",
  "Botany",
  "Zoology",
  "Biology",
  "Anatomy",
  "Physiology",
  "Genetics",
  "Molecular Biology",
  "Cell Biology",
  "Ecology",
  "Evolutionary Biology",
  "Neuroscience",
  "Immunology",
  "Parasitology",
  "Virology",
  "Mycology",
  "Biotechnology",
  "Pharmacology",
  "Biomedical Science",
  "Marine Biology",
  "Environmental Biology",
  "Bioinformatics",
];

const ACADEMIC_LEVELS = [
  "100L",
  "200L",
  "300L",
  "400L",
  "500L",
  "600L",
  "700L",
  "Masters",
  "PhD",
  "Research",
];

const NOTIFICATION_CATEGORIES = [
  {
    id: "learning",
    label: "Learning Updates",
    description: "Course, lesson and learning progress updates.",
  },
  {
    id: "assessments",
    label: "Assessments",
    description: "Examinations, quizzes and assessment results.",
  },
  {
    id: "achievements",
    label: "Achievements",
    description: "Badges, certificates and milestones.",
  },
  {
    id: "community",
    label: "Community",
    description: "Community activity and connections.",
  },
  {
    id: "research",
    label: "Research",
    description: "Research updates and collaboration activity.",
  },
  {
    id: "system",
    label: "System Updates",
    description: "Important BIOVERSE announcements.",
  },
];

const DEFAULT_SETTINGS = {
  account: {
    fullName: "",
    username: "",
    email: "",
    bio: "",
    professionalTitle: "",
  },
  academic: {
    institution: "",
    faculty: "",
    department: "",
    programme: "",
    academicLevel: "100L",
    specialisation: "",
    researchInterests: "",
  },
  learningPreferences: {
    fontSize: "medium",
    readingLayout: "comfortable",
    preferredLevel: "100L",
    preferredDisciplines: [],
    preferredContent: "all",
    accessibility: {
      reduceMotion: false,
      highContrast: false,
    },
  },
  generalSettings: {
    theme: "system",
    language: "en",
    timezone: "Africa/Lagos",
    date_format: "DD/MM/YYYY",
    reduced_motion: false,
    email_visibility: false,
    profile_visibility: true,
  },
  notificationPreferences: {
    in_app_enabled: true,
    push_enabled: false,
    email_enabled: true,
    email_digest: "weekly",
    category_preferences: {},
  },
  privacyPreferences: {
    profile_discoverability: true,
    show_academic_affiliation: true,
    show_achievements: true,
    allow_direct_messages: true,
    allow_connection_requests: true,
    allow_activity_tracking: true,
    allow_ai_personalization: true,
    allow_research_contributions: false,
    data_collection_consent: false,
  },
  accountCreatedAt: null,
  emailConfirmedAt: null,
};

function FormField({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
  required = false,
  disabled = false,
}) {
  return (
    <label className="sc-field">
      <span>{label}</span>
      <input
        type={type}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options = [],
}) {
  return (
    <label className="sc-field">
      <span>{label}</span>
      <select
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="sc-toggle-row">
      <div className="sc-toggle-copy">
        <strong>{label}</strong>
        {description && <p>{description}</p>}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        className={`sc-switch ${checked ? "active" : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span />
      </button>
    </div>
  );
}

function SectionButton({
  id,
  label,
  description,
  icon: Icon,
  active,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`sc-nav-item ${active ? "active" : ""}`}
      onClick={() => onClick(id)}
    >
      <Icon size={19} />
      <span>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <ChevronRight size={16} />
    </button>
  );
}

export default function SettingsCentre() {
  const [activeSection, setActiveSection] = useState("account");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getSettingsOverview();

      if (result) {
        setSettings((previous) => ({
          ...DEFAULT_SETTINGS,
          ...previous,
          ...result,
          account: {
            ...DEFAULT_SETTINGS.account,
            ...result.account,
          },
          academic: {
            ...DEFAULT_SETTINGS.academic,
            ...result.academic,
          },
          learningPreferences: {
            ...DEFAULT_SETTINGS.learningPreferences,
            ...result.learningPreferences,
            accessibility: {
              ...DEFAULT_SETTINGS.learningPreferences.accessibility,
              ...result.learningPreferences?.accessibility,
            },
            preferredDisciplines:
              result.learningPreferences?.preferredDisciplines ?? [],
          },
          generalSettings: {
            ...DEFAULT_SETTINGS.generalSettings,
            ...result.generalSettings,
          },
          notificationPreferences: {
            ...DEFAULT_SETTINGS.notificationPreferences,
            ...result.notificationPreferences,
          },
          privacyPreferences: {
            ...DEFAULT_SETTINGS.privacyPreferences,
            ...result.privacyPreferences,
          },
        }));
      }
    } catch (err) {
      console.error("Settings loading error:", err);
      setError(err.message || "Unable to load your settings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const updateLocal = (section, field, value) => {
    setSettings((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [field]: value,
      },
    }));
    setMessage("");
  };

  const updateNestedLocal = (section, parent, field, value) => {
    setSettings((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [parent]: {
          ...previous[section][parent],
          [field]: value,
        },
      },
    }));
    setMessage("");
  };

  const saveSettings = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      switch (activeSection) {
        case "account":
          await updateAccountSettings(settings.account);
          break;

        case "academic":
          await updateAcademicSettings(settings.academic);
          break;

        case "learning":
          await updateLearningPreferences(
            settings.learningPreferences
          );
          break;

        case "general":
          await updateGeneralSettings(settings.generalSettings);
          break;

        case "notifications":
          await updateSettingsNotifications(
            settings.notificationPreferences
          );
          break;

        case "privacy":
          await updatePrivacyPreferences(
            settings.privacyPreferences
          );
          break;

        default:
          throw new Error("This section cannot be saved here.");
      }

      setMessage("Your settings have been saved successfully.");
    } catch (err) {
      console.error("Settings save error:", err);
      setError(err.message || "Unable to save your settings.");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Your password must contain at least eight characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setSaving(true);

    try {
      await changeAccountPassword(password);
      setPassword("");
      setConfirmPassword("");
      setMessage("Your password has been updated.");
    } catch (err) {
      setError(err.message || "Password update failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutAccount();
    } catch (err) {
      setError(err.message || "Unable to sign out.");
    }
  };
  const sections = [
    {
      id: "account",
      label: "Account",
      description: "Personal information",
      icon: UserRound,
    },
    {
      id: "academic",
      label: "Academic Profile",
      description: "Education and research",
      icon: GraduationCap,
    },
    {
      id: "learning",
      label: "Learning Preferences",
      description: "Your learning experience",
      icon: BookOpen,
    },
    {
      id: "general",
      label: "General Settings",
      description: "Appearance and language",
      icon: Settings,
    },
    {
      id: "notifications",
      label: "Notifications",
      description: "Communication preferences",
      icon: Bell,
    },
    {
      id: "privacy",
      label: "Privacy Controls",
      description: "Information and visibility",
      icon: Eye,
    },
    {
      id: "security",
      label: "Security",
      description: "Password and account access",
      icon: ShieldCheck,
    },
    {
      id: "support",
      label: "Support",
      description: "Help and account assistance",
      icon: HelpCircle,
    },
  ];

  if (loading) {
    return (
      <div className="settings-centre sc-loading">
        <RefreshCw className="sc-spin" size={28} />
        <p>Loading your settings...</p>
      </div>
    );
  }

  return (
    <div className="settings-centre">
      <header className="sc-header">
        <div>
          <span className="sc-eyebrow">PERSONALISATION</span>
          <h1>Settings Centre</h1>
          <p>
            Manage your BIOVERSE account, learning experience
            and preferences.
          </p>
        </div>

        <button
          type="button"
          className="sc-refresh-button"
          onClick={loadSettings}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </header>

      {message && (
        <div className="sc-alert sc-success">
          <Check size={18} />
          {message}
        </div>
      )}

      {error && (
        <div className="sc-alert sc-error">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <div className="sc-layout">
        <aside className="sc-sidebar">
          <div className="sc-sidebar-heading">
            <h3>Preferences</h3>
            <span>Manage your account</span>
          </div>

          <nav className="sc-navigation">
            {sections.map((section) => (
              <SectionButton
                key={section.id}
                {...section}
                active={activeSection === section.id}
                onClick={setActiveSection}
              />
            ))}
          </nav>

          <div className="sc-sidebar-bottom">
            <ShieldCheck size={19} />
            <div>
              <strong>Your account matters</strong>
              <p>
                Keep your information accurate and your
                preferences up to date.
              </p>
            </div>
          </div>
        </aside>

        <main className="sc-content">
          {activeSection === "account" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <UserRound size={21} />
                <div>
                  <h3>Account Information</h3>
                  <p>
                    Manage the personal information associated
                    with your BIOVERSE account.
                  </p>
                </div>
              </div>

              <div className="sc-profile-overview">
                <div className="sc-avatar-placeholder">
                  <UserRound size={32} />
                </div>
                <div>
                  <h3>
                    {settings.account.fullName || "BIOVERSE Member"}
                  </h3>
                  <p>
                    {settings.account.email || "Account email"}
                  </p>
                  <small>
                    Your profile information helps identify
                    you across BIOVERSE.
                  </small>
                </div>
              </div>

              <div className="sc-subheading">
                <h3>Personal Details</h3>
                <p>Update your basic account information.</p>
              </div>

              <div className="sc-form-grid">
                <FormField
                  label="Full Name"
                  value={settings.account.fullName}
                  onChange={(value) =>
                    updateLocal("account", "fullName", value)
                  }
                  placeholder="Enter your full name"
                  required
                />

                <FormField
                  label="Username"
                  value={settings.account.username}
                  onChange={(value) =>
                    updateLocal("account", "username", value)
                  }
                  placeholder="Choose a username"
                />

                <FormField
                  label="Email Address"
                  value={settings.account.email}
                  onChange={() => {}}
                  disabled
                />

                <FormField
                  label="Professional Title"
                  value={settings.account.professionalTitle}
                  onChange={(value) =>
                    updateLocal(
                      "account",
                      "professionalTitle",
                      value
                    )
                  }
                  placeholder="e.g. Biology Student"
                />
              </div>

              <label className="sc-field">
                <span>About Me</span>
                <textarea
                  value={settings.account.bio}
                  onChange={(event) =>
                    updateLocal("account", "bio", event.target.value)
                  }
                  placeholder="Tell the BIOVERSE community about yourself..."
                  rows={5}
                />
              </label>

              <div className="sc-information">
                <ShieldCheck size={18} />
                <span>
                  Your email address is managed through your
                  authentication account. Contact support if
                  you need to change it.
                </span>
              </div>
            </div>
          )}

          {activeSection === "academic" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <GraduationCap size={21} />
                <div>
                  <h3>Academic Profile</h3>
                  <p>
                    Tell BIOVERSE about your educational
                    background and scientific interests.
                  </p>
                </div>
              </div>

              <div className="sc-subheading">
                <h3>Institutional Information</h3>
                <p>
                  Add your institution and academic affiliation.
                </p>
              </div>

              <div className="sc-form-grid">
                <FormField
                  label="Institution"
                  value={settings.academic.institution}
                  onChange={(value) =>
                    updateLocal("academic", "institution", value)
                  }
                  placeholder="University or institution"
                />

                <FormField
                  label="Faculty"
                  value={settings.academic.faculty}
                  onChange={(value) =>
                    updateLocal("academic", "faculty", value)
                  }
                  placeholder="Faculty or school"
                />

                <FormField
                  label="Department"
                  value={settings.academic.department}
                  onChange={(value) =>
                    updateLocal("academic", "department", value)
                  }
                  placeholder="Your department"
                />

                <FormField
                  label="Programme"
                  value={settings.academic.programme}
                  onChange={(value) =>
                    updateLocal("academic", "programme", value)
                  }
                  placeholder="e.g. B.Sc. Microbiology"
                />

                <SelectField
                  label="Academic Level"
                  value={settings.academic.academicLevel}
                  onChange={(value) =>
                    updateLocal("academic", "academicLevel", value)
                  }
                  options={ACADEMIC_LEVELS}
                />

                <FormField
                  label="Specialisation"
                  value={settings.academic.specialisation}
                  onChange={(value) =>
                    updateLocal(
                      "academic",
                      "specialisation",
                      value
                    )
                  }
                  placeholder="Your area of specialisation"
                />
              </div>

              <div className="sc-subheading">
                <h3>Research Interests</h3>
                <p>
                  Identify the scientific areas you are
                  interested in exploring.
                </p>
              </div>

              <label className="sc-field">
                <span>Research Interests</span>
                <textarea
                  value={settings.academic.researchInterests}
                  onChange={(event) =>
                    updateLocal(
                      "academic",
                      "researchInterests",
                      event.target.value
                    )
                  }
                  placeholder="Describe your scientific and research interests..."
                  rows={5}
                />
              </label>
            </div>
          )}

          {activeSection === "learning" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <BookOpen size={21} />
                <div>
                  <h3>Learning Preferences</h3>
                  <p>
                    Customise how you study and explore
                    scientific content.
                  </p>
                </div>
              </div>

              <div className="sc-subheading">
                <h3>Reading Experience</h3>
                <p>Adjust your preferred reading presentation.</p>
              </div>

              <div className="sc-form-grid">
                <SelectField
                  label="Font Size"
                  value={settings.learningPreferences.fontSize}
                  onChange={(value) =>
                    updateLocal(
                      "learningPreferences",
                      "fontSize",
                      value
                    )
                  }
                  options={["small", "medium", "large"]}
                />

                <SelectField
                  label="Reading Layout"
                  value={settings.learningPreferences.readingLayout}
                  onChange={(value) =>
                    updateLocal(
                      "learningPreferences",
                      "readingLayout",
                      value
                    )
                  }
                  options={[
                    "comfortable",
                    "compact",
                    "spacious",
                  ]}
                />

                <SelectField
                  label="Preferred Academic Level"
                  value={settings.learningPreferences.preferredLevel}
                  onChange={(value) =>
                    updateLocal(
                      "learningPreferences",
                      "preferredLevel",
                      value
                    )
                  }
                  options={ACADEMIC_LEVELS}
                />

                <SelectField
                  label="Preferred Content Format"
                  value={settings.learningPreferences.preferredContent}
                  onChange={(value) =>
                    updateLocal(
                      "learningPreferences",
                      "preferredContent",
                      value
                    )
                  }
                  options={[
                    "all",
                    "text",
                    "video",
                    "interactive",
                    "practical",
                  ]}
                />
              </div>

              <div className="sc-subheading">
                <h3>Preferred Disciplines</h3>
                <p>
                  Select the scientific disciplines you
                  want BIOVERSE to prioritise.
                </p>
              </div>

              <div className="sc-discipline-grid">
                {DISCIPLINES.map((discipline) => {
                  const selected =
                    settings.learningPreferences.preferredDisciplines
                      .includes(discipline);

                  return (
                    <button
                      type="button"
                      key={discipline}
                      className={`sc-discipline-option ${
                        selected ? "active" : ""
                      }`}
                      onClick={() => {
                        const current =
                          settings.learningPreferences
                            .preferredDisciplines;

                        const updated = selected
                          ? current.filter(
                              (item) => item !== discipline
                            )
                          : [...current, discipline];

                        updateLocal(
                          "learningPreferences",
                          "preferredDisciplines",
                          updated
                        );
                      }}
                    >
                      {selected && <Check size={16} />}
                      {discipline}
                    </button>
                  );
                })}
              </div>

              <div className="sc-subheading">
                <h3>Accessibility</h3>
                <p>
                  Adjust visual and motion preferences.
                </p>
              </div>

              <Toggle
                label="Reduce Motion"
                description="Prefer reduced animations and transitions."
                checked={
                  settings.learningPreferences.accessibility
                    .reduceMotion
                }
                onChange={(value) =>
                  updateNestedLocal(
                    "learningPreferences",
                    "accessibility",
                    "reduceMotion",
                    value
                  )
                }
              />

              <Toggle
                label="High Contrast"
                description="Prefer stronger visual contrast."
                checked={
                  settings.learningPreferences.accessibility
                    .highContrast
                }
                onChange={(value) =>
                  updateNestedLocal(
                    "learningPreferences",
                    "accessibility",
                    "highContrast",
                    value
                  )
                }
              />
            </div>
          )}
          {activeSection === "general" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <SlidersHorizontal size={21} />
                <div>
                  <h3>General Settings</h3>
                  <p>
                    Configure the appearance and general
                    behaviour of BIOVERSE.
                  </p>
                </div>
              </div>

              <div className="sc-subheading">
                <h3>Appearance</h3>
                <p>Choose how BIOVERSE looks on your device.</p>
              </div>

              <SelectField
                label="Application Theme"
                value={settings.generalSettings.theme}
                onChange={(value) =>
                  updateLocal("generalSettings", "theme", value)
                }
                options={["system", "light", "dark"]}
              />

              <div className="sc-subheading">
                <h3>Regional Preferences</h3>
                <p>
                  Set your preferred language, timezone and
                  date presentation.
                </p>
              </div>

              <div className="sc-form-grid">
                <SelectField
                  label="Language"
                  value={settings.generalSettings.language}
                  onChange={(value) =>
                    updateLocal("generalSettings", "language", value)
                  }
                  options={["en", "fr", "es", "ar"]}
                />

                <FormField
                  label="Timezone"
                  value={settings.generalSettings.timezone}
                  onChange={(value) =>
                    updateLocal("generalSettings", "timezone", value)
                  }
                  placeholder="e.g. Africa/Lagos"
                />

                <SelectField
                  label="Date Format"
                  value={settings.generalSettings.date_format}
                  onChange={(value) =>
                    updateLocal(
                      "generalSettings",
                      "date_format",
                      value
                    )
                  }
                  options={[
                    "DD/MM/YYYY",
                    "MM/DD/YYYY",
                    "YYYY-MM-DD",
                  ]}
                />
              </div>

              <div className="sc-subheading">
                <h3>Display Behaviour</h3>
                <p>
                  Control accessibility and profile display
                  defaults.
                </p>
              </div>

              <Toggle
                label="Reduce Motion"
                description="Reduce animations throughout the platform."
                checked={settings.generalSettings.reduced_motion}
                onChange={(value) =>
                  updateLocal(
                    "generalSettings",
                    "reduced_motion",
                    value
                  )
                }
              />

              <Toggle
                label="Show Email on Profile"
                description="Allow your email address to appear on your profile."
                checked={settings.generalSettings.email_visibility}
                onChange={(value) =>
                  updateLocal(
                    "generalSettings",
                    "email_visibility",
                    value
                  )
                }
              />

              <Toggle
                label="Public Profile"
                description="Allow other users to view your BIOVERSE profile."
                checked={settings.generalSettings.profile_visibility}
                onChange={(value) =>
                  updateLocal(
                    "generalSettings",
                    "profile_visibility",
                    value
                  )
                }
              />
            </div>
          )}

          {activeSection === "notifications" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <Bell size={21} />
                <div>
                  <h3>Notification Preferences</h3>
                  <p>
                    Choose how BIOVERSE communicates
                    with you.
                  </p>
                </div>
              </div>

              <Toggle
                label="In-app Notifications"
                description="Receive updates inside BIOVERSE."
                checked={
                  settings.notificationPreferences.in_app_enabled
                }
                onChange={(value) =>
                  updateLocal(
                    "notificationPreferences",
                    "in_app_enabled",
                    value
                  )
                }
              />

              <Toggle
                label="Push Notifications"
                description="Save your preference for future device notification support."
                checked={
                  settings.notificationPreferences.push_enabled
                }
                onChange={(value) =>
                  updateLocal(
                    "notificationPreferences",
                    "push_enabled",
                    value
                  )
                }
              />

              <Toggle
                label="Email Notifications"
                description="Choose whether to receive email updates."
                checked={
                  settings.notificationPreferences.email_enabled
                }
                onChange={(value) =>
                  updateLocal(
                    "notificationPreferences",
                    "email_enabled",
                    value
                  )
                }
              />

              <div className="sc-field">
                <span>Email Digest Frequency</span>
                <select
                  value={
                    settings.notificationPreferences.email_digest
                  }
                  onChange={(event) =>
                    updateLocal(
                      "notificationPreferences",
                      "email_digest",
                      event.target.value
                    )
                  }
                >
                  <option value="never">Never</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>

              <div className="sc-subheading">
                <h3>Notification Categories</h3>
                <p>
                  Control which categories of updates
                  you want to receive.
                </p>
              </div>

              {NOTIFICATION_CATEGORIES.map((category) => (
                <Toggle
                  key={category.id}
                  label={category.label}
                  description={category.description}
                  checked={
                    settings.notificationPreferences
                      .category_preferences?.[category.id] ?? true
                  }
                  onChange={(value) =>
                    updateNestedLocal(
                      "notificationPreferences",
                      "category_preferences",
                      category.id,
                      value
                    )
                  }
                />
              ))}
            </div>
          )}

          {activeSection === "privacy" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <Eye size={21} />
                <div>
                  <h3>Privacy Controls</h3>
                  <p>
                    Decide how your information and activity
                    are shared across BIOVERSE.
                  </p>
                </div>
              </div>

              <div className="sc-subheading">
                <h3>Profile Visibility</h3>
                <p>
                  Control what other BIOVERSE users can
                  discover about you.
                </p>
              </div>

              <Toggle
                label="Profile Discoverability"
                description="Allow other users to discover your profile."
                checked={
                  settings.privacyPreferences.profile_discoverability
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "profile_discoverability",
                    value
                  )
                }
              />

              <Toggle
                label="Show Academic Affiliation"
                description="Allow others to see your institution and academic background."
                checked={
                  settings.privacyPreferences.show_academic_affiliation
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "show_academic_affiliation",
                    value
                  )
                }
              />

              <Toggle
                label="Show Achievements"
                description="Display your achievements, badges and certificates."
                checked={
                  settings.privacyPreferences.show_achievements
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "show_achievements",
                    value
                  )
                }
              />

              <div className="sc-subheading">
                <h3>Community Interactions</h3>
                <p>
                  Manage how other members interact with you.
                </p>
              </div>

              <Toggle
                label="Direct Messages"
                description="Allow other users to send you direct messages."
                checked={
                  settings.privacyPreferences.allow_direct_messages
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "allow_direct_messages",
                    value
                  )
                }
              />

              <Toggle
                label="Connection Requests"
                description="Allow other users to send connection requests."
                checked={
                  settings.privacyPreferences.allow_connection_requests
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "allow_connection_requests",
                    value
                  )
                }
              />

              <div className="sc-subheading">
                <h3>Data & Personalisation</h3>
                <p>
                  Control how your activity and preferences
                  support BIOVERSE services.
                </p>
              </div>

              <Toggle
                label="Activity Tracking"
                description="Allow BIOVERSE to record your learning activity for progress tracking."
                checked={
                  settings.privacyPreferences.allow_activity_tracking
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "allow_activity_tracking",
                    value
                  )
                }
              />

              <Toggle
                label="AI Personalisation"
                description="Allow BIOVERSE AI to use your learning preferences to personalise assistance."
                checked={
                  settings.privacyPreferences.allow_ai_personalization
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "allow_ai_personalization",
                    value
                  )
                }
              />

              <Toggle
                label="Research Contributions"
                description="Allow your eligible research contributions to be used in BIOVERSE research activities."
                checked={
                  settings.privacyPreferences.allow_research_contributions
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "allow_research_contributions",
                    value
                  )
                }
              />

              <Toggle
                label="Data Collection Consent"
                description="Consent to the data collection described in BIOVERSE's applicable privacy policy."
                checked={
                  settings.privacyPreferences.data_collection_consent
                }
                onChange={(value) =>
                  updateLocal(
                    "privacyPreferences",
                    "data_collection_consent",
                    value
                  )
                }
              />

              <div className="sc-information">
                <ShieldCheck size={18} />
                <span>
                  Your privacy choices should be respected
                  throughout the platform. Some settings may
                  affect the availability of certain features.
                </span>
              </div>
            </div>
          )}
          {activeSection === "security" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <ShieldCheck size={21} />
                <div>
                  <h3>Security & Privacy</h3>
                  <p>
                    Manage your account security.
                  </p>
                </div>
              </div>

              <div className="sc-security-card">
                <div className="sc-security-heading">
                  <Lock size={21} />
                  <div>
                    <h4>Change Password</h4>
                    <p>
                      Use a strong password of at least
                      eight characters.
                    </p>
                  </div>
                </div>

                <form
                  className="sc-password-form"
                  onSubmit={handlePasswordChange}
                >
                  <label className="sc-field">
                    <span>New Password</span>

                    <div className="sc-password-input">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(event) =>
                          setPassword(event.target.value)
                        }
                        placeholder="Enter new password"
                        autoComplete="new-password"
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </label>

                  <FormField
                    label="Confirm New Password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    type="password"
                    placeholder="Confirm new password"
                    required
                  />

                  <button
                    type="submit"
                    className="sc-primary-button"
                    disabled={saving}
                  >
                    <Lock size={17} />
                    {saving ? "Updating..." : "Update Password"}
                  </button>
                </form>
              </div>

              <div className="sc-security-card">
                <div className="sc-security-heading">
                  <Database size={21} />
                  <div>
                    <h4>Account Information</h4>
                    <p>
                      Review your account registration details.
                    </p>
                  </div>
                </div>

                <div className="sc-account-metadata">
                  <div>
                    <span>Account Created</span>
                    <strong>
                      {settings.accountCreatedAt
                        ? new Date(
                            settings.accountCreatedAt
                          ).toLocaleDateString()
                        : "Not available"}
                    </strong>
                  </div>

                  <div>
                    <span>Email Confirmation</span>
                    <strong>
                      {settings.emailConfirmedAt
                        ? "Confirmed"
                        : "Not confirmed"}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="sc-security-card sc-danger-card">
                <div className="sc-security-heading">
                  <LogOut size={21} />
                  <div>
                    <h4>Sign Out</h4>
                    <p>
                      Sign out of your BIOVERSE account
                      on this device.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="sc-danger-button"
                  onClick={handleSignOut}
                >
                  <LogOut size={17} />
                  Sign Out
                </button>
              </div>
            </div>
          )}

          {activeSection === "support" && (
            <>
              <ContactAdmin />
              <div className="sc-panel">
              <div className="sc-panel-heading">
                <HelpCircle size={21} />
                <div>
                  <h3>Help & Support</h3>
                  <p>
                    Find assistance with your BIOVERSE account
                    and settings.
                  </p>
                </div>
              </div>

              <div className="sc-support-card">
                <div className="sc-support-icon">
                  <MessageCircle size={23} />
                </div>
                <div>
                  <h4>Need Assistance?</h4>
                  <p>
                    If you experience problems with your
                    account, settings or platform features,
                    contact the BIOVERSE support team.
                  </p>
                </div>
              </div>

              <div className="sc-support-card">
                <div className="sc-support-icon">
                  <BookOpen size={23} />
                </div>
                <div>
                  <h4>Learning Resources</h4>
                  <p>
                    Explore the Learning Centre, Scientific
                    Library and other BIOVERSE resources
                    to get the most out of the platform.
                  </p>
                </div>
              </div>

              <div className="sc-support-card">
                <div className="sc-support-icon">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <h4>Privacy & Security</h4>
                  <p>
                    Review your privacy preferences and
                    account security settings regularly.
                  </p>
                </div>
              </div>

              <div className="sc-information">
                <Mail size={18} />
                <span>
                  Official support contact information will
                  be provided through BIOVERSE's support
                  infrastructure.
                </span>
              </div>
              </div>
            </>
          )}

          {[
            "account",
            "academic",
            "learning",
            "general",
            "notifications",
            "privacy",
          ].includes(activeSection) && (
            <div className="sc-save-area">
              <div>
                <strong>Save your changes</strong>
                <p>
                  Your preferences will be saved to your
                  BIOVERSE account.
                </p>
              </div>

              <button
                type="button"
                className="sc-primary-button"
                onClick={saveSettings}
                disabled={saving}
              >
                {saving ? (
                  <RefreshCw className="sc-spin" size={17} />
                ) : (
                  <Save size={17} />
                )}

                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}

          <footer className="sc-footer">
            <span>BIOVERSE Settings Centre</span>
            <span>Manage your experience. Explore science.</span>
          </footer>
        </main>
      </div>
    </div>
  );
}