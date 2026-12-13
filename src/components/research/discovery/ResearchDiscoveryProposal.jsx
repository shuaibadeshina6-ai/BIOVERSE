import { useState } from "react";
import {
  Lightbulb,
  FileText,
  ArrowRight,
  BookOpen,
  Sparkles
} from "lucide-react";

import ResearchTopics from "../topics/ResearchTopics";
import ResearchProposalBuilder from "./ResearchProposalBuilder";

import "./research-discovery-proposal.css";

export default function ResearchDiscoveryProposal() {
  const [activeTab, setActiveTab] = useState("topics");

  return (
    <main className="research-discovery-page">
      <section className="rdp-header">
        <div className="rdp-header-content">
          <span className="rdp-eyebrow">
            BIOVERSE RESEARCH CENTRE
          </span>

          <h1>Research Discovery & Development</h1>

          <p>
            Discover scientific research opportunities, develop
            promising ideas and transform them into structured
            academic proposals.
          </p>
        </div>

        <div className="rdp-header-icon">
          <BookOpen size={43} />
        </div>
      </section>

      <section className="rdp-workflow">
        <div className="rdp-workflow-step">
          <div className="rdp-step-icon">
            <Lightbulb size={20} />
          </div>

          <div>
            <strong>Discover</strong>
            <span>Explore research ideas</span>
          </div>
        </div>

        <ArrowRight className="rdp-workflow-arrow" size={18} />

        <div className="rdp-workflow-step">
          <div className="rdp-step-icon">
            <FileText size={20} />
          </div>

          <div>
            <strong>Develop</strong>
            <span>Build your proposal</span>
          </div>
        </div>

        <ArrowRight className="rdp-workflow-arrow" size={18} />

        <div className="rdp-workflow-step">
          <div className="rdp-step-icon">
            <Sparkles size={20} />
          </div>

          <div>
            <strong>Prepare</strong>
            <span>Refine your research</span>
          </div>
        </div>
      </section>

      <nav
        className="rdp-tabs"
        aria-label="Research discovery navigation"
      >
        <button
          type="button"
          className={activeTab === "topics" ? "active" : ""}
          onClick={() => setActiveTab("topics")}
        >
          <Lightbulb size={18} />
          Topic Discovery
        </button>

        <button
          type="button"
          className={activeTab === "proposal" ? "active" : ""}
          onClick={() => setActiveTab("proposal")}
        >
          <FileText size={18} />
          Proposal Builder
        </button>
      </nav>

      <section className="rdp-content">
        {activeTab === "topics" ? (
          <ResearchTopics />
        ) : (
          <ResearchProposalBuilder />
        )}
      </section>
    </main>
  );
}