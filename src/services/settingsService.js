import { requireSupabase } from "../lib/supabaseClient";
import {
  getNotificationPreferences,
  updateNotificationPreferences,
} from "./notificationService";

// ============================================
// GET AUTHENTICATED USER
// ============================================

async function getCurrentUser() {
  const supabase = requireSupabase();

  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  if (!data?.user) {
    throw new Error("Please sign in to access your settings.");
  }

  return data.user;
}

// ============================================
// DEFAULT LEARNING PREFERENCES
// ============================================

export const DEFAULT_LEARNING_PREFERENCES = {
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

// ============================================
// GET SETTINGS OVERVIEW
// ============================================

export async function getSettingsOverview() {
  const user = await getCurrentUser();

  const metadata = user.user_metadata || {};

  const notificationPreferences =
    await getNotificationPreferences();

  const learningPreferences = {
    ...DEFAULT_LEARNING_PREFERENCES,
    ...(metadata.learning_preferences || {}),
    accessibility: {
      ...DEFAULT_LEARNING_PREFERENCES.accessibility,
      ...(metadata.learning_preferences?.accessibility || {}),
    },
  };

  return {
    user,

    account: {
      fullName:
        metadata.full_name ||
        metadata.display_name ||
        user.email?.split("@")[0] ||
        "",

      username: metadata.username || "",

      email: user.email || "",

      bio: metadata.bio || "",

      professionalTitle:
        metadata.professional_title || "",
    },

    academic: {
      institution: metadata.institution || "",
      faculty: metadata.faculty || "",
      department: metadata.department || "",
      programme: metadata.programme || "",
      academicLevel: metadata.academic_level || "",
      specialisation: metadata.specialisation || "",
      researchInterests:
        metadata.research_interests || "",
    },

    learningPreferences,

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
  const supabase = requireSupabase();

  const user = await getCurrentUser();

  const allowedFields = [
    "full_name",
    "username",
    "bio",
    "professional_title",
  ];

  const metadataUpdates = {};

  allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(updates, field)) {
      metadataUpdates[field] =
        String(updates[field] ?? "").trim();
    }
  });

  if (
    Object.prototype.hasOwnProperty.call(
      metadataUpdates,
      "full_name"
    ) &&
    !metadataUpdates.full_name
  ) {
    throw new Error("Your full name cannot be empty.");
  }

  if (metadataUpdates.full_name) {
    metadataUpdates.display_name =
      metadataUpdates.full_name;
  }

  const { data, error } = await supabase.auth.updateUser({
    data: metadataUpdates,
  });

  if (error) throw error;

  return data.user || user;
}

// ============================================
// UPDATE ACADEMIC AFFILIATION
// ============================================

export async function updateAcademicSettings(updates = {}) {
  const supabase = requireSupabase();

  const allowedFields = [
    "institution",
    "faculty",
    "department",
    "programme",
    "academic_level",
    "specialisation",
    "research_interests",
  ];

  const metadataUpdates = {};

  allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(updates, field)) {
      metadataUpdates[field] =
        String(updates[field] ?? "").trim();
    }
  });

  const { data, error } = await supabase.auth.updateUser({
    data: metadataUpdates,
  });

  if (error) throw error;

  return data.user;
}

// ============================================
// UPDATE LEARNING PREFERENCES
// ============================================

export async function updateLearningPreferences(updates = {}) {
  const supabase = requireSupabase();

  const user = await getCurrentUser();

  const current = {
    ...DEFAULT_LEARNING_PREFERENCES,
    ...(user.user_metadata?.learning_preferences || {}),
    accessibility: {
      ...DEFAULT_LEARNING_PREFERENCES.accessibility,
      ...(user.user_metadata?.learning_preferences?.accessibility || {}),
    },
  };

  const updated = {
    ...current,
    ...updates,
    accessibility: {
      ...current.accessibility,
      ...(updates.accessibility || {}),
    },
  };

  const { data, error } = await supabase.auth.updateUser({
    data: {
      learning_preferences: updated,
    },
  });

  if (error) throw error;

  return updated;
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
  const supabase = requireSupabase();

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
  const supabase = requireSupabase();

  const { error } = await supabase.auth.signOut();

  if (error) throw error;

  return true;
}