import { useState, useEffect, useRef, useCallback } from 'react'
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
        cover: '2025-2026/galeri/fs26/galeri-gorsel-fst-thumb.webp',
        images: [
          '2025-2026/galeri/fs26/galeri-gorsel-fst.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fst0.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fst1.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fast2.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fst3.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fast4.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fst5.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fst6.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fst7.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fst8.webp',
          '2025-2026/galeri/fs26/galeri-gorsel-fst9.webp',
        ],
      },
      {
        id: '2026-cufest',
        title: 'CUFest Event',
        subtitle: '2026 University Spring Festival',
        cover: '2025-2026/galeri/cufest/cufest4-thumb.webp',
        images: [
          '2025-2026/galeri/cufest/cufest.webp',
          '2025-2026/galeri/cufest/cufest1.webp',
          '2025-2026/galeri/cufest/cufest3.webp',
          '2025-2026/galeri/cufest/cufest4.webp',
          '2025-2026/galeri/cufest/cufest5.webp',
          '2025-2026/galeri/cufest/cufest6.webp',
        ],
      },
      {
        id: '2026-yapim',
        title: 'Build Process 2026',
        subtitle: '2026 Car Build Process',
        cover: '2025-2026/galeri/yapimasamasi26/yapim26_1-thumb.webp',
        images: [
          '2025-2026/galeri/yapimasamasi26/yapim26_1.webp',
          '2025-2026/galeri/yapimasamasi26/yapim26_2.webp',
          '2025-2026/galeri/yapimasamasi26/yapim26_4.webp',
        ],
      },
      {
        id: '2026-yilbasi',
        title: 'New Year Event 2026',
        subtitle: 'Team New Year Celebration',
        cover: '2025-2026/galeri/yilbasi25/yilbasi1-thumb.webp',
        images: [
          '2025-2026/galeri/yilbasi25/yilbasi1.webp',
          '2025-2026/galeri/yilbasi25/yilbasi2.webp',
          '2025-2026/galeri/yilbasi25/yilbasi3.webp',
          '2025-2026/galeri/yilbasi25/yilbasi4.webp',
          '2025-2026/galeri/yilbasi25/yilbasi5.webp',
          '2025-2026/galeri/yilbasi25/yilbasi6.webp',
          '2025-2026/galeri/yilbasi25/yilbasi7.webp',
          '2025-2026/galeri/yilbasi25/yilbasi8.webp',
          '2025-2026/galeri/yilbasi25/yilbasi9.webp',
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
        cover: '2024-2025/galeri/fs25/fs25_6-thumb.webp',
        images: [
          '2024-2025/galeri/fs25/fs25_1.webp',
          '2024-2025/galeri/fs25/fs25_2.webp',
          '2024-2025/galeri/fs25/fs25_3.webp',
          '2024-2025/galeri/fs25/fs25_4.webp',
          '2024-2025/galeri/fs25/fs25_5.webp',
          '2024-2025/galeri/fs25/fs25_6.webp',
          '2024-2025/galeri/fs25/fs25_7.webp',
          '2024-2025/galeri/fs25/fs25_8.webp',
        ],
      },
      {
        id: '2025-fs25-2',
        title: 'FS25 — Highlights',
        subtitle: 'Formula Student 2025 & Team Moments',
        cover: '2024-2025/galeri/fs25-2/formula_students-thumb.webp',
        images: [
          '2024-2025/galeri/fs25-2/formula_students.webp',
          '2024-2025/galeri/fs25-2/formula_student0.webp',
          '2024-2025/galeri/fs25-2/formula_student1.webp',
          '2024-2025/galeri/fs25-2/formula_student2.webp',
          '2024-2025/galeri/fs25-2/baslangic.webp',
          '2024-2025/galeri/fs25-2/hakkimizda_section.webp',
          '2024-2025/galeri/fs25-2/takim1.webp',
        ],
      },
      {
        id: '2025-yapim',
        title: 'Build Process 2025',
        subtitle: '2025 Car Build Process',
        cover: '2025-2026/galeri/yapimasamasi25/yapim25_2-thumb.webp',
        images: [
          '2025-2026/galeri/yapimasamasi25/yapim25_1.webp',
          '2025-2026/galeri/yapimasamasi25/yapim25_2.webp',
          '2025-2026/galeri/yapimasamasi25/yapim25_3.webp',
          '2025-2026/galeri/yapimasamasi25/yapim25_4.webp',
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
  const [isImageLoading, setIsImageLoading] = useState(false)

  const loadedUrlsRef = useRef(new Set())
  const lightboxImgRef = useRef(null)

  const currentSeason = gallerySeasons[activeSeason]
  const currentSrc = activeAlbum ? `${base}images/${activeAlbum.images[currentImageIndex]}` : ''

  const preloadRelPath = useCallback((relPath) => {
    const url = `${base}images/${relPath}`
    if (loadedUrlsRef.current.has(url)) return
    const img = new Image()
    img.onload = () => loadedUrlsRef.current.add(url)
    img.src = url
  }, [])

  // Preload all lightweight album cover thumbnails (~200 KB total) on gallery mount
  useEffect(() => {
    Object.values(gallerySeasons).forEach((season) => {
      season.albums.forEach((album) => preloadRelPath(album.cover))
    })
  }, [preloadRelPath])

  const preloadAlbumStart = (album) => {
    if (!album.images.length) return
    preloadRelPath(album.images[0])
    if (album.images.length > 1) preloadRelPath(album.images[1])
  }

  const openAlbum = (album) => {
    const firstUrl = `${base}images/${album.images[0]}`
    setActiveAlbum(album)
    setCurrentImageIndex(0)
    setIsImageLoading(!loadedUrlsRef.current.has(firstUrl))
    document.body.style.overflow = 'hidden'
  }

  const closeAlbum = () => {
    setActiveAlbum(null)
    setIsImageLoading(false)
    document.body.style.overflow = ''
  }

  const nextImage = (e) => {
    if (e) e.stopPropagation()
    if (!activeAlbum) return
    setCurrentImageIndex((prev) => {
      const nextIdx = (prev + 1) % activeAlbum.images.length
      const nextUrl = `${base}images/${activeAlbum.images[nextIdx]}`
      setIsImageLoading(!loadedUrlsRef.current.has(nextUrl))
      return nextIdx
    })
  }

  const prevImage = (e) => {
    if (e) e.stopPropagation()
    if (!activeAlbum) return
    setCurrentImageIndex((prev) => {
      const prevIdx = (prev - 1 + activeAlbum.images.length) % activeAlbum.images.length
      const prevUrl = `${base}images/${activeAlbum.images[prevIdx]}`
      setIsImageLoading(!loadedUrlsRef.current.has(prevUrl))
      return prevIdx
    })
  }

  // Clear loading state immediately for already-cached images
  useEffect(() => {
    if (!currentSrc) return
    const el = lightboxImgRef.current
    if (loadedUrlsRef.current.has(currentSrc) || (el && el.complete && el.naturalWidth > 0)) {
      loadedUrlsRef.current.add(currentSrc)
      setIsImageLoading(false)
    }
  }, [currentSrc])

  // Preload next (+1, +2) and previous (-1) photos while lightbox is open
  useEffect(() => {
    if (!activeAlbum) return
    const total = activeAlbum.images.length
    if (total > 1) {
      preloadRelPath(activeAlbum.images[(currentImageIndex + 1) % total])
      preloadRelPath(activeAlbum.images[(currentImageIndex - 1 + total) % total])
    }
    if (total > 2) {
      preloadRelPath(activeAlbum.images[(currentImageIndex + 2) % total])
    }
  }, [activeAlbum, currentImageIndex, preloadRelPath])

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
                onMouseEnter={() => preloadAlbumStart(album)}
                onTouchStart={() => preloadAlbumStart(album)}
              >
                <div className="album-cover">
                  <img
                    src={`${base}images/${album.cover}`}
                    alt={album.title}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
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
          <button className="lightbox-close" onClick={closeAlbum} aria-label="Close">&#10005;</button>

          <button className="lightbox-nav prev" onClick={prevImage} aria-label="Previous photo">&#10094;</button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-stage">
              {isImageLoading && (
                <div className="lightbox-loader" role="status" aria-label="Loading photo">
                  <span className="lightbox-spinner" />
                </div>
              )}
              <img
                ref={lightboxImgRef}
                key={currentSrc}
                src={currentSrc}
                alt={`${activeAlbum.title} - ${currentImageIndex + 1}`}
                className={`lightbox-image ${isImageLoading ? 'is-loading' : 'is-loaded'}`}
                decoding="async"
                onLoad={() => {
                  loadedUrlsRef.current.add(currentSrc)
                  setIsImageLoading(false)
                }}
                onError={() => setIsImageLoading(false)}
              />
            </div>
            <div className="lightbox-caption">
              {activeAlbum.title} ({currentImageIndex + 1} / {activeAlbum.images.length})
            </div>
          </div>

          <button className="lightbox-nav next" onClick={nextImage} aria-label="Next photo">&#10095;</button>
        </div>
      )}
    </div>
  )
}
