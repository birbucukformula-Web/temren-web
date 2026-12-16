import { Link } from 'react-router-dom'
import './Hakkimizda.css'

const base = import.meta.env.BASE_URL

const evolutionChapters = [
  {
    num: '01',
    tag: 'CHAPTER I · THE COCOON',
    season: '2024–2025',
    title: 'BAF01-KOZA',
    quote: 'Koza bir başlangıçtı. Sınırlarımız değil.',
    desc: 'İlk aracımız, ilk kimliğimiz. Çukurova’da bir yarış aracı hayalini asfalta indirdiğimiz ilk adım.',
    to: '/2025arac',
    featured: false,
  },
  {
    num: '02',
    tag: 'CHAPTER II · METAMORPHOSIS',
    season: '2025–2026',
    title: 'BAF02-METAMORF',
    quote: 'En büyük tasarım konumuz kendimizdik.',
    desc: 'İşleyişimizi, organizasyonumuzu, mühendislik anlayışımızı ve vizyonumuzu baştan tasarladığımız dönüşüm sezonu.',
    to: '/2026arac',
    featured: false,
  },
  {
    num: '03',
    tag: 'CHAPTER III · THE REBIRTH & ASCENT',
    season: '2026–2027',
    title: 'BTR01-TUĞRUL',
    quote: 'Dönüşüm bir süreçti; yeniden doğuş ise bir karar.',
    desc: 'Bir kozanın sınırlarına bir gökyüzü sığdıramazdık. 1.5 Adana Temren kimliğiyle yükselme zamanı.',
    to: '/2027arac',
    featured: true,
  },
]

/* ─── Hakkimizda Page ─── */
export default function Hakkimizda() {
  return (
    <>
      {/* HERO */}
      <section className="page-hero hakkimizda-hero">
        <div className="container">
          <p className="section-label reveal">// HAKKIMIZDA · THE IDENTITY</p>
          <div className="red-line reveal" />
          <h1 className="reveal reveal-delay-1">
            BİR İSİMDEN<br /><span className="text-red">FAZLASI.</span>
          </h1>
          <p className="page-hero-sub reveal reveal-delay-2">
            Bir karakter. Bir kültür. Bir istikamet. — Köklerimiz geçmişte, aklımız mühendislikte, istikametimiz gelecekte.
          </p>
        </div>
      </section>

      {/* TAKIMIMIZ & KARAKTERİMİZ (THE CHARACTER) */}
      <section className="story-section">
        <div className="container story-grid">
          <div className="story-text reveal">
            <p className="section-label">// THE CHARACTER · BİZ KİMİZ?</p>
            <div className="red-line" />
            <h2>Biz, 1.5 Adana<br /><span className="text-red">Temren Takımı.</span></h2>

            <blockquote className="editorial-quote mt-24">
              Bir yarış aracı hayaliyle yola çıkmıştık; bugünse çok daha büyük bir mühendislik idealinin peşindeyiz.
            </blockquote>

            <p className="mt-20 text-secondary" style={{ lineHeight: '1.9' }}>
              2023 yılında Çukurova Üniversitesi bünyesinde 1.5 Adana Formula Student adıyla temelleri atılan takımımız; bugün Formula Student’ı ana rekabet alanı olarak benimseyen, karakterini motorsporları kültüründen alan <strong>çok disiplinli bir mühendislik ve teknoloji takımıdır</strong>. Adana’nın teknoloji ve inovasyon odağındaki en güçlü topluluklarından “1.5 Adana Teknoloji” ailesinin bir parçası olarak farklı sahalarda yarışıyor, özgün araçlar ve yenilikçi mühendislik çözümleri geliştiriyoruz.
            </p>
            <p className="mt-16 text-secondary" style={{ lineHeight: '1.9' }}>
              Motorsporlarının doğasındaki performans, hassasiyet, verimlilik ve sürekli gelişim anlayışını <strong>operasyonel mükemmellik (OpEx)</strong> yaklaşımlarıyla bütünleştirerek karakterimize işliyoruz. <strong>Artık sadece bir sahaya değil, bir felsefeye aidiz:</strong> Formula Student ana sahamız; ancak bizi tanımlayan şey pist değil, motorsporlarının karakteridir.
            </p>

            <div className="story-tags mt-32">
              <span className="story-tag">OPEX KÜLTÜRÜ</span>
              <span className="story-tag">ÇOK DİSİPLİNLİ MÜHENDİSLİK</span>
              <span className="story-tag">MOTORSPORLARI FELSEFESİ</span>
            </div>
          </div>

          <div className="story-img reveal reveal-delay-2">
            <img
              src={`${base}images/2025-2026/galeri/fs26/galeri-gorsel-fst3.webp`}
              alt="1.5 Adana Temren takımı"
              decoding="async"
              onError={e => { e.target.parentElement.classList.add('img-placeholder') }}
            />
            <div className="img-bracket img-bracket-tl" />
            <div className="img-bracket img-bracket-br" />
          </div>
        </div>
      </section>

      {/* DÖNÜŞÜM YOLCULUĞUMUZ (CHAPTER I — THE REBIRTH) */}
      <section className="evolution-section">
        <div className="container">
          <div className="evolution-head reveal">
            <div>
              <p className="section-label">// CHAPTER I — THE REBIRTH</p>
              <div className="red-line" />
              <h2>Kozadan <span className="text-red">Yükselişe</span></h2>
            </div>
            <p className="evolution-lead text-secondary">
              Bazı dönüşümler yeniden doğmayı gerektirir. Geçmişimizi geride bırakmadık — onun üzerine yeniden doğduk.
            </p>
          </div>

          <div className="evolution-grid mt-32">
            {evolutionChapters.map((ch, idx) => (
              <Link
                key={ch.num}
                to={ch.to}
                className={`evolution-card reveal reveal-delay-${idx + 1} ${ch.featured ? 'is-featured' : ''}`}
              >
                <div className="evolution-card-top">
                  <span className="evolution-num">{ch.num} / 03</span>
                  <span className="evolution-season">{ch.season}</span>
                </div>
                <span className="evolution-tag">{ch.tag}</span>
                <h3>{ch.title}</h3>
                <p className="evolution-quote">“{ch.quote}”</p>
                <p className="evolution-desc text-secondary">{ch.desc}</p>
                <span className="evolution-cta">ARACI İNCELE →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEDEN TEMREN? (THE ORIGIN) */}
      <section className="origin-section">
        <div className="container origin-grid">
          <div className="origin-text reveal">
            <p className="section-label">// THE ORIGIN · İSMİN ARDINDAKİ İRADE</p>
            <div className="red-line" />
            <h2>Geçmişten Geleceğe<br /><span className="text-red">Uzanan İstikamet.</span></h2>

            <div className="origin-blocks mt-24">
              <p>
                Eski Türkçe kökenli <strong className="text-red">Temren</strong> kelimesi, okun hedefe saplanan sivri ucu anlamına gelir. Rüzgârı ilk delen, ardındaki gövdeye yol açan ve temas ettiği yerde kalıcı bir iz bırakandır.
              </p>
              <span className="origin-mini-rule" />
              <p>
                Bizim için Temren; yalnızca bitiş çizgisini ilk geçen değil, ufkun sınırlarını genişleten, henüz görülmeyeni gören ve geleceği bugünden şekillendiren olmaktır. Köklerimizden aldığımız gücü mühendislik disiplinimizle, mirasımızı ise yenilikçi vizyonumuzla taçlandırıyoruz.
              </p>
              <span className="origin-mini-rule" />
              <p>
                Biz, çizilmiş sınırlar içerisinde ilerlemeye değil, o sınırları yeniden çizmeye; yalnızca rekabetin bir parçası olmaya değil, rekabetin istikametini belirlemeye geliyoruz.
              </p>
            </div>

            <p className="origin-signature mt-24">
              Çünkü biz; yayı geren akıldan, hedefi belirleyen iradeden ve oka can veren emekten doğan{' '}
              <span className="text-red">1.5 Adana Temren Takımıyız.</span>
            </p>
          </div>

          <div className="origin-visual reveal reveal-delay-2">
            <div className="origin-blueprint-card">
              <div className="blueprint-meta-top">
                <span>SPEC // TEMREN-01</span>
                <span>ORIGIN · OK UCU</span>
              </div>

              <div className="blueprint-stage">
                <svg
                  className="blueprint-svg"
                  viewBox="0 0 360 440"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Merkez teknik eksen ve daireler */}
                  <circle cx="180" cy="145" r="96" stroke="rgba(255,255,255,0.12)" strokeDasharray="5 5" />
                  <circle cx="180" cy="245" r="118" stroke="rgba(232,0,13,0.22)" strokeDasharray="4 6" />
                  <line x1="180" y1="16" x2="180" y2="424" stroke="rgba(255,255,255,0.1)" strokeDasharray="6 6" />
                  <line x1="28" y1="145" x2="332" y2="145" stroke="rgba(255,255,255,0.09)" strokeDasharray="5 5" />
                  <line x1="42" y1="245" x2="318" y2="245" stroke="rgba(255,255,255,0.08)" strokeDasharray="5 5" />

                  {/* Sağ dikey ölçü çizgisi (128.0 mm) */}
                  <line x1="306" y1="36" x2="306" y2="394" stroke="rgba(232,0,13,0.55)" strokeWidth="1.2" />
                  <line x1="296" y1="36" x2="316" y2="36" stroke="rgba(232,0,13,0.55)" strokeWidth="1.2" />
                  <line x1="296" y1="394" x2="316" y2="394" stroke="rgba(232,0,13,0.55)" strokeWidth="1.2" />
                  <text
                    x="320"
                    y="220"
                    fill="rgba(255,255,255,0.62)"
                    fontSize="10"
                    fontFamily="monospace"
                    letterSpacing="1.2"
                    transform="rotate(-90 320 220)"
                    textAnchor="middle"
                  >
                    128.0 mm
                  </text>

                  {/* Alt yatay çap ölçüsü (Ø 14.0 mm) */}
                  <line x1="144" y1="414" x2="216" y2="414" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1" />
                  <line x1="144" y1="406" x2="144" y2="420" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1" />
                  <line x1="216" y1="406" x2="216" y2="420" stroke="rgba(255,255,255,0.4)" strokeWidth="1.1" />
                  <text
                    x="180"
                    y="432"
                    fill="rgba(255,255,255,0.6)"
                    fontSize="10"
                    fontFamily="monospace"
                    letterSpacing="1.2"
                    textAnchor="middle"
                  >
                    Ø 14.0 mm
                  </text>
                </svg>

                <img
                  src={`${base}images/2026-2027/marka/temren-ok-ucu.webp`}
                  alt="Temren — Ok Ucu Teknik İllüstrasyonu"
                  className="origin-arrowhead-img"
                  decoding="async"
                />
              </div>

              <div className="blueprint-meta-bottom">
                <span>REBORN BY DESIGN</span>
                <span>1.5 ADANA TEMREN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VİZYON, MİSYON & İSTİKAMET (THE DIRECTION) */}
      <section className="vision-mission-section">
        <div className="container">
          <div className="direction-head reveal">
            <p className="section-label">// THE DIRECTION · İSTİKAMETİMİZ BELLİ</p>
            <div className="red-line" />
            <h2>Yarının Standartlarını <span className="text-red">Belirliyoruz.</span></h2>
          </div>

          <div className="vm-grid vm-grid--3 mt-32">
            <div className="vm-card card reveal">
              <span className="vm-index">01 // VİZYONUMUZ</span>
              <h3>Köklü Bir Ekol</h3>
              <p className="text-secondary mt-16">
                Bugünün standartlarını karşılamak için değil, <strong>yarının standartlarını belirlemek</strong> için çalışıyoruz. Adana’dan dünyaya uzanan bir mühendislik hattı kurarak yalnızca rekabette iz bırakmak değil, nesiller boyu yaşayacak köklü bir ekol oluşturmak istiyoruz.
              </p>
            </div>
            <div className="vm-card card reveal reveal-delay-1">
              <span className="vm-index">02 // MİSYONUMUZ</span>
              <h3>Açtığımız Yol</h3>
              <p className="text-secondary mt-16">
                Teorik mühendislik bilgisini pratik uygulamalar, özgün araç üretimi ve Ar-Ge ile bütünleştirerek endüstri standartlarının ötesinde yetkinlik kazandırmak. Başarıyı yalnızca ne kadar ileri gittiğimizle değil, <strong>bizden sonra gelenlerin nereden başlayacağıyla</strong> ölçüyoruz.
              </p>
            </div>
            <div className="vm-card card reveal reveal-delay-2">
              <span className="vm-index">03 // KÜLTÜRÜMÜZ · OPEX</span>
              <h3>Operasyonel Mükemmellik</h3>
              <p className="text-secondary mt-16">
                Performans, hassasiyet, verimlilik ve sürekli gelişim anlayışını <strong>OpEx (Operasyonel Mükemmellik)</strong> disipliniyle çalışma kültürümüze işliyoruz. Kendimizi yarıştığımız platformlarla değil, benimsediğimiz değerler ve mühendislik kültürümüzle tanımlıyoruz.
              </p>
            </div>
          </div>

          <div className="direction-banner reveal reveal-delay-2">
            <div className="direction-banner-quote">
              <span>Yeni bir sezon değil;</span>{' '}
              <span className="text-red">yeni bir standart.</span>
            </div>
            <p className="direction-banner-sub">
              Çünkü bir istikametin gerçek değeri, yalnızca ulaştığı yerde değil, açtığı yoldadır.
            </p>
          </div>
        </div>
      </section>

      {/* ATÖLYEMİZ (KORUNDU) */}
      <section className="workshop-section">
        <div className="container">
          <p className="section-label reveal">// ATÖLYEMİZ</p>
          <div className="red-line reveal" />
          <div className="workshop-grid mt-32">
            <div className="workshop-img-wrapper reveal">
              <img
                src={`${base}images/2025-2026/gorsel/atolye.jpeg`}
                alt="Atölyemiz"
                className="workshop-main-img"
                decoding="async"
              />
            </div>
            <div className="workshop-text reveal reveal-delay-2">
              <h2>Üretimin<br /><span className="text-red">Kalbi</span></h2>
              <p className="mt-24 text-secondary" style={{ lineHeight: '1.9' }}>
                Tasarımlarımızın gerçeğe dönüştüğü, karbon fiberin şekil aldığı ve elektrik motorlarının güce dönüştüğü yer burası. Atölyemiz, sadece bir çalışma alanı değil, hatalarımızdan ders çıkardığımız, uykusuz gecelerde bile mühendislik tutkumuzla aydınlanan evimizdir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MASKOTUMUZ · RUHUMUZ (THE SPIRIT — OKLU KİRPİ) */}
      <section className="spirit-section">
        <div className="container">
          <div className="spirit-card reveal">
            <div className="spirit-text">
              <p className="section-label">// THE SPIRIT · MASKOTUMUZ</p>
              <div className="red-line" />
              <h2>Bazı Semboller<br /><span className="text-red">Tasarlanmaz, Yaşanır.</span></h2>

              <blockquote className="editorial-quote mt-24">
                Dönüşüm sürecimizde kimliğimizi tamamlayacak bir maskota ihtiyaç duyduğumuzda, ilhamı çok uzaklarda aramamıza gerek kalmadı.
              </blockquote>

              <ul className="spirit-timeline mt-24">
                <li>
                  Herkes eve dönüp kampüs karanlığa gömüldüğünde, yalnızca atölyemizin ışığı yanarken yollarımız kesişti onunla: Çukurova’nın gececil sakini, <strong>oklu kirpi</strong>.
                </li>
                <li>
                  Onu masa başında ya da bir katalogda seçmedik; sabaha karşı üniversitemizdeki atölyemizden çıkarken karanlıkta tanıdık.
                </li>
                <li className="spirit-highlight-step">
                  <span className="spirit-ribbon-note">Aramızda boşuna söylemiyoruz:</span>
                  <div className="spirit-ribbon">
                    Oklu kirpiyi yalnızca sabahlara kadar çalışanlar görebilir.
                  </div>
                </li>
                <li>
                  Görünmeyen saatlerimizin ve bitmeyen emeğimizin gerçek tanığı, artık <strong className="text-red">kimliğimizin bir parçası</strong>.
                </li>
              </ul>
            </div>

            <div className="spirit-visual">
              <img
                src={`${base}images/2026-2027/marka/oklu-kirpi.webp`}
                alt="1.5 Adana Temren Maskotu — Çukurova'nın gececil sakini Oklu Kirpi"
                className="spirit-porcupine-img"
                decoding="async"
              />
              <span className="spirit-visual-caption">THE SPIRIT // ÇUKUROVA · GECE MESAİSİ</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
