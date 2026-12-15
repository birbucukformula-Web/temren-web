import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Araclarimiz.css'

const base = import.meta.env.BASE_URL

const gallery2025 = [
  { src: 'images/2024-2025/2024-2025-arac/24-25-arac.jpeg', label: 'Genel Görünüm', contain: false },
  { src: 'images/2024-2025/2024-2025-arac/arac-buyuk.jpg', label: 'Karbon Gövde & Kokpit', contain: true },
]

// ─── TEKNİK VERİLER ──────────────────────────────────────────────────────────
const specs2025 = [
  { key: 'Motor Tipi',     value: 'Elektrikli' },
  { key: 'Şasi',           value: 'Çelik Boru Kafes' },
  { key: 'Toplam Ağırlık', value: '250 kg' },
  { key: 'Güç',            value: '60 kW' },
]

export default function Arac2025() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activePhoto = gallery2025[activeIndex]

  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="season-section">
        <div className="container">
          <Link to="/araclarimiz" className="season-back-link">← ARAÇLARIMIZA DÖN</Link>

          <div className="season-title-box reveal">
            <p className="section-label">// 2024–2025 SEZONU · İLK ADIM</p>
            <h2>BAF01-<span className="text-red">KOZA</span></h2>
            <p className="season-subtitle-tag">1.5 ADANA FORMULA STUDENT</p>
          </div>

          <div className="season-main-img reveal reveal-delay-1">
            <img
              src={`${base}${activePhoto.src}`}
              alt={`2024-2025 Sezonu Aracı — ${activePhoto.label}`}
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
              BİR HAYALİN ASFALTLA BULUŞTUĞU YER
            </h3>
            <p style={{ lineHeight: '1.85' }}>
              Bir hayalin peşinden gitmek cesaret ister, o hayali gerçeğe dönüştürmek ise inanç, ter ve uykusuz geceler... Çukurova’nın sıcağında, atölyenin tozunda yoğrulan uzun mesailerin sonunda ortaya çıkan ilk göz ağrımız. 1.5 Adana Formula Student ekibi olarak asfalta indirdiğimiz 2024–2025 sezonu aracımız, sadece çelik borulardan, pillerden ve tekerleklerden ibaret değil; bir mühendislik tutkusunun, sıfırdan var etme iradesinin ve omuz omuza vermiş bir öğrenci takımının somutlaşmış halidir. Bu araç, gelecekte yazacağımız efsanelerin ilk satırı.
            </p>
          </div>

          <div className="season-specs mt-48">
            <p className="section-label reveal">// TEKNİK ÖZELLİKLER</p>
            <div className="red-line reveal" />

            <div className="specs-intro-text mt-32 reveal reveal-delay-1 text-secondary" style={{ maxWidth: '820px', marginBottom: '32px' }}>
              <h3 className="text-white" style={{ fontSize: '1.5rem', letterSpacing: '1px', marginBottom: '16px' }}>
                GÜÇ, DENGE VE İLK ADIMIN CESARETİ
              </h3>
              <p style={{ lineHeight: '1.85' }}>
                İlk aracımızı tasarlarken temel hedefimiz; stabiliteyi, güvenliği ve optimum performansı tek bir şaside buluşturmaktı. Elektrikli güç aktarım organlarının dinamiklerini öğrenmek ve bu teknolojiyi en verimli şekilde yola aktarmak için günlerce süren simülasyonlar gerçekleştirdik. 60 kW gücündeki elektrik motorumuzla sürdürülebilir performansı merkeze alırken, 250 kg’lık toplam ağırlığımız ve dayanıklı çelik boru kafes şasimizle güvenlikten ödün vermeden çevik bir yapı kurguladık. Her bir kaynak izinde, her bir cıvatanın sıkılığında koca bir ekibin ortak aklı yatıyor.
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
