"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  FileText, 
  Search, 
  CheckCircle2, 
  Layout, 
  ArrowRight,
  Loader2,
  Users
} from "lucide-react";
import { SummarySchema } from "@/lib/schema";

const AGENTS = [
  { id: "cleaner", name: "Transcript Editor", icon: FileText, work: "Smoothing raw text & formatting" },
  { id: "segmenter", name: "Context Strategist", icon: Layout, work: "Identifying topical shifts" },
  { id: "analyst", name: "Insight Specialist", icon: Search, work: "Extracting core decisions" },
  { id: "tracker", name: "Action Manager", icon: CheckCircle2, work: "Defining next steps & owners" },
  { id: "editor", name: "Executive Voice", icon: Sparkles, work: "Synthesizing final report" }
];

export default function MeetingSummarizer() {
  const [transcript, setTranscript] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeAgentIndex, setActiveAgentIndex] = useState(-1);
  const [result, setResult] = useState<SummarySchema | null>(null);

  const simulateProcessing = async () => {
    if (!transcript.trim()) return;
    
    setIsProcessing(true);
    setResult(null);
    
    // Start the visual animation through agents
    const animationPromise = (async () => {
      for (let i = 0; i < AGENTS.length; i++) {
        setActiveAgentIndex(i);
        await new Promise(r => setTimeout(r, 600)); 
      }
    })();

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Processing failed");
      }
      
      const data = await response.json();
      
      // Wait for animation to finish or at least look deliberate
      await animationPromise;
      
      setResult(data);
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Something went wrong during agent collaboration.");
    } finally {
      setActiveAgentIndex(-1);
      setIsProcessing(false);
    }
  };

  const linkify = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.split(urlRegex).map((part, i) => {
      if (part.match(urlRegex)) {
        return (
          <a 
            key={i} 
            href={part} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="result-link"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="summarizer-container">
      <div className="glass premium-card" style={{ maxWidth: "1000px", margin: "2rem auto" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Users size={24} color="var(--primary)" />
            Agent Hub
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>Paste a meeting transcript or a YouTube URL to begin the multi-agent synthesis.</p>
        </div>

        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste transcript OR YouTube link (e.g., https://www.youtube.com/watch?v=...)"
          className="transcript-input"
        />

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}>
          <button 
            onClick={simulateProcessing} 
            disabled={isProcessing || !transcript.trim()}
            className="btn-primary"
          >
            {isProcessing ? <Loader2 className="animate-spin" /> : <Sparkles />}
            {isProcessing ? "Agents Collaborating..." : "Generate Summary"}
          </button>
        </div>

        {/* Agent Workflow Visualization */}
        <div className="agent-workflow">
          {AGENTS.map((agent, index) => (
            <motion.div 
              key={agent.id} 
              initial={false}
              animate={{
                opacity: index === activeAgentIndex || index < activeAgentIndex ? 1 : 0.4,
                y: index === activeAgentIndex ? -5 : 0,
                color: index < activeAgentIndex ? "#10b981" : index === activeAgentIndex ? "var(--primary)" : "white"
              }}
              className="agent-step"
            >
              <div className={`agent-icon-wrapper ${index === activeAgentIndex ? 'active' : ''}`}>
                <agent.icon size={20} />
              </div>
              <div className="agent-info">
                <span className="agent-name">{agent.name}</span>
                <span className="agent-work">{agent.work}</span>
              </div>
              {index < AGENTS.length - 1 && <ArrowRight size={16} className="arrow" />}
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass premium-card result-card"
            style={{ maxWidth: "1000px", margin: "2rem auto" }}
          >
            <div className="result-header">
              <h3 className="text-gradient">Executive Summary</h3>
              <div className="badge">Generated by Editor Agent</div>
            </div>
            
            <p className="summary-text">{linkify(result.summary)}</p>

            <div className="result-grid">
              <div className="result-section">
                <h4>Key Takeaways</h4>
                <ul>
                  {result.takeaways.map((t: string, i: number) => (
                    <li key={i}>{linkify(t)}</li>
                  ))}
                </ul>
              </div>

              <div className="result-section">
                <h4>Action Items</h4>
                <div className="actions-list">
                  {result.actionItems.map((item: string, i: number) => (
                    <div key={i} className="action-item">
                      <CheckCircle2 size={16} color="var(--primary)" />
                      <div>
                        <strong>{linkify(item)}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .summarizer-container {
          padding: 2rem;
        }
        .transcript-input {
          width: 100%;
          height: 200px;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          padding: 1.5rem;
          color: white;
          font-family: inherit;
          resize: none;
          outline: none;
          transition: border-color 0.3s ease;
        }
        .transcript-input:focus {
          border-color: var(--primary);
        }
        .agent-workflow {
          display: flex;
          justify-content: space-between;
          margin-top: 3rem;
          padding: 1rem;
          background: rgba(255,255,255,0.02);
          border-radius: 20px;
          overflow-x: auto;
          gap: 1rem;
        }
        .agent-step {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          opacity: 0.4;
          transition: all 0.5s ease;
          min-width: max-content;
        }
        .agent-step.active {
          opacity: 1;
          transform: translateY(-5px);
          color: var(--primary);
        }
        .agent-step.completed {
          opacity: 1;
          color: #10b981;
        }
        .agent-icon-wrapper {
          padding: 0.75rem;
          background: rgba(255,255,255,0.05);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .active .agent-icon-wrapper {
          background: rgba(139, 92, 246, 0.2);
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.3);
        }
        .agent-info {
          display: flex;
          flex-direction: column;
        }
        .agent-name {
          font-size: 0.85rem;
          font-weight: 600;
        }
        .agent-work {
          font-size: 0.7rem;
          opacity: 0.7;
        }
        .arrow {
          opacity: 0.2;
          margin-left: 0.5rem;
        }
        .result-card {
          border-top: 4px solid var(--primary);
        }
        .result-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        .summary-text {
          line-height: 1.7;
          color: var(--text-secondary);
          font-size: 1.1rem;
          margin-bottom: 2rem;
        }
        .result-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .result-grid { grid-template-columns: 1fr; }
        }
        .result-section h4 {
          margin-bottom: 1rem;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--primary);
        }
        .result-section ul {
          list-style: none;
        }
        .result-section li {
          margin-bottom: 0.75rem;
          padding-left: 1.5rem;
          position: relative;
        }
        .result-section li::before {
          content: "→";
          position: absolute;
          left: 0;
          color: var(--primary);
        }
        .action-item {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1rem;
          padding: 1rem;
          background: rgba(255,255,255,0.02);
          border-radius: 12px;
          align-items: center;
        }
        .action-item div {
          display: flex;
          flex-direction: column;
        }
        .action-item span {
          font-size: 0.75rem;
          opacity: 0.6;
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .result-link {
          color: var(--primary);
          text-decoration: underline;
          text-underline-offset: 4px;
          transition: opacity 0.2s ease;
        }
        .result-link:hover {
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
}
