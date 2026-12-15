import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const SITE_URL = 'https://birbucukadanatemren.com'

const ROUTE_SEO = {
  '/': {
    tr: {
      title: '1.5 Adana Temren | Motorsporları & İleri Araç Mühendisliği',
      description:
        '1.5 Adana Temren — Çukurova Üniversitesi Motorsporları ve İleri Araç Mühendisliği Takımı. Formula Student yarış araçlarımız BTR01-Tuğrul, BAF02-Metamorf ve BAF01-Koza ile geleceği tasarlıyoruz.',
      crumb: 'Ana Sayfa',
    },
    en: {
      title: '1.5 Adana Temren | Motorsport & Advanced Vehicle Engineering',
      description:
        '1.5 Adana Temren — Çukurova University Motorsport & Advanced Vehicle Engineering Team. Designing and racing Formula Student vehicles BTR01-Tuğrul, BAF02-Metamorf, and BAF01-Koza.',
      crumb: 'Home',
    },
  },
  '/hakkimizda': {
    tr: {
      title: 'Biz Kimiz? | 1.5 Adana Temren',
      description:
        'Çukurova Üniversitesi öğrencilerinin kurduğu 1.5 Adana Temren motorsporları ve Formula Student takımının hikâyesi, atölyesi, vizyonu ve mühendislik kültürü.',
      crumb: 'Biz Kimiz?',
    },
    en: {
      title: 'Who Are We? | 1.5 Adana Temren',
      description:
        'Discover the story, workshop, vision, and engineering culture of 1.5 Adana Temren, Çukurova University’s Motorsport & Formula Student team.',
      crumb: 'Who Are We?',
    },
  },
  '/araclarimiz': {
    tr: {
      title: 'Araçlarımız | BTR01-Tuğrul, BAF02-Metamorf, BAF01-Koza — 1.5 Adana Temren',
      description:
        '1.5 Adana Temren’in 2024’ten 2027’ye tüm sezon araçları: BAF01-Koza, BAF02-Metamorf ve yeniden doğuşumuzun simgesi BTR01-Tuğrul.',
      crumb: 'Araçlarımız',
    },
    en: {
      title: 'Our Vehicles | BTR01-Tuğrul, BAF02-Metamorf, BAF01-Koza — 1.5 Adana Temren',
      description:
        'Explore every season vehicle built by 1.5 Adana Temren: BAF01-Koza (2024–2025), BAF02-Metamorf (2025–2026), and BTR01-Tuğrul (2026–2027).',
      crumb: 'Our Vehicles',
    },
  },
  '/2027arac': {
    parent: '/araclarimiz',
    tr: {
      title: 'BTR01-Tuğrul (2026–2027) | 1.5 Adana Temren',
      description:
        '1.5 Adana Temren’in 2026–2027 sezonu yeni yarış aracı BTR01-Tuğrul. Yeni sistem, yeni yapılanma ve yeniden doğuşun simgesi.',
      crumb: 'BTR01-Tuğrul',
    },
    en: {
      title: 'BTR01-Tuğrul (2026–2027) | 1.5 Adana Temren',
      description:
        'Meet BTR01-Tuğrul, 1.5 Adana Temren’s 2026–2027 season race car — the symbol of our rebirth and next-generation motorsport engineering.',
      crumb: 'BTR01-Tuğrul',
    },
  },
  '/2026arac': {
    parent: '/araclarimiz',
    tr: {
      title: 'BAF02-Metamorf (2025–2026) | 1.5 Adana Temren',
      description:
        '2025–2026 Metamorfoz sezonunun yarış aracı BAF02-Metamorf’un teknik detayları, çok açılı fotoğrafları ve mühendislik dönüşümü.',
      crumb: 'BAF02-Metamorf',
    },
    en: {
      title: 'BAF02-Metamorf (2025–2026) | 1.5 Adana Temren',
      description:
        'Technical highlights and multi-angle gallery of BAF02-Metamorf, our 2025–2026 Formula Student vehicle.',
      crumb: 'BAF02-Metamorf',
    },
  },
  '/2025arac': {
    parent: '/araclarimiz',
    tr: {
      title: 'BAF01-Koza (2024–2025) | 1.5 Adana Temren',
      description:
        'Takımımızın ilk Formula Student aracı BAF01-Koza’nın 2024–2025 sezonu tasarım, üretim ve pist serüveni.',
      crumb: 'BAF01-Koza',
    },
    en: {
      title: 'BAF01-Koza (2024–2025) | 1.5 Adana Temren',
      description:
        'Design, manufacturing, and track journey of BAF01-Koza, our inaugural 2024–2025 Formula Student car.',
      crumb: 'BAF01-Koza',
    },
  },
  '/formulastudent': {
    tr: {
      title: 'Formula Student Nedir? | 1.5 Adana Temren',
      description:
        'Dünyanın en prestijli üniversitelerarası mühendislik ve motorsporları yarışması Formula Student hakkında statik ve dinamik etaplar.',
      crumb: 'Formula Student',
    },
    en: {
      title: 'What is Formula Student? | 1.5 Adana Temren',
      description:
        'Learn about Formula Student, the world’s premier collegiate engineering and motorsport competition, including static and dynamic events.',
      crumb: 'Formula Student',
    },
  },
  '/surdurulebilirlik': {
    tr: {
      title: 'Sürdürülebilirlik | 1.5 Adana Temren',
      description:
        '1.5 Adana Temren’in çevre dostu mühendislik yaklaşımı, sürdürülebilir üretim ilkeleri ve yeşil motorsporları el kitabı.',
      crumb: 'Sürdürülebilirlik',
    },
    en: {
      title: 'Sustainability | 1.5 Adana Temren',
      description:
        'Discover 1.5 Adana Temren’s sustainable engineering practices, eco-conscious manufacturing, and green motorsport handbook.',
      crumb: 'Sustainability',
    },
  },
  '/sponsorlar': {
    tr: {
      title: 'Sponsorlarımız | 1.5 Adana Temren',
      description:
        '1.5 Adana Temren’in 2026–2027 ve 2025–2026 sezonlarında Altın, Gümüş, Bronz ve Destekçi kategorilerinde yanımızda olan değerli sponsorlarımız.',
      crumb: 'Sponsorlar',
    },
    en: {
      title: 'Our Sponsors | 1.5 Adana Temren',
      description:
        'Meet the Gold, Silver, Bronze, and Supporter partners backing 1.5 Adana Temren across our 2026–2027 and 2025–2026 seasons.',
      crumb: 'Sponsors',
    },
  },
  '/ekip-uyeleri': {
    tr: {
      title: 'Ekip Üyeleri | 1.5 Adana Temren',
      description:
        '1.5 Adana Temren 2026–2027 ve 2025–2026 kadrosu: Genel Kaptan, Teknik Kaptan, Mekanik, Elektrik, Yazılım ve BANDO departman üyeleri.',
      crumb: 'Ekip Üyeleri',
    },
    en: {
      title: 'Team Members | 1.5 Adana Temren',
      description:
        'Meet the 2026–2027 and 2025–2026 roster of 1.5 Adana Temren across Mechanics, Electronics, Software, and Business & Operations.',
      crumb: 'Team Members',
    },
  },
  '/galeri': {
    tr: {
      title: 'Galeri | 1.5 Adana Temren',
      description:
        '1.5 Adana Temren’in Formula Student yarışlarından, atölye üretim sürecinden, CUFest ve takım etkinliklerinden fotoğraflar.',
      crumb: 'Galeri',
    },
    en: {
      title: 'Gallery | 1.5 Adana Temren',
      description:
        'Photo gallery from 1.5 Adana Temren’s Formula Student competitions, workshop build phases, CUFest, and team events.',
      crumb: 'Gallery',
    },
  },
  '/oyun': {
    tr: {
      title: 'Oyun | 1.5 Adana Temren',
      description:
        '1.5 Adana Temren yazılım ve oyun ekibinin geliştirdiği yarış oyunu deneyimini keşfedin.',
      crumb: 'Oyun',
    },
    en: {
      title: 'Game | 1.5 Adana Temren',
      description:
        'Explore the interactive racing game built by the 1.5 Adana Temren software & game development unit.',
      crumb: 'Game',
    },
  },
  '/iletisim': {
    tr: {
      title: 'İletişim | 1.5 Adana Temren',
      description:
        '1.5 Adana Temren ile sponsorluk, iş birliği ve takım başvuruları için iletişime geçin. Çukurova Üniversitesi Tömer Binası, Sarıçam/Adana.',
      crumb: 'İletişim',
    },
    en: {
      title: 'Contact | 1.5 Adana Temren',
      description:
        'Contact 1.5 Adana Temren for sponsorships, partnerships, and inquiries. Çukurova University Tömer Building, Sarıçam/Adana, Turkey.',
      crumb: 'Contact',
    },
  },
}

function setMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

function setBreadcrumbLD(pathname, lang, routeConfig) {
  const existing = document.getElementById('seo-breadcrumb-ld')
  if (pathname === '/') {
    if (existing) existing.remove()
    return
  }

  const homeCrumb = ROUTE_SEO['/'][lang].crumb
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: homeCrumb,
      item: `${SITE_URL}/`,
    },
  ]

  if (routeConfig.parent && ROUTE_SEO[routeConfig.parent]) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: ROUTE_SEO[routeConfig.parent][lang].crumb,
      item: `${SITE_URL}${routeConfig.parent}`,
    })
  }

  items.push({
    '@type': 'ListItem',
    position: items.length + 1,
    name: routeConfig[lang].crumb,
    item: `${SITE_URL}${pathname}`,
  })

  const payload = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }

  let script = existing
  if (!script) {
    script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'seo-breadcrumb-ld'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(payload)
}

export default function useSEO() {
  const { pathname } = useLocation()
  const { language } = useLanguage()

  useEffect(() => {
    const lang = language === 'en' ? 'en' : 'tr'
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const routeConfig = ROUTE_SEO[normalizedPath] || ROUTE_SEO['/']
    const meta = routeConfig[lang]
    const canonicalUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`

    document.documentElement.lang = lang
    document.title = meta.title

    setMetaTag('name', 'description', meta.description)
    setCanonical(canonicalUrl)

    setMetaTag('property', 'og:title', meta.title)
    setMetaTag('property', 'og:description', meta.description)
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:locale', lang === 'en' ? 'en_US' : 'tr_TR')

    setMetaTag('name', 'twitter:title', meta.title)
    setMetaTag('name', 'twitter:description', meta.description)

    setBreadcrumbLD(normalizedPath, lang, routeConfig)
  }, [pathname, language])
}
