"use client"

import { CONFIG } from "@/lib/config"

export function Hero() {
  return (
    <>
      <style>{`
        /* ── Base ── */
        .hero-wrap {
          background: linear-gradient(160deg, #f4efec 0%, #ede6e0 50%, #e8ddd5 100%);
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }
        /* Grain */
        .hero-wrap::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 180px;
          opacity: 0.05;
          pointer-events: none;
          z-index: 0;
        }
        /* Glow orb */
        .hero-wrap::after {
          content: '';
          position: absolute;
          top: -20%; right: -10%;
          width: 70%; height: 120%;
          background: radial-gradient(ellipse at center, rgba(237,216,150,0.12) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        /* ─────────────────────────────────────────
           MOBILE LAYOUT — photo as background
        ───────────────────────────────────────── */
        .hero-inner {
          position: relative;
          z-index: 1;
          flex: 1;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          min-height: 100svh;
        }

        /* Photo sits absolute in top half on mobile */
        .hero-img-col {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 62%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          pointer-events: none;
          z-index: 0;
        }
        .hero-photo-scene {
          position: relative;
          height: 100%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }
        .hero-photo-seamless {
          height: 100%;
          display: flex;
          align-items: flex-end;
        }
        .hero-photo-seamless img {
          height: 100%;
          width: auto;
          max-width: none;
          display: block;
          object-fit: contain;
          object-position: bottom center;
          animation: heroFadeUp 1s 0.05s ease both;
          filter: drop-shadow(0 16px 32px rgba(148,110,61,0.12));
        }

        /* Gradient that blends photo into content below */
        .hero-photo-fade {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 50%;
          background: linear-gradient(to bottom,
            transparent 0%,
            rgba(232,221,213,0.6) 60%,
            rgba(232,221,213,1) 100%
          );
          pointer-events: none;
        }

        /* Text content sits at the bottom, z above photo */
        .hero-text-col {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          margin-top: auto;
          padding: 0 24px 44px;
          /* subtle glass backing so text stays readable over photo */
          background: linear-gradient(to top,
            rgba(232,221,213,0.98) 50%,
            rgba(232,221,213,0.0) 100%
          );
          padding-top: 48px;
        }

        /* Decorative elements */
        .hero-deco-ring {
          position: absolute;
          width: 110px; height: 110px;
          border-radius: 50%;
          border: 1px solid rgba(148,110,61,0.16);
          top: 8%; right: 12%;
          pointer-events: none;
          animation: rotateSlow 24s linear infinite;
        }
        .hero-deco-ring::after {
          content: '';
          position: absolute;
          width: 5px; height: 5px;
          background: #946e3d;
          border-radius: 50%;
          top: -2.5px; left: 50%;
          transform: translateX(-50%);
          opacity: 0.55;
        }
        .hero-deco-blob {
          position: absolute;
          top: 38%; left: 8%;
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(237,216,150,0.5);
          filter: blur(2px);
          pointer-events: none;
          animation: floatBlob 5s ease-in-out infinite;
        }

        /* Floating stat card — anchored inside photo zone */
        .hero-stat-card {
          position: absolute;
          bottom: 8%;
          right: 4%;
          background: white;
          border-radius: 14px;
          padding: 9px 13px;
          box-shadow: 0 8px 28px rgba(148,110,61,0.18), 0 2px 8px rgba(0,0,0,0.07);
          display: flex;
          align-items: center;
          gap: 9px;
          animation: heroFadeUp 1s 0.5s ease both;
          border: 1px solid rgba(148,110,61,0.08);
          pointer-events: auto;
          z-index: 3;
        }
        .hero-stat-card-icon {
          width: 30px; height: 30px; border-radius: 8px;
          background: linear-gradient(135deg, #946e3d, #c49455);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; flex-shrink: 0;
        }
        .hero-stat-card-num {
          font-family: var(--font-serif), serif;
          font-size: 1rem; font-weight: 600; color: #946e3d; line-height: 1;
        }
        .hero-stat-card-label {
          font-family: var(--font-sans), sans-serif;
          font-size: 8.5px; color: #565455; opacity: 0.6;
          letter-spacing: 0.05em; text-transform: uppercase;
        }

        /* Text elements */
        .hero-eyebrow {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 14px;
          animation: heroFadeUp 0.8s ease both;
        }
        .hero-eyebrow-line { width: 24px; height: 1px; background: #946e3d; }
        .hero-eyebrow-text {
          font-size: 10px; font-weight: 700;
          letter-spacing: 0.3em; text-transform: uppercase;
          color: #946e3d; font-family: var(--font-sans), sans-serif;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(148,110,61,0.1); color: #946e3d;
          padding: 5px 14px; border-radius: 100px;
          margin-bottom: 16px;
          animation: heroFadeUp 0.8s 0.1s ease both;
          width: fit-content;
          border: 1px solid rgba(148,110,61,0.22);
        }
        .hero-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #946e3d; animation: pulseDot 2s infinite;
        }
        .hero-badge-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
          text-transform: uppercase; font-family: var(--font-sans), sans-serif;
        }
        .hero-title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(2.6rem, 11vw, 5.5rem);
          font-weight: 600; line-height: 0.9;
          text-transform: uppercase; color: #946e3d;
          margin-bottom: 6px;
          animation: heroFadeUp 0.9s 0.15s ease both;
          letter-spacing: -0.02em;
        }
        .hero-title-rosa { color: #cd7778; }
        .hero-title-sub {
          display: block;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.52rem, 2.2vw, 0.68rem);
          font-weight: 400; letter-spacing: 0.4em;
          text-transform: uppercase; color: #565455;
          margin-top: 10px; opacity: 0.65; line-height: 1.4;
        }
        .hero-name {
          display: block;
          font-family: var(--font-sans), sans-serif;
          font-size: clamp(0.48rem, 2vw, 0.62rem);
          font-weight: 300; letter-spacing: 0.42em;
          text-transform: uppercase; color: #946e3d;
          margin: 14px 0 18px;
          animation: heroFadeUp 0.9s 0.2s ease both;
        }
        .hero-subtitle {
          font-family: var(--font-sans), sans-serif;
          font-size: 0.92rem; line-height: 1.75;
          color: #565455; max-width: 380px;
          margin-bottom: 28px;
          animation: heroFadeUp 0.9s 0.25s ease both;
          opacity: 0.82;
        }
        .hero-cta-row {
          display: flex; gap: 10px; flex-wrap: wrap;
          animation: heroFadeUp 0.9s 0.35s ease both;
        }
        .hero-cta-primary {
          display: inline-flex; align-items: center;
          background: #946e3d; color: white;
          padding: 14px 30px; border-radius: 100px;
          font-family: var(--font-sans), sans-serif;
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.2em; text-transform: uppercase;
          text-decoration: none;
          transition: background 0.25s, box-shadow 0.25s, transform 0.2s;
          box-shadow: 0 8px 24px rgba(148,110,61,0.35);
        }
        .hero-cta-primary:hover {
          background: #7a5a2e;
          box-shadow: 0 12px 36px rgba(148,110,61,0.48);
          transform: translateY(-1px);
        }
        .hero-cta-secondary {
          display: inline-flex; align-items: center;
          background: transparent; color: #946e3d;
          padding: 14px 26px; border-radius: 100px;
          font-family: var(--font-sans), sans-serif;
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase;
          text-decoration: none;
          border: 1.5px solid rgba(148,110,61,0.32);
          transition: border-color 0.25s, background 0.25s;
        }
        .hero-cta-secondary:hover {
          border-color: #946e3d;
          background: rgba(148,110,61,0.06);
        }
        .hero-stats {
          display: flex; gap: 20px; margin-top: 28px;
          padding-top: 20px; border-top: 1px solid rgba(148,110,61,0.15);
          animation: heroFadeUp 0.9s 0.4s ease both;
        }
        .hero-stat-num {
          font-family: var(--font-serif), serif;
          font-size: 1.5rem; font-weight: 600; color: #946e3d; line-height: 1;
        }
        .hero-stat-label {
          font-family: var(--font-sans), sans-serif;
          font-size: 9px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: #565455; opacity: 0.6; margin-top: 4px;
        }

        /* ── Keyframes ── */
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes floatBlob {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }

        /* ─────────────────────────────────────────
           DESKTOP LAYOUT (≥ 1024px) — side by side
        ───────────────────────────────────────── */
        @media (min-width: 1024px) {
          .hero-inner {
            display: grid;
            grid-template-columns: 55fr 45fr;
            gap: 0;
            padding: 0 72px;
            align-items: end;
            min-height: 100svh;
          }
          /* Reset mobile absolute positioning */
          .hero-img-col {
            position: relative;
            top: auto; left: auto; right: auto;
            height: auto;
            align-items: flex-end;
            justify-content: flex-end;
            pointer-events: auto;
            z-index: 1;
            order: 2;
          }
          .hero-photo-scene {
            height: auto;
            align-items: flex-end;
          }
          .hero-photo-seamless {
            height: auto;
            width: min(560px, 46vw);
          }
          .hero-photo-seamless img {
            width: 100%;
            height: auto;
            max-height: 90vh;
            object-fit: contain;
            filter: drop-shadow(0 24px 48px rgba(148,110,61,0.14));
          }
          .hero-photo-fade { display: none; }
          .hero-deco-ring  { width: 160px; height: 160px; top: 14%; right: -24px; }
          .hero-deco-blob  { top: auto; bottom: 30%; left: -10px; }
          .hero-stat-card  { bottom: 20%; right: -12px; }

          /* Text col back to normal flow */
          .hero-text-col {
            position: relative;
            z-index: 1;
            order: 1;
            margin-top: 0;
            padding: 96px 0 80px;
            background: none;
          }
          .hero-title {
            font-size: clamp(3rem, 5.5vw, 5.5rem);
          }
          .hero-photo-glow {
            position: absolute;
            bottom: 0; left: 50%;
            transform: translateX(-50%);
            width: 90%; height: 45%;
            background: radial-gradient(ellipse at bottom center, rgba(237,216,150,0.2) 0%, transparent 70%);
            pointer-events: none;
          }
        }
      `}</style>

      <section id="hero" className="hero-wrap">
        <div className="hero-inner">

          {/* ── Image column ── */}
          <div className="hero-img-col">
            <div className="hero-photo-scene">
              <div className="hero-deco-ring" />
              <div className="hero-deco-blob" />
              <div className="hero-photo-glow" />
              <div className="hero-photo-seamless">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://i.imgur.com/PKkhMU3.png"
                  alt={`${CONFIG.nome} — Nutricionista especialista em TEA e TDAH`}
                />
              </div>
              {/* Fade overlay (mobile only) */}
              <div className="hero-photo-fade" />
              {/* Floating stat card */}
              <div className="hero-stat-card">
                <div className="hero-stat-card-icon">🌿</div>
                <div>
                  <div className="hero-stat-card-num">500+</div>
                  <div className="hero-stat-card-label">Famílias Atendidas</div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Text column ── */}
          <div className="hero-text-col">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span className="hero-badge-label">Vagas Abertas</span>
            </div>
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line" />
              <span className="hero-eyebrow-text">Especialista em TEA &amp; TDAH</span>
            </div>
            <h1 className="hero-title">
              Autismo<br />
              <span className="hero-title-rosa">&amp; Nutrição</span>
              <span className="hero-title-sub">Da Teoria à Prática</span>
            </h1>
            <span className="hero-name">Joice L Mazzini · Nutricionista</span>
            <p className="hero-subtitle">
              Atendimento especializado em Autismo, TDAH, seletividade alimentar
              e suplementação individualizada para famílias atípicas.
            </p>
            <div className="hero-cta-row">
              <a href={CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="hero-cta-primary">
                Agendar Consulta
              </a>
              <a href="#sobre" className="hero-cta-secondary">Saiba mais</a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">13+</div>
                <div className="hero-stat-label">Anos de Exp.</div>
              </div>
              <div>
                <div className="hero-stat-num">500+</div>
                <div className="hero-stat-label">Famílias</div>
              </div>
              <div>
                <div className="hero-stat-num">100%</div>
                <div className="hero-stat-label">Online</div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
