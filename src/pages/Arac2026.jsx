import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Araclarimiz.css'

const base = import.meta.env.BASE_URL

const gallery2026 = [
  { src: 'images/2025-2026/2025-arac-images/araba-on.webp', label: 'Ön Görünüm', contain: true },
  { src: 'images/2025-2026/2025-arac-images/araba-egimli.webp', label: '3/4 Açı', contain: true },
  { src: 'images/2025-2026/2025-arac-images/araba-on-1.webp', label: 'Ön Kanat & Burun', contain: true },
]

// ─── TEKNİK VERİLER ──────────────────────────────────────────────────────────
const specs2026 = [
  { key: 'Motor Tipi',      value: 'Elektrikli' },
  { key: 'Şasi',            value: 'Çelik Boru Kafes' },
  { key: 'Toplam Ağırlık',  value: '~230 kg' },
  { key: 'Güç',             value: '80 kW' },
  { key: 'İvmelenme',       value: '3.9s (0-100)' },
  { key: 'Tekerlek Tabanı', value: '1530 mm' },
]

export default function Arac2026() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activePhoto = gallery2026[activeIndex]

  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="season-section">
        <div className="container">
          <Link to="/araclarimiz" className="season-back-link">← ARAÇLARIMIZA DÖN</Link>

          <div className="season-title-box reveal">
            <p className="section-label">// CHAPTER II · METAMORPHOSIS · 2025–2026</p>
            <h2>BAF02-<span className="text-red">METAMORF</span></h2>
            <p className="season-subtitle-tag">THE GREAT TRANSFORMATION · E01 · 1.5 ADANA FORMULA STUDENT</p>
            <blockquote className="vehicle-chapter-quote">
              “O sezonun asıl anlamı bir araçtan fazlası oldu — <span>en büyük tasarım konumuz kendimizdik.</span>”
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
              DÖNÜŞÜMÜN SİMGESİ: DAHA HAFİF, DAHA GÜÇLÜ, DAHA AGRESİF
            </h3>
            <p style={{ lineHeight: '1.85' }}>
              BAF01-Koza ile asfalta ilk imzamızı atmıştık; <strong>BAF02-Metamorf</strong> ile o adımı büyük bir dönüşüme taşıdık. Metamorfoz sezonu bizim için yalnızca bir araç üretmek değil; mühendislik kültürümüzü, organizasyonumuzu ve geleceğe bakışımızı baştan kurmak anlamına geldi. 2025–2026 sezonunda E01 numarasıyla piste çıkan BAF02-Metamorf, 1.5 Adana Temren’e giden yeni çağın temel taşı oldu.
            </p>
          </div>

          <div className="season-specs mt-48">
            <p className="section-label reveal">// TEKNİK ÖZELLİKLER</p>
            <div className="red-line reveal" />

            <div className="specs-intro-text mt-32 reveal reveal-delay-1 text-secondary" style={{ maxWidth: '820px', marginBottom: '32px' }}>
              <h3 className="text-white" style={{ fontSize: '1.5rem', letterSpacing: '1px', marginBottom: '16px' }}>
                MÜHENDİSLİĞİN LİMİTLERİNDE: 3.9 SANİYELİK İDDİA
              </h3>
              <p style={{ lineHeight: '1.85' }}>
                İkinci aracımızı kurgularken masadaki tek hedefimiz limitleri aşmaktı. Şasi geometrimizi baştan aşağı optimize ederek toplam ağırlığımızı ~230 kg bandına çektik ve güç ünitemizi 80 kW’a yükselttik. 1530 mm’lik tekerlek tabanıyla viraj kararlılığını maksimuma çıkaran yenilenmiş çelik boru kafes mimarisi ve aerodinamik paketiyle 0’dan 100 km/s hıza 3.9 saniye hedefiyle geliştirildi.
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
