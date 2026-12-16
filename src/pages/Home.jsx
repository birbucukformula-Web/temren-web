import Home3DExperience from '../components/home3d/Home3DExperience'

const captains = [
  { name: 'Ahmet Göksel Durmaz',   title: 'Genel Kaptan',    photo: 'ahmet_goksel_durmaz.jpg' },
  { name: 'Mustafa Mert Abbak',    title: 'Teknik Kaptan',   photo: 'mustafa_mert_abbak.jpg' },
  { name: 'Alp Kağan Manga',       title: 'Mekanik Kaptanı', photo: 'alp_kagan_manga.jpg' },
  { name: 'Muhammed Furkan Kutlu', title: 'Elektrik Kaptanı',photo: 'muhammed_furkan_kutlu.jpg' },
  { name: 'Züleyha Nur Güneş',     title: 'Yazılım Kaptanı', photo: 'zuleyha_nur_gules.jpg' },
]

const stats = [
  { value: '2023', label: 'Kuruluş Yılı' },
  { value: '25+',  label: 'Aktif Üye' },
  { value: '3',    label: 'Sezon Aracı' },
]

const content = {
  scrollbarTitle: 'Kaydırmak için sürükleyin veya tıklayın',
  scrollbarAria: 'Sayfa Kaydırma Aracı',
  scrollHint: 'KEŞFETMEK İÇİN KAYDIR',
  scrollAria: 'Keşfetmek için aşağı kaydır',
  hudAria: 'Bölüm Paneli',
  chapters: [
    { index: '01', label: 'TEMREN',        target: '0',    title: '01 // 1.5 Adana Temren' },
    { index: '02', label: 'BTR01-TUĞRUL',  target: '0.39', title: '02 // 2026–2027 · BTR01-Tuğrul' },
    { index: '03', label: 'MOTORSPORLARI', target: '0.62', title: '03 // Formula Student & Motorsporları' },
    { index: '04', label: 'KAPTANLAR',     target: '0.83', title: '04 // 2026–2027 Takım Kaptanları' },
  ],
  heroBadge: 'MOTORSPORLARI & İLERİ ARAÇ MÜHENDİSLİĞİ',
  heroSub:
    'Köklerimiz geçmişte, aklımız mühendislikte, istikametimiz gelecekte. Bir isimden fazlası: bir karakter, bir kültür, bir istikamet.',
  heroCta1: 'ARAÇLARIMIZ →',
  heroCta2: 'HİKAYEMİZ',
  carLabel: '// 2026–2027 · REBORN BY DESIGN · BTR01-TUĞRUL',
  carHeadingLine1: 'Kozayı Kırdık.',
  carHeadingLine2: 'Göklere Yükseliyoruz.',
  carDesc:
    'Bir kozanın sınırlarına bir gökyüzü sığdıramazdık. Dönüşüm bir süreçti; yeniden doğuş ise bir karar. Yenilenen kimliğimiz 1.5 Adana Temren ve yeniden doğuşumuzun simgesi BTR01-Tuğrul ile yeni bir standart başlıyor.',
  carCtaPrimary: 'BTR01-TUĞRUL’U İNCELE →',
  carCtaSecondary: 'TÜM ARAÇLAR',
  fsLabel: '// KARAKTERİMİZ · OPEX & MOTORSPORLARI',
  fsHeadingPrefix: 'Bir Sahaya Değil, Bir ',
  fsHeadingAccent: 'Felsefeye Aidiz',
  fsDesc:
    'Formula Student ana rekabet alanımız; ancak bizi tanımlayan şey pist değil, motorsporlarının karakteridir. Performans, hassasiyet, verimlilik ve sürekli gelişimi operasyonel mükemmellik (OpEx) kültürüyle birleştiren çok disiplinli bir mühendislik ve teknoloji takımıyız.',
  captainsLabel: '// 2026–2027 TAKIM KAPTANLARI',
  captainsCta: 'BÜTÜN TAKIMI GÖR →',
}

export default function Home() {
  return <Home3DExperience content={content} captains={captains} stats={stats} />
}
