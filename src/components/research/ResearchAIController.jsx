import {
  useCallback,
  useEffect,
  useState,
} from "react";

import ResearchAI from "./ResearchAI.jsx";

import {
  askResearchAI,
  createResearchConversation,
  getResearchConversations,
  getResearchMessages,
  saveResearchMessage,
} from "../../services/researchAIService.js";

export default function ResearchAIController() {
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] =
    useState(null);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadConversations = useCallback(async () => {
    try {
      const result = await getResearchConversations();
      setConversations(result);
    } catch (err) {
      console.error("Research conversations failed:", err);
      setError(
        err.message || "Unable to load research conversations."
      );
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
    if (!conversationId || loading) return;

    setLoading(true);
    setError("");

    try {
      const result = await getResearchMessages(conversationId);

      setActiveConversationId(conversationId);

      setMessages(
        result.map((item) => ({
          id: item.id,
          role: item.role,
          content: item.content,
        }))
      );
    } catch (err) {
      setError(
        err.message || "Unable to open research conversation."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearchConversations = useCallback(
    async (term) => {
      try {
        const all = await getResearchConversations();

        const filtered = term.trim()
          ? all.filter((item) =>
              item.title
                ?.toLowerCase()
                .includes(term.trim().toLowerCase())
            )
          : all;

        setConversations(filtered);
      } catch (err) {
        console.error("Research conversation search failed:", err);
      }
    },
    []
  );

  const handleSendMessage = async (message, mode) => {
    if (!message.trim() || loading) return;

    setLoading(true);
    setError("");

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: message,
    };

    const previousMessages = [...messages];

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    try {
      let conversationId = activeConversationId;

      if (!conversationId) {
        const conversation =
          await createResearchConversation(message);

        conversationId = conversation.id;

        setActiveConversationId(conversationId);
      }

      await saveResearchMessage({
        conversationId,
        role: "user",
        content: message,
      });

      const history = previousMessages.map((item) => ({
        role: item.role,
        content: item.content,
      }));

      const modeInstructions = {
        general:
          "Provide comprehensive academic research guidance.",
        topic:
          "Focus on research topic discovery, originality, relevance, research gaps and feasibility.",
        methodology:
          "Focus on research design, sampling, variables, data collection, methodology and limitations.",
        literature:
          "Focus on literature search strategies, critical literature review, scientific evidence and referencing.",
        writing:
          "Focus on academic writing, structure, clarity, scientific accuracy and proper scholarly presentation.",
        analysis:
          "Focus on research data, statistical methods, interpretation and scientific reasoning. Never invent results.",
      };

      const response = await askResearchAI({
        message,
        history,
        context: {
          researchMode: mode,
          researchInstructions:
            modeInstructions[mode] || modeInstructions.general,
          conversationId,
        },
      });

      const answer = response.answer;

      await saveResearchMessage({
        conversationId,
        role: "assistant",
        content: answer,
        metadata: {
          provider: response.provider || "Google Gemini",
          researchMode: mode,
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
      console.error("Research AI request failed:", err);

      setError(
        err.message ||
          "Research AI could not complete your request."
      );

      setMessages((previous) => [
        ...previous,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content:
            "I encountered a problem processing your research request. Please check your connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ResearchAI
      conversations={conversations}
      activeConversationId={activeConversationId}
      messages={messages}
      loading={loading}
      error={error}
      onNewConversation={handleNewConversation}
      onSelectConversation={handleSelectConversation}
      onSendMessage={handleSendMessage}
      onSearchConversations={handleSearchConversations}
    />
  );
}