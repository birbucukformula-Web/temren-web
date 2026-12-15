import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../Araclarimiz.css'

const base = import.meta.env.BASE_URL

const gallery2025 = [
  { src: 'images/2024-2025/2024-2025-arac/24-25-arac.jpeg', label: 'Full View', contain: false },
  { src: 'images/2024-2025/2024-2025-arac/arac-buyuk.jpg', label: 'Carbon Nose & Cockpit', contain: true },
]

// ─── TECHNICAL SPECIFICATIONS ────────────────────────────────────────────────
const specs2025 = [
  { key: 'Motor Type',   value: 'Electric' },
  { key: 'Chassis',      value: 'Steel Tube Spaceframe' },
  { key: 'Total Weight', value: '250 kg' },
  { key: 'Power',        value: '60 kW' },
]

export default function Arac2025Eng() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activePhoto = gallery2025[activeIndex]

  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="season-section">
        <div className="container">
          <Link to="/araclarimiz" className="season-back-link">← BACK TO VEHICLES</Link>

          <div className="season-title-box reveal">
            <p className="section-label">// 2024–2025 SEASON · ORIGIN</p>
            <h2>BAF01-<span className="text-red">KOZA</span></h2>
            <p className="season-subtitle-tag">1.5 ADANA FORMULA STUDENT</p>
          </div>

          <div className="season-main-img reveal reveal-delay-1">
            <img
              src={`${base}${activePhoto.src}`}
              alt={`2024-2025 Season Vehicle — ${activePhoto.label}`}
              className={activePhoto.contain ? 'is-contain' : ''}
            />
          </div>

          <div className="vehicle-thumbs vehicle-thumbs--2 reveal reveal-delay-1">
            {gallery2025.map((photo, idx) => (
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
              WHERE A DREAM MEETS THE ASPHALT
            </h3>
            <p style={{ lineHeight: '1.85' }}>
              It takes courage to pursue a dream, and faith, sweat, and sleepless nights to turn it into reality... Our first pride and joy, emerged after long shifts shaped in the heat of Çukurova and the dust of the workshop. Our 2024–2025 season vehicle, which we brought to the asphalt as the 1.5 Adana Formula Student team, is not just made of steel tubes, batteries, and wheels; it is the embodiment of engineering passion, the will to create from scratch, and a student team standing shoulder to shoulder. This vehicle is the first line of the legends we will write in the future.
            </p>
          </div>

          <div className="season-specs mt-48">
            <p className="section-label reveal">// TECHNICAL SPECIFICATIONS</p>
            <div className="red-line reveal" />

            <div className="specs-intro-text mt-32 reveal reveal-delay-1 text-secondary" style={{ maxWidth: '820px', marginBottom: '32px' }}>
              <h3 className="text-white" style={{ fontSize: '1.5rem', letterSpacing: '1px', marginBottom: '16px' }}>
                POWER, BALANCE, AND THE COURAGE OF THE FIRST STEP
              </h3>
              <p style={{ lineHeight: '1.85' }}>
                Our main goal when designing our first vehicle was to combine stability, safety, and optimum performance in a single chassis. We carried out days of simulations to learn the dynamics of electric powertrains and transfer this technology to the road in the most efficient way. While focusing on sustainable performance with our 60 kW electric motor, we built an agile structure without compromising safety with our 250 kg total weight and durable steel tubular space frame chassis. The collective wisdom of a huge team lies in every weld mark and every tightened bolt.
              </p>
            </div>

            <div className="specs-grid reveal reveal-delay-1">
              {specs2025.map(s => (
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
