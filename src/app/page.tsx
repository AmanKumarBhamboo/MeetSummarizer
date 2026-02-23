"use client";

import MeetingSummarizer from "@/components/MeetingSummarizer";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh" }}>
      {/* Navbar */}
      <nav className="glass navbar">
        <div className="nav-content">
          <div className="logo">
            <div className="logo-icon">
              <Sparkles size={18} color="white" />
            </div>
            OmniSummary
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-container">
          <div className="badge hero-badge">
            Powered by Multi-Agent Intelligence
          </div>
          <h1 className="text-gradient hero-title">
            Meetings processed by a <br className="desktop-br" />
            team of specialists.
          </h1>
          <p className="hero-subtitle">
            Don&apos;t just summarize. Analyze. OmniSummary uses specialized AI
            agents to extract decisions, sentiment, and action items from your
            raw conversations.
          </p>
        </div>
      </section>

      {/* Main Component */}
      <section className="main-content">
        <MeetingSummarizer />
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 OmniSummary AI. Built for the future of work.</p>
      </footer>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          height: 72px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-bottom: 1px solid var(--glass-border);
          border-radius: 0;
          width: 100%;
        }
        .nav-content {
          width: 100%;
          max-width: 1200px;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-weight: 800;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero {
          padding-top: 8rem;
          padding-bottom: 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .hero-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 1.5rem;
          position: relative;
        }
        .hero-badge {
          margin-bottom: 1.5rem;
        }
        .hero-title {
          font-size: clamp(2.2rem, 8vw, 4.5rem);
          line-height: 1.1;
          font-weight: 800;
          margin-bottom: 1.5rem;
        }
        .hero-subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto 2.5rem;
        }
        .main-content {
          position: relative;
          z-index: 10;
        }
        .footer {
          padding: 4rem 1.5rem 2rem;
          border-top: 1px solid var(--glass-border);
          margin-top: 4rem;
          text-align: center;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        .hero-glow {
          position: absolute;
          top: -20%;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 800px;
          background: radial-gradient(
            circle,
            rgba(139, 92, 246, 0.15) 0%,
            transparent 70%
          );
          pointer-events: none;
        }
        @media (max-width: 768px) {
          .hero {
            padding-top: 6rem;
            padding-bottom: 2rem;
          }
          .hero-subtitle {
            font-size: 1rem;
          }
          .desktop-br {
            display: none;
          }
          .nav-content {
            padding: 0 1rem;
          }
          .footer {
            padding: 3rem 1rem 1.5rem;
            margin-top: 2rem;
          }
        }
      `}</style>
    </main>
  );
}
