"use client";
import { useState, useEffect, useRef } from "react";

// ─── Minimal icon components (no extra packages needed) ───────────────────────
const IconShield = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7l-9-5z"/>
  </svg>
);
const IconZap = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const IconGlobe = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);
const IconLock = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const IconCheck = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconArrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);

// ─── Animated counter hook ─────────────────────────────────────────────────────
function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const txCount = useCounter(148293, 1800, statsVisible);
  const userCount = useCounter(12400, 2000, statsVisible);
  const volumeCount = useCounter(98, 1600, statsVisible);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const handleConnect = () => setWalletConnected(!walletConnected);

  return (
    <>
      {/* ── Global styles injected ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --gold: #C9A84C;
          --gold-bright: #F0C96B;
          --gold-dim: #7A6230;
          --bg: #070707;
          --bg2: #0D0D0D;
          --bg3: #111111;
          --surface: #161616;
          --border: rgba(201,168,76,0.15);
          --border-bright: rgba(201,168,76,0.4);
          --text: #E8E8E2;
          --text-dim: #7A7A72;
          --font-display: 'Bebas Neue', sans-serif;
          --font-body: 'DM Sans', sans-serif;
          --font-mono: 'DM Mono', monospace;
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          font-weight: 300;
          overflow-x: hidden;
        }

        /* ── Scrollbar ── */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--gold-dim); border-radius: 2px; }

        /* ── Grid bg ── */
        .grid-bg {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%);
        }

        /* ── Glow orbs ── */
        .orb {
          position: absolute; border-radius: 50%;
          filter: blur(100px); pointer-events: none; will-change: transform;
        }
        .orb-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%);
          top: -100px; left: -100px;
          animation: float1 12s ease-in-out infinite;
        }
        .orb-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%);
          top: 100px; right: -80px;
          animation: float2 15s ease-in-out infinite;
        }
        @keyframes float1 {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(40px, 60px); }
        }
        @keyframes float2 {
          0%,100% { transform: translate(0,0); }
          50% { transform: translate(-30px, 40px); }
        }

        /* ── Animations ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        @keyframes pulse-border {
          0%,100% { border-color: rgba(201,168,76,0.3); }
          50% { border-color: rgba(201,168,76,0.7); }
        }
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .fade-up { animation: fadeUp 0.7s ease forwards; }
        .fade-up-1 { animation: fadeUp 0.7s 0.1s ease both; }
        .fade-up-2 { animation: fadeUp 0.7s 0.25s ease both; }
        .fade-up-3 { animation: fadeUp 0.7s 0.4s ease both; }
        .fade-up-4 { animation: fadeUp 0.7s 0.55s ease both; }

        /* ── Nav ── */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 48px;
          border-bottom: 1px solid transparent;
          transition: background 0.3s, border-color 0.3s;
          background: rgba(7,7,7,0.8);
          backdrop-filter: blur(20px);
          border-bottom-color: var(--border);
        }
        .nav-logo {
          font-family: var(--font-display);
          font-size: 26px;
          letter-spacing: 3px;
          color: var(--gold);
        }
        .nav-links {
          display: flex; gap: 36px; list-style: none;
        }
        .nav-links a {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--text-dim);
          text-decoration: none;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--gold); }

        /* ── Buttons ── */
        .btn-primary {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 14px 28px;
          background: var(--gold);
          color: #070707;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          border: none; cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
          transition: background 0.2s, transform 0.15s;
        }
        .btn-primary:hover { background: var(--gold-bright); transform: translateY(-1px); }
        .btn-primary:active { transform: translateY(0); }

        .btn-outline {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 13px 27px;
          background: transparent;
          color: var(--gold);
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 2px;
          text-transform: uppercase;
          border: 1px solid var(--border-bright);
          cursor: pointer;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
          transition: background 0.2s, border-color 0.2s;
        }
        .btn-outline:hover { background: rgba(201,168,76,0.08); border-color: var(--gold); }

        .btn-wallet {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 10px 20px;
          background: transparent;
          border: 1px solid var(--border-bright);
          color: var(--gold);
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
          animation: pulse-border 3s ease infinite;
        }
        .btn-wallet:hover { background: rgba(201,168,76,0.1); }
        .btn-wallet.connected { background: rgba(201,168,76,0.12); animation: none; border-color: var(--gold); }

        /* ── Hero ── */
        .hero {
          position: relative; overflow: hidden;
          min-height: 100vh;
          display: flex; flex-direction: column;
          justify-content: center;
          padding: 140px 48px 80px;
        }
        .hero-eyebrow {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 24px;
          display: flex; align-items: center; gap: 12px;
        }
        .hero-eyebrow::before {
          content: '';
          display: block; width: 40px; height: 1px;
          background: var(--gold);
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(64px, 10vw, 140px);
          line-height: 0.9;
          letter-spacing: 2px;
          color: var(--text);
          max-width: 900px;
          margin-bottom: 32px;
        }
        .hero-title span { color: var(--gold); }
        .hero-sub {
          font-size: 17px;
          line-height: 1.7;
          color: var(--text-dim);
          max-width: 520px;
          margin-bottom: 48px;
          font-weight: 300;
        }
        .hero-actions {
          display: flex; gap: 16px; flex-wrap: wrap;
          margin-bottom: 80px;
        }

        /* ── Ticker ── */
        .ticker-wrap {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 12px 0;
          overflow: hidden;
          background: rgba(201,168,76,0.03);
        }
        .ticker-track {
          display: flex; width: max-content;
          animation: ticker 30s linear infinite;
        }
        .ticker-item {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 2px;
          color: var(--text-dim);
          padding: 0 40px;
          white-space: nowrap;
        }
        .ticker-item span { color: var(--gold); margin-right: 8px; }

        /* ── Stats ── */
        .stats-section {
          padding: 80px 48px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
        }
        .stat-block {
          background: var(--bg2);
          padding: 48px 40px;
          position: relative; overflow: hidden;
        }
        .stat-block::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
        }
        .stat-num {
          font-family: var(--font-display);
          font-size: 64px;
          color: var(--gold);
          line-height: 1;
          margin-bottom: 8px;
        }
        .stat-label {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--text-dim);
        }

        /* ── Features ── */
        .section {
          padding: 120px 48px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .section-label {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 16px;
        }
        .section-title {
          font-family: var(--font-display);
          font-size: clamp(40px, 5vw, 72px);
          line-height: 0.95;
          letter-spacing: 1px;
          margin-bottom: 64px;
          max-width: 600px;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1px;
          background: var(--border);
        }
        .feature-card {
          background: var(--bg2);
          padding: 48px;
          position: relative;
          transition: background 0.3s;
          overflow: hidden;
        }
        .feature-card:hover { background: var(--surface); }
        .feature-card::after {
          content: '';
          position: absolute; bottom: 0; left: 0; right: 0; height: 0;
          background: linear-gradient(0deg, rgba(201,168,76,0.06), transparent);
          transition: height 0.4s;
        }
        .feature-card:hover::after { height: 100%; }
        .feature-icon {
          width: 48px; height: 48px;
          border: 1px solid var(--border-bright);
          display: flex; align-items: center; justify-content: center;
          color: var(--gold);
          margin-bottom: 24px;
          position: relative; z-index: 1;
        }
        .feature-title {
          font-family: var(--font-display);
          font-size: 28px;
          letter-spacing: 1px;
          margin-bottom: 12px;
          position: relative; z-index: 1;
        }
        .feature-desc {
          font-size: 15px;
          line-height: 1.7;
          color: var(--text-dim);
          font-weight: 300;
          position: relative; z-index: 1;
        }

        /* ── How it works ── */
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          counter-reset: steps;
        }
        .step-card {
          position: relative;
          padding: 40px 32px;
          border: 1px solid var(--border);
          background: var(--bg2);
          counter-increment: steps;
          transition: border-color 0.3s;
        }
        .step-card:hover { border-color: var(--border-bright); }
        .step-num {
          font-family: var(--font-display);
          font-size: 80px;
          color: rgba(201,168,76,0.08);
          line-height: 1;
          position: absolute; top: 16px; right: 24px;
        }
        .step-title {
          font-family: var(--font-display);
          font-size: 24px;
          letter-spacing: 1px;
          margin-bottom: 12px;
          color: var(--text);
        }
        .step-desc {
          font-size: 14px;
          line-height: 1.7;
          color: var(--text-dim);
        }
        .step-tag {
          display: inline-block;
          margin-top: 20px;
          padding: 4px 12px;
          background: rgba(201,168,76,0.1);
          border: 1px solid var(--border-bright);
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--gold);
        }

        /* ── Pricing ── */
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
        }
        .price-card {
          background: var(--bg2);
          padding: 48px 40px;
          position: relative;
        }
        .price-card.featured {
          background: var(--surface);
        }
        .price-card.featured::before {
          content: 'MOST POPULAR';
          position: absolute; top: -1px; left: 50%; transform: translateX(-50%);
          background: var(--gold);
          color: #070707;
          font-family: var(--font-mono);
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 2px;
          padding: 4px 16px;
        }
        .price-tier {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 20px;
        }
        .price-amount {
          font-family: var(--font-display);
          font-size: 56px;
          line-height: 1;
          margin-bottom: 4px;
        }
        .price-period {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 1px;
          color: var(--text-dim);
          margin-bottom: 32px;
        }
        .price-divider {
          height: 1px; background: var(--border); margin: 32px 0;
        }
        .price-features {
          list-style: none; display: flex; flex-direction: column; gap: 14px;
          margin-bottom: 40px;
        }
        .price-features li {
          display: flex; align-items: center; gap: 10px;
          font-size: 14px;
          color: var(--text-dim);
        }
        .price-features li .check { color: var(--gold); flex-shrink: 0; }

        /* ── CTA ── */
        .cta-section {
          position: relative; overflow: hidden;
          padding: 120px 48px;
          background: var(--bg2);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          text-align: center;
        }
        .cta-title {
          font-family: var(--font-display);
          font-size: clamp(48px, 7vw, 96px);
          line-height: 0.95;
          letter-spacing: 2px;
          margin-bottom: 24px;
        }
        .cta-title span { color: var(--gold); }
        .cta-sub {
          font-size: 16px;
          color: var(--text-dim);
          margin-bottom: 48px;
          max-width: 480px;
          margin-left: auto;
          margin-right: auto;
        }
        .cta-actions {
          display: flex; justify-content: center;
          gap: 16px; flex-wrap: wrap;
        }

        /* ── Footer ── */
        footer {
          padding: 48px;
          display: flex; align-items: center; justify-content: space-between;
          border-top: 1px solid var(--border);
          flex-wrap: wrap; gap: 16px;
        }
        .footer-logo {
          font-family: var(--font-display);
          font-size: 22px; letter-spacing: 3px;
          color: var(--gold-dim);
        }
        .footer-copy {
          font-family: var(--font-mono);
          font-size: 11px; letter-spacing: 1px;
          color: var(--text-dim);
        }
        .footer-links {
          display: flex; gap: 28px; list-style: none;
        }
        .footer-links a {
          font-family: var(--font-mono);
          font-size: 10px; letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--text-dim);
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-links a:hover { color: var(--gold); }

        /* ── Scanline effect on hero ── */
        .scanline {
          position: absolute; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(201,168,76,0.15), transparent);
          animation: scanline 8s linear infinite;
          pointer-events: none;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          nav { padding: 18px 24px; }
          .nav-links { display: none; }
          .hero { padding: 120px 24px 60px; }
          .section { padding: 80px 24px; }
          .features-grid, .pricing-grid { grid-template-columns: 1fr; }
          .stats-section { grid-template-columns: 1fr; padding: 0; }
          .steps-grid { grid-template-columns: 1fr; }
          footer { padding: 32px 24px; flex-direction: column; }
          .cta-section { padding: 80px 24px; }
        }
      `}</style>

      {/* ── NAV ────────────────────────────────────────────────── */}
      <nav>
        <div className="nav-logo">VAULTEX</div>
        <ul className="nav-links">
          <li><a href="#features">Protocol</a></li>
          <li><a href="#how">Flow</a></li>
          <li><a href="#pricing">Plans</a></li>
          <li><a href="#docs">Docs</a></li>
        </ul>
        <button
          className={`btn-wallet ${walletConnected ? "connected" : ""}`}
          onClick={handleConnect}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 12V22H4V12"/><path d="M22 7H2v5h20V7z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
          </svg>
          {walletConnected ? "0x4f3a...c91b" : "Connect Wallet"}
        </button>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="hero">
        <div className="grid-bg" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="scanline" />

        <p className="hero-eyebrow fade-up-1">Web3 Infrastructure · On-chain verified</p>
        <h1 className="hero-title fade-up-2">
          OWN YOUR<br />
          <span>DIGITAL</span><br />
          ECONOMY
        </h1>
        <p className="hero-sub fade-up-3">
          The first fully verifiable SaaS platform where every transaction,
          identity, and subscription lives on-chain. No middlemen. No trust issues.
          Pure cryptographic proof.
        </p>
        <div className="hero-actions fade-up-4">
          <button className="btn-primary">
            Launch App <IconArrow />
          </button>
          <button className="btn-outline">
            Read Whitepaper
          </button>
        </div>

        {/* Wallet status pill */}
        {walletConnected && (
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "8px 16px",
            border: "1px solid rgba(201,168,76,0.3)",
            background: "rgba(201,168,76,0.06)",
            fontFamily: "var(--font-mono)",
            fontSize: "11px", letterSpacing: "1px",
            color: "var(--gold)",
            animation: "fadeIn 0.4s ease",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4CAF50", display: "inline-block" }} />
            Wallet connected · Mainnet
          </div>
        )}
      </section>

      {/* ── TICKER ─────────────────────────────────────────────── */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: "flex" }}>
              {["ETH/USD", "BTC/USD", "USDC", "SOL/USD", "BASE", "MATIC", "ARB"].map(t => (
                <div key={t} className="ticker-item">
                  <span>◆</span>{t}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── STATS ──────────────────────────────────────────────── */}
      <div className="stats-section" ref={statsRef}>
        <div className="stat-block">
          <div className="stat-num">{txCount.toLocaleString()}</div>
          <div className="stat-label">On-chain transactions</div>
        </div>
        <div className="stat-block">
          <div className="stat-num">{userCount.toLocaleString()}+</div>
          <div className="stat-label">Verified wallets</div>
        </div>
        <div className="stat-block">
          <div className="stat-num">${volumeCount}M+</div>
          <div className="stat-label">Volume processed</div>
        </div>
      </div>

      {/* ── FEATURES ───────────────────────────────────────────── */}
      <section className="section" id="features">
        <p className="section-label">The Protocol</p>
        <h2 className="section-title">BUILT FOR THE<br /><span style={{ color: "var(--gold)" }}>CHAIN-NATIVE</span><br />GENERATION</h2>
        <div className="features-grid">
          {[
            { icon: <IconLock />, title: "WALLET AUTH", desc: "No passwords. No email. Connect your MetaMask or Phantom wallet — your cryptographic signature is your identity. Unbreakable, self-sovereign, verifiable." },
            { icon: <IconZap />, title: "ON-CHAIN BILLING", desc: "Subscriptions enforced by smart contracts. Pay in USDC, ETH, or any ERC-20. Every payment is a public, immutable record. No chargebacks, no disputes." },
            { icon: <IconShield />, title: "ZERO-TRUST ACCESS", desc: "Token-gated features. Hold the right asset, get the access. Smart contracts verify on every request — no backend, no central authority." },
            { icon: <IconGlobe />, title: "MULTI-CHAIN READY", desc: "Deploy on Ethereum, Base, Solana, or Polygon. Gasless transactions via paymasters. Users never feel the chain — they just experience the product." },
          ].map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────────── */}
      <section style={{ padding: "0 0 120px", background: "var(--bg)" }} id="how">
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>
          <p className="section-label">The Flow</p>
          <h2 className="section-title">THREE STEPS TO<br /><span style={{ color: "var(--gold)" }}>ON-CHAIN</span></h2>
          <div className="steps-grid">
            {[
              { num: "01", title: "CONNECT", desc: "Open the app, click Connect Wallet. Sign a one-time message — no gas fee, just your cryptographic signature proving you own the address.", tag: "MetaMask · Phantom · WalletConnect" },
              { num: "02", title: "SUBSCRIBE", desc: "Choose a plan. The smart contract handles billing — your USDC is transferred directly, a subscription NFT is minted to your wallet as proof of access.", tag: "USDC · ETH · ERC-20" },
              { num: "03", title: "BUILD", desc: "Your wallet address is your user ID. Access the full dashboard. Every action you take is optionally verifiable on-chain. Your data, your keys, your platform.", tag: "Ethereum · Base · Solana" },
            ].map((s, i) => (
              <div className="step-card" key={i}>
                <div className="step-num">{s.num}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
                <div className="step-tag">{s.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ────────────────────────────────────────────── */}
      <section style={{ background: "var(--bg2)", padding: "120px 48px" }} id="pricing">
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p className="section-label">The Plans</p>
          <h2 className="section-title">START FREE.<br /><span style={{ color: "var(--gold)" }}>SCALE ON-CHAIN.</span></h2>
          <div className="pricing-grid">
            {[
              {
                tier: "Free", amount: "$0", period: "forever · no wallet required",
                features: ["Up to 100 transactions/mo", "Basic analytics dashboard", "Community support", "Testnet access only"],
                btn: "btn-outline", label: "Start Free", featured: false,
              },
              {
                tier: "Pro", amount: "0.05 ETH", period: "per month · billed on-chain",
                features: ["Unlimited transactions", "Full analytics + exports", "Wallet-based auth", "Mainnet + all L2s", "Priority support"],
                btn: "btn-primary", label: "Go Pro", featured: true,
              },
              {
                tier: "Enterprise", amount: "Custom", period: "smart contract SLA",
                features: ["White-label deployment", "Custom smart contracts", "Dedicated infra node", "24/7 on-call support", "Compliance package"],
                btn: "btn-outline", label: "Contact Us", featured: false,
              },
            ].map((p, i) => (
              <div className={`price-card ${p.featured ? "featured" : ""}`} key={i}>
                <div className="price-tier">{p.tier}</div>
                <div className="price-amount">{p.amount}</div>
                <div className="price-period">{p.period}</div>
                <div className="price-divider" />
                <ul className="price-features">
                  {p.features.map((f, j) => (
                    <li key={j}><span className="check"><IconCheck /></span>{f}</li>
                  ))}
                </ul>
                <button className={p.btn}>{p.label} {p.featured && <IconArrow />}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="cta-section">
        <div className="orb" style={{ width: 600, height: 600, background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
        <p className="section-label" style={{ position: "relative" }}>Ready?</p>
        <h2 className="cta-title" style={{ position: "relative" }}>
          YOUR WALLET.<br />
          YOUR <span>RULES.</span><br />
          YOUR CHAIN.
        </h2>
        <p className="cta-sub" style={{ position: "relative" }}>
          Join thousands of builders deploying the next generation of
          trustless SaaS infrastructure.
        </p>
        <div className="cta-actions" style={{ position: "relative" }}>
          <button className="btn-primary" onClick={handleConnect}>
            {walletConnected ? "Enter Dashboard" : "Connect & Launch"} <IconArrow />
          </button>
          <button className="btn-outline">View on GitHub</button>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer>
        <div className="footer-logo">VAULTEX</div>
        <ul className="footer-links">
          <li><a href="#">Docs</a></li>
          <li><a href="#">GitHub</a></li>
          <li><a href="#">Twitter</a></li>
          <li><a href="#">Discord</a></li>
        </ul>
        <div className="footer-copy">© 2026 Vaultex Protocol · All rights reserved</div>
      </footer>
    </>
  );
}