import { requireSupabase } from "../lib/supabaseClient";

import {
  getNotificationPreferences,
  updateNotificationPreferences,
} from "./notificationService";

const DEFAULT_LEARNING_PREFERENCES = {
  fontSize: "medium",
  readingLayout: "comfortable",
  preferredLevel: "",
  preferredDisciplines: [],
  preferredContent: "all",
  accessibility: {
    reduceMotion: false,
    highContrast: false,
  },
};

const DEFAULT_SETTINGS = {
  theme: "system",
  language: "en",
  timezone: "",
  date_format: "DD/MM/YYYY",
  reduced_motion: false,
  email_visibility: "private",
  profile_visibility: "public",
};

const DEFAULT_PRIVACY_PREFERENCES = {
  profile_discoverability: true,
  show_academic_affiliation: true,
  show_achievements: true,
  allow_direct_messages: true,
  allow_connection_requests: true,
  allow_activity_tracking: true,
  allow_ai_personalization: true,
  allow_research_contributions: false,
  data_collection_consent: true,
};

const getClient = () => requireSupabase();

async function getCurrentUser() {
  const supabase = getClient();

  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  if (!data?.user) {
    throw new Error("Please sign in to access your settings.");
  }

  return data.user;
}

function mapLearningPreferences(row = {}) {
  const accessibility = {
    ...DEFAULT_LEARNING_PREFERENCES.accessibility,
    ...(row.accessibility_preferences || {}),
  };

  const fontSizeMap = {
    extra_large: "extra-large",
  };

  const contentMap = {
    mixed: "all",
    interactive: "interactive",
  };

  return {
    ...DEFAULT_LEARNING_PREFERENCES,
    fontSize:
      fontSizeMap[row.font_size] ||
      row.font_size ||
      DEFAULT_LEARNING_PREFERENCES.fontSize,

    readingLayout:
      row.reading_layout === "wide"
        ? "comfortable"
        : row.reading_layout ||
          DEFAULT_LEARNING_PREFERENCES.readingLayout,

    preferredLevel:
      row.preferred_academic_level || "",

    preferredDisciplines:
      Array.isArray(row.preferred_disciplines)
        ? row.preferred_disciplines
        : [],

    preferredContent:
      contentMap[row.content_format] ||
      row.content_format ||
      "all",

    accessibility,
  };
}

function mapLearningPreferencesToDatabase(preferences = {}) {
  const fontSizeMap = {
    "extra-large": "extra_large",
  };

  const contentMap = {
    all: "mixed",
    practical: "interactive",
  };

  const layoutMap = {
    wide: "comfortable",
  };

  return {
    preferred_academic_level:
      preferences.preferredLevel || null,

    preferred_disciplines:
      Array.isArray(preferences.preferredDisciplines)
        ? preferences.preferredDisciplines
        : [],

    content_format:
      contentMap[preferences.preferredContent] ||
      preferences.preferredContent ||
      "mixed",

    font_size:
      fontSizeMap[preferences.fontSize] ||
      preferences.fontSize ||
      "medium",

    reading_layout:
      layoutMap[preferences.readingLayout] ||
      preferences.readingLayout ||
      "comfortable",

    learning_pace: "balanced",

    accessibility_preferences: {
      ...DEFAULT_LEARNING_PREFERENCES.accessibility,
      ...(preferences.accessibility || {}),
    },

    learning_language: "en",
  };
}

async function getProfileRecord(userId) {
  const supabase = getClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw error;

  return data;
}

async function getOrCreateSettings(userId) {
  const supabase = getClient();

  const { data, error } = await supabase
    .from("user_settings")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;

  if (data) return data;

  const { data: created, error: createError } =
    await supabase
      .from("user_settings")
      .upsert(
        {
          user_id: userId,
          ...DEFAULT_SETTINGS,
        },
        { onConflict: "user_id" }
      )
      .select()
      .single();

  if (createError) throw createError;

  return created;
}

async function getOrCreateLearningPreferences(userId) {
  const supabase = getClient();

  const { data, error } = await supabase
    .from("user_learning_preferences")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;

  if (data) return data;

  const { data: created, error: createError } =
    await supabase
      .from("user_learning_preferences")
      .upsert(
        {
          user_id: userId,
          ...mapLearningPreferencesToDatabase(),
        },
        { onConflict: "user_id" }
      )
      .select()
      .single();

  if (createError) throw createError;

  return created;
}

async function getOrCreatePrivacyPreferences(userId) {
  const supabase = getClient();

  const { data, error } = await supabase
    .from("user_privacy_preferences")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;

  if (data) return data;

  const { data: created, error: createError } =
    await supabase
      .from("user_privacy_preferences")
      .upsert(
        {
          user_id: userId,
          ...DEFAULT_PRIVACY_PREFERENCES,
        },
        { onConflict: "user_id" }
      )
      .select()
      .single();

  if (createError) throw createError;

  return created;
}

// ============================================
// SETTINGS OVERVIEW
// ============================================

export async function getSettingsOverview() {
  const user = await getCurrentUser();

  const supabase = getClient();

  const [
    profile,
    generalSettings,
    learningRow,
    privacyPreferences,
    notificationPreferences,
  ] = await Promise.all([
    getProfileRecord(user.id),
    getOrCreateSettings(user.id),
    getOrCreateLearningPreferences(user.id),
    getOrCreatePrivacyPreferences(user.id),
    getNotificationPreferences(),
  ]);

  const metadata = user.user_metadata || {};

  const researchInterests =
    profile?.research_interests || [];

  return {
    user,

    account: {
      fullName:
        profile?.full_name ||
        metadata.full_name ||
        metadata.display_name ||
        user.email?.split("@")[0] ||
        "",

      username:
        profile?.username ||
        metadata.username ||
        "",

      email: user.email || "",

      bio:
        profile?.bio ||
        metadata.bio ||
        "",

      professionalTitle:
        metadata.professional_title || "",
    },

    academic: {
      institution:
        profile?.institution ||
        metadata.institution ||
        "",

      faculty:
        profile?.faculty ||
        metadata.faculty ||
        "",

      department:
        profile?.department ||
        metadata.department ||
        "",

      programme:
        profile?.programme ||
        metadata.programme ||
        "",

      academicLevel:
        profile?.academic_level ||
        metadata.academic_level ||
        "",

      specialisation:
        profile?.specialisation ||
        metadata.specialisation ||
        "",

      researchInterests: Array.isArray(researchInterests)
        ? researchInterests.join(", ")
        : researchInterests || "",
    },

    generalSettings: {
      ...DEFAULT_SETTINGS,
      ...generalSettings,
    },

    learningPreferences:
      mapLearningPreferences(learningRow),

    privacyPreferences: {
      ...DEFAULT_PRIVACY_PREFERENCES,
      ...privacyPreferences,
    },

    notificationPreferences,

    accountCreatedAt: user.created_at || null,

    emailConfirmedAt:
      user.email_confirmed_at || null,
  };
}

// ============================================
// UPDATE ACCOUNT SETTINGS
// ============================================

export async function updateAccountSettings(updates = {}) {
  const supabase = getClient();
  const user = await getCurrentUser();

  const cleanName = String(
    updates.fullName ?? updates.full_name ?? ""
  ).trim();

  if (!cleanName) {
    throw new Error("Your full name cannot be empty.");
  }

  const cleanUsername = String(
    updates.username ?? ""
  ).trim();

  const cleanBio = String(
    updates.bio ?? ""
  ).trim();

  const cleanProfessionalTitle = String(
    updates.professionalTitle ??
    updates.professional_title ??
    ""
  ).trim();

  const profileUpdates = {
    full_name: cleanName,
    username: cleanUsername || null,
    bio: cleanBio,
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase
    .from("profiles")
    .update(profileUpdates)
    .eq("id", user.id);

  if (error) throw error;

  const metadataUpdates = {
    full_name: cleanName,
    display_name: cleanName,
    username: cleanUsername,
    bio: cleanBio,
    professional_title: cleanProfessionalTitle,
  };

  const { data, error: metadataError } =
    await supabase.auth.updateUser({
      data: metadataUpdates,
    });

  if (metadataError) throw metadataError;

  return data.user;
}
// ============================================
// UPDATE ACADEMIC AFFILIATION
// ============================================

export async function updateAcademicSettings(updates = {}) {
  const supabase = getClient();

  const user = await getCurrentUser();

  const interests = String(
    updates.research_interests ?? ""
  )
    .split(/[,;\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

  const academicUpdates = {
    institution: String(updates.institution ?? "").trim(),
    faculty: String(updates.faculty ?? "").trim(),
    department: String(updates.department ?? "").trim(),
    programme: String(updates.programme ?? "").trim(),
    academic_level: String(
      updates.academic_level ?? ""
    ).trim(),
    specialisation: String(
      updates.specialisation ?? ""
    ).trim(),
    research_interests: interests,
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase
    .from("profiles")
    .update(academicUpdates)
    .eq("id", user.id);

  if (error) throw error;

  const { data, error: metadataError } =
    await supabase.auth.updateUser({
      data: {
        institution: academicUpdates.institution,
        faculty: academicUpdates.faculty,
        department: academicUpdates.department,
        programme: academicUpdates.programme,
        academic_level: academicUpdates.academic_level,
        specialisation: academicUpdates.specialisation,
        research_interests: interests,
      },
    });

  if (metadataError) throw metadataError;

  return data.user;
}

// ============================================
// UPDATE GENERAL SETTINGS
// ============================================

export async function updateGeneralSettings(updates = {}) {
  const supabase = getClient();

  const user = await getCurrentUser();

  const allowedFields = [
    "theme",
    "language",
    "timezone",
    "date_format",
    "reduced_motion",
    "email_visibility",
    "profile_visibility",
  ];

  const cleanUpdates = {};

  allowedFields.forEach((field) => {
    if (
      Object.prototype.hasOwnProperty.call(
        updates,
        field
      )
    ) {
      cleanUpdates[field] = updates[field];
    }
  });

  const { data, error } = await supabase
    .from("user_settings")
    .upsert(
      {
        user_id: user.id,
        ...cleanUpdates,
      },
      { onConflict: "user_id" }
    )
    .select()
    .single();

  if (error) throw error;

  return data;
}

// ============================================
// UPDATE LEARNING PREFERENCES
// ============================================

export async function updateLearningPreferences(updates = {}) {
  const supabase = getClient();

  const user = await getCurrentUser();

  const currentRow =
    await getOrCreateLearningPreferences(user.id);

  const current = mapLearningPreferences(currentRow);

  const updated = {
    ...current,
    ...updates,
    accessibility: {
      ...current.accessibility,
      ...(updates.accessibility || {}),
    },
  };

  const databaseUpdates =
    mapLearningPreferencesToDatabase(updated);

  const { data, error } = await supabase
    .from("user_learning_preferences")
    .upsert(
      {
        user_id: user.id,
        ...databaseUpdates,
      },
      { onConflict: "user_id" }
    )
    .select()
    .single();

  if (error) throw error;

  return mapLearningPreferences(data);
}

// ============================================
// UPDATE PRIVACY PREFERENCES
// ============================================

export async function updatePrivacyPreferences(updates = {}) {
  const supabase = getClient();

  const user = await getCurrentUser();

  const allowedFields = Object.keys(
    DEFAULT_PRIVACY_PREFERENCES
  );

  const cleanUpdates = {};

  allowedFields.forEach((field) => {
    if (
      Object.prototype.hasOwnProperty.call(
        updates,
        field
      )
    ) {
      cleanUpdates[field] = Boolean(updates[field]);
    }
  });

  const { data, error } = await supabase
    .from("user_privacy_preferences")
    .upsert(
      {
        user_id: user.id,
        ...cleanUpdates,
      },
      { onConflict: "user_id" }
    )
    .select()
    .single();

  if (error) throw error;

  return data;
}

// ============================================
// UPDATE NOTIFICATION SETTINGS
// ============================================

export async function updateSettingsNotifications(updates = {}) {
  return updateNotificationPreferences(updates);
}

// ============================================
// CHANGE PASSWORD
// ============================================

export async function changeAccountPassword(newPassword) {
  const supabase = getClient();

  if (!newPassword || newPassword.length < 8) {
    throw new Error(
      "Your new password must contain at least 8 characters."
    );
  }

  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) throw error;

  return data.user;
}

// ============================================
// SIGN OUT
// ============================================

export async function signOutAccount() {
  const supabase = getClient();

  const { error } = await supabase.auth.signOut();

  if (error) throw error;

  return true;
}