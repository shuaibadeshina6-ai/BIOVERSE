import {
  askResearchAssistant,
} from "../lib/bioverseAI.js";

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
  const question = String(message || "").trim();

  if (!question) {
    throw new Error("Enter your research question first.");
  }

  return askResearchAssistant(question, {
    platform: "BIOVERSE",
    workspace: "Research AI",
    assistantType: "research",
    academicStandard: "University and postgraduate research",
    conversationHistory: Array.isArray(history)
      ? history.slice(-20)
      : [],
    ...context,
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