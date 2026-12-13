import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Sparkles,
  Send,
  Plus,
  Search,
  Menu,
  X,
  MessageSquare,
  Microscope,
  BookOpen,
  FileText,
  FlaskConical,
  GraduationCap,
  ChevronRight,
  LoaderCircle,
  Trash2,
} from "lucide-react";

import "./research-ai.css";

const RESEARCH_MODES = [
  {
    id: "general",
    title: "Research Assistant",
    description: "General academic research guidance.",
    icon: Microscope,
    prompt: "Act as my academic research assistant.",
  },
  {
    id: "topic",
    title: "Topic Discovery",
    description: "Discover and refine research topics.",
    icon: Search,
    prompt: "Help me discover and develop a suitable research topic.",
  },
  {
    id: "methodology",
    title: "Research Methodology",
    description: "Research design and methods.",
    icon: FlaskConical,
    prompt: "Help me design an appropriate research methodology.",
  },
  {
    id: "literature",
    title: "Literature Review",
    description: "Review scientific literature critically.",
    icon: BookOpen,
    prompt: "Guide me through a critical scientific literature review.",
  },
  {
    id: "writing",
    title: "Academic Writing",
    description: "Improve academic research writing.",
    icon: FileText,
    prompt: "Help me improve my academic research writing.",
  },
  {
    id: "analysis",
    title: "Data Analysis",
    description: "Understand research data and interpretation.",
    icon: GraduationCap,
    prompt: "Guide me through my research data analysis.",
  },
];

const QUICK_PROMPTS = [
  {
    title: "Find a research topic",
    description: "Discover a feasible life-science research topic.",
    prompt:
      "Help me discover five feasible research topics in Life Sciences. Explain their relevance, research gaps and feasibility.",
    icon: Search,
  },
  {
    title: "Develop a proposal",
    description: "Build a structured research proposal.",
    prompt:
      "Guide me through developing a complete academic research proposal, step by step.",
    icon: FileText,
  },
  {
    title: "Review literature",
    description: "Understand and organise scientific literature.",
    prompt:
      "Teach me how to conduct a critical literature review for a scientific research project.",
    icon: BookOpen,
  },
  {
    title: "Choose a methodology",
    description: "Select suitable research methods.",
    prompt:
      "Help me select an appropriate research design and methodology for a biological science project.",
    icon: FlaskConical,
  },
];

export default function ResearchAI({
  conversations = [],
  activeConversationId = null,
  messages = [],
  loading = false,
  error = "",
  onNewConversation,
  onSelectConversation,
  onSendMessage,
  onSearchConversations,
}) {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("general");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const activeMode =
    RESEARCH_MODES.find((item) => item.id === mode) ||
    RESEARCH_MODES[0];

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchConversations?.(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, onSearchConversations]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  function handleSend(event) {
    event?.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    onSendMessage?.(message, mode);
    setInput("");
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  function startNewConversation() {
    setInput("");
    setSidebarOpen(false);
    onNewConversation?.();
  }

  function selectConversation(id) {
    onSelectConversation?.(id);
    setSidebarOpen(false);
  }

  function usePrompt(prompt) {
    setInput(prompt);
    inputRef.current?.focus();
  }

  return (
    <div className="research-ai">
      {sidebarOpen && (
        <button
          className="research-ai-overlay"
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close conversation sidebar"
        />
      )}

      <aside
        className={`research-ai-sidebar ${
          sidebarOpen ? "open" : ""
        }`}
      >
        <div className="research-ai-sidebar-header">
          <div className="research-ai-brand">
            <div className="research-ai-brand-icon">
              <Microscope size={23} />
            </div>

            <div>
              <strong>RESEARCH AI</strong>
              <span>BIOVERSE Intelligence</span>
            </div>
          </div>

          <button
            type="button"
            className="research-ai-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        <button
          type="button"
          className="research-ai-new"
          onClick={startNewConversation}
        >
          <Plus size={18} />
          New research conversation
        </button>

        <div className="research-ai-search">
          <Search size={17} />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search conversations..."
            aria-label="Search research conversations"
          />
        </div>

        <div className="research-ai-sidebar-label">
          RESEARCH TOOLS
        </div>

        <div className="research-ai-mode-list">
          {RESEARCH_MODES.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.id}
                className={
                  mode === item.id ? "active" : ""
                }
                onClick={() => setMode(item.id)}
              >
                <Icon size={17} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className="research-ai-sidebar-label">
          RECENT CONVERSATIONS
        </div>

        <div className="research-ai-history">
          {conversations.length === 0 ? (
            <div className="research-ai-empty-history">
              <MessageSquare size={20} />
              <span>No research conversations yet.</span>
            </div>
          ) : (
            conversations.map((conversation) => (
              <button
                type="button"
                key={conversation.id}
                className={
                  activeConversationId === conversation.id
                    ? "active"
                    : ""
                }
                onClick={() =>
                  selectConversation(conversation.id)
                }
              >
                <MessageSquare size={15} />

                <span>
                  {conversation.title || "Research conversation"}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="research-ai-sidebar-footer">
          <Sparkles size={17} />
          <div>
            <strong>Think critically.</strong>
            <span>Research responsibly.</span>
          </div>
        </div>
      </aside>

      <main className="research-ai-main">
        <header className="research-ai-topbar">
          <div className="research-ai-topbar-left">
            <button
              type="button"
              className="research-ai-menu"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open conversation sidebar"
            >
              <Menu size={21} />
            </button>

            <div>
              <strong>Research AI</strong>
              <span>Academic research companion</span>
            </div>
          </div>

          <div className="research-ai-status">
            <span />
            Research Workspace
          </div>
        </header>

        <section className="research-ai-content">
          {messages.length === 0 ? (
            <div className="research-ai-welcome">
              <div className="research-ai-welcome-icon">
                <Microscope size={30} />
              </div>

              <span className="research-ai-eyebrow">
                BIOVERSE RESEARCH INTELLIGENCE
              </span>

              <h1>
                Think deeper.
                <br />
                <span>Research smarter.</span>
              </h1>

              <p>
                Your intelligent academic research companion.
                Explore ideas, develop proposals, understand
                methodologies and strengthen your scientific work.
              </p>

              <div className="research-ai-prompts">
                {QUICK_PROMPTS.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      type="button"
                      key={item.title}
                      onClick={() => usePrompt(item.prompt)}
                    >
                      <div className="research-ai-prompt-icon">
                        <Icon size={20} />
                      </div>

                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.description}</span>
                      </div>

                      <ChevronRight size={17} />
                    </button>
                  );
                })}
              </div>

              <div className="research-ai-mode-indicator">
                <span>Current mode</span>
                <strong>{activeMode.title}</strong>
              </div>
            </div>
          ) : (
            <div className="research-ai-messages">
              {messages.map((message, index) => (
                <article
                  key={message.id || index}
                  className={`research-ai-message ${
                    message.role === "user" ? "user" : "assistant"
                  }`}
                >
                  <div className="research-ai-message-avatar">
                    {message.role === "user" ? (
                      <GraduationCap size={19} />
                    ) : (
                      <Bot size={19} />
                    )}
                  </div>

                  <div className="research-ai-message-body">
                    <strong>
                      {message.role === "user"
                        ? "You"
                        : "BIOVERSE Research AI"}
                    </strong>

                    <div className="research-ai-message-text">
                      {message.content}
                    </div>
                  </div>
                </article>
              ))}

              {loading && (
                <div className="research-ai-thinking">
                  <LoaderCircle size={19} />
                  Analysing your research question...
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </section>

        {error && (
          <div className="research-ai-error" role="alert">
            {error}
          </div>
        )}

        <footer className="research-ai-composer-area">
          <div className="research-ai-current-mode">
            <span>Working mode:</span>
            <select
              value={mode}
              onChange={(event) => setMode(event.target.value)}
              aria-label="Research AI mode"
            >
              {RESEARCH_MODES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <form
            className="research-ai-composer"
            onSubmit={handleSend}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your research question..."
              rows={2}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send research question"
            >
              {loading ? (
                <LoaderCircle size={19} />
              ) : (
                <Send size={19} />
              )}
            </button>
          </form>

          <p className="research-ai-disclaimer">
            AI-generated guidance requires academic verification.
            Always validate scientific claims and references.
          </p>
        </footer>
      </main>
    </div>
  );
}