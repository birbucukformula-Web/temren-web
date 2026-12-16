// Vite yapılandırma dosyası — projenin build ve geliştirme ayarları burada
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const SITE_URL = 'https://birbucukadanatemren.com'

// GitHub Pages'te alt sayfaların HTTP 404 yerine doğrudan 200 OK dönmesi için
// build sonunda her rota için kendi SEO etiketlerine sahip statik HTML üretir.
const STATIC_ROUTES = [
  {
    slug: 'hakkimizda',
    title: 'Biz Kimiz? | Bir İsimden Fazlası — 1.5 Adana Temren',
    description:
      '1.5 Adana Temren’in dönüşüm hikâyesi, Temren isminin kökeni, Operasyonel Mükemmellik (OpEx) kültürü, atölyesi ve maskotu oklu kirpi.',
  },
  {
    slug: 'araclarimiz',
    title: 'Araçlarımız | BTR01-Tuğrul, BAF02-Metamorf, BAF01-Koza — 1.5 Adana Temren',
    description:
      '1.5 Adana Temren’in 2024’ten 2027’ye tüm sezon araçları: BAF01-Koza, BAF02-Metamorf ve yeniden doğuşumuzun simgesi BTR01-Tuğrul.',
  },
  {
    slug: '2027arac',
    title: 'BTR01-Tuğrul (2026–2027) | 1.5 Adana Temren',
    description:
      '1.5 Adana Temren’in 2026–2027 sezonu yeni yarış aracı BTR01-Tuğrul. Yeni sistem, yeni yapılanma ve yeniden doğuşun simgesi.',
  },
  {
    slug: '2026arac',
    title: 'BAF02-Metamorf (2025–2026) | 1.5 Adana Temren',
    description:
      '2025–2026 Metamorfoz sezonunun yarış aracı BAF02-Metamorf’un teknik detayları, çok açılı fotoğrafları ve mühendislik dönüşümü.',
  },
  {
    slug: '2025arac',
    title: 'BAF01-Koza (2024–2025) | 1.5 Adana Temren',
    description:
      'Takımımızın ilk Formula Student aracı BAF01-Koza’nın 2024–2025 sezonu tasarım, üretim ve pist serüveni.',
  },
  {
    slug: 'formulastudent',
    title: 'Formula Student Nedir? | 1.5 Adana Temren',
    description:
      'Dünyanın en prestijli üniversitelerarası mühendislik ve motorsporları yarışması Formula Student hakkında statik ve dinamik etaplar.',
  },
  {
    slug: 'surdurulebilirlik',
    title: 'Sürdürülebilirlik | 1.5 Adana Temren',
    description:
      '1.5 Adana Temren’in çevre dostu mühendislik yaklaşımı, sürdürülebilir üretim ilkeleri ve yeşil motorsporları el kitabı.',
  },
  {
    slug: 'sponsorlar',
    title: 'Sponsorlarımız | 1.5 Adana Temren',
    description:
      '1.5 Adana Temren’in 2025–2026 sezonunda Altın, Gümüş, Bronz ve Destekçi kategorilerinde yanımızda olan değerli sponsorlarımız.',
  },
  {
    slug: 'ekip-uyeleri',
    title: 'Ekip Üyeleri | 1.5 Adana Temren',
    description:
      '1.5 Adana Temren 2026–2027 ve 2025–2026 kadrosu: Genel Kaptan, Teknik Kaptan, Mekanik, Elektrik, Yazılım ve BANDO departman üyeleri.',
  },
  {
    slug: 'galeri',
    title: 'Galeri | 1.5 Adana Temren',
    description:
      '1.5 Adana Temren’in Formula Student yarışlarından, atölye üretim sürecinden, CUFest ve takım etkinliklerinden fotoğraflar.',
  },
  {
    slug: 'oyun',
    title: 'Oyun | 1.5 Adana Temren',
    description:
      '1.5 Adana Temren yazılım ve oyun ekibinin geliştirdiği yarış oyunu deneyimini keşfedin.',
  },
  {
    slug: 'iletisim',
    title: 'İletişim | 1.5 Adana Temren',
    description:
      '1.5 Adana Temren ile sponsorluk, iş birliği ve takım başvuruları için iletişime geçin. Çukurova Üniversitesi Tömer Binası, Sarıçam/Adana.',
  },
]

function escapeHtmlAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function githubPagesStaticRoutesPlugin() {
  let outDir = 'dist'
  return {
    name: 'github-pages-static-routes',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html')
      if (!fs.existsSync(indexPath)) return
      const template = fs.readFileSync(indexPath, 'utf-8')

      for (const route of STATIC_ROUTES) {
        const pageUrl = `${SITE_URL}/${route.slug}`
        const safeTitle = escapeHtmlAttr(route.title)
        const safeDesc = escapeHtmlAttr(route.description)

        const html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${safeDesc}" />`
          )
          .replace(
            /<link\s+rel="canonical"[\s\S]*?\/>/,
            `<link rel="canonical" href="${pageUrl}" />`
          )
          .replace(
            /<meta\s+property="og:url"[\s\S]*?\/>/,
            `<meta property="og:url" content="${pageUrl}" />`
          )
          .replace(
            /<meta\s+property="og:title"[\s\S]*?\/>/,
            `<meta property="og:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+property="og:description"[\s\S]*?\/>/,
            `<meta property="og:description" content="${safeDesc}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"[\s\S]*?\/>/,
            `<meta name="twitter:title" content="${safeTitle}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"[\s\S]*?\/>/,
            `<meta name="twitter:description" content="${safeDesc}" />`
          )

        // /hakkimizda -> doğrudan HTTP 200 OK (redirect yok)
        fs.writeFileSync(path.join(outDir, `${route.slug}.html`), html, 'utf-8')
        // /hakkimizda/ -> HTTP 200 OK
        const dirPath = path.join(outDir, route.slug)
        fs.mkdirSync(dirPath, { recursive: true })
        fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8')
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), githubPagesStaticRoutesPlugin()],

  // base -> Custom domain kökten yayın yaptığı için '/' olmalı
  base: '/',

  build: {
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
})
