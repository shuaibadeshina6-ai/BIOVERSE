import {
  askBIOVERSEAI,
  AI_FEATURES,
} from "./ai.js";

import {
  createConversation,
  getConversations,
  getConversationMessages,
  saveConversationMessage,
} from "./ai-conversations.js";

export async function askResearchAI({
  message,
  history = [],
  context = {},
}) {
  if (!message?.trim()) {
    throw new Error("Enter your research question first.");
  }

  return askBIOVERSEAI({
    message: message.trim(),
    feature: AI_FEATURES.RESEARCH,
    history,
    context: {
      platform: "BIOVERSE",
      workspace: "Research AI",
      assistantType: "research",
      academicStandard: "University and postgraduate research",
      ...context,
    },
  });
}

export async function createResearchConversation(title) {
  return createConversation({
    title: title?.trim().slice(0, 65) || "New research conversation",
    assistantType: "research",
    discipline: null,
  });
}

export async function getResearchConversations() {
  const conversations = await getConversations(100);

  return conversations.filter(
    (conversation) =>
      conversation.assistant_type === "research"
  );
}

export async function getResearchMessages(conversationId) {
  return getConversationMessages(conversationId);
}

export async function saveResearchMessage({
  conversationId,
  role,
  content,
  metadata = {},
}) {
  return saveConversationMessage({
    conversationId,
    role,
    content,
    metadata: {
      ...metadata,
      assistantType: "research",
    },
  });
}