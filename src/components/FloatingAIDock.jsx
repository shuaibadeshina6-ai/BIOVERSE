import { useState } from "react";
import {
  Bot,
  X,
  Maximize2,
  Minimize2,
  Sparkles,
} from "lucide-react";

import "../styles/floating-ai-dock.css";

export default function FloatingAIDock({
  children,
  title = "BIOVERSE AI",
  subtitle = "Your Life Sciences companion",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  function closeDock() {
    setIsOpen(false);
    setIsExpanded(false);
  }

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="bioverse-ai-fab"
          onClick={() => setIsOpen(true)}
          aria-label="Open BIOVERSE AI"
        >
          <Bot size={25} />
          <span className="bioverse-ai-fab-pulse" />
          <span className="bioverse-ai-fab-label">
            Ask BIOVERSE AI
          </span>
        </button>
      )}

      {isOpen && (
        <div
          className={`bioverse-ai-dock ${
            isExpanded ? "dock-expanded" : ""
          }`}
        >
          <header className="bioverse-ai-dock-header">
            <div className="bioverse-ai-dock-brand">
              <div className="bioverse-ai-dock-icon">
                <Sparkles size={20} />
              </div>

              <div>
                <h3>{title}</h3>
                <p>{subtitle}</p>
              </div>
            </div>

            <div className="bioverse-ai-dock-actions">
              <button
                type="button"
                onClick={() =>
                  setIsExpanded((current) => !current)
                }
                aria-label={
                  isExpanded ? "Minimize assistant" : "Expand assistant"
                }
              >
                {isExpanded ? (
                  <Minimize2 size={18} />
                ) : (
                  <Maximize2 size={18} />
                )}
              </button>

              <button
                type="button"
                onClick={closeDock}
                aria-label="Close assistant"
              >
                <X size={20} />
              </button>
            </div>
          </header>

          <div className="bioverse-ai-dock-content">
            {children || (
              <div className="bioverse-ai-dock-empty">
                <Bot size={35} />
                <h3>AI workspace coming together</h3>
                <p>
                  Your intelligent Life Sciences assistant
                  will appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}