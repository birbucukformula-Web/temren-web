import { Link } from 'react-router-dom'
import '../Araclarimiz.css'

const base = import.meta.env.BASE_URL

export default function AraclarimizEng() {
  return (
    <>
      {/* ── PAGE HEADER & 3-SEASON VEHICLE SHOWCASE ──────────────────────── */}
      <section className="araclar-header-section">
        <div className="container">
          <p className="section-label reveal">// OUR VEHICLES</p>
          <div className="red-line reveal" />
          <h1 className="reveal reveal-delay-1 mt-16" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', lineHeight: '1.15' }}>
            FROM COCOON TO ASCENT<br /><span className="text-red">OUR VEHICLES</span>
          </h1>
          <p className="text-secondary araclar-manifesto reveal reveal-delay-2">
            We are closing one chapter and launching a new era designed by our own will. What began as our first bold step with <strong>BAF01-KOZA</strong> as the 1.5 Adana Formula Team evolved during <strong>BAF02-METAMORF</strong> into a transformation that rebuilt our engineering culture and organization from the ground up. With the metamorphosis season complete, we break out of the cocoon—moving forward not merely as a Formula Student team, but as a motorsports team with Formula Student at the heart of its vision. With our renewed identity <strong>1.5 Adana Temren</strong> and <strong>BTR01-TUĞRUL</strong>, the symbol of our rebirth, it is time to rise.
          </p>

          <div className="araclar-cards-grid reveal reveal-delay-3">
            {/* 2026–2027: BTR01-TUĞRUL */}
            <Link to="/2027arac" className="arac-showcase-card arac-showcase-card--featured">
              <div className="arac-card-media">
                <span className="arac-season-badge arac-season-badge--new">2026–2027 · NEW SEASON</span>
                <div className="arac-card-coming">
                  <svg viewBox="0 0 100 36" fill="currentColor" className="arac-card-coming-svg">
                    <path d="M 4 8 L 18 8 L 15 22 L 4 22 Z" />
                    <path d="M 2 8 L 18 8" stroke="currentColor" strokeWidth="2" />
                    <path d="M 12 22 L 20 18 L 38 17 C 42 12, 52 12, 56 17 L 72 20 L 92 26 L 98 28 L 98 30 L 88 30 L 76 29 L 58 28 L 22 28 Z" />
                    <path d="M 46 17 C 48 14, 54 14, 57 17 Z" fill="#0d0d0d" />
                    <circle cx="49" cy="15.5" r="1.8" />
                    <path d="M 88 30 L 98 30 L 96 25 L 88 28 Z" />
                    <path d="M 88 31 L 100 31" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="26" cy="28" r="7.5" fill="currentColor" stroke="#0d0d0d" strokeWidth="1" />
                    <circle cx="26" cy="28" r="3" fill="#0d0d0d" />
                    <circle cx="78" cy="28" r="7.5" fill="currentColor" stroke="#0d0d0d" strokeWidth="1" />
                    <circle cx="78" cy="28" r="3" fill="#0d0d0d" />
                  </svg>
                  <span>New Vehicle Visuals Coming Soon</span>
                </div>
              </div>
              <div className="arac-card-body">
                <span className="arac-card-era">1.5 ADANA TEMREN · THE ASCENT</span>
                <h3>BTR01-<span className="text-red">TUĞRUL</span></h3>
                <p>
                  The symbol of our rebirth and our ascent into a new era—our first landmark creation as 1.5 Adana Temren.
                </p>
                <span className="arac-card-cta">EXPLORE DETAILS →</span>
              </div>
            </Link>

            {/* 2025–2026: BAF02-METAMORF */}
            <Link to="/2026arac" className="arac-showcase-card">
              <div className="arac-card-media">
                <span className="arac-season-badge">2025–2026</span>
                <img
                  src={`${base}images/2025-2026/2025-arac-images/araba-on.webp`}
                  alt="BAF02-METAMORF — 2025-2026 Season Vehicle"
                  className="is-contain"
                  decoding="async"
                />
              </div>
              <div className="arac-card-body">
                <span className="arac-card-era">METAMORPHOSIS SEASON · E01</span>
                <h3>BAF02-<span className="text-red">METAMORF</span></h3>
                <p>
                  The transformation machine that redefined our engineering culture, featuring an 80 kW electric powertrain and full aero package.
                </p>
                <span className="arac-card-cta">VIEW VEHICLE →</span>
              </div>
            </Link>

            {/* 2024–2025: BAF01-KOZA */}
            <Link to="/2025arac" className="arac-showcase-card">
              <div className="arac-card-media">
                <span className="arac-season-badge">2024–2025</span>
                <img
                  src={`${base}images/2024-2025/2024-2025-arac/24-25-arac.webp`}
                  alt="BAF01-KOZA — 2024-2025 Season Vehicle"
                  decoding="async"
                />
              </div>
              <div className="arac-card-body">
                <span className="arac-card-era">THE FIRST STEP · ORIGIN</span>
                <h3>BAF01-<span className="text-red">KOZA</span></h3>
                <p>
                  Our very first 20 kW electric race car—where our dream first met the asphalt and laid the foundation for what came next.
                </p>
                <span className="arac-card-cta">VIEW VEHICLE →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
