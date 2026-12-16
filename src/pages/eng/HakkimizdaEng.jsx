import { Link } from 'react-router-dom'
import '../Hakkimizda.css'

const base = import.meta.env.BASE_URL

const evolutionChapters = [
  {
    num: '01',
    tag: 'CHAPTER I · THE COCOON',
    season: '2024–2025',
    title: 'BAF01-KOZA',
    quote: 'The cocoon was a beginning. Not our limits.',
    desc: 'First car, first identity. Our very first step bringing a race-car dream onto the asphalt in Çukurova.',
    to: '/2025arac',
    featured: false,
  },
  {
    num: '02',
    tag: 'CHAPTER II · METAMORPHOSIS',
    season: '2025–2026',
    title: 'BAF02-METAMORF',
    quote: 'Our greatest design project was ourselves.',
    desc: 'The transformation season in which we redesigned our workflow, organization, engineering culture, and vision from scratch.',
    to: '/2026arac',
    featured: false,
  },
  {
    num: '03',
    tag: 'CHAPTER III · THE REBIRTH & ASCENT',
    season: '2026–2027',
    title: 'BTR01-TUĞRUL',
    quote: 'Transformation was a process; rebirth was a choice.',
    desc: 'A cocoon could never contain a whole sky. Time to ascend under our renewed 1.5 Adana Temren identity.',
    to: '/2027arac',
    featured: true,
  },
]

/* ─── Hakkimizda Page (EN) ─── */
export default function HakkimizdaEng() {
  return (
    <>
      {/* HERO */}
      <section className="page-hero hakkimizda-hero">
        <div className="container">
          <p className="section-label reveal">// ABOUT US · THE IDENTITY</p>
          <div className="red-line reveal" />
          <h1 className="reveal reveal-delay-1">
            MORE THAN<br /><span className="text-red">A NAME.</span>
          </h1>
          <p className="page-hero-sub reveal reveal-delay-2">
            A character. A culture. A direction. — Rooted in our past, driven by engineering, aimed at the future.
          </p>
        </div>
      </section>

      {/* OUR TEAM & CHARACTER (THE CHARACTER) */}
      <section className="story-section">
        <div className="container story-grid">
          <div className="story-text reveal">
            <p className="section-label">// THE CHARACTER · WHO ARE WE?</p>
            <div className="red-line" />
            <h2>We Are 1.5 Adana<br /><span className="text-red">Temren Team.</span></h2>

            <blockquote className="editorial-quote mt-24">
              We set out with the dream of a single race car; today, we pursue a far greater engineering ideal.
            </blockquote>

            <p className="mt-20 text-secondary" style={{ lineHeight: '1.9' }}>
              Founded in 2023 at Çukurova University as 1.5 Adana Formula Student, we are today a <strong>multidisciplinary engineering and technology team</strong> that embraces Formula Student as its primary arena while drawing its character from motorsport culture. As part of the “1.5 Adana Teknoloji” community—one of Adana’s leading technology hubs—we compete across arenas, building original vehicles and innovative engineering solutions.
            </p>
            <p className="mt-16 text-secondary" style={{ lineHeight: '1.9' }}>
              We weave motorsport’s natural ethos of performance, precision, efficiency, and continuous improvement into our character through <strong>Operational Excellence (OpEx)</strong>. <strong>We no longer belong only to a track, but to a philosophy:</strong> Formula Student is our main arena, yet what defines us is the character of motorsports.
            </p>

            <div className="story-tags mt-32">
              <span className="story-tag">OPEX CULTURE</span>
              <span className="story-tag">MULTIDISCIPLINARY ENGINEERING</span>
              <span className="story-tag">MOTORSPORT PHILOSOPHY</span>
            </div>
          </div>

          <div className="story-img reveal reveal-delay-2">
            <img
              src={`${base}images/2025-2026/galeri/fs26/galeri-gorsel-fst3.webp`}
              alt="1.5 Adana Temren team"
              decoding="async"
              onError={e => { e.target.parentElement.classList.add('img-placeholder') }}
            />
            <div className="img-bracket img-bracket-tl" />
            <div className="img-bracket img-bracket-br" />
          </div>
        </div>
      </section>

      {/* TRANSFORMATION JOURNEY (CHAPTER I — THE REBIRTH) */}
      <section className="evolution-section">
        <div className="container">
          <div className="evolution-head reveal">
            <div>
              <p className="section-label">// CHAPTER I — THE REBIRTH</p>
              <div className="red-line" />
              <h2>From Cocoon <span className="text-red">to Ascent</span></h2>
            </div>
            <p className="evolution-lead text-secondary">
              Some transformations call for rebirth. We did not leave our past behind—we were reborn upon it.
            </p>
          </div>

          <div className="evolution-grid mt-32">
            {evolutionChapters.map((ch, idx) => (
              <Link
                key={ch.num}
                to={ch.to}
                className={`evolution-card reveal reveal-delay-${idx + 1} ${ch.featured ? 'is-featured' : ''}`}
              >
                <div className="evolution-card-top">
                  <span className="evolution-num">{ch.num} / 03</span>
                  <span className="evolution-season">{ch.season}</span>
                </div>
                <span className="evolution-tag">{ch.tag}</span>
                <h3>{ch.title}</h3>
                <p className="evolution-quote">“{ch.quote}”</p>
                <p className="evolution-desc text-secondary">{ch.desc}</p>
                <span className="evolution-cta">VIEW VEHICLE →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TEMREN? (THE ORIGIN) */}
      <section className="origin-section">
        <div className="container origin-grid">
          <div className="origin-text reveal">
            <p className="section-label">// THE ORIGIN · THE WILL BEHIND THE NAME</p>
            <div className="red-line" />
            <h2>A Direction Reaching<br /><span className="text-red">From Past to Future.</span></h2>

            <div className="origin-blocks mt-24">
              <p>
                Derived from Old Turkic, <strong className="text-red">Temren</strong> means the sharp forged tip of an arrow. It is the first to pierce the wind, carve the path for the shaft behind it, and leave a lasting mark where it strikes.
              </p>
              <span className="origin-mini-rule" />
              <p>
                For us, being Temren means not merely crossing the finish line first—it means widening the horizon, seeing what has not yet been seen, and shaping tomorrow today. We unite the strength of our roots with engineering discipline, and crown our heritage with an innovative vision.
              </p>
              <span className="origin-mini-rule" />
              <p>
                We are not here to move inside pre-drawn boundaries, but to redraw them; not merely to join the competition, but to set its direction.
              </p>
            </div>

            <p className="origin-signature mt-24">
              Because we are born from the mind that draws the bow, the will that sets the target, and the labor that gives the arrow life—we are{' '}
              <span className="text-red">1.5 Adana Temren Team.</span>
            </p>
          </div>

          <div className="origin-visual reveal reveal-delay-2">
            <div className="origin-blueprint-card">
              <div className="blueprint-meta-top">
                <span>SPEC // TEMREN-01</span>
                <span>ORIGIN · ARROWHEAD</span>
              </div>

              <div className="blueprint-stage">
                <svg
                  className="blueprint-svg"
                  viewBox="0 0 360 440"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="180" cy="145" r="96" stroke="rgba(255,255,255,0.12)" strokeDasharray="5 5" />
                  <circle cx="180" cy="245" r="118" stroke="rgba(232,0,13,0.22)" strokeDasharray="4 6" />
                  <line x1="180" y1="16" x2="180" y2="424" stroke="rgba(255,255,255,0.1)" strokeDasharray="6 6" />
                  <line x1="28" y1="145" x2="332" y2="145" stroke="rgba(255,255,255,0.09)" strokeDasharray="5 5" />
                  <line x1="42" y1="245" x2="318" y2="245" stroke="rgba(255,255,255,0.08)" strokeDasharray="5 5" />

                  <line x1="306" y1="36" x2="306" y2="394" stroke="rgba(232,0,13,0.55)" strokeWidth="1.2" />
                  <line x1="296" y1="36" x2="316" y2="36" stroke="rgba(232,0,13,0.55)" strokeWidth="1.2" />
                  <line x1="296" y1="394" x2="316" y2="394" stroke="rgba(232,0,13,0.55)" strokeWidth="1.2" />
                  <text
                    x="320"
                    y="220"
                    fill="rgba(255,255,255,0.62)"
                    fontSize="10"
                    fontFamily="monospace"
                    letterSpacing="1.2"
                    transform="rotate(-90 320 220)"
                    textAnchor="middle"
                  >
                    128.0 mm
                  </text>

                  <line x1="144" y1="414" x2="216" y2="414" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1" />
                  <line x1="144" y1="406" x2="144" y2="420" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1" />
                  <line x1="216" y1="406" x2="216" y2="420" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1" />
                  <text
                    x="180"
                    y="432"
                    fill="rgba(255,255,255,0.6)"
                    fontSize="10"
                    fontFamily="monospace"
                    letterSpacing="1.2"
                    textAnchor="middle"
                  >
                    Ø 14.0 mm
                  </text>
                </svg>

                <img
                  src={`${base}images/2026-2027/marka/temren-ok-ucu.webp`}
                  alt="Temren — Arrowhead Technical Illustration"
                  className="origin-arrowhead-img"
                  decoding="async"
                />
              </div>

              <div className="blueprint-meta-bottom">
                <span>REBORN BY DESIGN</span>
                <span>1.5 ADANA TEMREN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION, MISSION & DIRECTION (THE DIRECTION) */}
      <section className="vision-mission-section">
        <div className="container">
          <div className="direction-head reveal">
            <p className="section-label">// THE DIRECTION · OUR COURSE IS SET</p>
            <div className="red-line" />
            <h2>Setting Tomorrow’s <span className="text-red">Standards.</span></h2>
          </div>

          <div className="vm-grid vm-grid--3 mt-32">
            <div className="vm-card card reveal">
              <span className="vm-index">01 // OUR VISION</span>
              <h3>A Lasting Legacy</h3>
              <p className="text-secondary mt-16">
                We work not to meet today’s standards, but to <strong>define tomorrow’s</strong>. Our vision is to build an engineering corridor from Adana to the world—creating not just a competitive mark, but a lasting school of engineering for generations.
              </p>
            </div>
            <div className="vm-card card reveal reveal-delay-1">
              <span className="vm-index">02 // OUR MISSION</span>
              <h3>The Path We Open</h3>
              <p className="text-secondary mt-16">
                Integrating theoretical engineering with hands-on R&amp;D and original vehicle manufacturing to forge engineers beyond industry standards. We measure success not only by how far we go, but by <strong>where those who come after us begin</strong>.
              </p>
            </div>
            <div className="vm-card card reveal reveal-delay-2">
              <span className="vm-index">03 // OUR CULTURE · OPEX</span>
              <h3>Operational Excellence</h3>
              <p className="text-secondary mt-16">
                We embed motorsport’s performance, precision, efficiency, and continuous improvement into our culture through <strong>Operational Excellence (OpEx)</strong>. We define ourselves not by the platforms we race on, but by our values and work culture.
              </p>
            </div>
          </div>

          <div className="direction-banner reveal reveal-delay-2">
            <div className="direction-banner-quote">
              <span>Not a new season;</span>{' '}
              <span className="text-red">a new standard.</span>
            </div>
            <p className="direction-banner-sub">
              Because the true value of a direction lies not only in where it arrives, but in the path it opens.
            </p>
          </div>
        </div>
      </section>

      {/* OUR WORKSHOP (PRESERVED) */}
      <section className="workshop-section">
        <div className="container">
          <p className="section-label reveal">// OUR WORKSHOP</p>
          <div className="red-line reveal" />
          <div className="workshop-grid mt-32">
            <div className="workshop-img-wrapper reveal">
              <img
                src={`${base}images/2025-2026/gorsel/atolye.jpeg`}
                alt="Our Workshop"
                className="workshop-main-img"
                decoding="async"
              />
            </div>
            <div className="workshop-text reveal reveal-delay-2">
              <h2>The Heart of<br /><span className="text-red">Production</span></h2>
              <p className="mt-24 text-secondary" style={{ lineHeight: '1.9' }}>
                This is where our designs become reality, where carbon fiber takes shape, and where electric motors turn into power. Our workshop is not just a workspace; it is our home, enlightened by our passion for engineering even on sleepless nights where we learn from our mistakes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR MASCOT · THE SPIRIT (PORCUPINE) */}
      <section className="spirit-section">
        <div className="container">
          <div className="spirit-card reveal">
            <div className="spirit-text">
              <p className="section-label">// THE SPIRIT · OUR MASCOT</p>
              <div className="red-line" />
              <h2>Some Symbols Aren’t<br /><span className="text-red">Designed—They’re Lived.</span></h2>

              <blockquote className="editorial-quote mt-24">
                When we needed a mascot to complete our identity during our transformation, we didn’t have to look far for inspiration.
              </blockquote>

              <ul className="spirit-timeline mt-24">
                <li>
                  When everyone went home and campus fell into darkness, with only our workshop lights still burning, our paths crossed with Çukurova’s nocturnal resident: <strong>the porcupine</strong>.
                </li>
                <li>
                  We didn’t pick it at a desk or from a catalog—we met it in the dark while stepping out of our university workshop before dawn.
                </li>
                <li className="spirit-highlight-step">
                  <span className="spirit-ribbon-note">We don’t say it for nothing:</span>
                  <div className="spirit-ribbon">
                    Only those who work until dawn can see the porcupine.
                  </div>
                </li>
                <li>
                  The true witness to our unseen hours and relentless effort is now <strong className="text-red">part of our identity</strong>.
                </li>
              </ul>
            </div>

            <div className="spirit-visual">
              <img
                src={`${base}images/2026-2027/marka/oklu-kirpi.webp`}
                alt="1.5 Adana Temren Mascot — The Nocturnal Porcupine of Çukurova"
                className="spirit-porcupine-img"
                decoding="async"
              />
              <span className="spirit-visual-caption">THE SPIRIT // ÇUKUROVA · NIGHT SHIFT</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
