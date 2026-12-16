import { Link } from 'react-router-dom'
import '../Araclarimiz.css'

const base = import.meta.env.BASE_URL

const highlights2027 = [
  { key: 'Vehicle Code', value: 'BTR01-TUĞRUL' },
  { key: 'Season', value: '2026–2027' },
  { key: 'Identity', value: '1.5 Adana Temren' },
  { key: 'Status', value: 'In Development' },
]

export default function Arac2027Eng() {
  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="season-section">
        <div className="container">
          <Link to="/araclarimiz" className="season-back-link">← BACK TO VEHICLES</Link>

          <div className="season-title-box reveal">
            <p className="section-label">// CHAPTER III · THE ASCENT · 2026–2027</p>
            <h2>BTR01-<span className="text-red">TUĞRUL</span></h2>
            <p className="season-subtitle-tag">REBORN BY DESIGN · THE SYMBOL OF REBIRTH · 1.5 ADANA TEMREN</p>
            <blockquote className="vehicle-chapter-quote">
              “Transformation was a process; <span>rebirth was a choice.</span> A cocoon could never contain a whole sky.”
            </blockquote>
          </div>

          <div className="season-main-img is-assembly-placeholder reveal reveal-delay-1">
            <div className="assembly-container">
              <div className="assembly-car-wrapper">
                <svg viewBox="0 0 100 36" fill="currentColor" className="f1-assembly-svg">
                  {/* PART 1: REAR WING */}
                  <g className="part-back">
                    <path d="M 4 8 L 18 8 L 15 22 L 4 22 Z" />
                    <path d="M 2 8 L 18 8" stroke="currentColor" strokeWidth="2" />
                  </g>

                  {/* PART 2: CHASSIS, COCKPIT & HALO */}
                  <g className="part-body">
                    <path d="M 12 22 L 20 18 L 38 17 C 42 12, 52 12, 56 17 L 72 20 L 92 26 L 98 28 L 98 30 L 88 30 L 76 29 L 58 28 L 22 28 Z" />
                    <path d="M 46 17 C 48 14, 54 14, 57 17 Z" fill="#0d0d0d" />
                    <circle cx="49" cy="15.5" r="1.8" />
                  </g>

                  {/* PART 3: FRONT WING & NOSE */}
                  <g className="part-front">
                    <path d="M 88 30 L 98 30 L 96 25 L 88 28 Z" />
                    <path d="M 88 31 L 100 31" stroke="currentColor" strokeWidth="1.5" />
                  </g>

                  {/* PART 4: WHEELS */}
                  <g className="part-wheels">
                    <circle cx="26" cy="28" r="7.5" fill="currentColor" stroke="#0d0d0d" strokeWidth="1" />
                    <circle cx="26" cy="28" r="3" fill="#0d0d0d" />
                    <circle cx="78" cy="28" r="7.5" fill="currentColor" stroke="#0d0d0d" strokeWidth="1" />
                    <circle cx="78" cy="28" r="3" fill="#0d0d0d" />
                  </g>
                </svg>
              </div>

              <span className="assembly-tag">// 2026–2027 SEASON · IN DESIGN &amp; PRODUCTION</span>
              <h3 className="assembly-title">NEW VEHICLE VISUALS COMING SOON</h3>
              <p className="assembly-desc">
                BTR01-Tuğrul, the symbol of our rebirth, is taking shape inside the 1.5 Adana Temren workshop.
              </p>
            </div>
          </div>

          <div className="season-intro-text mt-32 reveal reveal-delay-2 text-secondary glass-text-box" style={{ maxWidth: '860px', marginTop: '40px' }}>
            <h3 className="text-white" style={{ fontSize: '1.65rem', letterSpacing: '1px', marginBottom: '16px' }}>
              BREAKING THE COCOON, ASCENDING TO THE SKIES
            </h3>
            <p style={{ lineHeight: '1.85' }}>
              We are closing one chapter and launching a new era designed by our own will. What started as our first step with <strong>BAF01-Koza</strong> as the 1.5 Adana Formula Team evolved into a major transformation during <strong>BAF02-Metamorf</strong>. The metamorphosis season was never just about building a car—it meant rebuilding our engineering culture, our organization, and our vision for the future from the ground up.
            </p>
            <p className="mt-16" style={{ lineHeight: '1.85' }}>
              With the metamorphosis season behind us, today we break out of that cocoon. We are no longer just a Formula Student team; we move forward as a motorsports team with Formula Student holding a strong place at the core of our vision. With our renewed identity <strong>1.5 Adana Temren</strong> and our first landmark creation after rebirth, <strong>BTR01-Tuğrul</strong>, it is time to rise. New system, new structure—with it, we ascend to the skies.
            </p>
          </div>

          <div className="tugrul-myth-note tugrul-myth-note--emblem reveal reveal-delay-2">
            <div className="tugrul-myth-note-body">
              <div className="tugrul-myth-note-title">// TUĞRUL BIRD NOTE · THE SYMBOL OF REBIRTH</div>
              <p>
                In Turkic mythology, the Tuğrul bird symbolizes rebirth and immortality. BTR01-Tuğrul stands as the emblem of 1.5 Adana Temren’s rebirth and ascent into a new era.
              </p>
            </div>
            <img
              src={`${base}images/2026-2027/marka/tugrul-kusu.webp`}
              alt="Tuğrul Bird Emblem"
              className="tugrul-bird-emblem"
              decoding="async"
            />
          </div>

          <div className="season-specs mt-48">
            <p className="section-label reveal">// PROJECT OVERVIEW</p>
            <div className="red-line reveal" />

            <p className="text-secondary reveal reveal-delay-1" style={{ maxWidth: '720px', lineHeight: '1.8' }}>
              Detailed technical specifications and official visuals of BTR01-Tuğrul will be unveiled here as design and manufacturing progress.
            </p>

            <div className="specs-grid specs-grid--4 reveal reveal-delay-1">
              {highlights2027.map(item => (
                <div key={item.key} className="spec-item card">
                  <span className="spec-key">{item.key}</span>
                  <span className="spec-val" style={{ fontSize: '22px' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
