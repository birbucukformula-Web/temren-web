import Home3DExperience from '../../components/home3d/Home3DExperience'

const captains = [
  { name: 'Ahmet Göksel Durmaz',   title: 'General Captain',     photo: 'ahmet_goksel_durmaz.jpg' },
  { name: 'Mustafa Mert Abbak',    title: 'Technical Captain',   photo: 'mustafa_mert_abbak.jpg' },
  { name: 'Alp Kağan Manga',       title: 'Mechanics Captain',   photo: 'alp_kagan_manga.jpg' },
  { name: 'Muhammed Furkan Kutlu', title: 'Electronics Captain', photo: 'muhammed_furkan_kutlu.jpg' },
  { name: 'Züleyha Nur Güneş',     title: 'Software Captain',    photo: 'zuleyha_nur_gules.jpg' },
]

const stats = [
  { value: '2023', label: 'Founded' },
  { value: '25+',  label: 'Active Members' },
  { value: '3',    label: 'Season Vehicles' },
]

const content = {
  scrollbarTitle: 'Drag or click to scroll',
  scrollbarAria: 'Page Scroll Vehicle',
  scrollHint: 'SCROLL TO EXPLORE',
  scrollAria: 'Scroll down to explore',
  hudAria: 'Chapter Navigation',
  chapters: [
    { index: '01', label: 'TEMREN',       target: '0',    title: '01 // 1.5 Adana Temren' },
    { index: '02', label: 'BTR01-TUĞRUL', target: '0.39', title: '02 // 2026–2027 · BTR01-Tuğrul' },
    { index: '03', label: 'MOTORSPORTS',  target: '0.62', title: '03 // Formula Student & Motorsports' },
    { index: '04', label: 'CAPTAINS',     target: '0.83', title: '04 // 2026–2027 Team Captains' },
  ],
  heroBadge: 'MOTORSPORT & ADVANCED VEHICLE ENGINEERING',
  heroSub:
    'From our workshop in Çukurova to motorsports and Formula Student tracks. New system, new structure, one mission: ascend higher.',
  heroCta1: 'OUR VEHICLES →',
  heroCta2: 'OUR STORY',
  carLabel: '// 2026–2027 · BTR01-TUĞRUL',
  carHeadingLine1: 'Breaking the Cocoon.',
  carHeadingLine2: 'Ascending Higher.',
  carDesc:
    'What began with BAF01-Koza evolved into a major transformation through BAF02-Metamorf. With our renewed identity 1.5 Adana Temren and BTR01-Tuğrul, the symbol of our rebirth, a new era begins.',
  carCtaPrimary: 'EXPLORE BTR01-TUĞRUL →',
  carCtaSecondary: 'ALL VEHICLES',
  fsLabel: '// FORMULA STUDENT & MOTORSPORTS',
  fsHeadingPrefix: 'Engineering’s Ultimate Test On the ',
  fsHeadingAccent: 'Track',
  fsDesc:
    'Formula Student is an international engineering competition where university students worldwide design, manufacture, and race single-seat formula cars. As 1.5 Adana Temren, we move forward not merely as a Formula Student team, but as a motorsports team with Formula Student holding a strong place at the heart of our vision.',
  captainsLabel: '// 2026–2027 TEAM CAPTAINS',
  captainsCta: 'MEET THE FULL TEAM →',
}

export default function HomeEng() {
  return <Home3DExperience content={content} captains={captains} stats={stats} />
}
