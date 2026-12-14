import { requireSupabase } from "../lib/supabaseClient";
import { getScientificBookmarks } from "./scientificLibraryService";

const AVATAR_BUCKET = "profile-avatars";
const MAX_AVATAR_SIZE = 5 * 1024 * 1024;
const AVATAR_URL_DURATION = 60 * 60 * 24;

function getImageExtension(file) {
  const extensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
  };

  return extensions[file.type] || "";
}

async function getCurrentUser() {
  const supabase = requireSupabase();
  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  if (!data?.user) {
    throw new Error("Please sign in to access your profile.");
  }

  return data.user;
}

async function getAvatarUrl(avatarPath) {
  if (!avatarPath) return "";

  const supabase = requireSupabase();

  const { data, error } = await supabase.storage
    .from(AVATAR_BUCKET)
    .createSignedUrl(avatarPath, AVATAR_URL_DURATION);

  if (error) {
    console.error("Profile avatar URL error:", error.message);
    return "";
  }

  return data?.signedUrl || "";
}

export async function getProfileUser() {
  return getCurrentUser();
}

export async function getProfilePublications(userId) {
  if (!userId) {
    throw new Error("A user account is required.");
  }

  const supabase = requireSupabase();

  const { data, error } = await supabase
    .from("scientific_resources")
    .select("*")
    .eq("uploader_id", userId)
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function getProfileOverview() {
  const user = await getCurrentUser();
  const metadata = user.user_metadata || {};

  const [publications, bookmarks, avatarUrl] =
    await Promise.all([
      getProfilePublications(user.id),
      getScientificBookmarks(),
      getAvatarUrl(metadata.avatar_path),
    ]);

  const totalReads = publications.reduce(
    (total, resource) =>
      total + (Number(resource.view_count) || 0),
    0
  );

  return {
    user,

    profile: {
      fullName:
        metadata.full_name ||
        metadata.display_name ||
        user.email?.split("@")[0] ||
        "BIOVERSE Learner",

      email: user.email || "",

      professionalTitle:
        metadata.professional_title || "",

      institution:
        metadata.institution || "",

      bio:
        metadata.bio || "",

      avatarUrl,

      academicLevel:
        metadata.academic_level || "",
    },

    statistics: {
      sharedPDFs: publications.length,
      totalReads,
      savedCollections: bookmarks.length,
    },

    publications,
    bookmarks,
  };
}

// ============================================
// UPLOAD PROFILE PICTURE
// ============================================

export async function uploadProfileAvatar(file) {
  const supabase = requireSupabase();
  const user = await getCurrentUser();

  if (!file) {
    throw new Error("Choose an image first.");
  }

  const extension = getImageExtension(file);

  if (!extension) {
    throw new Error("Use a JPG, PNG, WEBP or GIF image.");
  }

  if (file.size > MAX_AVATAR_SIZE) {
    throw new Error("Your profile picture must be 5 MB or smaller.");
  }

  const avatarPath =
    `${user.id}/avatar-${Date.now()}.${extension}`;

  const previousPath =
    user.user_metadata?.avatar_path || "";

  const { error: uploadError } = await supabase.storage
    .from(AVATAR_BUCKET)
    .upload(avatarPath, file, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    throw new Error(
      `Profile picture upload failed: ${uploadError.message}`
    );
  }

  const { data, error: updateError } =
    await supabase.auth.updateUser({
      data: {
        avatar_path: avatarPath,
      },
    });

  if (updateError) {
    await supabase.storage
      .from(AVATAR_BUCKET)
      .remove([avatarPath]);

    throw updateError;
  }

  if (previousPath && previousPath !== avatarPath) {
    const { error: removeError } = await supabase.storage
      .from(AVATAR_BUCKET)
      .remove([previousPath]);

    if (removeError) {
      console.warn(
        "Previous profile picture could not be removed:",
        removeError.message
      );
    }
  }

  return {
    user: data.user,
    avatarUrl: await getAvatarUrl(avatarPath),
    avatarPath,
  };
}

// ============================================
// REMOVE PROFILE PICTURE
// ============================================

export async function removeProfileAvatar() {
  const supabase = requireSupabase();
  const user = await getCurrentUser();

  const avatarPath =
    user.user_metadata?.avatar_path;

  if (!avatarPath) return true;

  const { error: removeError } = await supabase.storage
    .from(AVATAR_BUCKET)
    .remove([avatarPath]);

  if (removeError) throw removeError;

  const { error: updateError } =
    await supabase.auth.updateUser({
      data: {
        avatar_path: null,
      },
    });

  if (updateError) throw updateError;

  return true;
}

// ============================================
// UPDATE PROFILE INFORMATION
// ============================================

export async function updateProfileDetails({
  fullName,
  professionalTitle,
  institution,
  bio,
}) {
  const supabase = requireSupabase();

  const cleanName = String(fullName || "").trim();

  if (!cleanName) {
    throw new Error("Your full name is required.");
  }

  const { data, error } = await supabase.auth.updateUser({
    data: {
      full_name: cleanName,
      display_name: cleanName,

      professional_title:
        String(professionalTitle || "").trim(),

      institution:
        String(institution || "").trim(),

      bio:
        String(bio || "").trim(),
    },
  });

  if (error) throw error;

  return data.user;
}