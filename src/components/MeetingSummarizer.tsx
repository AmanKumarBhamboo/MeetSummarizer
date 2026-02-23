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
  Users,
  Send,
  MessageSquare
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
  const [activeTranscript, setActiveTranscript] = useState("");
  const [question, setQuestion] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const [chatHistory, setChatHistory] = useState<{q: string, a: string}[]>([]);

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isAsking || !activeTranscript) return;

    setIsAsking(true);
    const currentQuestion = question;
    setQuestion("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: activeTranscript, question: currentQuestion }),
      });

      if (!response.ok) throw new Error("Failed to get answer");

      const data = await response.json();
      setChatHistory(prev => [...prev, { q: currentQuestion, a: data.answer }]);
    } catch (error) {
      console.error(error);
      alert("Could not get an answer. Please try again.");
    } finally {
      setIsAsking(false);
    }
  };
  const simulateProcessing = async () => {
    if (!transcript.trim()) return;
    
    setIsProcessing(true);
    setResult(null);
    setActiveTranscript(""); 
    setChatHistory([]); // Clear chat history for new summary
    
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
      await animationPromise;
      setResult(data);
      setActiveTranscript(data.fullTranscript);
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
          <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="result-link">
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

        {/* Progress Bar & Status Feed */}
        {isProcessing && (
          <div style={{ marginTop: "2rem" }}>
            <div className="status-header">
              <span className="pulse-dot"></span>
              <span style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: 600 }}>
                {activeAgentIndex >= 0 ? AGENTS[activeAgentIndex].name + " is " + AGENTS[activeAgentIndex].work.toLowerCase() : "Initializing agents..."}
              </span>
            </div>
            <div className="progress-track">
              <motion.div 
                className="progress-fill" 
                initial={{ width: "0%" }}
                animate={{ width: `${((activeAgentIndex + 1) / AGENTS.length) * 100}%` }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
              />
            </div>
          </div>
        )}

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
          <div style={{ maxWidth: "1000px", margin: "2rem auto" }}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass premium-card result-card"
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
              </div>
            </motion.div>

            {/* Follow-up Question Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass premium-card chat-section"
              style={{ marginTop: "2rem" }}
            >
              <div className="chat-header">
                <MessageSquare size={20} color="var(--primary)" />
                <h4>Ask anything about the video</h4>
              </div>

              {chatHistory.length > 0 && (
                <div className="chat-history">
                  {chatHistory.map((chat, i) => (
                    <div key={i} className="chat-message-pair">
                      <div className="chat-q"><strong>Q:</strong> {chat.q}</div>
                      <div className="chat-a"><strong>A:</strong> {chat.a}</div>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleAskQuestion} className="chat-input-wrapper">
                <input 
                  type="text" 
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask a follow-up question..."
                  className="chat-input"
                  disabled={isAsking}
                />
                <button type="submit" className="chat-send-btn" disabled={isAsking || !question.trim()}>
                  {isAsking ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                </button>
              </form>
            </motion.div>
          </div>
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
          word-break: break-word;
          overflow-wrap: break-word;
        }
        .result-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        .result-section {
          min-width: 0; /* Fix for Safari grid overflow */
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
          word-break: break-word;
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
          word-break: break-word;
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
        .chat-section {
          padding: 1.5rem;
          border-top: 1px solid var(--glass-border);
        }
        .chat-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }
        .chat-header h4 {
          font-size: 1rem;
          font-weight: 600;
        }
        .chat-history {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
          max-height: 400px;
          overflow-y: auto;
          padding-right: 0.5rem;
        }
        .chat-message-pair {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          border: 1px solid var(--glass-border);
        }
        .chat-q {
          color: var(--primary);
          font-weight: 600;
          font-size: 0.9rem;
        }
        .chat-a {
          color: var(--text-secondary);
          line-height: 1.5;
          font-size: 0.95rem;
        }
        .chat-input-wrapper {
          display: flex;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.03);
          padding: 0.5rem;
          border-radius: 12px;
          border: 1px solid var(--glass-border);
        }
        .chat-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: white;
          padding: 0.5rem;
          font-family: inherit;
        }
        .chat-send-btn {
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0.5rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .chat-send-btn:hover:not(:disabled) {
          background: var(--primary-hover);
          transform: scale(1.05);
        }
        .chat-send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .progress-track {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          overflow: hidden;
          margin-top: 0.75rem;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--accent));
          box-shadow: 0 0 10px var(--primary);
        }
        .status-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }
        .pulse-dot {
          width: 8px;
          height: 8px;
          background: var(--primary);
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.4); }
          70% { transform: scale(1.1); opacity: 0.8; box-shadow: 0 0 0 10px rgba(139, 92, 246, 0); }
          100% { transform: scale(1); opacity: 1; box-shadow: 0 0 0 0 rgba(139, 92, 246, 0); }
        }
      `}</style>
    </div>
  );
}
