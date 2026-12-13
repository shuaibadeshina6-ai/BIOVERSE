import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Plus,
  Search,
  Send,
  Sparkles,
  BookOpen,
  Brain,
  ClipboardList,
  GraduationCap,
  Menu,
  X,
  MessageSquare,
  ChevronDown,
  Microscope,
  UserRound,
} from "lucide-react";

import "../styles/bioverse-ai-workspace.css";

const AI_MODES = [
  {
    id: "tutor",
    name: "Science Tutor",
    description: "Understand scientific concepts.",
    icon: GraduationCap,
  },
  {
    id: "revision",
    name: "Revision Assistant",
    description: "Revise and prepare for exams.",
    icon: BookOpen,
  },
  {
    id: "quiz",
    name: "Quiz Generator",
    description: "Generate practice questions.",
    icon: ClipboardList,
  },
  {
    id: "evaluation",
    name: "Answer Evaluator",
    description: "Review and improve your answers.",
    icon: Brain,
  },
];

const SUGGESTIONS = [
  {
    title: "Understand a concept",
    prompt:
      "Teach me a difficult Life Sciences concept step by step.",
    icon: BookOpen,
  },
  {
    title: "Prepare for an exam",
    prompt:
      "Help me create a structured revision plan for my next examination.",
    icon: GraduationCap,
  },
  {
    title: "Test my knowledge",
    prompt:
      "Generate challenging Life Sciences practice questions for me.",
    icon: ClipboardList,
  },
  {
    title: "Explore science",
    prompt:
      "Introduce me to an interesting scientific discovery and explain its significance.",
    icon: Microscope,
  },
];

export default function BIOVERSEAIWorkspace({
  conversations = [],
  activeConversationId = null,
  messages = [],
  loading = false,
  onNewConversation,
  onSelectConversation,
  onSendMessage,
  onSearchConversations,
  onModeChange,
  initialMode = "tutor",
}) {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState(initialMode);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modeOpen, setModeOpen] = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const searchCallbackRef = useRef(onSearchConversations);

  const activeMode =
    AI_MODES.find((item) => item.id === mode) || AI_MODES[0];

  const ModeIcon = activeMode.icon;

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    searchCallbackRef.current = onSearchConversations;
  }, [onSearchConversations]);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchCallbackRef.current?.(search.trim());
    }, 250);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(
      textarea.scrollHeight,
      180
    )}px`;
  }, [input]);

  function changeMode(nextMode) {
    const selectedMode = AI_MODES.find(
      (item) => item.id === nextMode
    );

    if (!selectedMode) return;

    setMode(nextMode);
    setModeOpen(false);
    onModeChange?.(nextMode);
  }

  function startNewChat() {
    setInput("");
    setSearch("");
    setSidebarOpen(false);
    onNewConversation?.();
  }

  function selectChat(id) {
    if (!id) return;

    onSelectConversation?.(id);
    setSidebarOpen(false);
  }

  function sendMessage(event) {
    event?.preventDefault();

    const message = input.trim();

    if (!message || loading || !onSendMessage) return;

    onSendMessage(message, mode);
    setInput("");
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  function useSuggestion(prompt) {
    setInput(prompt);
    textareaRef.current?.focus();
  }

  return (
    <div className="bv-ai-workspace">
      {sidebarOpen && (
        <button
          type="button"
          className="bv-ai-mobile-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <aside
        className={`bv-ai-sidebar ${
          sidebarOpen ? "bv-ai-sidebar-open" : ""
        }`}
      >
        <div className="bv-ai-sidebar-header">
          <div className="bv-ai-logo">
            <div className="bv-ai-logo-icon">
              <Bot size={21} />
            </div>

            <div>
              <strong>BIOVERSE AI</strong>
              <span>Intelligent Science Companion</span>
            </div>
          </div>

          <button
            type="button"
            className="bv-ai-close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        <button
          type="button"
          className="bv-ai-new-chat"
          onClick={startNewChat}
          disabled={!onNewConversation}
        >
          <Plus size={18} />
          <span>New conversation</span>
        </button>

        <div className="bv-ai-search">
          <Search size={17} />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search conversations..."
            aria-label="Search conversations"
          />
        </div>

        <div className="bv-ai-sidebar-section">
          <span className="bv-ai-section-label">
            AI TOOLS
          </span>

          <div className="bv-ai-mode-list">
            {AI_MODES.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  key={item.id}
                  className={`bv-ai-mode-item ${
                    mode === item.id ? "active" : ""
                  }`}
                  onClick={() => changeMode(item.id)}
                >
                  <Icon size={17} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bv-ai-sidebar-section bv-ai-history">
          <div className="bv-ai-history-heading">
            <span className="bv-ai-section-label">
              RECENT CONVERSATIONS
            </span>
          </div>

          <div className="bv-ai-conversation-list">
            {conversations.length === 0 ? (
              <div className="bv-ai-empty-history">
                <MessageSquare size={19} />
                <p>No conversations found.</p>
              </div>
            ) : (
              conversations.map((conversation) => (
                <button
                  type="button"
                  key={conversation.id}
                  className={`bv-ai-conversation-item ${
                    activeConversationId === conversation.id
                      ? "active"
                      : ""
                  }`}
                  onClick={() => selectChat(conversation.id)}
                >
                  <MessageSquare size={15} />

                  <span>
                    {conversation.title || "New conversation"}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="bv-ai-sidebar-footer">
          <div className="bv-ai-footer-icon">
            <Sparkles size={17} />
          </div>

          <div>
            <strong>Explore. Learn. Discover.</strong>
            <span>Powered by BIOVERSE</span>
          </div>
        </div>
      </aside>

      <main className="bv-ai-main">
        <header className="bv-ai-topbar">
          <div className="bv-ai-topbar-left">
            <button
              type="button"
              className="bv-ai-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={21} />
            </button>

            <div className="bv-ai-topbar-brand">
              <div className="bv-ai-topbar-icon">
                <Bot size={19} />
              </div>

              <div>
                <strong>BIOVERSE AI</strong>
                <span>Your science companion</span>
              </div>
            </div>
          </div>

          <div className="bv-ai-mode-selector">
            <button
              type="button"
              onClick={() => setModeOpen((open) => !open)}
              className="bv-ai-mode-trigger"
              aria-expanded={modeOpen}
            >
              <ModeIcon size={16} />
              <span>{activeMode.name}</span>
              <ChevronDown size={15} />
            </button>

            {modeOpen && (
              <div className="bv-ai-mode-dropdown">
                {AI_MODES.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => changeMode(item.id)}
                    >
                      <Icon size={17} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </header>

        <section className="bv-ai-chat-area">
          {messages.length === 0 ? (
            <div className="bv-ai-welcome">
              <div className="bv-ai-welcome-symbol">
                <Sparkles size={29} />
              </div>

              <span className="bv-ai-welcome-label">
                YOUR INTELLIGENT SCIENCE COMPANION
              </span>

              <h1>
                Explore Life.
                <br />
                <span>Understand Science.</span>
              </h1>

              <p>
                Welcome to BIOVERSE AI. Ask questions,
                understand complex concepts, revise,
                practise and explore the world of Life Sciences.
              </p>

              <div className="bv-ai-suggestions">
                {SUGGESTIONS.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      type="button"
                      key={item.title}
                      onClick={() => useSuggestion(item.prompt)}
                    >
                      <div className="bv-ai-suggestion-icon">
                        <Icon size={19} />
                      </div>

                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.prompt}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bv-ai-messages">
              {messages.map((message, index) => {
                const isUser = message.role === "user";

                return (
                  <article
                    key={message.id || index}
                    className={`bv-ai-message ${
                      isUser ? "bv-ai-user-message" : ""
                    }`}
                  >
                    <div className="bv-ai-message-avatar">
                      {isUser ? (
                        <UserRound size={18} />
                      ) : (
                        <Bot size={19} />
                      )}
                    </div>

                    <div className="bv-ai-message-body">
                      <strong>
                        {isUser ? "You" : "BIOVERSE AI"}
                      </strong>

                      <div className="bv-ai-message-content">
                        {message.content}
                      </div>
                    </div>
                  </article>
                );
              })}

              {loading && (
                <div className="bv-ai-thinking">
                  <Bot size={18} />
                  <span>BIOVERSE AI is thinking...</span>

                  <div className="bv-ai-thinking-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </section>

        <footer className="bv-ai-composer-area">
          <form
            className="bv-ai-composer"
            onSubmit={sendMessage}
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask BIOVERSE AI about Life Sciences..."
              rows={1}
              maxLength={4000}
              disabled={loading}
              aria-label="Message BIOVERSE AI"
            />

            <div className="bv-ai-composer-bottom">
              <span>
                <Sparkles size={13} />
                AI can make mistakes. Verify important information.
              </span>

              <button
                type="submit"
                disabled={
                  !input.trim() || loading || !onSendMessage
                }
                aria-label="Send message"
              >
                <Send size={17} />
              </button>
            </div>
          </form>

          <p className="bv-ai-composer-note">
            BIOVERSE AI supports learning and scientific exploration.
          </p>
        </footer>
      </main>
    </div>
  );
}