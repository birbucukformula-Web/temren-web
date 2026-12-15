// Sponsorlar sayfası — Sezon sekmeleri (2026-2027 / 2025-2026) ve sponsor katmanlarını listeler
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Sponsorlar.css'

const base = import.meta.env.BASE_URL
const base2627 = `${base}images/2026-2027/sponsor/`
const base2526 = `${base}images/2025-2026/sponsor-images/`

const seasonsData = {
  '2026-2027': {
    label: '2026–2027',
    meta: '1.5 Adana Temren · 2026–2027 Sezonu Destekçilerimiz',
    tiers: [
      {
        label: 'ALTIN SPONSOR',
        icon: '🥇',
        cls: 'tier-gold',
        sponsors: [
          { name: 'İSÖZ Akü',                   logo: `${base2627}altin/isoz.png` },
          { name: 'Doğuş Composite',            logo: `${base2627}altin/dogus-composite.png` },
          { name: 'OnPlus Teknoloji Hizmetleri',logo: `${base2627}altin/onplus.png`,       href: 'https://www.onplus.com.tr/' },
          { name: 'Magmaweld',                  logo: `${base2627}altin/magmaweld.png`,    href: 'https://www.magmaweld.com.tr/' },
          { name: 'KISSsoft',                   logo: `${base2627}altin/kisssoft.png`,     href: 'https://www.kisssoft.com/' },
          { name: 'Fatih Oto Klima',            logo: `${base2627}altin/fatih-oto-klima.png` },
          { name: 'Aslanlar Aluminium Systems', logo: `${base2627}altin/aslanlar.png` },
          { name: 'Germaksan',                  logo: `${base2627}altin/germaksan.png`,    href: 'https://germaksan.com.tr/' },
          { name: 'NoktaDil',                   logo: `${base2627}altin/noktadil.png`,     href: 'https://www.noktadil.com.tr/' },
          { name: 'Avioni Technologies',        logo: `${base2627}altin/avioni.png`,       href: 'https://avionitech.com/' },
        ],
      },
      {
        label: 'GÜMÜŞ SPONSOR',
        icon: '🥈',
        cls: 'tier-silver',
        sponsors: [
          { name: 'Eşme Makina',       logo: `${base2627}gumus/esme-makina.png` },
          { name: 'TeknoHan',          logo: `${base2627}gumus/teknohan.png` },
          { name: 'Numesys',           logo: `${base2627}gumus/numesys.png`,          href: 'https://www.numesys.com.tr/' },
          { name: 'Ansys',             logo: `${base2627}gumus/ansys.png`,            href: 'https://www.ansys.com/' },
          { name: 'Petka',             logo: `${base2627}gumus/petka.png`,            href: 'https://www.petkakalip.com.tr/' },
          { name: 'Haker Makina',      logo: `${base2627}gumus/haker-makina.png` },
          { name: 'Ateks Engineering', logo: `${base2627}gumus/ateks.png`,            href: 'https://www.ateks.international/anasayfa-muhendislik' },
          { name: 'Boğaziçi Yazılım',  logo: `${base2627}gumus/bogazici-yazilim.png`, href: 'https://www.bogaziciyazilim.com/' },
          { name: 'IPG Automotive',    logo: `${base2627}gumus/ipg.png`,              href: 'https://www.ipg-automotive.com/' },
          { name: 'Cubicl',            logo: `${base2627}gumus/cubicl.png`,           href: 'https://cubicl.io/tr' },
          { name: 'Makersan',          logo: `${base2627}gumus/makersan.png`,         href: 'https://www.makersan.com.tr/' },
          { name: 'Şifa Ana',          logo: `${base2627}gumus/sifa-ana.png`,         href: 'https://www.sifaana.com.tr/' },
          { name: 'Festo',             logo: `${base2627}gumus/festo.png`,            href: 'https://www.festo.com/' },
          { name: 'Mova',              logo: `${base2627}gumus/mova.png` },
        ],
      },
      {
        label: 'BRONZ SPONSOR',
        icon: '🥉',
        cls: 'tier-bronze',
        sponsors: [
          { name: 'ORS',                       logo: `${base2627}bronz/ors.png`,                href: 'https://www.ors.com.tr/' },
          { name: 'Çukurova Polistren Dekor',  logo: `${base2627}bronz/cukurova-polistren.png` },
          { name: 'Würth Elektronik',          logo: `${base2627}bronz/wurth-elektronik.png`,   href: 'https://www.we-online.com/' },
          { name: 'Yağızlar Metal',            logo: `${base2627}bronz/yagizlar-metal.png` },
          { name: 'MathWorks',                 logo: `${base2627}bronz/mathworks.png`,          href: 'https://www.mathworks.com/' },
          { name: 'Kromar',                    logo: `${base2627}bronz/kromar.png` },
        ],
      },
      {
        label: 'DESTEKÇİ SPONSOR',
        icon: '🤝',
        cls: 'tier-other',
        sponsors: [
          { name: 'Reçber',                  logo: `${base2627}destekci/recber.png` },
          { name: 'Taha Raf Sistemleri',     logo: `${base2627}destekci/taha-raf.png` },
          { name: 'MSA',                     logo: `${base2627}destekci/msa.png`,               href: 'https://msaglobalgumruk.com/' },
          { name: 'Funda Hobi',              logo: `${base2627}destekci/funda-hobi.png` },
          { name: 'Tasargem',                logo: `${base2627}destekci/tasargem.png`,          href: 'https://tasargem.com/' },
          { name: 'Acımak',                  logo: `${base2627}destekci/acimak.png`,            href: 'https://www.acimak.com.tr/' },
          { name: 'Aslan Çelik Boru',        logo: `${base2627}destekci/aslan-celik-boru.png`,  href: 'https://www.aslancelikboru.com/' },
          { name: 'Akcan İş Makineleri',     logo: `${base2627}destekci/akcan.png` },
          { name: 'Polat Teknik Hırdavat',   logo: `${base2627}destekci/polat-hirdavat.png` },
          { name: 'Kastamonu Entegre',       logo: `${base2627}destekci/kastamonu-entegre.png`, href: 'https://www.keas.com.tr/' },
          { name: 'Groseri',                 logo: `${base2627}destekci/groseri.png`,           href: 'https://www.groseri.com.tr/' },
          { name: 'Bilgehan Grup',           logo: `${base2627}destekci/bilgehan.png`,          href: 'https://www.bilgehanltd.com/' },
          { name: 'EGE Bağlantı Elemanları', logo: `${base2627}destekci/ege-baglanti.png` },
          { name: 'Cebeci İş Makinaları',    logo: `${base2627}destekci/cebeci.png` },
          { name: 'Han Kurukahvecisi',       logo: `${base2627}destekci/han-kahve.png`,         href: 'https://hankurukahvecisi.com/' },
          { name: 'Havelsan',                logo: `${base2627}destekci/havelsan.png`,          href: 'https://www.havelsan.com.tr/' },
          { name: 'Şef Kebap',               logo: `${base2627}destekci/sef-kebap.png`,         href: 'https://www.sefkebap.com/' },
          { name: 'Şanal Petrol',            logo: `${base2627}destekci/sanal-petrol.png` },
          { name: 'Bir Elektrik',            logo: `${base2627}destekci/bir-elektrik.png` },
          { name: 'Emremak',                 logo: `${base2627}destekci/emremak.png` },
          { name: 'Balıkçı',                 logo: `${base2627}destekci/balikci.png` },
          { name: 'Bomak',                   logo: `${base2627}destekci/bomak.png` },
        ],
      },
    ],
  },
  '2025-2026': {
    label: '2025–2026',
    meta: '1.5 Adana Formula Student · 2025–2026 Sezonu Arşivi',
    tiers: [
      {
        label: 'ALTIN SPONSOR',
        icon: '🥇',
        cls: 'tier-gold',
        sponsors: [
          { name: 'Avioni',    logo: `${base2526}avioni_logo.png`,    href: 'https://avionitech.com/' },
          { name: 'OnPlus',    logo: `${base2526}onplus-sitelogo.png`,href: 'https://www.onplus.com.tr/' },
          { name: 'Germaksan', logo: `${base2526}germaksan-logo.jpg`, href: 'https://germaksan.com.tr/' },
          { name: 'NoktaDil',  logo: `${base2526}noktadil-logo.jpg`,  href: 'https://www.noktadil.com.tr/' },
        ],
      },
      {
        label: 'GÜMÜŞ SPONSOR',
        icon: '🥈',
        cls: 'tier-silver',
        sponsors: [
          { name: 'Boğaziçi Yazılım', logo: `${base2526}boazici-yazilim-logo.png`, href: 'https://www.bogaziciyazilim.com/' },
          { name: 'Cubicl',           logo: `${base2526}cubicl-logo.png`,          href: 'https://cubicl.io/tr' },
          { name: 'Makersan',         logo: `${base2526}makersan-logo.jpeg`,       href: 'https://www.makersan.com.tr/' },
          { name: 'Ateks',            logo: `${base2526}ateks-logo.png`,           href: 'https://www.ateks.international/anasayfa-muhendislik' },
          { name: 'Şifa Ana',         logo: `${base2526}sifaana-logo.png`,         href: 'https://www.sifaana.com.tr/' },
          { name: 'Petka',            logo: `${base2526}petka-logo.png`,           href: 'https://www.petkakalip.com.tr/' },
        ],
      },
      {
        label: 'BRONZ SPONSOR',
        icon: '🥉',
        cls: 'tier-bronze',
        sponsors: [
          { name: 'ORS',        logo: `${base2526}ors-logo.png`,  href: 'https://www.ors.com.tr/' },
          { name: 'Beauty Max', logo: `${base2526}beautymax.jpg` },
        ],
      },
      {
        label: 'DESTEKÇİ SPONSOR',
        icon: '🤝',
        cls: 'tier-other',
        sponsors: [
          { name: 'MSA',              logo: `${base2526}MSA-logo.png`,         href: 'https://msaglobalgumruk.com/' },
          { name: 'Acımak',           logo: `${base2526}acimak-logo.png`,      href: 'https://www.acimak.com.tr/' },
          { name: 'Cebeci',           logo: `${base2526}cebeci-logo.png` },
          { name: 'Temsa',            logo: `${base2526}temsa.png`,            href: 'https://www.temsa.com/tr/' },
          { name: 'Tasargem',         logo: `${base2526}tasargem-logo.png`,    href: 'https://tasargem.com/' },
          { name: 'Şanal Petrol',     logo: `${base2526}sanalpetrol-logo.png` },
          { name: 'Aslan Çelik Boru', logo: `${base2526}aslancelik-logo.jpg`,  href: 'https://www.aslancelikboru.com/' },
          { name: 'Şef Kebap',        logo: `${base2526}sefkebap-logo.png`,    href: 'https://www.sefkebap.com/' },
          { name: 'Groseri',          logo: `${base2526}groseri-logo.png`,     href: 'https://www.groseri.com.tr/' },
          { name: 'Dimes',            logo: `${base2526}dimes-logo.png`,       href: 'https://www.dimes.com.tr/' },
          { name: 'Han Kahve',        logo: `${base2526}hankahve-logo.jpg`,    href: 'https://hankurukahvecisi.com/' },
          { name: 'Bilgehan Mak',     logo: `${base2526}bilgehanmak.png`,      href: 'https://www.bilgehanltd.com/' },
        ],
      },
    ],
  },
}

const seasonKeys = ['2026-2027', '2025-2026']

const benefits = [
  { icon: '📢', text: 'Araç üzerinde logo görünürlüğü' },
  { icon: '📱', text: 'Sosyal medya tanıtımı' },
  { icon: '🏁', text: 'Yarışma sürecinde marka temsili' },
  { icon: '🤝', text: 'Üniversite öğrencileriyle ağ kurma' },
  { icon: '📄', text: 'Web sitesi ve basın materyallerinde yer alma' },
  { icon: '🎥', text: 'Medya içeriklerinde sponsor tanıtımı' },
]

function SponsorCard({ s, size }) {
  const inner = (
    <>
      <img
        src={s.logo}
        alt={s.name}
        loading="lazy"
        onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }}
      />
      <span className="sponsor-name-fallback" style={{ display: 'none' }}>{s.name}</span>
    </>
  )

  if (s.href) {
    return (
      <a
        href={s.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`sponsor-card card sponsor-card--${size}`}
        title={s.name}
      >
        {inner}
      </a>
    )
  }

  return (
    <div className={`sponsor-card card sponsor-card--${size}`} title={s.name}>
      {inner}
    </div>
  )
}

export default function Sponsorlar() {
  const [activeSeason, setActiveSeason] = useState('2026-2027')
  const currentSeason = seasonsData[activeSeason]

  return (
    <>
      <section className="page-hero sponsor-hero">
        <div className="container">
          <p className="section-label reveal">// SPONSORLAR</p>
          <div className="red-line reveal" />
          <h1 className="reveal reveal-delay-1">
            BİZİMLE<br /><span className="text-red">YER ALIN</span>
          </h1>
          <p className="page-hero-sub reveal reveal-delay-2" style={{ maxWidth: '580px' }}>
            Çukurova Üniversitesi’nin motorsporları ve Formula Student takımı 1.5 Adana Temren’i destekleyerek
            genç mühendislerin hayallerine ortak olun ve markanızı piste taşıyın.
          </p>
        </div>
      </section>

      <section className="why-section">
        <div className="container">
          <p className="section-label reveal">// NEDEN SPONSOR OLUNMALI?</p>
          <div className="red-line reveal" />
          <div className="benefits-grid">
            {benefits.map((b, i) => (
              <div key={i} className={`benefit-item reveal reveal-delay-${Math.min(i + 1, 4)}`}>
                <span className="benefit-icon">{b.icon}</span>
                <span className="benefit-text">{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sponsors-section">
        <div className="container">
          <p className="section-label reveal">// DESTEKÇİLERİMİZ</p>
          <div className="red-line reveal" />

          {/* SEZON SEKMELERİ */}
          <div className="sponsor-season-tabs">
            {seasonKeys.map(key => (
              <button
                key={key}
                type="button"
                className={`sponsor-season-tab ${activeSeason === key ? 'active' : ''}`}
                onClick={() => setActiveSeason(key)}
              >
                {seasonsData[key].label}
              </button>
            ))}
          </div>

          <p className="sponsor-season-meta">{currentSeason.meta}</p>

          {currentSeason.tiers.map(tier => (
            <div key={`${activeSeason}-${tier.label}`} className={`tier-block tier-block-fade ${tier.cls}`}>
              <div className="tier-header">
                <span className="tier-icon">{tier.icon}</span>
                <span className="tier-label">{tier.label}</span>
                {tier.sponsors.length > 0 && (
                  <span className="tier-count">{tier.sponsors.length} Sponsor</span>
                )}
              </div>

              {tier.sponsors.length ? (
                <div className={`sponsors-row sponsors-row--${tier.cls}`}>
                  {tier.sponsors.map(s => (
                    <SponsorCard key={s.name} s={s} size={tier.cls} />
                  ))}
                </div>
              ) : (
                <div className="tier-empty">
                  <p className="text-secondary" style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '1px' }}>
                    Bu kategoride sponsor bekleniyor...
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="sponsor-cta-section">
        <div className="container">
          <div className="sponsor-cta-box reveal">
            <p className="section-label">// SPONSOR OL</p>
            <div className="red-line" />
            <h2>Takımımızın<br /><span className="text-red">Sponsoru Olun</span></h2>
            <p className="text-secondary mt-24" style={{ maxWidth: '480px', lineHeight: '1.8' }}>
              Sponsorluk paketlerimiz ve detaylı bilgi için bizimle iletişime geçin.
              Her bütçeye uygun iş birliği fırsatları sunuyoruz.
            </p>
            <Link to="/iletisim" className="btn-primary mt-32 inline-block">BİZİMLE İLETİŞİME GEÇ →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
