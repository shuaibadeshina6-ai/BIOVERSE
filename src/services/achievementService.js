import { requireSupabase } from "../lib/supabaseClient";

const getClient = () => requireSupabase();

/**
 * Get the currently authenticated BIOVERSE user.
 */
export async function getAchievementUser() {
  const supabase = getClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  if (!user) {
    throw new Error("Please sign in to access your achievements.");
  }

  return user;
}

/**
 * Fetch the active achievement catalogue.
 */
export async function getAchievementCatalogue() {
  const supabase = getClient();

  const { data, error } = await supabase
    .from("achievements")
    .select(`
      id,
      code,
      name,
      description,
      icon,
      points,
      criteria,
      is_active
    `)
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (error) throw error;

  return data || [];
}

/**
 * Fetch achievements earned by the signed-in user.
 */
export async function getUserAchievements(userId = null) {
  const supabase = getClient();

  let targetUserId = userId;

  if (!targetUserId) {
    const user = await getAchievementUser();
    targetUserId = user.id;
  }

  const { data, error } = await supabase
    .from("user_achievements")
    .select(`
      id,
      user_id,
      achievement_id,
      awarded_at
    `)
    .eq("user_id", targetUserId)
    .order("awarded_at", { ascending: false });

  if (error) throw error;

  return data || [];
}

/**
 * Combine the achievement catalogue with earned records.
 */
export async function getAchievementCollection() {
  const [catalogue, earnedRecords] = await Promise.all([
    getAchievementCatalogue(),
    getUserAchievements(),
  ]);

  const earnedMap = new Map();

  earnedRecords.forEach((record) => {
    if (!earnedMap.has(record.achievement_id)) {
      earnedMap.set(record.achievement_id, record);
    }
  });

  return catalogue.map((achievement) => {
    const earnedRecord = earnedMap.get(achievement.id);

    return {
      ...achievement,
      earned: Boolean(earnedRecord),
      awardedAt: earnedRecord?.awarded_at || null,
      userAchievementId: earnedRecord?.id || null,
    };
  });
}

/**
 * Calculate the user's achievement statistics.
 */
export async function getAchievementOverview() {
  const [collection, user] = await Promise.all([
    getAchievementCollection(),
    getAchievementUser(),
  ]);

  const earned = collection.filter(
    (achievement) => achievement.earned
  );

  const totalPoints = earned.reduce(
    (total, achievement) =>
      total + (Number(achievement.points) || 0),
    0
  );

  const totalAvailable = collection.length;

  const completionPercentage = totalAvailable
    ? Math.round((earned.length / totalAvailable) * 100)
    : 0;

  return {
    userId: user.id,
    totalAvailable,
    totalEarned: earned.length,
    totalLocked: totalAvailable - earned.length,
    totalPoints,
    completionPercentage,
    achievements: collection,
    earnedAchievements: earned,
  };
}

/**
 * Get achievement history in chronological order.
 */
export async function getAchievementHistory() {
  const collection = await getAchievementCollection();

  return collection
    .filter((achievement) => achievement.earned)
    .sort(
      (a, b) =>
        new Date(b.awardedAt || 0) -
        new Date(a.awardedAt || 0)
    );
}

/**
 * Find an achievement using its unique code.
 */
export async function getAchievementByCode(code) {
  if (!code) {
    throw new Error("An achievement code is required.");
  }

  const collection = await getAchievementCatalogue();

  return (
    collection.find(
      (achievement) =>
        achievement.code.toLowerCase() === code.toLowerCase()
    ) || null
  );
}