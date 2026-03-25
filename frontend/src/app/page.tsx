import Link from 'next/link';
import { ArrowRight, Zap, BarChart3, Globe, Sparkles, CheckCircle, TrendingUp, FileText, Search } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="landing-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        .landing-root {
          font-family: 'DM Sans', sans-serif;
          background: #050810;
          color: #e8eaf0;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ── Noise overlay ── */
        .landing-root::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
        }

        /* ── Ambient glow blobs ── */
        .glow-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.15;
          pointer-events: none;
        }
        .glow-1 { width: 600px; height: 600px; background: #4f46e5; top: -200px; left: -100px; }
        .glow-2 { width: 400px; height: 400px; background: #7c3aed; top: 300px; right: -100px; }
        .glow-3 { width: 300px; height: 300px; background: #2563eb; bottom: 0; left: 30%; }

        /* ── NAV ── */
        .nav {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          padding: 0 2rem;
          height: 64px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(5,8,16,0.8);
          backdrop-filter: blur(20px);
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: #e8eaf0;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: -0.02em;
        }
        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nav-links {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-link {
          color: rgba(232,234,240,0.6);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 500;
          transition: color 0.2s;
        }
        .nav-link:hover { color: #e8eaf0; }
        .nav-cta {
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          color: #fff;
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.5rem 1.25rem;
          border-radius: 8px;
          transition: opacity 0.2s, transform 0.2s;
        }
        .nav-cta:hover { opacity: 0.9; transform: translateY(-1px); }

        /* ── HERO ── */
        .hero {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 7rem 2rem 5rem;
          min-height: 90vh;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(79,70,229,0.15);
          border: 1px solid rgba(79,70,229,0.3);
          color: #a5b4fc;
          font-size: 0.8rem;
          font-weight: 500;
          padding: 0.4rem 1rem;
          border-radius: 100px;
          margin-bottom: 2rem;
          animation: fadeUp 0.6s ease both;
        }
        .badge-dot {
          width: 6px; height: 6px;
          background: #4f46e5;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%,100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.4); }
        }
        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          margin: 0 0 1.5rem;
          max-width: 900px;
          animation: fadeUp 0.6s 0.1s ease both;
        }
        .title-gradient {
          background: linear-gradient(135deg, #fff 30%, #a5b4fc 70%, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .title-accent {
          background: linear-gradient(90deg, #4f46e5, #7c3aed, #2563eb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-sub {
          font-size: clamp(1rem, 2vw, 1.2rem);
          color: rgba(232,234,240,0.55);
          max-width: 600px;
          line-height: 1.7;
          margin: 0 0 2.5rem;
          font-weight: 300;
          animation: fadeUp 0.6s 0.2s ease both;
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          animation: fadeUp 0.6s 0.3s ease both;
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          color: #fff;
          text-decoration: none;
          font-weight: 600;
          font-size: 1rem;
          padding: 0.85rem 2rem;
          border-radius: 12px;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 30px rgba(79,70,229,0.35);
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 40px rgba(79,70,229,0.5);
        }
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #e8eaf0;
          text-decoration: none;
          font-weight: 500;
          font-size: 1rem;
          padding: 0.85rem 2rem;
          border-radius: 12px;
          transition: background 0.2s, border-color 0.2s;
        }
        .btn-secondary:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.2);
        }

        /* ── STATS STRIP ── */
        .stats-strip {
          display: flex;
          justify-content: center;
          gap: 3rem;
          padding: 2rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          animation: fadeUp 0.6s 0.4s ease both;
          flex-wrap: wrap;
        }
        .stat {
          text-align: center;
        }
        .stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          background: linear-gradient(135deg, #fff, #a5b4fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .stat-label {
          font-size: 0.8rem;
          color: rgba(232,234,240,0.4);
          font-weight: 400;
          margin-top: 4px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* ── PREVIEW CARD ── */
        .preview-wrap {
          position: relative;
          padding: 4rem 2rem;
          display: flex;
          justify-content: center;
        }
        .preview-card {
          width: 100%;
          max-width: 860px;
          background: rgba(15,18,30,0.9);
          border: 1px solid rgba(79,70,229,0.2);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(79,70,229,0.1);
        }
        .card-topbar {
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 0.75rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .dot { width:10px; height:10px; border-radius:50%; }
        .dot-r { background:#ff5f57; }
        .dot-y { background:#febc2e; }
        .dot-g { background:#28c840; }
        .card-body { padding: 1.5rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        @media(max-width:640px) { .card-body { grid-template-columns: 1fr; } }

        .mini-block {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 12px;
          padding: 1rem;
        }
        .mini-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: rgba(232,234,240,0.35);
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .mini-dot { width:6px; height:6px; border-radius:50%; background:#4f46e5; }
        .mini-value {
          font-family: 'Syne', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #e8eaf0;
        }
        .mini-sub { font-size: 0.75rem; color: rgba(232,234,240,0.4); margin-top: 2px; }
        .progress-bar {
          height: 4px;
          background: rgba(255,255,255,0.06);
          border-radius: 100px;
          overflow: hidden;
          margin-top: 0.75rem;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4f46e5, #7c3aed);
          border-radius: 100px;
        }
        .keyword-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 0.5rem;
        }
        .chip {
          font-size: 0.7rem;
          padding: 3px 10px;
          background: rgba(79,70,229,0.15);
          border: 1px solid rgba(79,70,229,0.25);
          border-radius: 100px;
          color: #a5b4fc;
        }

        /* ── FEATURES ── */
        .features {
          padding: 5rem 2rem;
          position: relative;
        }
        .section-eyebrow {
          text-align: center;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #4f46e5;
          font-weight: 600;
          margin-bottom: 1rem;
        }
        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          text-align: center;
          letter-spacing: -0.02em;
          margin: 0 0 1rem;
        }
        .section-sub {
          text-align: center;
          color: rgba(232,234,240,0.45);
          max-width: 500px;
          margin: 0 auto 3.5rem;
          font-size: 1rem;
          line-height: 1.6;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          max-width: 1100px;
          margin: 0 auto;
        }
        .feature-card {
          background: rgba(15,18,30,0.7);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 1.75rem;
          transition: border-color 0.3s, transform 0.3s;
          position: relative;
          overflow: hidden;
        }
        .feature-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(79,70,229,0.06) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .feature-card:hover { border-color: rgba(79,70,229,0.35); transform: translateY(-4px); }
        .feature-card:hover::before { opacity: 1; }
        .feature-icon {
          width: 44px; height: 44px;
          background: rgba(79,70,229,0.12);
          border: 1px solid rgba(79,70,229,0.2);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
          color: #818cf8;
        }
        .feature-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          margin: 0 0 0.6rem;
          letter-spacing: -0.01em;
        }
        .feature-desc {
          font-size: 0.9rem;
          color: rgba(232,234,240,0.5);
          line-height: 1.65;
          margin: 0;
        }

        /* ── PROCESS ── */
        .process {
          padding: 5rem 2rem;
          background: rgba(79,70,229,0.03);
          border-top: 1px solid rgba(255,255,255,0.04);
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        .step {
          text-align: center;
          padding: 1rem;
        }
        .step-num {
          width: 48px; height: 48px;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-size: 1.25rem;
          font-weight: 800;
          margin: 0 auto 1rem;
          color: #fff;
        }
        .step-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          margin: 0 0 0.5rem;
        }
        .step-desc {
          font-size: 0.85rem;
          color: rgba(232,234,240,0.45);
          line-height: 1.6;
        }

        /* ── CTA BANNER ── */
        .cta-section {
          padding: 6rem 2rem;
          text-align: center;
          position: relative;
        }
        .cta-card {
          background: linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.1));
          border: 1px solid rgba(79,70,229,0.25);
          border-radius: 24px;
          padding: 4rem 2rem;
          max-width: 700px;
          margin: 0 auto;
          position: relative;
          overflow: hidden;
        }
        .cta-card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: 50%;
          transform: translateX(-50%);
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(79,70,229,0.2), transparent 70%);
          pointer-events: none;
        }
        .cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          margin: 0 0 1rem;
        }
        .cta-sub {
          color: rgba(232,234,240,0.5);
          margin: 0 0 2rem;
          font-size: 1rem;
        }
        .checklist {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }
        .check-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.875rem;
          color: rgba(232,234,240,0.6);
        }
        .check-item svg { color: #4f46e5; flex-shrink: 0; }

        /* ── FOOTER ── */
        .footer {
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .footer-copy {
          font-size: 0.8rem;
          color: rgba(232,234,240,0.3);
        }
        .footer-links {
          display: flex;
          gap: 1.5rem;
        }
        .footer-link {
          font-size: 0.8rem;
          color: rgba(232,234,240,0.35);
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-link:hover { color: rgba(232,234,240,0.7); }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #050810; }
        ::-webkit-scrollbar-thumb { background: rgba(79,70,229,0.4); border-radius: 3px; }
      `}</style>

      {/* NAV */}
      <header className="nav">
        <Link className="nav-logo" href="/">
          <div className="logo-icon">
            <Zap size={16} color="#fff" />
          </div>
          Blogy AI
        </Link>
        <nav className="nav-links">
          <Link className="nav-link" href="#features">Features</Link>
          <Link className="nav-link" href="#how-it-works">How it works</Link>
          <Link className="nav-cta" href="/dashboard">Launch App →</Link>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="glow-blob glow-1" />
          <div className="glow-blob glow-2" />
          <div className="glow-blob glow-3" />

          <div className="hero-badge">
            <span className="badge-dot" />
            Powered by Claude AI · Built for BizMark'26
          </div>

          <h1 className="hero-title">
            <span className="title-gradient">AI Blog Engine</span>
            <br />
            <span className="title-accent">Built to Rank.</span>
          </h1>

          <p className="hero-sub">
            Turn any keyword into a fully SEO-optimized, GEO-ready, human-like blog post — in seconds. Multi-step prompt architecture. Real-time SEO scoring. One-click publishing.
          </p>

          <div className="hero-actions">
            <Link href="/dashboard" className="btn-primary">
              Start Generating <ArrowRight size={18} />
            </Link>
            <Link href="#features" className="btn-secondary">
              See Features
            </Link>
          </div>
        </section>

        {/* STATS */}
        <div className="stats-strip">
          {[
            { num: '95%+', label: 'SEO Score Target' },
            { num: '<2%', label: 'AI Detection Rate' },
            { num: '10+', label: 'Platforms Supported' },
            { num: '5-Step', label: 'Prompt Architecture' },
          ].map(s => (
            <div className="stat" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* PREVIEW CARD */}
        <div className="preview-wrap">
          <div className="preview-card">
            <div className="card-topbar">
              <div className="dot dot-r" /><div className="dot dot-y" /><div className="dot dot-g" />
              <span style={{ marginLeft: '12px', fontSize: '0.75rem', color: 'rgba(232,234,240,0.3)', fontFamily: 'monospace' }}>
                blogy-ai-engine · live demo
              </span>
            </div>
            <div className="card-body">
              <div className="mini-block">
                <div className="mini-label"><span className="mini-dot" /> SEO Score</div>
                <div className="mini-value">94<span style={{ fontSize: '1rem', color: 'rgba(232,234,240,0.4)' }}>/100</span></div>
                <div className="mini-sub">Keyword: "Best AI Blog Tool India"</div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '94%' }} /></div>
              </div>
              <div className="mini-block">
                <div className="mini-label"><span className="mini-dot" style={{ background: '#10b981' }} /> AI Detection</div>
                <div className="mini-value" style={{ color: '#34d399' }}>1.8<span style={{ fontSize: '1rem', color: 'rgba(52,211,153,0.5)' }}>%</span></div>
                <div className="mini-sub">Passes all major detectors</div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: '1.8%', background: 'linear-gradient(90deg,#059669,#10b981)' }} /></div>
              </div>
              <div className="mini-block">
                <div className="mini-label"><span className="mini-dot" style={{ background: '#f59e0b' }} /> Keyword Clusters</div>
                <div className="keyword-chips">
                  {['blogy ai', 'seo automation', 'ai blogging india', 'martech', 'organic traffic', 'content engine'].map(k => (
                    <span className="chip" key={k}>{k}</span>
                  ))}
                </div>
              </div>
              <div className="mini-block">
                <div className="mini-label"><span className="mini-dot" style={{ background: '#3b82f6' }} /> Publishing Status</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '4px' }}>
                  {['Medium', 'LinkedIn', 'Hashnode', 'Dev.to'].map((p, i) => (
                    <div key={p} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
                      <span style={{ color: 'rgba(232,234,240,0.5)' }}>{p}</span>
                      <span style={{ color: i < 3 ? '#34d399' : '#f59e0b', fontSize: '0.7rem' }}>{i < 3 ? '✓ Published' : '⏳ Queued'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURES */}
        <section id="features" className="features">
          <div className="section-eyebrow">Core Capabilities</div>
          <h2 className="section-title">Engineered for Performance</h2>
          <p className="section-sub">Every component of the engine is purpose-built to maximize search visibility and content quality.</p>

          <div className="features-grid">
            {[
              { icon: <Sparkles size={20} />, title: 'AI Reasoning Trace', desc: 'Transparent 5-step prompt architecture. Watch the engine research, cluster, outline, write, and optimize — step by step.' },
              { icon: <BarChart3 size={20} />, title: 'SEO Heuristics Engine', desc: 'Built-in LSI keyword scoring, readability analysis, snippet readiness, and keyword density compliance verified against SERP leaders.' },
              { icon: <Globe size={20} />, title: 'GEO Optimization', desc: 'Content structured for AI answer engines (SGE, Perplexity) so your blogs appear in generative search results, not just blue links.' },
              { icon: <Search size={20} />, title: 'SERP Gap Identification', desc: 'Automatically finds content gaps between top-ranking pages and generates blogs specifically designed to fill them.' },
              { icon: <FileText size={20} />, title: 'Multi-Platform Publisher', desc: 'One-click publishing to Medium, LinkedIn, WordPress, Hashnode, Dev.to and more. Adapts formatting per platform.' },
              { icon: <TrendingUp size={20} />, title: 'Scalable Architecture', desc: 'The prompt pipeline is fully repeatable and parameterized — generate 1 blog or 1000 with the same quality guarantee.' },
            ].map(f => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="process">
          <div className="section-eyebrow">Prompt Architecture</div>
          <h2 className="section-title">How It Works</h2>
          <p className="section-sub" style={{ marginBottom: '3rem' }}>Five structured stages, zero guesswork.</p>
          <div className="steps">
            {[
              { n: '01', t: 'Keyword Intake', d: 'Enter your target keyword. The engine clusters intent and identifies related LSI terms automatically.' },
              { n: '02', t: 'SERP Analysis', d: 'AI scans top-ranking pages to identify content gaps, structure patterns, and featured snippet opportunities.' },
              { n: '03', t: 'Outline Generation', d: 'A SEO-first blog outline is created with H1–H4 structure, internal linking anchors, and CTA placement.' },
              { n: '04', t: 'Content Generation', d: 'Full blog written with keyword density compliance, readability scoring, and human-naturalness optimization.' },
              { n: '05', t: 'Validate & Publish', d: 'SEO score is calculated, AI detection is checked, then the blog is published to your selected platforms.' },
            ].map(s => (
              <div className="step" key={s.n}>
                <div className="step-num">{s.n}</div>
                <div className="step-title">{s.t}</div>
                <p className="step-desc">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-card">
            <h2 className="cta-title">Ready to Dominate Search?</h2>
            <p className="cta-sub">Generate your first SEO-optimized blog in under 60 seconds.</p>
            <div className="checklist">
              {['No credit card', 'Live SEO scoring', 'Multi-platform publish', 'Human-like output'].map(c => (
                <div className="check-item" key={c}>
                  <CheckCircle size={14} />
                  {c}
                </div>
              ))}
            </div>
            <Link href="/dashboard" className="btn-primary" style={{ display: 'inline-flex', margin: '0 auto' }}>
              Open Dashboard <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p className="footer-copy">© 2026 Blogy AI · BizMark Hackathon Edition</p>
        <div className="footer-links">
          <Link href="/dashboard" className="footer-link">Dashboard</Link>
          <Link href="/blog-generator" className="footer-link">Generator</Link>
          <Link href="/seo-analyzer" className="footer-link">SEO Analyzer</Link>
        </div>
      </footer>
    </div>
  );
}