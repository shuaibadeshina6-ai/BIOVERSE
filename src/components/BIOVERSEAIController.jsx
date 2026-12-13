import { useCallback, useEffect, useState } from "react";

import BIOVERSEAIWorkspace from "./BIOVERSEAIWorkspace.jsx";

import { askBIOVERSEAI, AI_FEATURES } from "../services/ai.js";

import {
  createConversation,
  getConversations,
  getConversationMessages,
  saveConversationMessage,
  searchConversations,
} from "../services/ai-conversations.js";

export default function BIOVERSEAIController() {
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadConversations = useCallback(async () => {
    try {
      const result = await getConversations(40);
      setConversations(result);
    } catch (err) {
      console.error("Conversation loading failed:", err);
      setError(err.message || "Unable to load conversations.");
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const handleNewConversation = () => {
    setActiveConversationId(null);
    setMessages([]);
    setError("");
  };

  const handleSelectConversation = async (conversationId) => {
    setLoading(true);
    setError("");

    try {
      const result = await getConversationMessages(conversationId);

      setActiveConversationId(conversationId);

      setMessages(
        result.map((message) => ({
          id: message.id,
          role: message.role,
          content: message.content,
        }))
      );
    } catch (err) {
      setError(err.message || "Unable to open conversation.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearchConversations = async (term) => {
    try {
      const result = term.trim()
        ? await searchConversations(term)
        : await getConversations(40);

      setConversations(result);
    } catch (err) {
      console.error("Conversation search failed:", err);
    }
  };

  const handleSendMessage = async (message, mode = "tutor") => {
    if (!message.trim() || loading) return;

    setLoading(true);
    setError("");

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: message,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    try {
      let conversationId = activeConversationId;

      if (!conversationId) {
        const conversation = await createConversation({
          title: message.slice(0, 65),
          assistantType: "bioverse",
        });

        conversationId = conversation.id;

        setActiveConversationId(conversationId);
      }

      await saveConversationMessage({
        conversationId,
        role: "user",
        content: message,
      });

      const history = messages.map((item) => ({
        role: item.role,
        content: item.content,
      }));

      let feature = AI_FEATURES.TUTOR;
      let prompt = message;

      const context = {
        platform: "BIOVERSE",
        workspace: "BIOVERSE AI",
        learningMode: mode,
      };

      if (mode === "quiz") {
        feature = AI_FEATURES.QUIZ;
      }

      if (mode === "revision") {
        context.learningMode = "revision";
        context.instruction =
          "Act as a structured examination revision assistant. Explain concepts clearly, highlight important points and test understanding.";
      }

      if (mode === "evaluation") {
        feature = AI_FEATURES.EXPLANATION;

        prompt =
          "Evaluate the following student's answer. " +
          "Identify scientific accuracy, errors, missing points, " +
          "and provide an improved answer. Be constructive.\n\n" +
          message;
      }

      const response = await askBIOVERSEAI({
        message: prompt,
        feature,
        history,
        context,
      });

      const answer = response.answer;

      await saveConversationMessage({
        conversationId,
        role: "assistant",
        content: answer,
        metadata: {
          provider: response.provider || "Google Gemini",
          mode,
        },
      });

      setMessages((previous) => [
        ...previous,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: answer,
        },
      ]);

      await loadConversations();
    } catch (err) {
      console.error("BIOVERSE AI request failed:", err);

      setError(
        err.message || "BIOVERSE AI could not complete your request."
      );

      setMessages((previous) => [
        ...previous,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content:
            "I encountered a problem processing that request. " +
            "Please check your connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <div
          role="alert"
          style={{
            marginBottom: 12,
            padding: 12,
            borderRadius: 9,
            background: "#fff1f0",
            color: "#a33b35",
            fontSize: 12,
          }}
        >
          {error}
          <button
            type="button"
            onClick={() => setError("")}
            style={{
              float: "right",
              border: 0,
              background: "transparent",
              color: "inherit",
              cursor: "pointer",
            }}
          >
            Dismiss
          </button>
        </div>
      )}

      <BIOVERSEAIWorkspace
        conversations={conversations}
        activeConversationId={activeConversationId}
        messages={messages}
        loading={loading}
        onNewConversation={handleNewConversation}
        onSelectConversation={handleSelectConversation}
        onSendMessage={handleSendMessage}
        onSearchConversations={handleSearchConversations}
      />
    </div>
  );
}