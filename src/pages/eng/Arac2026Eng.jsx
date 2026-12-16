import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../Araclarimiz.css'

const base = import.meta.env.BASE_URL

const gallery2026 = [
  { src: 'images/2025-2026/2025-arac-images/araba-on.webp', label: 'Front View', contain: true },
  { src: 'images/2025-2026/2025-arac-images/araba-egimli.webp', label: '3/4 Angle', contain: true },
  { src: 'images/2025-2026/2025-arac-images/araba-on-1.webp', label: 'Front Wing & Nose', contain: true },
]

// ─── TECHNICAL SPECIFICATIONS ────────────────────────────────────────────────
const specs2026 = [
  { key: 'Motor Type',   value: 'Electric' },
  { key: 'Chassis',      value: 'Steel Tube Spaceframe' },
  { key: 'Total Weight', value: '~230 kg' },
  { key: 'Power',        value: '80 kW' },
  { key: 'Acceleration', value: '3.9s (0-100)' },
  { key: 'Wheelbase',    value: '1530 mm' },
]

export default function Arac2026Eng() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activePhoto = gallery2026[activeIndex]

  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="season-section">
        <div className="container">
          <Link to="/araclarimiz" className="season-back-link">← BACK TO VEHICLES</Link>

          <div className="season-title-box reveal">
            <p className="section-label">// CHAPTER II · METAMORPHOSIS · 2025–2026</p>
            <h2>BAF02-<span className="text-red">METAMORF</span></h2>
            <p className="season-subtitle-tag">THE GREAT TRANSFORMATION · E01 · 1.5 ADANA FORMULA STUDENT</p>
            <blockquote className="vehicle-chapter-quote">
              “The true meaning of that season became far more than a car — <span>our greatest design project was ourselves.</span>”
            </blockquote>
          </div>

          <div className="season-main-img reveal reveal-delay-1">
            <img
              src={`${base}${activePhoto.src}`}
              alt={`BAF02-METAMORF — ${activePhoto.label}`}
              className={activePhoto.contain ? 'is-contain' : ''}
              decoding="async"
            />
          </div>

          <div className="vehicle-thumbs vehicle-thumbs--3 reveal reveal-delay-1">
            {gallery2026.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                className={`vehicle-thumb-btn ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <img
                  src={`${base}${photo.src}`}
                  alt={photo.label}
                  className={photo.contain ? 'is-contain' : ''}
                />
                <span className="vehicle-thumb-label">{photo.label}</span>
              </button>
            ))}
          </div>

          <div className="season-intro-text mt-32 reveal reveal-delay-2 text-secondary" style={{ maxWidth: '820px' }}>
            <h3 className="text-white" style={{ fontSize: '1.5rem', letterSpacing: '1px', marginBottom: '16px' }}>
              SYMBOL OF TRANSFORMATION: LIGHTER, STRONGER, MORE AGGRESSIVE
            </h3>
            <p style={{ lineHeight: '1.85' }}>
              We made our first mark on the asphalt with BAF01-Koza, and with <strong>BAF02-Metamorf</strong> we turned that step into a true transformation. The metamorphosis season was never just about building a car—it meant rebuilding our engineering culture, our organization, and our outlook on the future from scratch. Bearing number E01 in the 2025–2026 season, BAF02-Metamorf became the cornerstone of the new era leading into 1.5 Adana Temren.
            </p>
          </div>

          <div className="season-specs mt-48">
            <p className="section-label reveal">// TECHNICAL SPECIFICATIONS</p>
            <div className="red-line reveal" />

            <div className="specs-intro-text mt-32 reveal reveal-delay-1 text-secondary" style={{ maxWidth: '820px', marginBottom: '32px' }}>
              <h3 className="text-white" style={{ fontSize: '1.5rem', letterSpacing: '1px', marginBottom: '16px' }}>
                AT THE LIMITS OF ENGINEERING: A 3.9-SECOND CLAIM
              </h3>
              <p style={{ lineHeight: '1.85' }}>
                When constructing our second vehicle, our sole goal was to push past every boundary. We completely optimized our chassis geometry, bringing total weight down to the ~230 kg range and upgrading our powertrain to 80 kW. Combined with a 1530 mm wheelbase and a full aerodynamics package, this renewed steel tubular spaceframe was engineered for a 3.9-second 0–100 km/h target.
              </p>
            </div>
            <div className="specs-grid reveal reveal-delay-1">
              {specs2026.map(s => (
                <div key={s.key} className="spec-item card">
                  <span className="spec-key">{s.key}</span>
                  <span className="spec-val">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
