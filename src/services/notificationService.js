import { requireSupabase } from "../lib/supabaseClient";

const getClient = () => requireSupabase();

const DEFAULT_PREFERENCES = {
  in_app_enabled: true,
  push_enabled: false,
  email_enabled: false,
  email_digest: "never",
  category_preferences: {
    system: true,
    mentions: true,
    research: true,
    community: true,
    achievements: true,
    contributions: true,
  },
};

/**
 * Get the authenticated BIOVERSE user.
 */
export async function getNotificationUser() {
  const supabase = getClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  if (!user) {
    throw new Error(
      "Please sign in to access your notifications."
    );
  }

  return user;
}

/**
 * Fetch notifications belonging to the current user.
 */
export async function getNotifications({
  limit = 50,
  unreadOnly = false,
} = {}) {
  const supabase = getClient();
  const user = await getNotificationUser();

  let query = supabase
    .from("notifications")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (unreadOnly) {
    query = query.eq("is_read", false);
  }

  const { data, error } = await query;

  if (error) throw error;

  return data || [];
}

/**
 * Get the current unread notification count.
 */
export async function getUnreadNotificationCount() {
  const supabase = getClient();
  const user = await getNotificationUser();

  const { count, error } = await supabase
    .from("notifications")
    .select("id", {
      count: "exact",
      head: true,
    })
    .eq("user_id", user.id)
    .eq("is_read", false);

  if (error) throw error;

  return count || 0;
}

/**
 * Mark one notification as read.
 */
export async function markNotificationRead(notificationId) {
  if (!notificationId) {
    throw new Error("A notification ID is required.");
  }

  const supabase = getClient();
  const user = await getNotificationUser();

  const { data, error } = await supabase
    .from("notifications")
    .update({
      is_read: true,
    })
    .eq("id", notificationId)
    .eq("user_id", user.id)
    .select()
    .maybeSingle();

  if (error) throw error;

  return data;
}

/**
 * Mark all notifications as read.
 */
export async function markAllNotificationsRead() {
  const supabase = getClient();
  const user = await getNotificationUser();

  const { data, error } = await supabase
    .from("notifications")
    .update({
      is_read: true,
    })
    .eq("user_id", user.id)
    .eq("is_read", false)
    .select("id");

  if (error) throw error;

  return data || [];
}

/**
 * Get the user's notification preferences.
 */
export async function getNotificationPreferences() {
  const supabase = getClient();
  const user = await getNotificationUser();

  const { data, error } = await supabase
    .from("notification_preferences")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    return {
      user_id: user.id,
      ...DEFAULT_PREFERENCES,
      category_preferences: {
        ...DEFAULT_PREFERENCES.category_preferences,
      },
    };
  }

  return {
    ...DEFAULT_PREFERENCES,
    ...data,
    category_preferences: {
      ...DEFAULT_PREFERENCES.category_preferences,
      ...(data.category_preferences || {}),
    },
  };
}

/**
 * Update notification preferences.
 */
export async function updateNotificationPreferences(updates = {}) {
  const supabase = getClient();
  const user = await getNotificationUser();

  const current = await getNotificationPreferences();

  const updatedPreferences = {
    ...current,
    ...updates,
    user_id: user.id,
    category_preferences: {
      ...current.category_preferences,
      ...(updates.category_preferences || {}),
    },
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from("notification_preferences")
    .upsert(updatedPreferences, {
      onConflict: "user_id",
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

/**
 * Determine a notification's category.
 */
export function getNotificationCategory(notification) {
  const metadata = notification?.metadata || {};

  const explicitCategory = String(
    metadata.category || ""
  ).toLowerCase();

  const type = String(
    notification?.notification_type || "general"
  ).toLowerCase();

  const validCategories = [
    "system",
    "mentions",
    "research",
    "community",
    "achievements",
    "contributions",
  ];

  if (validCategories.includes(explicitCategory)) {
    return explicitCategory;
  }

  if (
    type.includes("welcome") ||
    type.includes("system") ||
    type.includes("onboarding")
  ) {
    return "system";
  }

  if (
    type.includes("mention") ||
    type.includes("reply")
  ) {
    return "mentions";
  }

  if (type.includes("research")) {
    return "research";
  }

  if (
    type.includes("achievement") ||
    type.includes("certificate") ||
    type.includes("badge")
  ) {
    return "achievements";
  }

  if (
    type.includes("contribution") ||
    type.includes("publication") ||
    type.includes("upload")
  ) {
    return "contributions";
  }

  if (
    type.includes("community") ||
    type.includes("comment")
  ) {
    return "community";
  }

  return "system";
}

/**
 * Subscribe to notification changes for the current user.
 *
 * The returned function removes only this subscription,
 * leaving other BIOVERSE subscriptions untouched.
 */
export async function subscribeToNotifications(
  onChange,
  onStatusChange
) {
  if (typeof onChange !== "function") {
    throw new Error(
      "A notification change callback is required."
    );
  }

  const supabase = getClient();
  const user = await getNotificationUser();

  const channel = supabase
    .channel(`notifications-${user.id}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "notifications",
        filter: `user_id=eq.${user.id}`,
      },
      (payload) => {
        onChange(payload);
      }
    )
    .subscribe((status, error) => {
      if (typeof onStatusChange === "function") {
        onStatusChange(status, error);
      }
    });

  return () => {
    supabase.removeChannel(channel);
  };
}