import { supabase } from "../lib/supabaseClient";

const BUCKET = "scientific-library";
const MAX_FILE_SIZE = 50 * 1024 * 1024;
const SIGNED_URL_DURATION = 60 * 60;

function ensureSupabase() {
  if (!supabase) {
    throw new Error("Supabase is not configured. Check your environment variables.");
  }
}

async function getCurrentUser() {
  ensureSupabase();

  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  if (!data?.user) {
    throw new Error("Please sign in to continue.");
  }

  return data.user;
}

function createUniqueId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Resolve an uploaded PDF URL.
 * Signed URLs allow authenticated access to private buckets.
 */
export async function getScientificResourceFileUrl(resource) {
  ensureSupabase();

  if (!resource) {
    throw new Error("Resource not found.");
  }

  if (resource.source_url) {
    return resource.source_url;
  }

  const storagePath = resource.storage_path || resource.file_path;

  if (!storagePath) {
    return resource.url || null;
  }

  const { data: signedData, error: signedError } =
    await supabase.storage
      .from(BUCKET)
      .createSignedUrl(storagePath, SIGNED_URL_DURATION);

  if (!signedError && signedData?.signedUrl) {
    return signedData.signedUrl;
  }

  const { data: publicData } = supabase.storage
    .from(BUCKET)
    .getPublicUrl(storagePath);

  if (publicData?.publicUrl) {
    return publicData.publicUrl;
  }

  throw new Error(
    signedError?.message ||
    "Unable to generate a PDF access link. Check the Storage bucket and its policies."
  );
}

async function mapResource(resource) {
  if (!resource) return null;

  let fileUrl = resource.source_url || null;

  if (resource.storage_path) {
    try {
      fileUrl = await getScientificResourceFileUrl(resource);
    } catch (error) {
      console.error("Scientific Library file URL error:", error);
      fileUrl = null;
    }
  }

  return {
    ...resource,
    file_path: resource.storage_path || null,
    public_url: fileUrl,
    url: fileUrl,
    source_type: resource.storage_path ? "uploaded" : "external",
    file_available: Boolean(fileUrl),
  };
}

async function mapResources(resources) {
  return Promise.all((resources || []).map(mapResource));
}

// --------------------------------------------------
// GET SCIENTIFIC RESOURCES
// --------------------------------------------------

export async function getScientificResources({
  searchQuery = "",
  discipline = "all",
  resourceType = "all",
  sortBy = "newest",
} = {}) {
  ensureSupabase();

  let query = supabase
    .from("scientific_resources")
    .select("*")
    .eq("status", "published");

  if (discipline !== "all") {
    query = query.eq("discipline", discipline);
  }

  if (resourceType !== "all") {
    query = query.eq("resource_type", resourceType);
  }

  if (searchQuery.trim()) {
    const term = searchQuery.trim().replace(/[%_,]/g, "");

    query = query.or(
      `title.ilike.%${term}%,authors.ilike.%${term}%,description.ilike.%${term}%`
    );
  }

  switch (sortBy) {
    case "oldest":
      query = query.order("created_at", { ascending: true });
      break;

    case "title":
      query = query.order("title", { ascending: true });
      break;

    case "popular":
      query = query.order("view_count", { ascending: false });
      break;

    default:
      query = query.order("created_at", { ascending: false });
  }

  const { data, error } = await query;

  if (error) throw error;

  return mapResources(data);
}

// --------------------------------------------------
// UPLOAD SCIENTIFIC PDF
// --------------------------------------------------

export async function uploadScientificPDF({
  file,
  title,
  authors = "",
  description = "",
  discipline = "General Biology",
  topics = [],
}) {
  ensureSupabase();

  const user = await getCurrentUser();

  if (!file) {
    throw new Error("Select a PDF file first.");
  }

  const isPDF =
    file.type === "application/pdf" ||
    file.name?.toLowerCase().endsWith(".pdf");

  if (!isPDF) {
    throw new Error("Only PDF documents are accepted.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("The PDF must not exceed 50MB.");
  }

  if (!title?.trim()) {
    throw new Error("A document title is required.");
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

  const storagePath =
    `${user.id}/${createUniqueId()}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, file, {
      contentType: "application/pdf",
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`PDF upload failed: ${uploadError.message}`);
  }

  const resourceRecord = {
    uploader_id: user.id,
    title: title.trim(),
    authors: authors.trim() || null,
    description: description.trim() || null,
    discipline,
    topics: Array.isArray(topics) ? topics : [],
    resource_type: "community_pdf",
    storage_path: storagePath,
    file_name: file.name,
    file_size: file.size,
    mime_type: "application/pdf",
    access_label: "Community resource",
    status: "published",
  };

  const { data, error: insertError } = await supabase
    .from("scientific_resources")
    .insert(resourceRecord)
    .select()
    .single();

  if (insertError) {
    const { error: cleanupError } = await supabase.storage
      .from(BUCKET)
      .remove([storagePath]);

    if (cleanupError) {
      console.error("PDF cleanup failed:", cleanupError);
    }

    throw new Error(
      `PDF uploaded, but its library record could not be saved: ${insertError.message}`
    );
  }

  return mapResource(data);
}

// --------------------------------------------------
// DOWNLOAD SCIENTIFIC PDF
// --------------------------------------------------

export async function downloadScientificPDF(resource) {
  const fileUrl = await getScientificResourceFileUrl(resource);

  if (!fileUrl) {
    throw new Error("This resource does not have an accessible PDF file.");
  }

  const response = await fetch(fileUrl);

  if (!response.ok) {
    throw new Error("Unable to download this PDF. Check its Storage permissions.");
  }

  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = resource.file_name || `${resource.title || "scientific-resource"}.pdf`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(objectUrl);

  return true;
}

// --------------------------------------------------
// GET USER BOOKMARKS
// --------------------------------------------------

export async function getScientificBookmarks() {
  const user = await getCurrentUser();

  const { data, error } = await supabase
    .from("scientific_bookmarks")
    .select("resource_id, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;

  const ids = (data || []).map(item => item.resource_id);

  if (!ids.length) return [];

  const { data: resources, error: resourceError } = await supabase
    .from("scientific_resources")
    .select("*")
    .in("id", ids);

  if (resourceError) throw resourceError;

  return mapResources(resources);
}

// --------------------------------------------------
// ADD BOOKMARK
// --------------------------------------------------

export async function addScientificBookmark(resourceId) {
  const user = await getCurrentUser();

  const { data: existing, error: checkError } = await supabase
    .from("scientific_bookmarks")
    .select("id")
    .eq("user_id", user.id)
    .eq("resource_id", resourceId)
    .maybeSingle();

  if (checkError) throw checkError;

  if (existing) return existing;

  const { data, error } = await supabase
    .from("scientific_bookmarks")
    .insert({
      user_id: user.id,
      resource_id: resourceId,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

// --------------------------------------------------
// REMOVE BOOKMARK
// --------------------------------------------------

export async function removeScientificBookmark(resourceId) {
  const user = await getCurrentUser();

  const { error } = await supabase
    .from("scientific_bookmarks")
    .delete()
    .eq("user_id", user.id)
    .eq("resource_id", resourceId);

  if (error) throw error;

  return true;
}

// --------------------------------------------------
// SAVE READING PROGRESS
// --------------------------------------------------

export async function saveReadingProgress({
  resourceId,
  currentPage = 1,
  totalPages = null,
  completed = false,
}) {
  const user = await getCurrentUser();

  const { data: existing, error: checkError } = await supabase
    .from("scientific_reading_progress")
    .select("id")
    .eq("user_id", user.id)
    .eq("resource_id", resourceId)
    .maybeSingle();

  if (checkError) throw checkError;

  const progress = {
    current_page: Math.max(1, Number(currentPage) || 1),
    total_pages: totalPages ? Number(totalPages) : null,
    completed: Boolean(completed),
    last_read_at: new Date().toISOString(),
  };

  let result;

  if (existing) {
    result = await supabase
      .from("scientific_reading_progress")
      .update(progress)
      .eq("id", existing.id)
      .select()
      .single();
  } else {
    result = await supabase
      .from("scientific_reading_progress")
      .insert({
        user_id: user.id,
        resource_id: resourceId,
        ...progress,
      })
      .select()
      .single();
  }

  if (result.error) throw result.error;

  return result.data;
}

// --------------------------------------------------
// GET READING HISTORY
// --------------------------------------------------

export async function getScientificReadingHistory() {
  const user = await getCurrentUser();

  const { data, error } = await supabase
    .from("scientific_reading_progress")
    .select("*")
    .eq("user_id", user.id)
    .order("last_read_at", { ascending: false });

  if (error) throw error;

  const progress = data || [];
  const ids = progress.map(item => item.resource_id);

  if (!ids.length) return [];

  const { data: resources, error: resourceError } = await supabase
    .from("scientific_resources")
    .select("*")
    .in("id", ids);

  if (resourceError) throw resourceError;

  const mappedResources = await mapResources(resources);

  const resourceMap = new Map(
    mappedResources.map(item => [item.id, item])
  );

  return progress
    .map(item => ({
      ...item,
      resource: resourceMap.get(item.resource_id) || null,
    }))
    .filter(item => item.resource);
}

// --------------------------------------------------
// REPORT A RESOURCE
// --------------------------------------------------

export async function reportScientificResource({
  resourceId,
  reason,
  details = "",
}) {
  const user = await getCurrentUser();

  if (!reason?.trim()) {
    throw new Error("Select a reason for reporting.");
  }

  const { data, error } = await supabase
    .from("scientific_resource_reports")
    .insert({
      reporter_id: user.id,
      resource_id: resourceId,
      reason: reason.trim(),
      details: details.trim() || null,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}