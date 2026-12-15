import { useState } from 'react'
import '../EkipUyeleri.css'

const base = import.meta.env.BASE_URL
const base2526 = 'images/2025-2026/uyeler/'
const base2627 = 'images/2026-2027/uyeler/'

const seasonsData = {
  '2026-2027': {
    label: '2026–2027',
    meta: '1.5 Adana Temren · 2026–2027 Season Roster',
    departments: [
      {
        id: 'kaptanlar',
        label: '// GENERAL CAPTAIN',
        isCaptains: true,
        members: [
          {
            name: 'Ahmet Göksel Durmaz',
            role: 'General Captain',
            photo: `${base2526}ahmet_goksel_durmaz.jpg`,
            linkedin: 'https://www.linkedin.com/in/ahmet-g%C3%B6ksel-durmaz-aa5a90231/',
          },
        ],
      },
      {
        id: 'teknik-kaptan',
        label: '// TECHNICAL CAPTAIN',
        isCaptains: true,
        members: [
          {
            name: 'Mustafa Mert Abbak',
            role: 'Technical Captain / Brakes Unit Leader',
            photo: `${base2526}mustafa_mert_abbak.jpg`,
            linkedin: 'https://www.linkedin.com/in/mustafa-mert-abbak',
          },
        ],
      },
      {
        id: 'mekanik',
        label: '// MECHANICS DEPARTMENT',
        captains: [
          {
            name: 'Alp Kağan Manga',
            role: 'Mechanics Department Captain / Chassis Unit Leader',
            photo: `${base2526}alp_kagan_manga.jpg`,
            linkedin: 'https://www.linkedin.com/in/alp-ka%C4%9Fan-manga-aa3023335',
          },
        ],
        subUnits: [
          {
            label: 'Unit Leaders',
            members: [
              {
                name: 'Mustafa Mert Abbak',
                role: 'Brakes Unit Leader',
                photo: `${base2526}mustafa_mert_abbak.jpg`,
                linkedin: 'https://www.linkedin.com/in/mustafa-mert-abbak',
              },
              {
                name: 'Kayra Kurt',
                role: 'Aerodynamics Unit Leader',
                photo: `${base2526}kayra_kurt.jpg`,
                linkedin: 'https://www.linkedin.com/in/kayra-kurt-9572a6268',
              },
              {
                name: 'Batuhan Koç',
                role: 'Powertrain Unit Leader',
                photo: `${base2627}batuhan-koc.jpg`,
                linkedin: 'https://www.linkedin.com/in/batuhankoc01/',
              },
              {
                name: 'Kadir Berk İbekçi',
                role: 'Vehicle Dynamics Unit Leader',
                photo: null,
                linkedin: 'https://www.linkedin.com/in/kadir-berk-ibekci-138091370/',
              },
            ],
          },
          {
            label: 'Mechanics Department Members',
            members: [
              {
                name: 'Nurhayat Işık',
                role: 'Brakes Unit Member',
                photo: `${base2526}nurhayat_isik.jpg`,
                linkedin: 'https://www.linkedin.com/in/nur-hayat-i%C5%9Fik-4819543a7',
              },
              { name: 'Aytaç Pozan', role: 'Powertrain Unit Member',       photo: null, linkedin: '#' },
              { name: 'Çınar Demir', role: 'Vehicle Dynamics Unit Member', photo: null, linkedin: '#' },
              { name: 'Emre Toğal',  role: 'Aerodynamics Unit Member',     photo: `${base2627}emre-togal.jpg`, linkedin: 'https://www.linkedin.com/in/emre-togal-88467a3a7/' },
            ],
          },
        ],
      },
      {
        id: 'elektrik',
        label: '// ELECTRONICS DEPARTMENT',
        members: [
          {
            name: 'Muhammed Furkan Kutlu',
            role: 'Electronics Department Captain / High-Voltage Unit Leader',
            photo: `${base2526}muhammed_furkan_kutlu.jpg`,
            linkedin: 'https://www.linkedin.com/in/muhammed-furkan-kutlu-894532344',
          },
          {
            name: 'Demir Tuna Torun',
            role: 'Low-Voltage Unit Leader',
            photo: `${base2526}demir_torun.jpg`,
            linkedin: 'https://www.linkedin.com/in/demir-torun-45a80a278',
          },
        ],
      },
      {
        id: 'yazilim',
        label: '// SOFTWARE DEPARTMENT',
        captains: [
          {
            name: 'Züleyha Nur Güneş',
            role: 'Software Department Captain / Autonomous Unit Leader',
            photo: `${base2526}zuleyha_nur_gules.jpg`,
            linkedin: 'https://www.linkedin.com/in/z%C3%BCleyha-nur-g%C3%BCne%C5%9F-340561342',
          },
        ],
        subUnits: [
          {
            label: 'Unit Leaders',
            members: [
              {
                name: 'Rumeysa Küçük',
                role: 'Website Unit Leader',
                photo: `${base2526}rumeysa_kucuk.jpg`,
                linkedin: 'https://www.linkedin.com/in/kucukrumeysa/',
              },
              {
                name: 'Mert Özkara',
                role: 'Game Unit Leader',
                photo: `${base2526}mert_ozkara.jpg`,
                linkedin: 'https://www.linkedin.com/in/mert-ozkara-177991299',
              },
              {
                name: 'Mehmet Emin Akgül',
                role: 'Embedded Unit Leader',
                photo: `${base2627}mehmet-emin-akgul.jpg`,
                linkedin: 'https://www.linkedin.com/in/mehmet-emin-akgul/',
              },
            ],
          },
          {
            label: 'Software Department Members',
            members: [
              { name: 'Nisa Erdem',             role: 'Software Department Member', photo: `${base2627}nisa-erdem.jpg`,        linkedin: 'https://www.linkedin.com/in/nisa-erdem-5810493b0/' },
              { name: 'Muhammet Tuncay Yılmaz', role: 'Embedded Unit Member',       photo: null,                               linkedin: 'https://www.linkedin.com/in/tnc4y/' },
              { name: 'Lidya Su Girginer',      role: 'Web Unit Member',            photo: `${base2627}lidya-su-girginer.jpg`, linkedin: 'https://www.linkedin.com/in/lidya-su-g-23a8a4323/' },
              { name: 'Hasan Kapan',            role: 'Autonomous Unit Member',     photo: `${base2627}hasan-kapan.jpg`,       linkedin: 'https://www.linkedin.com/in/hasan-kapan-/' },
              { name: 'Saliha Karaman',         role: 'Embedded Unit Member',       photo: `${base2627}saliha-karaman.jpg`,    linkedin: 'https://www.linkedin.com/in/salihakaraman/' },
            ],
          },
        ],
      },
      {
        id: 'bando',
        label: '// BANDO (BUSINESS & OPERATIONS) DEPARTMENT',
        members: [
          {
            name: 'Zeynep M. Wahid',
            role: 'Sponsorship Unit Leader',
            photo: `${base2526}zeynep_vahid.jpg`,
            linkedin: 'https://www.linkedin.com/in/zeynep-vahid-0951b83b1',
          },
          {
            name: 'Zeynep Derya Tekeci',
            role: 'Media & Design',
            photo: `${base2526}zeynep_derya_tekeci.jpg`,
            linkedin: 'https://www.linkedin.com/in/zeynep-derya-tekeci-906390258',
          },
          {
            name: 'Naz Yaman',
            role: 'Human Resources',
            photo: `${base2526}naz_yaman.jpg`,
            linkedin: 'https://www.linkedin.com/in/naz-yaman',
          },
        ],
      },
      {
        id: 'mentor',
        label: '// MENTOR',
        members: [
          {
            name: 'Necdet Özdemir',
            role: 'Mentor',
            photo: `${base2526}necdet_ozdemir.jpg`,
            linkedin: 'https://www.linkedin.com/in/necdetozdemir',
          },
        ],
      },
    ],
  },
  '2025-2026': {
    label: '2025–2026',
    meta: '1.5 Adana Formula Student · 2025–2026 Season Archive',
    departments: [
      {
        id: 'kaptanlar',
        label: '// TEAM CAPTAIN',
        isCaptains: true,
        members: [
          { name: 'Ahmet Göksel Durmaz', role: 'Team Captain', photo: `${base2526}ahmet_goksel_durmaz.jpg`, linkedin: 'https://www.linkedin.com/in/ahmet-g%C3%B6ksel-durmaz-aa5a90231/' },
        ],
      },
      {
        id: 'mekanik',
        label: '// MECHANICS DEPARTMENT',
        captains: [
          { name: 'Mustafa Mert Abbak', role: 'Mechanics Captain', photo: `${base2526}mustafa_mert_abbak.jpg`, linkedin: 'https://www.linkedin.com/in/mustafa-mert-abbak' },
        ],
        subUnits: [
          {
            label: 'Composite & Manufacturing Unit',
            members: [
              { name: 'Alp Kağan Manga', role: 'Composite & Manufacturing Unit Leader', photo: `${base2526}alp_kagan_manga.jpg`, linkedin: 'https://www.linkedin.com/in/alp-ka%C4%9Fan-manga-aa3023335' },
              { name: 'Merve Aslan',     role: 'Composite & Manufacturing Unit Member', photo: `${base2526}merve_aslan.jpg`,     linkedin: 'https://www.linkedin.com/in/merve-aslan-00a56632a' },
            ],
          },
          {
            label: 'Chassis Unit',
            members: [
              { name: 'Kerem Kanar', role: 'Chassis Unit Leader', photo: `${base2526}kerem_kanar.jpg`,  linkedin: 'https://www.linkedin.com/in/kerem-kanar-baa49733b' },
              { name: 'Busenur Can', role: 'Chassis Unit Member', photo: `${base2526}buse_nur_can.jpg`, linkedin: 'https://www.linkedin.com/in/busenurcan' },
            ],
          },
          {
            label: 'Vehicle Dynamics Unit',
            members: [
              { name: 'Emir Mert Akar', role: 'Vehicle Dynamics Unit Leader', photo: `${base2526}emir_mert_akar.jpg`, linkedin: 'https://www.linkedin.com/in/emir-mert-akar-a81450253' },
            ],
          },
          {
            label: 'Aerodynamics Unit',
            members: [
              { name: 'Kayra Kurt',       role: 'Aerodynamics Unit Leader', photo: `${base2526}kayra_kurt.jpg`,       linkedin: 'https://www.linkedin.com/in/kayra-kurt-9572a6268' },
              { name: 'Ceren Sude Tatar', role: 'Aerodynamics Unit Member', photo: `${base2526}ceren_sude_tatar.jpg`, linkedin: 'https://www.linkedin.com/in/ceren-sude-tatar-9846173b5' },
            ],
          },
        ],
      },
      {
        id: 'elektrik',
        label: '// ELECTRONICS DEPARTMENT',
        members: [
          { name: 'Demir Tuna Torun',      role: 'Electronics Captain',     photo: `${base2526}demir_torun.jpg`,           linkedin: 'https://www.linkedin.com/in/demir-torun-45a80a278' },
          { name: 'Muhammed Furkan Kutlu', role: 'Electronics Unit Member', photo: `${base2526}muhammed_furkan_kutlu.jpg`, linkedin: 'https://www.linkedin.com/in/muhammed-furkan-kutlu-894532344' },
        ],
      },
      {
        id: 'yazilim',
        label: '// SOFTWARE DEPARTMENT',
        captains: [
          { name: 'Necdet Özdemir', role: 'Software Captain', photo: `${base2526}necdet_ozdemir.jpg`, linkedin: 'https://www.linkedin.com/in/necdetozdemir' },
        ],
        subUnits: [
          {
            label: 'Web Unit',
            members: [
              { name: 'Rumeysa Küçük', role: 'Web Unit Leader', photo: `${base2526}rumeysa_kucuk.jpg`, linkedin: 'https://www.linkedin.com/in/kucukrumeysa/' },
            ],
          },
          {
            label: 'Game Unit',
            members: [
              { name: 'Mert Özkara', role: 'Game Unit Leader', photo: `${base2526}mert_ozkara.jpg`, linkedin: 'https://www.linkedin.com/in/mert-ozkara-177991299' },
            ],
          },
          {
            label: 'Embedded Unit',
            members: [
              { name: 'Züleyha Nur Güneş', role: 'Embedded Unit Leader', photo: `${base2526}zuleyha_nur_gules.jpg`, linkedin: 'https://www.linkedin.com/in/z%C3%BCleyha-nur-g%C3%BCne%C5%9F-340561342' },
            ],
          },
        ],
      },
      {
        id: 'sponsorluk',
        label: '// BUSINESS AND OPERATIONS DEPARTMENT',
        subUnits: [
          {
            label: 'Business and Operations Unit',
            members: [
              { name: 'Tuğçe Taş',           role: 'Business and Operations Unit Member', photo: `${base2526}tugce_tas.jpg`,           linkedin: 'https://www.linkedin.com/in/tu%C4%9F%C3%A7e-ta%C5%9F-a05342389' },
              { name: 'Semine Karadağ',      role: 'Business and Operations Unit Member', photo: `${base2526}semine_karadag.jpg`,      linkedin: 'https://www.linkedin.com/in/semine-karada%C4%9F-83a59b3b3' },
              { name: 'Emine Aden Taşkın',   role: 'Business and Operations Unit Member', photo: `${base2526}aden_taskin.jpg`,         linkedin: 'https://www.linkedin.com/in/aden-ta%C5%9Fk%C4%B1n-542158408' },
              { name: 'Zeynep Derya Tekeci', role: 'Business and Operations Unit Member', photo: `${base2526}zeynep_derya_tekeci.jpg`, linkedin: 'https://www.linkedin.com/in/zeynep-derya-tekeci-906390258' },
              { name: 'Aysel Yılmaz',        role: 'Business and Operations Unit Member', photo: `${base2526}aysel_yilmaz.jpg`,        linkedin: 'https://www.linkedin.com/in/aysel-yilmaz-ie' },
              { name: 'Naz Yaman',           role: 'Business and Operations Unit Member', photo: `${base2526}naz_yaman.jpg`,           linkedin: 'https://www.linkedin.com/in/naz-yaman' },
              { name: 'Zeynep Vahid',        role: 'Business and Operations Unit Member', photo: `${base2526}zeynep_vahid.jpg`,        linkedin: 'https://www.linkedin.com/in/zeynep-vahid-0951b83b1' },
            ],
          },
          {
            label: 'Statics Unit',
            members: [
              { name: 'Nurhayat Işık', role: 'Statics Unit Leader', photo: `${base2526}nurhayat_isik.jpg`, linkedin: 'https://www.linkedin.com/in/nur-hayat-i%C5%9Fik-4819543a7' },
            ],
          },
          {
            label: 'Media & Design Unit',
            members: [
              { name: 'Emine Aden Taşkın', role: 'Media Unit Member', photo: `${base2526}aden_taskin.jpg`, linkedin: 'https://www.linkedin.com/in/aden-ta%C5%9Fk%C4%B1n-542158408' },
            ],
          },
        ],
      },
      {
        id: 'guvenlik',
        label: '// 1.5 ADANA FORMULA CAT DEPARTMENT',
        motto: 'Job description is simple: be cute, boost morale, eat treats.',
        captains: [
          { name: 'Anı', role: '1.5 Adana Formula Cat Captain (Mother of Cats)', photo: `${base2526}ani.jpeg`, linkedin: '#', description: 'The most senior and patient of the department. No meeting is considered official without her.', shortDesc: '👑 Team Leader' },
        ],
        members: [
          { name: 'Mechanics',   role: 'Mechanics Unit Member',             photo: `${base2526}mekanik.jpeg`,  linkedin: '#', description: 'Wherever it touches, something falls over or gets lost, but no one can get mad because it looks so happy playing.', shortDesc: '🔧 Chaos Master' },
          { name: 'Electronics', role: 'Electronics Unit Member',           photo: `${base2526}elektrik.jpeg`, linkedin: '#', description: "Loses its mind when it sees a cable, doesn't let go until the job is done.", shortDesc: '⚡ Cable Hunter' },
          { name: 'Software',    role: 'Software Unit Member',              photo: `${base2526}yazilim.jpeg`,  linkedin: '#', description: 'Thinks sleeping on the keyboard is a job, better at finding bugs than the team.', shortDesc: '💻 Keyboard Guardian' },
          { name: 'B&O',         role: 'Business & Operations Unit Member', photo: `${base2526}bando.jpeg`,    linkedin: '#', description: 'Finds whoever is sad in the office. Therapy is free, the only condition is some treats. (Its name is B&O but it has nothing to do with a band, its only job is to get petted)', shortDesc: '💖 Therapy Expert' },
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

export default function EkipUyeleriEng() {
  const [activeSeason, setActiveSeason] = useState('2026-2027')
  const currentSeason = seasonsData[activeSeason]

  return (
    <div className="eu-page">
      {/* HERO */}
      <section className="eu-hero">
        <div className="container">
          <div className="reveal">
            <h1>TEAM <span className="text-red">MEMBERS</span></h1>
            <p className="eu-hero-sub">The real power behind the project.</p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="eu-content container">
        {/* SEASON TABS */}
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
