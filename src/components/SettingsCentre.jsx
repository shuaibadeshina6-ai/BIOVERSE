import React, { useCallback, useEffect, useState } from "react";

import {
  Settings,
  UserRound,
  GraduationCap,
  BookOpen,
  Bell,
  ShieldCheck,
  HelpCircle,
  LogOut,
  Save,
  RefreshCw,
  Check,
  AlertCircle,
  Eye,
  EyeOff,
  Lock,
  Building2,
  Accessibility,
  Monitor,
  Mail,
  ChevronRight,
  Sparkles,
  SlidersHorizontal,
} from "lucide-react";

import {
  getSettingsOverview,
  updateAccountSettings,
  updateAcademicSettings,
  updateLearningPreferences,
  updateSettingsNotifications,
  changeAccountPassword,
  signOutAccount,
} from "../services/settingsService";

import "./settingsCentre.css";

const SETTINGS_SECTIONS = [
  {
    id: "account",
    label: "Account",
    description: "Personal information",
    icon: UserRound,
  },
  {
    id: "academic",
    label: "Academic Affiliation",
    description: "Your academic background",
    icon: GraduationCap,
  },
  {
    id: "learning",
    label: "Learning Preferences",
    description: "Customise your experience",
    icon: BookOpen,
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Communication preferences",
    icon: Bell,
  },
  {
    id: "security",
    label: "Security & Privacy",
    description: "Protect your account",
    icon: ShieldCheck,
  },
  {
    id: "support",
    label: "Help & Support",
    description: "Get assistance",
    icon: HelpCircle,
  },
];

const ACADEMIC_LEVELS = [
  "100L",
  "200L",
  "300L",
  "400L",
  "500L",
  "600L",
  "Postgraduate",
  "Masters",
  "PhD",
  "Researcher",
  "Independent Learner",
];

const DISCIPLINES = [
  "Biochemistry",
  "Microbiology",
  "Botany",
  "Zoology",
  "Biology",
];

const NOTIFICATION_CATEGORIES = [
  {
    id: "system",
    label: "System Updates",
    description: "Important BIOVERSE platform updates.",
  },
  {
    id: "mentions",
    label: "Mentions & Replies",
    description: "When someone mentions or replies to you.",
  },
  {
    id: "research",
    label: "Research Activities",
    description: "Updates relating to research activities.",
  },
  {
    id: "community",
    label: "Community Activities",
    description: "Community discussions and interactions.",
  },
  {
    id: "achievements",
    label: "Achievements",
    description: "Badges, certificates and milestones.",
  },
  {
    id: "contributions",
    label: "Contributions",
    description: "Updates about your shared contributions.",
  },
];

function FormField({
  label,
  value,
  onChange,
  placeholder,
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
        placeholder={placeholder || ""}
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
  options,
  placeholder = "Select an option",
}) {
  return (
    <label className="sc-field">
      <span>{label}</span>
      <select
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="sc-toggle-row">
      <div>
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

export default function SettingsCentre() {
  const [activeSection, setActiveSection] = useState("account");
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      setMessage(null);
      const result = await getSettingsOverview();
      setSettings(result);
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "Unable to load your settings.",
      });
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
  };

  const saveSettings = async () => {
    if (!settings || saving) return;

    try {
      setSaving(true);
      setMessage(null);

      if (activeSection === "account") {
        await updateAccountSettings({
          full_name: settings.account.fullName,
          username: settings.account.username,
          bio: settings.account.bio,
          professional_title:
            settings.account.professionalTitle,
        });
      }

      if (activeSection === "academic") {
        await updateAcademicSettings({
          institution: settings.academic.institution,
          faculty: settings.academic.faculty,
          department: settings.academic.department,
          programme: settings.academic.programme,
          academic_level: settings.academic.academicLevel,
          specialisation: settings.academic.specialisation,
          research_interests:
            settings.academic.researchInterests,
        });
      }

      if (activeSection === "learning") {
        await updateLearningPreferences(
          settings.learningPreferences
        );
      }

      if (activeSection === "notifications") {
        await updateSettingsNotifications(
          settings.notificationPreferences
        );
      }

      await loadSettings();

      setMessage({
        type: "success",
        text: "Your settings have been saved successfully.",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "Unable to save your settings.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (event) => {
    event.preventDefault();

    if (password.length < 8) {
      setMessage({
        type: "error",
        text: "Your password must contain at least 8 characters.",
      });
      return;
    }

    if (password !== confirmPassword) {
      setMessage({
        type: "error",
        text: "Your passwords do not match.",
      });
      return;
    }

    try {
      setSaving(true);
      setMessage(null);

      await changeAccountPassword(password);

      setPassword("");
      setConfirmPassword("");

      setMessage({
        type: "success",
        text: "Your password has been updated.",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "Password update failed.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      setSaving(true);
      await signOutAccount();
    } catch (error) {
      setSaving(false);
      setMessage({
        type: "error",
        text: error.message || "Unable to sign out.",
      });
    }
  };

  if (loading) {
    return (
      <main className="sc-page sc-loading">
        <RefreshCw className="sc-spin" size={30} />
        <p>Loading your BIOVERSE settings...</p>
      </main>
    );
  }

  if (!settings) {
    return (
      <main className="sc-page">
        <div className="sc-error-state">
          <AlertCircle size={30} />
          <h2>Settings unavailable</h2>
          <p>We couldn't retrieve your account settings.</p>
          <button onClick={loadSettings}>Try Again</button>
        </div>
      </main>
    );
  }

  const currentSection = SETTINGS_SECTIONS.find(
    (section) => section.id === activeSection
  );

  return (
    <main className="sc-page">
      <header className="sc-header">
        <div className="sc-header-icon">
          <Settings size={27} />
        </div>

        <div>
          <span className="sc-eyebrow">
            BIOVERSE PERSONALISATION
          </span>
          <h1>Settings Centre</h1>
          <p>
            Manage your account, academic identity and
            learning experience.
          </p>
        </div>

        <button
          className="sc-refresh"
          onClick={loadSettings}
          title="Refresh settings"
        >
          <RefreshCw size={18} />
        </button>
      </header>

      {message && (
        <div
          className={`sc-message sc-${message.type}`}
          role="status"
        >
          {message.type === "success" ? (
            <Check size={18} />
          ) : (
            <AlertCircle size={18} />
          )}

          <span>{message.text}</span>

          <button onClick={() => setMessage(null)}>×</button>
        </div>
      )}

      <div className="sc-workspace">
        <aside className="sc-navigation">
          <div className="sc-nav-heading">
            <SlidersHorizontal size={17} />
            <span>SETTINGS</span>
          </div>

          {SETTINGS_SECTIONS.map((section) => {
            const Icon = section.icon;

            return (
              <button
                key={section.id}
                className={`sc-nav-item ${
                  activeSection === section.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveSection(section.id);
                  setMessage(null);
                }}
              >
                <Icon size={19} />

                <span>
                  <strong>{section.label}</strong>
                  <small>{section.description}</small>
                </span>

                <ChevronRight size={16} />
              </button>
            );
          })}

          <div className="sc-nav-footer">
            <Sparkles size={17} />
            <span>
              Your BIOVERSE experience, your preferences.
            </span>
          </div>
        </aside>

        <section className="sc-content">
          <div className="sc-section-heading">
            <div>
              <span className="sc-eyebrow">
                PERSONAL SETTINGS
              </span>
              <h2>{currentSection?.label}</h2>
              <p>{currentSection?.description}</p>
            </div>
          </div>

          {activeSection === "account" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <UserRound size={20} />
                <div>
                  <h3>Personal Information</h3>
                  <p>
                    Manage the information associated with
                    your BIOVERSE account.
                  </p>
                </div>
              </div>

              <div className="sc-form-grid">
                <FormField
                  label="Full Name"
                  value={settings.account.fullName}
                  onChange={(value) =>
                    updateLocal("account", "fullName", value)
                  }
                  required
                />

                <FormField
                  label="Username"
                  value={settings.account.username}
                  onChange={(value) =>
                    updateLocal("account", "username", value)
                  }
                  placeholder="Your username"
                />

                <FormField
                  label="Email Address"
                  value={settings.account.email}
                  onChange={() => {}}
                  type="email"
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
                  placeholder="e.g. Student, Researcher"
                />
              </div>

              <label className="sc-field">
                <span>Personal Introduction</span>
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
                  Your email address is managed through
                  your authentication account.
                </span>
              </div>

              <div className="sc-account-meta">
                <span>
                  Account created:{" "}
                  {settings.accountCreatedAt
                    ? new Date(
                        settings.accountCreatedAt
                      ).toLocaleDateString()
                    : "Unavailable"}
                </span>

                <span>
                  Email confirmation:{" "}
                  {settings.emailConfirmedAt
                    ? "Confirmed"
                    : "Not confirmed"}
                </span>
              </div>
            </div>
          )}

          {activeSection === "academic" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <GraduationCap size={21} />
                <div>
                  <h3>Academic Affiliation</h3>
                  <p>
                    Tell BIOVERSE about your academic
                    background and interests.
                  </p>
                </div>
              </div>

              <div className="sc-form-grid">
                <FormField
                  label="Institution / University"
                  value={settings.academic.institution}
                  onChange={(value) =>
                    updateLocal("academic", "institution", value)
                  }
                  placeholder="Your institution"
                />

                <FormField
                  label="Faculty"
                  value={settings.academic.faculty}
                  onChange={(value) =>
                    updateLocal("academic", "faculty", value)
                  }
                  placeholder="Your faculty"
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
                  label="Programme of Study"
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
                    updateLocal(
                      "academic",
                      "academicLevel",
                      value
                    )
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
                  placeholder="Your specialisation"
                />
              </div>

              <label className="sc-field">
                <span>Research Interests</span>
                <textarea
                  rows={4}
                  value={settings.academic.researchInterests}
                  onChange={(event) =>
                    updateLocal(
                      "academic",
                      "researchInterests",
                      event.target.value
                    )
                  }
                  placeholder="Describe your scientific or academic interests..."
                />
              </label>

              <div className="sc-information">
                <GraduationCap size={18} />
                <span>
                  Academic information helps personalise
                  your learning experience.
                </span>
              </div>
            </div>
          )}
          {activeSection === "learning" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <BookOpen size={21} />
                <div>
                  <h3>Learning Preferences</h3>
                  <p>
                    Customise how you read and explore
                    scientific materials.
                  </p>
                </div>
              </div>

              <div className="sc-form-grid">
                <SelectField
                  label="Reading Font Size"
                  value={settings.learningPreferences.fontSize}
                  onChange={(value) =>
                    updateLocal(
                      "learningPreferences",
                      "fontSize",
                      value
                    )
                  }
                  options={[
                    "small",
                    "medium",
                    "large",
                    "extra-large",
                  ]}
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
                    "wide",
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
                <div>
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
                    <Lock size={16} />
                    Update Password
                  </button>
                </form>
              </div>

              <div className="sc-information">
                <ShieldCheck size={18} />
                <span>
                  BIOVERSE uses your authentication account
                  to manage your sign-in credentials.
                </span>
              </div>

              <div className="sc-account-action">
                <div>
                  <h4>Sign Out</h4>
                  <p>
                    Sign out of your current BIOVERSE session.
                  </p>
                </div>

                <button
                  className="sc-danger-button"
                  onClick={handleSignOut}
                  disabled={saving}
                >
                  <LogOut size={17} />
                  Sign Out
                </button>
              </div>
            </div>
          )}

          {activeSection === "support" && (
            <div className="sc-panel">
              <div className="sc-panel-heading">
                <HelpCircle size={21} />
                <div>
                  <h3>Help & Support</h3>
                  <p>
                    Find assistance with your BIOVERSE
                    experience.
                  </p>
                </div>
              </div>

              <div className="sc-support-list">
                <div className="sc-support-item">
                  <BookOpen size={21} />
                  <div>
                    <h4>Learning Assistance</h4>
                    <p>
                      Explore BIOVERSE learning resources
                      and academic tools.
                    </p>
                  </div>
                </div>

                <div className="sc-support-item">
                  <Mail size={21} />
                  <div>
                    <h4>Contact & Feedback</h4>
                    <p>
                      Use the available BIOVERSE support
                      channels to report an issue or
                      share feedback.
                    </p>
                  </div>
                </div>

                <div className="sc-support-item">
                  <ShieldCheck size={21} />
                  <div>
                    <h4>Privacy & Account Safety</h4>
                    <p>
                      Keep your account credentials private
                      and use a strong password.
                    </p>
                  </div>
                </div>
              </div>

              <div className="sc-about-card">
                <Sparkles size={23} />
                <div>
                  <h3>About BIOVERSE</h3>
                  <p>
                    Explore life. Understand science.
                    Discover knowledge without limits.
                  </p>
                  <span>
                    Your scientific learning ecosystem.
                  </span>
                </div>
              </div>
            </div>
          )}

          {(activeSection === "account" ||
            activeSection === "academic" ||
            activeSection === "learning" ||
            activeSection === "notifications") && (
            <div className="sc-save-area">
              <span>
                Your changes are not saved until you
                select Save Changes.
              </span>

              <button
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
        </section>
      </div>

      <footer className="sc-footer">
        <span>
          BIOVERSE Settings Centre
        </span>
        <span>
          Personalise your scientific journey.
        </span>
      </footer>
    </main>
  );
}