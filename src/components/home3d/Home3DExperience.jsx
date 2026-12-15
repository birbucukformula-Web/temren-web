import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { initHome3D } from './initHome3D'
import '../../pages/Home.css'

const base = import.meta.env.BASE_URL

function CaptainCard({ c }) {
  const initials = c.name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')

  return (
    <div className="captain-card card">
      <div className="captain-photo-wrap">
        <img
          src={`${base}images/2025-2026/uyeler/${c.photo}`}
          alt={c.name}
          className="captain-photo"
          onError={(e) => {
            e.target.style.display = 'none'
            if (e.target.nextSibling) {
              e.target.nextSibling.style.display = 'flex'
            }
          }}
        />
        <div className="captain-initials" style={{ display: 'none' }}>
          {initials}
        </div>
      </div>
      <h3 className="captain-name">{c.name}</h3>
      <p className="captain-role">{c.title}</p>
    </div>
  )
}

export default function Home3DExperience({ content, captains, stats }) {
  const rootRef = useRef(null)
  const canvasHostRef = useRef(null)

  useEffect(() => {
    const cleanup = initHome3D({
      rootEl: rootRef.current,
      canvasHostEl: canvasHostRef.current,
      baseUrl: base,
    })
    return cleanup
  }, [])

  return (
    <div className="home-3d-root" ref={rootRef}>
      {/* ====================================================================
          START-GRID LAUNCH CALLOUT + CUSTOM FORMULA CAR SCROLLBAR (Right Edge)
          ==================================================================== */}
      <button
        type="button"
        className="scroll-indicator"
        id="scroll-indicator"
        aria-label={content.scrollAria}
      >
        <span className="scroll-cue-card">
          <span className="scroll-cue-header">
            <span className="f1-start-lights" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="scroll-cue-tag">START // E01</span>
          </span>
          <span className="scroll-cue-main">
            <span className="scroll-cue-text">{content.scrollHint}</span>
            <span className="scroll-cue-mini-chevrons" aria-hidden="true">
              <span />
              <span />
            </span>
          </span>
        </span>
        <span className="scroll-cue-connector" aria-hidden="true">
          <span className="scroll-cue-line" />
          <span className="scroll-cue-dot" />
        </span>
      </button>

      <div
        className="formula-scrollbar"
        id="formula-scrollbar"
        title={content.scrollbarTitle}
      >
        <div className="fscroll-track" id="fscroll-track">
          <div className="fscroll-start-line" />

          {/* Cascading Red Launch Chevrons ahead of the E01 Car's Front Wing */}
          <div className="fscroll-track-chevrons" id="fscroll-track-chevrons" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="fscroll-red-trail" id="fscroll-red-trail">
            <div className="fscroll-trail-core" />
            <div className="fscroll-trail-tire-left" />
            <div className="fscroll-trail-tire-right" />
          </div>

          <div
            className="fscroll-car-thumb"
            id="fscroll-car-thumb"
            role="slider"
            aria-label={content.scrollbarAria}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
          >
            <div className="fscroll-afterburner" id="fscroll-afterburner" />

            <svg
              className="fscroll-car-svg"
              viewBox="0 0 64 136"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse cx="32" cy="8" rx="14" ry="7" fill="rgba(232, 0, 13, 0.55)" />

              <rect
                x="10"
                y="6"
                width="44"
                height="11"
                rx="2"
                fill="#0c0c10"
                stroke="#e8000d"
                strokeWidth="1.5"
              />
              <line x1="12" y1="11" x2="52" y2="11" stroke="#282832" strokeWidth="1.5" />
              <rect x="7" y="4" width="4" height="16" rx="1" fill="#e8000d" />
              <rect x="53" y="4" width="4" height="16" rx="1" fill="#e8000d" />
              <rect x="29" y="3" width="6" height="4" rx="1.5" fill="#ff1a26" />

              <line x1="22" y1="24" x2="11" y2="30" stroke="#22222a" strokeWidth="2.2" />
              <line x1="22" y1="36" x2="11" y2="32" stroke="#22222a" strokeWidth="2.2" />
              <line x1="42" y1="24" x2="53" y2="30" stroke="#22222a" strokeWidth="2.2" />
              <line x1="42" y1="36" x2="53" y2="32" stroke="#22222a" strokeWidth="2.2" />

              <rect
                x="2"
                y="21"
                width="11"
                height="22"
                rx="3.5"
                fill="#141418"
                stroke="#e8000d"
                strokeWidth="1.2"
              />
              <rect
                x="51"
                y="21"
                width="11"
                height="22"
                rx="3.5"
                fill="#141418"
                stroke="#e8000d"
                strokeWidth="1.2"
              />

              <path
                d="M16 26 L48 26 L50 76 L42 84 L22 84 L14 76 Z"
                fill="#101015"
                stroke="rgba(232,0,13,0.4)"
                strokeWidth="1"
              />
              <path d="M18 32 L46 32 L48 74 L40 84 L24 84 L16 74 Z" fill="#f4f4f6" />
              <path d="M18 38 L21 38 L20 72 L17 72 Z" fill="#e8000d" />
              <path d="M46 38 L43 38 L44 72 L47 72 Z" fill="#e8000d" />

              <rect
                x="24"
                y="42"
                width="16"
                height="26"
                rx="7"
                fill="#0d0d12"
                stroke="#25252e"
                strokeWidth="1.5"
              />
              <path d="M22 44 Q32 39 42 44" stroke="#111116" strokeWidth="3.5" fill="none" />
              <circle cx="32" cy="54" r="6.5" fill="#1f1f26" stroke="#ffffff" strokeWidth="1" />
              <path d="M27 56 Q32 60 37 56" stroke="#e8000d" strokeWidth="2.5" fill="none" />

              <line x1="25" y1="88" x2="11" y2="94" stroke="#22222a" strokeWidth="2.2" />
              <line x1="26" y1="102" x2="11" y2="98" stroke="#22222a" strokeWidth="2.2" />
              <line x1="39" y1="88" x2="53" y2="94" stroke="#22222a" strokeWidth="2.2" />
              <line x1="38" y1="102" x2="53" y2="98" stroke="#22222a" strokeWidth="2.2" />

              <rect
                x="3"
                y="86"
                width="10"
                height="21"
                rx="3.2"
                fill="#141418"
                stroke="#e8000d"
                strokeWidth="1.2"
              />
              <rect
                x="51"
                y="86"
                width="10"
                height="21"
                rx="3.2"
                fill="#141418"
                stroke="#e8000d"
                strokeWidth="1.2"
              />

              <path d="M23 82 L41 82 L37 124 L27 124 Z" fill="#f4f4f6" />
              <path
                d="M24 88 L27 88 L32 120 L37 88 L40 88 L36 124 L28 124 Z"
                fill="#e8000d"
              />
              <path
                d="M27.5 88 L29.5 88 L32 110 L34.5 88 L36.5 88 L32 116 Z"
                fill="#0d0d10"
              />

              <rect
                x="8"
                y="114"
                width="48"
                height="10"
                rx="1.5"
                fill="#0c0c10"
                stroke="#262630"
                strokeWidth="1.2"
              />
              <line x1="10" y1="118" x2="26" y2="118" stroke="#e8000d" strokeWidth="1.3" />
              <line x1="38" y1="118" x2="54" y2="118" stroke="#e8000d" strokeWidth="1.3" />
              <rect x="5" y="111" width="3.5" height="16" rx="1" fill="#e8000d" />
              <rect x="55.5" y="111" width="3.5" height="16" rx="1" fill="#e8000d" />
              <rect x="28" y="118" width="8" height="8" rx="2" fill="#e8000d" />
            </svg>
          </div>

          <div className="fscroll-finish-line" />
        </div>
      </div>

      {/* ====================================================================
          FIXED 3D WEBGL STAGE & SCROLL-DRIVEN HOMEPAGE EXPERIENCE
          ==================================================================== */}
      <div className="experience-viewport" id="experience-viewport">
        <div className="scanline-overlay" />
        <div className="hero-lines" id="hero-lines">
          <div className="hero-line" style={{ top: '20%', animationDelay: '0s' }} />
          <div className="hero-line" style={{ top: '35%', animationDelay: '0.4s' }} />
          <div className="hero-line" style={{ top: '50%', animationDelay: '0.8s' }} />
          <div className="hero-line" style={{ top: '65%', animationDelay: '1.2s' }} />
          <div className="hero-line" style={{ top: '78%', animationDelay: '1.6s' }} />
          <div className="hero-line" style={{ top: '90%', animationDelay: '2s' }} />
        </div>

        {/* Three.js Fullscreen 3D Canvas Host */}
        <div className="home3d-canvas-host" ref={canvasHostRef} />

        {/* Unified Bottom Chapter HUD Bar */}
        <aside className="hud-bottom-bar" aria-label={content.hudAria}>
          <div className="hud-chapters">
            {content.chapters.map((ch, idx) => (
              <button
                key={ch.index}
                type="button"
                className={`hud-dock-item${idx === 0 ? ' active' : ''}`}
                data-target={ch.target}
                title={ch.title}
              >
                <span className="hud-dock-index">{ch.index}</span>
                <span className="hud-dock-label">{ch.label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* STAGE 1: HERO (1 [3D TIRE] 5 ADANA TEMREN) */}
        <section className="stage-layer stage-hero stage-interactive" id="stage-hero">
          <div className="hero-content">
            <div className="temren-badge" id="temren-badge">
              <span className="temren-arrow-icon">▸</span>
              <span>{content.heroBadge}</span>
              <span className="temren-arrow-icon">◂</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-num-row" id="hero-num-row">
                <span className="hero-digit" id="digit-1">
                  1
                </span>
                <span className="hero-dot-anchor" id="dot-anchor" title="1.5" />
                <span className="hero-digit" id="digit-5">
                  5
                </span>
              </span>

              <span className="hero-formula" id="hero-adana">
                ADANA
              </span>

              <span className="hero-name-morph" id="hero-name-morph">
                <img
                  src={`${base}images/2026-2027/logolar/temren_wordmark_red.png`}
                  alt="TEMREN"
                  className="hero-temren-logo"
                  id="word-temren"
                />
              </span>
            </h1>

            <p className="hero-sub" id="hero-sub">
              {content.heroSub}
            </p>

            <div className="hero-cta-group" id="hero-ctas">
              <Link to="/araclarimiz" className="btn-primary">
                {content.heroCta1}
              </Link>
              <Link to="/hakkimizda" className="btn-outline">
                {content.heroCta2}
              </Link>
            </div>
          </div>
        </section>

        {/* STAGE 2: // 2026–2027 · BTR01-TUĞRUL */}
        <section className="stage-layer stage-car-teaser" id="stage-car">
          <div className="container stage-grid">
            <div className="stage-panel panel-left car-teaser-panel">
              <div className="bracket-tl" />
              <div className="bracket-br" />
              <p className="section-label">{content.carLabel}</p>
              <div className="red-line" />
              <h2 className="panel-heading">
                {content.carHeadingLine1}
                <br />
                <span className="text-red">{content.carHeadingLine2}</span>
              </h2>
              <p className="panel-desc">{content.carDesc}</p>
              <div className="stage-panel-actions">
                <Link to="/2027arac" className="btn-primary">
                  {content.carCtaPrimary}
                </Link>
                <Link to="/araclarimiz" className="btn-outline">
                  {content.carCtaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 3: // FORMULA STUDENT & MOTORSPORLARI */}
        <section className="stage-layer stage-about" id="stage-about">
          <div className="container stage-grid stage-grid-right">
            <div className="stage-panel panel-right about-panel">
              <p className="section-label">{content.fsLabel}</p>
              <div className="red-line" />
              <h2 className="panel-heading">
                {content.fsHeadingPrefix}
                <span className="text-red">{content.fsHeadingAccent}</span>
              </h2>
              <p className="panel-desc">{content.fsDesc}</p>

              <div className="stats-block">
                {stats.map((s) => (
                  <div key={s.label} className="stat-item card">
                    <span className="stat-value">{s.value}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 4: // 2026–2027 TAKIM KAPTANLARI (5 Updated Captains) */}
        <section className="stage-layer stage-captains" id="stage-captains">
          <div className="container captains-container">
            <div className="captains-header">
              <p className="section-label">{content.captainsLabel}</p>
              <div className="red-line" />
            </div>

            <div className="captains-grid">
              {captains.map((c) => (
                <CaptainCard key={c.name} c={c} />
              ))}
            </div>

            <div className="captains-cta">
              <Link to="/ekip-uyeleri" className="btn-outline">
                {content.captainsCta}
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Virtual Scroll Spacer driving the 3D Timeline before docking into Footer */}
      <div className="scroll-track" id="scroll-track" aria-hidden="true" />
    </div>
  )
}
