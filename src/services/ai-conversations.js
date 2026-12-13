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
    throw new Error("Please sign in to continue.");
  }

  return data.user;
}

export async function createConversation({
  title = "New conversation",
  assistantType = "bioverse",
  discipline = null,
} = {}) {
  const user = await getCurrentUser();

  const { data, error } = await supabase
    .from("ai_conversations")
    .insert({
      user_id: user.id,
      title,
      assistant_type: assistantType,
      discipline,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function getConversations(limit = 40) {
  const user = await getCurrentUser();

  const { data, error } = await supabase
    .from("ai_conversations")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(limit);

  if (error) throw error;

  return data || [];
}

export async function getConversationMessages(conversationId) {
  const user = await getCurrentUser();

  if (!conversationId) {
    throw new Error("Conversation ID is required.");
  }

  const { data, error } = await supabase
    .from("ai_messages")
    .select("*")
    .eq("conversation_id", conversationId)
    .eq("user_id", user.id)
    .order("created_at", { ascending: true });

  if (error) throw error;

  return data || [];
}

export async function saveConversationMessage({
  conversationId,
  role,
  content,
  metadata = {},
}) {
  const user = await getCurrentUser();

  if (!conversationId || !content?.trim()) {
    throw new Error("Conversation and message content are required.");
  }

  if (!["user", "assistant"].includes(role)) {
    throw new Error("Invalid message role.");
  }

  const { data, error } = await supabase
    .from("ai_messages")
    .insert({
      conversation_id: conversationId,
      user_id: user.id,
      role,
      content: content.trim(),
      metadata,
    })
    .select()
    .single();

  if (error) throw error;

  const { error: updateError } = await supabase
    .from("ai_conversations")
    .update({
      updated_at: new Date().toISOString(),
    })
    .eq("id", conversationId)
    .eq("user_id", user.id);

  if (updateError) throw updateError;

  return data;
}

export async function renameConversation(conversationId, title) {
  const user = await getCurrentUser();

  if (!title?.trim()) {
    throw new Error("A conversation title is required.");
  }

  const { data, error } = await supabase
    .from("ai_conversations")
    .update({
      title: title.trim(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", conversationId)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function searchConversations(searchTerm) {
  const user = await getCurrentUser();

  if (!searchTerm?.trim()) {
    return getConversations();
  }

  const { data, error } = await supabase
    .from("ai_conversations")
    .select("*")
    .eq("user_id", user.id)
    .ilike("title", `%${searchTerm.trim()}%`)
    .order("updated_at", { ascending: false });

  if (error) throw error;

  return data || [];
}