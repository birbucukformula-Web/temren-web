import { useState } from 'react'
import './EkipUyeleri.css'

const base = import.meta.env.BASE_URL
const base2526 = 'images/2025-2026/uyeler/'
const base2627 = 'images/2026-2027/uyeler/'

const seasonsData = {
  '2026-2027': {
    label: '2026–2027',
    meta: '1.5 Adana Temren · 2026–2027 Sezonu Kadrosu',
    departments: [
      {
        id: 'kaptanlar',
        label: '// GENEL KAPTAN',
        isCaptains: true,
        members: [
          {
            name: 'Ahmet Göksel Durmaz',
            role: 'Genel Kaptan',
            photo: `${base2526}ahmet_goksel_durmaz.jpg`,
            linkedin: 'https://www.linkedin.com/in/ahmet-g%C3%B6ksel-durmaz-aa5a90231/',
          },
        ],
      },
      {
        id: 'teknik-kaptan',
        label: '// TEKNİK KAPTAN',
        isCaptains: true,
        members: [
          {
            name: 'Mustafa Mert Abbak',
            role: 'Teknik Kaptan / Fren Birim Lideri',
            photo: `${base2526}mustafa_mert_abbak.jpg`,
            linkedin: 'https://www.linkedin.com/in/mustafa-mert-abbak',
          },
        ],
      },
      {
        id: 'mekanik',
        label: '// MEKANİK DEPARTMANI',
        captains: [
          {
            name: 'Alp Kağan Manga',
            role: 'Mekanik Departmanı Kaptanı / Şasi Birim Lideri',
            photo: `${base2526}alp_kagan_manga.jpg`,
            linkedin: 'https://www.linkedin.com/in/alp-ka%C4%9Fan-manga-aa3023335',
          },
        ],
        subUnits: [
          {
            label: 'Birim Liderleri',
            members: [
              {
                name: 'Mustafa Mert Abbak',
                role: 'Fren Birim Lideri',
                photo: `${base2526}mustafa_mert_abbak.jpg`,
                linkedin: 'https://www.linkedin.com/in/mustafa-mert-abbak',
              },
              {
                name: 'Kayra Kurt',
                role: 'Aerodinamik Birim Lideri',
                photo: `${base2526}kayra_kurt.jpg`,
                linkedin: 'https://www.linkedin.com/in/kayra-kurt-9572a6268',
              },
              {
                name: 'Batuhan Koç',
                role: 'Güç Aktarma Sistemleri Birim Lideri',
                photo: `${base2627}batuhan-koc.jpg`,
                linkedin: 'https://www.linkedin.com/in/batuhankoc01/',
              },
              {
                name: 'Kadir Berk İbekçi',
                role: 'Araç Dinamiği Birim Lideri',
                photo: null,
                linkedin: 'https://www.linkedin.com/in/kadir-berk-ibekci-138091370/',
              },
            ],
          },
          {
            label: 'Mekanik Departmanı Üyeleri',
            members: [
              {
                name: 'Nurhayat Işık',
                role: 'Fren Birim Üyesi',
                photo: `${base2526}nurhayat_isik.jpg`,
                linkedin: 'https://www.linkedin.com/in/nur-hayat-i%C5%9Fik-4819543a7',
              },
              { name: 'Aytaç Pozan', role: 'Güç Aktarma Sistemleri Birim Üyesi', photo: null, linkedin: '#' },
              { name: 'Çınar Demir', role: 'Araç Dinamiği Birim Üyesi', photo: null, linkedin: '#' },
              { name: 'Emre Toğal', role: 'Aerodinamik Birim Üyesi', photo: `${base2627}emre-togal.jpg`, linkedin: 'https://www.linkedin.com/in/emre-togal-88467a3a7/' },
            ],
          },
        ],
      },
      {
        id: 'elektrik',
        label: '// ELEKTRİK DEPARTMANI',
        members: [
          {
            name: 'Muhammed Furkan Kutlu',
            role: 'Elektrik Departmanı Kaptanı / High-Voltage Birim Lideri',
            photo: `${base2526}muhammed_furkan_kutlu.jpg`,
            linkedin: 'https://www.linkedin.com/in/muhammed-furkan-kutlu-894532344',
          },
          {
            name: 'Demir Tuna Torun',
            role: 'Low-Voltage Birim Lideri',
            photo: `${base2526}demir_torun.jpg`,
            linkedin: 'https://www.linkedin.com/in/demir-torun-45a80a278',
          },
        ],
      },
      {
        id: 'yazilim',
        label: '// YAZILIM DEPARTMANI',
        captains: [
          {
            name: 'Züleyha Nur Güneş',
            role: 'Yazılım Departmanı Kaptanı / Otonom Birim Lideri',
            photo: `${base2526}zuleyha_nur_gules.jpg`,
            linkedin: 'https://www.linkedin.com/in/z%C3%BCleyha-nur-g%C3%BCne%C5%9F-340561342',
          },
        ],
        subUnits: [
          {
            label: 'Birim Liderleri',
            members: [
              {
                name: 'Rumeysa Küçük',
                role: 'Website Birim Lideri',
                photo: `${base2526}rumeysa_kucuk.jpg`,
                linkedin: 'https://www.linkedin.com/in/kucukrumeysa/',
              },
              {
                name: 'Mert Özkara',
                role: 'Oyun Birim Lideri',
                photo: `${base2526}mert_ozkara.jpg`,
                linkedin: 'https://www.linkedin.com/in/mert-ozkara-177991299',
              },
              {
                name: 'Mehmet Emin Akgül',
                role: 'Embedded Birim Lideri',
                photo: `${base2627}mehmet-emin-akgul.jpg`,
                linkedin: 'https://www.linkedin.com/in/mehmet-emin-akgul/',
              },
            ],
          },
          {
            label: 'Yazılım Departmanı Üyeleri',
            members: [
              { name: 'Nisa Erdem', role: 'Yazılım Departmanı Üyesi', photo: `${base2627}nisa-erdem.jpg`, linkedin: 'https://www.linkedin.com/in/nisa-erdem-5810493b0/' },
              { name: 'Muhammet Tuncay Yılmaz', role: 'Gömülü Birim Üyesi', photo: null, linkedin: 'https://www.linkedin.com/in/tnc4y/' },
              { name: 'Lidya Su Girginer', role: 'Web Birim Üyesi', photo: `${base2627}lidya-su-girginer.jpg`, linkedin: 'https://www.linkedin.com/in/lidya-su-g-23a8a4323/' },
              { name: 'Hasan Kapan', role: 'Otonom Birim Üyesi', photo: `${base2627}hasan-kapan.jpg`, linkedin: 'https://www.linkedin.com/in/hasan-kapan-/' },
              { name: 'Saliha Karaman', role: 'Gömülü Birim Üyesi', photo: `${base2627}saliha-karaman.jpg`, linkedin: 'https://www.linkedin.com/in/salihakaraman/' },
            ],
          },
        ],
      },
      {
        id: 'bando',
        label: '// BANDO DEPARTMANI',
        members: [
          {
            name: 'Zeynep M. Wahid',
            role: 'Sponsorluk Birim Lideri',
            photo: `${base2526}zeynep_vahid.jpg`,
            linkedin: 'https://www.linkedin.com/in/zeynep-vahid-0951b83b1',
          },
          {
            name: 'Zeynep Derya Tekeci',
            role: 'Medya ve Tasarım',
            photo: `${base2526}zeynep_derya_tekeci.jpg`,
            linkedin: 'https://www.linkedin.com/in/zeynep-derya-tekeci-906390258',
          },
          {
            name: 'Naz Yaman',
            role: 'İnsan Kaynakları',
            photo: `${base2526}naz_yaman.jpg`,
            linkedin: 'https://www.linkedin.com/in/naz-yaman',
          },
        ],
      },
      {
        id: 'mentor',
        label: '// MENTÖR',
        members: [
          {
            name: 'Necdet Özdemir',
            role: 'Mentör',
            photo: `${base2526}necdet_ozdemir.jpg`,
            linkedin: 'https://www.linkedin.com/in/necdetozdemir',
          },
        ],
      },
    ],
  },
  '2025-2026': {
    label: '2025–2026',
    meta: '1.5 Adana Formula Student · 2025–2026 Sezonu Arşivi',
    departments: [
      {
        id: 'kaptanlar',
        label: '// TAKIM KAPTANI',
        isCaptains: true,
        members: [
          { name: 'Ahmet Göksel Durmaz', role: 'Takım Kaptanı', photo: `${base2526}ahmet_goksel_durmaz.jpg`, linkedin: 'https://www.linkedin.com/in/ahmet-g%C3%B6ksel-durmaz-aa5a90231/' },
        ],
      },
      {
        id: 'mekanik',
        label: '// MEKANİK DEPARTMANI',
        captains: [
          { name: 'Mustafa Mert Abbak', role: 'Mekanik Kaptanı', photo: `${base2526}mustafa_mert_abbak.jpg`, linkedin: 'https://www.linkedin.com/in/mustafa-mert-abbak' },
        ],
        subUnits: [
          {
            label: 'Kompozit ve Üretim Birimi',
            members: [
              { name: 'Alp Kağan Manga', role: 'Kompozit ve Üretim Birim Lideri', photo: `${base2526}alp_kagan_manga.jpg`, linkedin: 'https://www.linkedin.com/in/alp-ka%C4%9Fan-manga-aa3023335' },
              { name: 'Merve Aslan', role: 'Kompozit ve Üretim Birim Üyesi', photo: `${base2526}merve_aslan.jpg`, linkedin: 'https://www.linkedin.com/in/merve-aslan-00a56632a' },
            ],
          },
          {
            label: 'Şasi Birimi',
            members: [
              { name: 'Kerem Kanar', role: 'Şasi Birim Lideri', photo: `${base2526}kerem_kanar.jpg`, linkedin: 'https://www.linkedin.com/in/kerem-kanar-baa49733b' },
              { name: 'Busenur Can', role: 'Şasi Birim Üyesi', photo: `${base2526}buse_nur_can.jpg`, linkedin: 'https://www.linkedin.com/in/busenurcan' },
            ],
          },
          {
            label: 'Araç Dinamiği Birimi',
            members: [
              { name: 'Emir Mert Akar', role: 'Araç Dinamiği Birim Lideri', photo: `${base2526}emir_mert_akar.jpg`, linkedin: 'https://www.linkedin.com/in/emir-mert-akar-a81450253' },
            ],
          },
          {
            label: 'Aerodinamik Birimi',
            members: [
              { name: 'Kayra Kurt', role: 'Aerodinamik Birim Lideri', photo: `${base2526}kayra_kurt.jpg`, linkedin: 'https://www.linkedin.com/in/kayra-kurt-9572a6268' },
              { name: 'Ceren Sude Tatar', role: 'Aerodinamik Birim Üyesi', photo: `${base2526}ceren_sude_tatar.jpg`, linkedin: 'https://www.linkedin.com/in/ceren-sude-tatar-9846173b5' },
            ],
          },
        ],
      },
      {
        id: 'elektrik',
        label: '// ELEKTRİK DEPARTMANI',
        members: [
          { name: 'Demir Tuna Torun', role: 'Elektrik Kaptanı', photo: `${base2526}demir_torun.jpg`, linkedin: 'https://www.linkedin.com/in/demir-torun-45a80a278' },
          { name: 'Muhammed Furkan Kutlu', role: 'Elektrik Birim Üyesi', photo: `${base2526}muhammed_furkan_kutlu.jpg`, linkedin: 'https://www.linkedin.com/in/muhammed-furkan-kutlu-894532344' },
        ],
      },
      {
        id: 'yazilim',
        label: '// YAZILIM DEPARTMANI',
        captains: [
          { name: 'Necdet Özdemir', role: 'Yazılım Kaptanı', photo: `${base2526}necdet_ozdemir.jpg`, linkedin: 'https://www.linkedin.com/in/necdetozdemir' },
        ],
        subUnits: [
          {
            label: 'Web Birimi',
            members: [
              { name: 'Rumeysa Küçük', role: 'Web Birim Lideri', photo: `${base2526}rumeysa_kucuk.jpg`, linkedin: 'https://www.linkedin.com/in/kucukrumeysa/' },
            ],
          },
          {
            label: 'Oyun Birimi',
            members: [
              { name: 'Mert Özkara', role: 'Oyun Birim Lideri', photo: `${base2526}mert_ozkara.jpg`, linkedin: 'https://www.linkedin.com/in/mert-ozkara-177991299' },
            ],
          },
          {
            label: 'Embedded Birimi',
            members: [
              { name: 'Züleyha Nur Güneş', role: 'Embedded Birim Lideri', photo: `${base2526}zuleyha_nur_gules.jpg`, linkedin: 'https://www.linkedin.com/in/z%C3%BCleyha-nur-g%C3%BCne%C5%9F-340561342' },
            ],
          },
        ],
      },
      {
        id: 'sponsorluk',
        label: '// SPONSORLUK VE ORGANİZASYON DEPARTMANI',
        subUnits: [
          {
            label: 'Sponsorluk ve Organizasyon Birimi',
            members: [
              { name: 'Tuğçe Taş', role: 'Sponsorluk ve Organizasyon Birim Üyesi', photo: `${base2526}tugce_tas.jpg`, linkedin: 'https://www.linkedin.com/in/tu%C4%9F%C3%A7e-ta%C5%9F-a05342389' },
              { name: 'Semine Karadağ', role: 'Sponsorluk ve Organizasyon Birim Üyesi', photo: `${base2526}semine_karadag.jpg`, linkedin: 'https://www.linkedin.com/in/semine-karada%C4%9F-83a59b3b3' },
              { name: 'Emine Aden Taşkın', role: 'Sponsorluk ve Organizasyon Birim Üyesi', photo: `${base2526}aden_taskin.jpg`, linkedin: 'https://www.linkedin.com/in/aden-ta%C5%9Fk%C4%B1n-542158408' },
              { name: 'Zeynep Derya Tekeci', role: 'Sponsorluk ve Organizasyon Birim Üyesi', photo: `${base2526}zeynep_derya_tekeci.jpg`, linkedin: 'https://www.linkedin.com/in/zeynep-derya-tekeci-906390258' },
              { name: 'Aysel Yılmaz', role: 'Sponsorluk ve Organizasyon Birim Üyesi', photo: `${base2526}aysel_yilmaz.jpg`, linkedin: 'https://www.linkedin.com/in/aysel-yilmaz-ie' },
              { name: 'Naz Yaman', role: 'Sponsorluk ve Organizasyon Birim Üyesi', photo: `${base2526}naz_yaman.jpg`, linkedin: 'https://www.linkedin.com/in/naz-yaman' },
              { name: 'Zeynep Vahid', role: 'Sponsorluk ve Organizasyon Birim Üyesi', photo: `${base2526}zeynep_vahid.jpg`, linkedin: 'https://www.linkedin.com/in/zeynep-vahid-0951b83b1' },
            ],
          },
          {
            label: 'Statik Birimi',
            members: [
              { name: 'Nurhayat Işık', role: 'Statik Birim Lideri', photo: `${base2526}nurhayat_isik.jpg`, linkedin: 'https://www.linkedin.com/in/nur-hayat-i%C5%9Fik-4819543a7' },
            ],
          },
          {
            label: 'Medya Tasarım Birimi',
            members: [
              { name: 'Emine Aden Taşkın', role: 'Medya Birim Üyesi', photo: `${base2526}aden_taskin.jpg`, linkedin: 'https://www.linkedin.com/in/aden-ta%C5%9Fk%C4%B1n-542158408' },
            ],
          },
        ],
      },
      {
        id: 'guvenlik',
        label: '// 1.5 ADANA FORMULA KEDİ DEPARTMANI',
        motto: 'Görev tanımı basit: sevimli olmak, moral yükseltmek, mama yemek.',
        captains: [
          { name: 'Anı', role: '1.5 Adana Formula Kedi Kaptanı (Anne Kedi)', photo: `${base2526}ani.jpeg`, linkedin: '#', description: 'Departmanın en kıdemlisi, en sabırlısı. O olmadan hiçbir toplantı resmi sayılmaz.', shortDesc: '👑 Ekip Lideri' },
        ],
        members: [
          { name: 'Mekanik', role: 'Mekanik Birim Üyesi', photo: `${base2526}mekanik.jpeg`, linkedin: '#', description: 'Nereye dokunsa bir şey devrilir, bir şey kaybolur ama kimse ona kızamıyor çünkü oynarken o kadar mutlu ki.', shortDesc: '🔧 Kaos Ustası' },
          { name: 'Elektrik', role: 'Elektrik Birim Üyesi', photo: `${base2526}elektrik.jpeg`, linkedin: '#', description: 'Kablo gördü mü akıl fikir gitti, iş bitene kadar peşini bırakmıyor.', shortDesc: '⚡ Kablo Avcısı' },
          { name: 'Yazılım', role: 'Yazılım Birim Üyesi', photo: `${base2526}yazilim.jpeg`, linkedin: '#', description: 'Klavyenin üstüne yatmayı iş sanıyor, bug bulmada ekipten daha başarılı.', shortDesc: '💻 Klavye Bekçisi' },
          { name: 'Bando', role: 'B&O Birim Üyesi', photo: `${base2526}bando.jpeg`, linkedin: '#', description: 'Ofiste kim üzgünse onu bulur. Terapi ücretsiz, tek şartı biraz mama. (adı B&O ama bandoyla alakası yok, sadece sevdirmekle görevli)', shortDesc: '💖 Terapi Uzmanı' },
        ],
      },
    ],
  },
}

const seasonKeys = ['2026-2027', '2025-2026']

function MemberCard({ name, role, photo, linkedin, isCaptain, description, shortDesc }) {
  const words = name.trim().split(/\s+/)
  const initials = (words.length >= 2
    ? words[0][0] + words[words.length - 1][0]
    : name.slice(0, 2)
  ).toLocaleUpperCase('tr-TR')

  const content = (
    <>
      <div className={`eu-photo-wrap${isCaptain ? ' eu-photo-wrap--captain' : ''}`}>
        {photo ? (
          <>
            <img
              src={`${base}${photo}`}
              alt={name}
              loading="lazy"
              decoding="async"
              onError={e => {
                e.target.style.display = 'none'
                if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex'
              }}
            />
            <div className="eu-initials" style={{ display: 'none' }}>{initials}</div>
          </>
        ) : (
          <div className="eu-initials">{initials}</div>
        )}
        {description && (
          <>
            <div className="eu-desc-hint">i</div>
            <div className="eu-photo-overlay">
              <p>{description}</p>
            </div>
          </>
        )}
      </div>
      <div className="eu-info">
        <h4>{name}</h4>
        <span>{role}</span>
        {shortDesc && <div className="eu-short-desc">{shortDesc}</div>}
      </div>
      {linkedin && linkedin !== '#' && <div className="eu-linkedin-badge">in</div>}
    </>
  )

  if (!linkedin || linkedin === '#') {
    return (
      <div className={`eu-member-card${isCaptain ? ' eu-member-card--captain' : ''}`}>
        {content}
      </div>
    )
  }

  return (
    <a
      href={linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className={`eu-member-card${isCaptain ? ' eu-member-card--captain' : ''}`}
      title={`${name} — LinkedIn`}
    >
      {content}
    </a>
  )
}

export default function EkipUyeleri() {
  const [activeSeason, setActiveSeason] = useState('2026-2027')
  const currentSeason = seasonsData[activeSeason]

  return (
    <div className="eu-page">
      {/* HERO */}
      <section className="eu-hero">
        <div className="container">
          <div className="reveal">
            <h1>TAKIM <span className="text-red">ÜYELERİ</span></h1>
            <p className="eu-hero-sub">Projenin arkasındaki asıl güç.</p>
          </div>
        </div>
      </section>

      {/* İÇERİK */}
      <section className="eu-content container">
        {/* SEZON SEKMELERİ */}
        <div className="eu-season-tabs">
          {seasonKeys.map(key => (
            <button
              key={key}
              type="button"
              className={`eu-season-tab ${activeSeason === key ? 'active' : ''}`}
              onClick={() => setActiveSeason(key)}
            >
              {seasonsData[key].label}
            </button>
          ))}
        </div>

        <p className="eu-season-meta">{currentSeason.meta}</p>

        <div key={activeSeason} className="eu-departments-list eu-season-fade">
          {currentSeason.departments.map((dept) => (
            <div key={dept.id} className="eu-dept-block">
              <div className="eu-dept-header">
                <span>{dept.label}</span>
              </div>

              {dept.motto && (
                <div className="eu-dept-motto">
                  {dept.motto}
                </div>
              )}

              {dept.captains && (
                <div className="eu-members-grid" style={{ marginBottom: '32px' }}>
                  {dept.captains.map(member => (
                    <MemberCard key={member.name + member.role} {...member} isCaptain={false} />
                  ))}
                </div>
              )}

              {dept.members && (
                <div className="eu-members-grid">
                  {dept.members.map(member => (
                    <MemberCard key={member.name + member.role} {...member} isCaptain={dept.isCaptains} />
                  ))}
                </div>
              )}

              {dept.subUnits && (
                <div className="eu-subunits-container">
                  {dept.subUnits.map(subUnit => (
                    <div key={subUnit.label} className="eu-subunit-block">
                      <h4 className="eu-subunit-title">{subUnit.label}</h4>
                      <div className="eu-members-grid">
                        {subUnit.members.map(member => (
                          <MemberCard key={member.name + member.role} {...member} isCaptain={false} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
