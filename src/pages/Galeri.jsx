import { useState, useEffect } from 'react'
import './Galeri.css'

const base = import.meta.env.BASE_URL

const gallerySeasons = {
  '2026-2027': {
    label: '2026–2027',
    meta: '1.5 Adana Temren · 2026–2027 Sezonu',
    albums: [],
  },
  '2025-2026': {
    label: '2025–2026',
    meta: '1.5 Adana Formula Student · 2025–2026 Sezonu',
    albums: [
      {
        id: '2026-fs26',
        title: 'FS26',
        subtitle: 'Formula Student Türkiye 2026',
        cover: '2025-2026/galeri/fs26/galeri-gorsel-fst.jpeg',
        images: [
          '2025-2026/galeri/fs26/galeri-gorsel-fst.jpeg',
          '2025-2026/galeri/fs26/galeri-gorsel-fst.jpg',
          '2025-2026/galeri/fs26/galeri-gorsel-fst1.jpg',
          '2025-2026/galeri/fs26/galeri-gorsel-fast2.jpg',
          '2025-2026/galeri/fs26/galeri-gorsel-fst3.jpg',
          '2025-2026/galeri/fs26/galeri-gorsel-fast4.JPG',
          '2025-2026/galeri/fs26/galeri-gorsel-fst5.JPG',
          '2025-2026/galeri/fs26/galeri-gorsel-fst6.JPG',
          '2025-2026/galeri/fs26/galeri-gorsel-fst7.JPG',
          '2025-2026/galeri/fs26/galeri-gorsel-fst8.JPG',
          '2025-2026/galeri/fs26/galeri-gorsel-fst9.JPG',
        ],
      },
      {
        id: '2026-cufest',
        title: 'CUFest Etkinliği',
        subtitle: '2026 Üniversite Bahar Şenliği',
        cover: '2025-2026/galeri/cufest/cufest4.jpg',
        images: [
          '2025-2026/galeri/cufest/cufest.jpg',
          '2025-2026/galeri/cufest/cufest1.jpg',
          '2025-2026/galeri/cufest/cufest3.jpg',
          '2025-2026/galeri/cufest/cufest4.jpg',
          '2025-2026/galeri/cufest/cufest5.jpg',
          '2025-2026/galeri/cufest/cufest6.jpg',
        ],
      },
      {
        id: '2026-yapim',
        title: 'Yapım Aşaması 2026',
        subtitle: '2026 Araba Yapım Süreci',
        cover: '2025-2026/galeri/yapimasamasi26/yapim26_3.jpeg',
        images: [
          '2025-2026/galeri/yapimasamasi26/yapim26_1.JPG',
          '2025-2026/galeri/yapimasamasi26/yapim26_2.jpeg',
          '2025-2026/galeri/yapimasamasi26/yapim26_3.jpeg',
          '2025-2026/galeri/yapimasamasi26/yapim26_4.jpeg',
        ],
      },
      {
        id: '2026-yilbasi',
        title: 'Yılbaşı Etkinliği 2026',
        subtitle: 'Takım Yılbaşı Kutlaması',
        cover: '2025-2026/galeri/yilbasi25/yilbasi1.jpg',
        images: [
          '2025-2026/galeri/yilbasi25/yilbasi1.jpg',
          '2025-2026/galeri/yilbasi25/yilbasi2.jpg',
          '2025-2026/galeri/yilbasi25/yilbasi3.jpg',
          '2025-2026/galeri/yilbasi25/yilbasi4.jpg',
          '2025-2026/galeri/yilbasi25/yilbasi5.jpg',
          '2025-2026/galeri/yilbasi25/yilbasi6.jpg',
          '2025-2026/galeri/yilbasi25/yilbasi7.jpg',
          '2025-2026/galeri/yilbasi25/yilbasi8.jpg',
          '2025-2026/galeri/yilbasi25/yilbasi9.jpg',
        ],
      },
    ],
  },
  '2024-2025': {
    label: '2024–2025',
    meta: '1.5 Adana Formula Student · 2024–2025 Sezonu',
    albums: [
      {
        id: '2025-fs25',
        title: 'FS25',
        subtitle: 'Formula Student 2025',
        cover: '2024-2025/galeri/fs25/fs25_6.jpg',
        images: [
          '2024-2025/galeri/fs25/fs25_1.jpg',
          '2024-2025/galeri/fs25/fs25_2.jpg',
          '2024-2025/galeri/fs25/fs25_3.jpg',
          '2024-2025/galeri/fs25/fs25_4.jpg',
          '2024-2025/galeri/fs25/fs25_5.jpg',
          '2024-2025/galeri/fs25/fs25_6.jpg',
          '2024-2025/galeri/fs25/fs25_7.jpg',
          '2024-2025/galeri/fs25/fs25_8.jpg',
        ],
      },
      {
        id: '2025-fs25-2',
        title: 'FS25 — Sahadan Kareler',
        subtitle: 'Formula Student 2025 & Takım Anıları',
        cover: '2024-2025/galeri/fs25-2/formula_students.jpg',
        images: [
          '2024-2025/galeri/fs25-2/formula_students.jpg',
          '2024-2025/galeri/fs25-2/formula_student0.jpg',
          '2024-2025/galeri/fs25-2/formula_student1.jpg',
          '2024-2025/galeri/fs25-2/formula_student2.jpg',
          '2024-2025/galeri/fs25-2/baslangic.jpeg',
          '2024-2025/galeri/fs25-2/hakkimizda_section.jpeg',
          '2024-2025/galeri/fs25-2/takim1.jpeg',
        ],
      },
      {
        id: '2025-yapim',
        title: 'Yapım Aşaması 2025',
        subtitle: '2025 Araba Yapım Süreci',
        cover: '2025-2026/galeri/yapimasamasi25/yapim25_2.JPG',
        images: [
          '2025-2026/galeri/yapimasamasi25/yapim25_1.jpg',
          '2025-2026/galeri/yapimasamasi25/yapim25_2.JPG',
          '2025-2026/galeri/yapimasamasi25/yapim25_3.jpg',
          '2025-2026/galeri/yapimasamasi25/yapim25_4.jpg',
        ],
      },
    ],
  },
}

const seasonKeys = ['2026-2027', '2025-2026', '2024-2025']

export default function Galeri() {
  const [activeSeason, setActiveSeason] = useState('2026-2027')
  const [activeAlbum, setActiveAlbum] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const currentSeason = gallerySeasons[activeSeason]

  const openAlbum = (album) => {
    setActiveAlbum(album)
    setCurrentImageIndex(0)
    document.body.style.overflow = 'hidden'
  }

  const closeAlbum = () => {
    setActiveAlbum(null)
    document.body.style.overflow = ''
  }

  const nextImage = (e) => {
    if (e) e.stopPropagation()
    if (activeAlbum) {
      setCurrentImageIndex((prev) => (prev + 1) % activeAlbum.images.length)
    }
  }

  const prevImage = (e) => {
    if (e) e.stopPropagation()
    if (activeAlbum) {
      setCurrentImageIndex((prev) => (prev - 1 + activeAlbum.images.length) % activeAlbum.images.length)
    }
  }

  useEffect(() => {
    if (!activeAlbum) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeAlbum()
      else if (e.key === 'ArrowRight') nextImage()
      else if (e.key === 'ArrowLeft') prevImage()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeAlbum])

  return (
    <div className="galeri-page">
      {/* ── HERO BÖLÜMÜ ── */}
      <section className="galeri-hero reveal">
        <div className="container">
          <p className="section-label">// ANILARIMIZ</p>
          <h1>Galeri</h1>
          <p className="hero-subtext">Geçmişten günümüze takımımızın en unutulmaz anları, etkinlikleri ve atölye günleri.</p>
        </div>
      </section>

      {/* ── İÇERİK BÖLÜMÜ ── */}
      <section className="galeri-content container">
        {/* Sezon Sekmeleri */}
        <div className="year-tabs">
          {seasonKeys.map(key => (
            <button
              key={key}
              type="button"
              className={`year-tab ${activeSeason === key ? 'active' : ''}`}
              onClick={() => setActiveSeason(key)}
            >
              {gallerySeasons[key].label}
            </button>
          ))}
        </div>

        <p className="galeri-season-meta">{currentSeason.meta}</p>

        {/* Albüm Kartları veya Boş Sezon Durumu */}
        {currentSeason.albums.length > 0 ? (
          <div key={activeSeason} className="albums-grid">
            {currentSeason.albums.map((album) => (
              <div
                key={album.id}
                className="album-card"
                onClick={() => openAlbum(album)}
              >
                <div className="album-cover">
                  <img src={`${base}images/${album.cover}`} alt={album.title} loading="lazy" />
                  <div className="album-overlay">
                    <span className="album-count">{album.images.length} Fotoğraf</span>
                    <h3>{album.title}</h3>
                    {album.subtitle && <p className="album-subtitle">{album.subtitle}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="galeri-empty-state">
            <p className="section-label">// 2026–2027 SEZONU</p>
            <h3>YENİ SEZON ANILARI <span className="text-red">YAKINDA</span></h3>
            <p>
              1.5 Adana Temren’in 2026–2027 sezonu etkinlikleri, atölye günleri ve BTR01-Tuğrul yapım kareleri çok yakında burada paylaşılacak.
            </p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setActiveSeason('2025-2026')}
            >
              2025–2026 GALERİSİNE GÖZ AT →
            </button>
          </div>
        )}
      </section>

      {/* ── LIGHTBOX (TAM EKRAN SLIDER) ── */}
      {activeAlbum && (
        <div className="lightbox-overlay" onClick={closeAlbum}>
          <button className="lightbox-close" onClick={closeAlbum}>&#10005;</button>

          <button className="lightbox-nav prev" onClick={prevImage}>&#10094;</button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={`${base}images/${activeAlbum.images[currentImageIndex]}`}
              alt={`${activeAlbum.title} - ${currentImageIndex + 1}`}
              className="lightbox-image"
            />
            <div className="lightbox-caption">
              {activeAlbum.title} ({currentImageIndex + 1} / {activeAlbum.images.length})
            </div>
          </div>

          <button className="lightbox-nav next" onClick={nextImage}>&#10095;</button>
        </div>
      )}
    </div>
  )
}
