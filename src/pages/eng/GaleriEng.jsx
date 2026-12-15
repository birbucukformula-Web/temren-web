import { useState, useEffect } from 'react'
import '../Galeri.css'

const base = import.meta.env.BASE_URL

const gallerySeasons = {
  '2026-2027': {
    label: '2026–2027',
    meta: '1.5 Adana Temren · 2026–2027 Season',
    albums: [],
  },
  '2025-2026': {
    label: '2025–2026',
    meta: '1.5 Adana Formula Student · 2025–2026 Season',
    albums: [
      {
        id: '2026-fs26',
        title: 'FS26',
        subtitle: 'Formula Student Turkey 2026',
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
        title: 'CUFest Event',
        subtitle: '2026 University Spring Festival',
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
        title: 'Build Process 2026',
        subtitle: '2026 Car Build Process',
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
        title: 'New Year Event 2026',
        subtitle: 'Team New Year Celebration',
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
    meta: '1.5 Adana Formula Student · 2024–2025 Season',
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
        title: 'FS25 — Highlights',
        subtitle: 'Formula Student 2025 & Team Moments',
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
        title: 'Build Process 2025',
        subtitle: '2025 Car Build Process',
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

export default function GaleriEng() {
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
      {/* ── HERO SECTION ── */}
      <section className="galeri-hero reveal">
        <div className="container">
          <p className="section-label">// OUR MEMORIES</p>
          <h1>Gallery</h1>
          <p className="hero-subtext">The most unforgettable moments, events, and workshop days of our team from past to present.</p>
        </div>
      </section>

      {/* ── CONTENT SECTION ── */}
      <section className="galeri-content container">
        {/* Season Tabs */}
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

        {/* Album Cards or Empty Season State */}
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
                    <span className="album-count">{album.images.length} Photos</span>
                    <h3>{album.title}</h3>
                    {album.subtitle && <p className="album-subtitle">{album.subtitle}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="galeri-empty-state">
            <p className="section-label">// 2026–2027 SEASON</p>
            <h3>NEW SEASON MOMENTS <span className="text-red">COMING SOON</span></h3>
            <p>
              Events, workshop days, and BTR01-Tuğrul build moments from 1.5 Adana Temren’s 2026–2027 season will be shared here soon.
            </p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setActiveSeason('2025-2026')}
            >
              BROWSE 2025–2026 GALLERY →
            </button>
          </div>
        )}
      </section>

      {/* ── LIGHTBOX (FULLSCREEN SLIDER) ── */}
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
