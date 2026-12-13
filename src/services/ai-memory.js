import { supabase } from "../lib/supabase.js";

function ensureSupabase() {
  if (!supabase) {
    throw new Error("BIOVERSE database is not configured.");
  }
}

async function getCurrentUser() {
  ensureSupabase();

  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  if (!data?.user) {
    throw new Error("Please sign in to manage your memories.");
  }

  return data.user;
}

// Retrieve memories belonging to the signed-in user.
export async function getMemories({
  status = "active",
  limit = 50,
} = {}) {
  const user = await getCurrentUser();

  let query = supabase
    .from("ai_memories")
    .select("*")
    .eq("user_id", user.id)
    .order("importance", { ascending: false })
    .order("updated_at", { ascending: false })
    .limit(limit);

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) throw error;

  return data || [];
}

// Save a new memory.
export async function saveMemory({
  title,
  content,
  memoryType = "learning_preference",
  importance = 3,
  sourceConversationId = null,
}) {
  const user = await getCurrentUser();

  if (!title?.trim() || !content?.trim()) {
    throw new Error("Memory title and content are required.");
  }

  const { data, error } = await supabase
    .from("ai_memories")
    .insert({
      user_id: user.id,
      title: title.trim(),
      content: content.trim(),
      memory_type: memoryType,
      importance: Math.min(5, Math.max(1, Number(importance) || 3)),
      source_conversation_id: sourceConversationId,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Update an existing memory.
export async function updateMemory(memoryId, updates = {}) {
  const user = await getCurrentUser();

  const allowedFields = [
    "title",
    "content",
    "memory_type",
    "importance",
    "status",
  ];

  const cleanUpdates = {};

  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      cleanUpdates[field] = updates[field];
    }
  }

  if (updates.memoryType !== undefined) {
    cleanUpdates.memory_type = updates.memoryType;
  }

  if (updates.importance !== undefined) {
    cleanUpdates.importance = Math.min(
      5,
      Math.max(1, Number(updates.importance) || 3)
    );
  }

  if (updates.title !== undefined) {
    cleanUpdates.title = updates.title.trim();
  }

  if (updates.content !== undefined) {
    cleanUpdates.content = updates.content.trim();
  }

  if (!Object.keys(cleanUpdates).length) {
    throw new Error("No valid memory changes were provided.");
  }

  cleanUpdates.updated_at = new Date().toISOString();

  const { data, error } = await supabase
    .from("ai_memories")
    .update(cleanUpdates)
    .eq("id", memoryId)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Archive a memory without permanently deleting it.
export async function archiveMemory(memoryId) {
  return updateMemory(memoryId, {
    status: "archived",
  });
}

// Restore an archived memory.
export async function restoreMemory(memoryId) {
  return updateMemory(memoryId, {
    status: "active",
  });
}

// Permanently delete a memory.
export async function deleteMemory(memoryId) {
  const user = await getCurrentUser();

  const { error } = await supabase
    .from("ai_memories")
    .delete()
    .eq("id", memoryId)
    .eq("user_id", user.id);

  if (error) throw error;

  return true;
}

// Retrieve active memories for future AI conversations.
export async function getActiveMemoryContext(limit = 20) {
  const memories = await getMemories({
    status: "active",
    limit,
  });

  return memories.map((memory) => ({
    type: memory.memory_type,
    title: memory.title,
    content: memory.content,
    importance: memory.importance,
  }));
}

export default {
  getMemories,
  saveMemory,
  updateMemory,
  archiveMemory,
  restoreMemory,
  deleteMemory,
  getActiveMemoryContext,
};