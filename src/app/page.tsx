"use client";

import MeetingSummarizer from "@/components/MeetingSummarizer";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh" }}>
      {/* Navbar */}
      <nav className="glass" style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: "72px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderBottom: "1px solid var(--glass-border)",
        borderRadius: 0,
        width: "100%"
      }}>
        <div style={{ fontWeight: 800, fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ 
            width: "32px", 
            height: "32px", 
            background: "linear-gradient(135deg, var(--primary), var(--accent))",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Sparkles size={18} color="white" />
          </div>
          OmniSummary
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        paddingTop: "10rem", 
        paddingBottom: "5rem", 
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div className="hero-glow" />
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 1rem", position: "relative" }}>
          <div className="badge" style={{ marginBottom: "1.5rem" }}>Powered by Multi-Agent Intelligence</div>
          <h1 className="text-gradient" style={{ 
            fontSize: "clamp(2.5rem, 8vw, 4.5rem)", 
            lineHeight: 1.1, 
            fontWeight: 800,
            marginBottom: "1.5rem"
          }}>
            Meetings processed by a <br />team of specialists.
          </h1>
          <p style={{ 
            fontSize: "1.2rem", 
            color: "var(--text-secondary)", 
            lineHeight: 1.6, 
            maxWidth: "600px", 
            margin: "0 auto 2.5rem" 
          }}>
            Don&apos;t just summarize. Analyze. OmniSummary uses specialized AI agents to extract decisions, sentiment, and action items from your raw conversations.
          </p>
        </div>
      </section>

      {/* Main Component */}
      <section style={{ position: "relative", zIndex: 10 }}>
        <MeetingSummarizer />
      </section>

      {/* Footer */}
      <footer style={{ 
        padding: "5rem 2rem 2rem", 
        borderTop: "1px solid var(--glass-border)", 
        marginTop: "5rem",
        textAlign: "center",
        color: "var(--text-secondary)",
        fontSize: "0.9rem"
      }}>
        <p>© 2026 OmniSummary AI. Built for the future of work.</p>
      </footer>

      <style jsx>{`
        .hero-glow {
          position: absolute;
          top: -20%;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .nav-link {
          transition: color 0.3s ease;
        }
        .nav-link:hover {
          color: white;
        }
      `}</style>
    </main>
  );
}
