import { Link } from 'react-router-dom'
import './Araclarimiz.css'

const base = import.meta.env.BASE_URL

export default function Araclarimiz() {
  return (
    <>
      {/* ── SAYFA BAŞLIĞI VE 3 SEZONLUK ARAÇ VİTRİNİ ─────────────────────── */}
      <section className="araclar-header-section">
        <div className="container">
          <p className="section-label reveal">// ARAÇLARIMIZ</p>
          <div className="red-line reveal" />
          <h1 className="reveal reveal-delay-1 mt-16" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', lineHeight: '1.15' }}>
            KOZADAN YÜKSELİŞE<br /><span className="text-red">ARAÇLARIMIZ</span>
          </h1>
          <p className="text-secondary araclar-manifesto reveal reveal-delay-2">
            Bir dönemi kapatıyor, kendi irademizle tasarladığımız yeni bir çağı başlatıyoruz. 1.5 Adana Formula Takımı olarak <strong>BAF01-KOZA</strong> ile attığımız ilk adımı, <strong>BAF02-METAMORF</strong> sürecinde mühendislik kültürümüzü ve organizasyonumuzu baştan kuran büyük bir dönüşüme taşıdık. Metamorfoz sezonunun ardından bugün o kozayı kırıyor; artık yalnızca bir Formula Student takımı değil, vizyonunda Formula Student’ın da güçlü bir yeri olan bir motorsporları takımı olarak yola devam ediyoruz. Yenilenen kimliğimiz <strong>1.5 Adana Temren</strong> ve yeniden doğuşumuzun simgesi <strong>BTR01-TUĞRUL</strong> ile yükselme zamanı.
          </p>

          <div className="araclar-cards-grid reveal reveal-delay-3">
            {/* 2026–2027: BTR01-TUĞRUL */}
            <Link to="/2027arac" className="arac-showcase-card arac-showcase-card--featured">
              <div className="arac-card-media">
                <span className="arac-season-badge arac-season-badge--new">2026–2027 · YENİ SEZON</span>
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
                  <span>Yeni Araç Görselleri Yakında Gelecek</span>
                </div>
              </div>
              <div className="arac-card-body">
                <span className="arac-card-era">1.5 ADANA TEMREN · YENİDEN DOĞUŞ</span>
                <h3>BTR01-<span className="text-red">TUĞRUL</span></h3>
                <p>
                  Kozayı kırıp göklere yükselişimizin ve yeni yapılanmamızın simgesi. Yeniden doğuşumuz sonrasındaki ilk büyük eserimiz.
                </p>
                <span className="arac-card-cta">DETAYLARI İNCELE →</span>
              </div>
            </Link>

            {/* 2025–2026: BAF02-METAMORF */}
            <Link to="/2026arac" className="arac-showcase-card">
              <div className="arac-card-media">
                <span className="arac-season-badge">2025–2026</span>
                <img
                  src={`${base}images/2025-2026/2025-arac-images/araba-on.webp`}
                  alt="BAF02-METAMORF — 2025-2026 Sezonu Aracı"
                  className="is-contain"
                  decoding="async"
                />
              </div>
              <div className="arac-card-body">
                <span className="arac-card-era">METAMORFOZ SEZONU · E01</span>
                <h3>BAF02-<span className="text-red">METAMORF</span></h3>
                <p>
                  Mühendislik kültürümüzü ve organizasyonumuzu baştan kuran, 80 kW elektrikli güç ünitesi ve aerodinamik paketiyle dönüşüm aracımız.
                </p>
                <span className="arac-card-cta">ARACI İNCELE →</span>
              </div>
            </Link>

            {/* 2024–2025: BAF01-KOZA */}
            <Link to="/2025arac" className="arac-showcase-card">
              <div className="arac-card-media">
                <span className="arac-season-badge">2024–2025</span>
                <img
                  src={`${base}images/2024-2025/2024-2025-arac/24-25-arac.webp`}
                  alt="BAF01-KOZA — 2024-2025 Sezonu Aracı"
                  decoding="async"
                />
              </div>
              <div className="arac-card-body">
                <span className="arac-card-era">İLK ADIM · BAŞLANGIÇ</span>
                <h3>BAF01-<span className="text-red">KOZA</span></h3>
                <p>
                  Hayalimizi asfalta indirdiğimiz, 20 kW elektrik motorlu ilk göz ağrımız ve geleceğimizin temeli.
                </p>
                <span className="arac-card-cta">ARACI İNCELE →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
