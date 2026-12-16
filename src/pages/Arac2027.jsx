import { Link } from 'react-router-dom'
import './Araclarimiz.css'

const base = import.meta.env.BASE_URL

const highlights2027 = [
  { key: 'Araç Kodu', value: 'BTR01-TUĞRUL' },
  { key: 'Sezon', value: '2026–2027' },
  { key: 'Kimlik', value: '1.5 Adana Temren' },
  { key: 'Durum', value: 'Geliştirme Aşamasında' },
]

export default function Arac2027() {
  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="season-section">
        <div className="container">
          <Link to="/araclarimiz" className="season-back-link">← ARAÇLARIMIZA DÖN</Link>

          <div className="season-title-box reveal">
            <p className="section-label">// CHAPTER III · THE ASCENT · 2026–2027</p>
            <h2>BTR01-<span className="text-red">TUĞRUL</span></h2>
            <p className="season-subtitle-tag">REBORN BY DESIGN · THE SYMBOL OF REBIRTH · 1.5 ADANA TEMREN</p>
            <blockquote className="vehicle-chapter-quote">
              “Dönüşüm bir süreçti; <span>yeniden doğuş ise bir karar.</span> Bir kozanın sınırlarına, bir gökyüzü sığdıramazdık.”
            </blockquote>
          </div>

          <div className="season-main-img is-assembly-placeholder reveal reveal-delay-1">
            <div className="assembly-container">
              <div className="assembly-car-wrapper">
                <svg viewBox="0 0 100 36" fill="currentColor" className="f1-assembly-svg">
                  {/* PARÇA 1: ARKA KANAT */}
                  <g className="part-back">
                    <path d="M 4 8 L 18 8 L 15 22 L 4 22 Z" />
                    <path d="M 2 8 L 18 8" stroke="currentColor" strokeWidth="2" />
                  </g>

                  {/* PARÇA 2: ŞASİ, KOKPİT VE HALO */}
                  <g className="part-body">
                    <path d="M 12 22 L 20 18 L 38 17 C 42 12, 52 12, 56 17 L 72 20 L 92 26 L 98 28 L 98 30 L 88 30 L 76 29 L 58 28 L 22 28 Z" />
                    <path d="M 46 17 C 48 14, 54 14, 57 17 Z" fill="#0d0d0d" />
                    <circle cx="49" cy="15.5" r="1.8" />
                  </g>

                  {/* PARÇA 3: ÖN KANAT VE BURUN */}
                  <g className="part-front">
                    <path d="M 88 30 L 98 30 L 96 25 L 88 28 Z" />
                    <path d="M 88 31 L 100 31" stroke="currentColor" strokeWidth="1.5" />
                  </g>

                  {/* PARÇA 4: TEKERLEKLER */}
                  <g className="part-wheels">
                    <circle cx="26" cy="28" r="7.5" fill="currentColor" stroke="#0d0d0d" strokeWidth="1" />
                    <circle cx="26" cy="28" r="3" fill="#0d0d0d" />
                    <circle cx="78" cy="28" r="7.5" fill="currentColor" stroke="#0d0d0d" strokeWidth="1" />
                    <circle cx="78" cy="28" r="3" fill="#0d0d0d" />
                  </g>
                </svg>
              </div>

              <span className="assembly-tag">// 2026–2027 SEZONU · TASARIM &amp; ÜRETİM AŞAMASINDA</span>
              <h3 className="assembly-title">YENİ ARAÇ GÖRSELLERİ YAKINDA GELECEK</h3>
              <p className="assembly-desc">
                Yeniden doğuşumuzun simgesi BTR01-Tuğrul, 1.5 Adana Temren atölyesinde şekilleniyor.
              </p>
            </div>
          </div>

          <div className="season-intro-text mt-32 reveal reveal-delay-2 text-secondary glass-text-box" style={{ maxWidth: '860px', marginTop: '40px' }}>
            <h3 className="text-white" style={{ fontSize: '1.65rem', letterSpacing: '1px', marginBottom: '16px' }}>
              KOZAYI KIRIYOR, GÖKLERE YÜKSELİYORUZ
            </h3>
            <p style={{ lineHeight: '1.85' }}>
              Bir dönemi kapatıyor, kendi irademizle tasarladığımız yeni bir çağı başlatıyoruz. 1.5 Adana Formula Takımı olarak <strong>BAF01-Koza</strong> ile attığımız ilk adımı, <strong>BAF02-Metamorf</strong> sürecinde büyük bir dönüşüme taşıdık. Metamorfoz sezonu bizim için yalnızca bir araç üretmek değil; mühendislik kültürümüzü, organizasyonumuzu ve geleceğe bakışımızı baştan kurmak anlamına geldi.
            </p>
            <p className="mt-16" style={{ lineHeight: '1.85' }}>
              Metamorfoz sezonumuzun ardından bugün o kozayı kırıyoruz. Artık yalnızca bir Formula Student takımı değil; vizyonunda Formula Student’ın da güçlü bir yeri olan bir motorsporları takımı olarak yola devam ediyoruz. Yenilenen kimliğimiz <strong>1.5 Adana Temren</strong> ve yeniden doğuşumuz sonrasındaki ilk büyük eserimiz <strong>BTR01-Tuğrul</strong> ile yükselme zamanı. Yeni sistem, yeni yapılanma — onunla göklere yükseleceğiz.
            </p>
          </div>

          <div className="tugrul-myth-note tugrul-myth-note--emblem reveal reveal-delay-2">
            <div className="tugrul-myth-note-body">
              <div className="tugrul-myth-note-title">// TUĞRUL KUŞU BİLGİ NOTU · THE SYMBOL OF REBIRTH</div>
              <p>
                Türk mitolojisinde yeniden doğuşu ve ölümsüzlüğü simgeler. BTR01-Tuğrul, 1.5 Adana Temren’in yeniden doğuşunun ve yeni çağa yükselişinin sembolüdür.
              </p>
            </div>
            <img
              src={`${base}images/2026-2027/marka/tugrul-kusu.webp`}
              alt="Tuğrul Kuşu Sembolü"
              className="tugrul-bird-emblem"
              decoding="async"
            />
          </div>

          <div className="season-specs mt-48">
            <p className="section-label reveal">// PROJE ÖZETİ</p>
            <div className="red-line reveal" />

            <p className="text-secondary reveal reveal-delay-1" style={{ maxWidth: '720px', lineHeight: '1.8' }}>
              BTR01-Tuğrul’un detaylı teknik özellikleri ve araç görselleri, tasarım ve üretim süreçleri ilerledikçe bu sayfada paylaşılacaktır.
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
