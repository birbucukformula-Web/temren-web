# 1.5 Adana Temren — Marka Dönüşümü ve 2026–2027 Sezon Geçiş Planı

Bu doküman, **1.5 Adana Formula Student** web sitesinin **1.5 Adana Temren** kimliğine dönüştürülmesi, mevcut içeriklerin **2025–2026** (ve **2024–2025**) sezonlarında arşivlenerek korunması, yeni **2026–2027** sezon altyapısının kurulması, görsellerin düzenlenmesi ve yeni maskotun siteye entegre edilmesi için yaşayan (güncellenebilir) plan dosyasıdır.

> **Durum:** Tüm ana sayfalar ve 2026–2027 1.5 Adana Temren geçişi tamamlandı! Kalan yalnızca sonradan eklenecek maskot görselleri, 11 yeni üye fotoğrafı ve domain geçişi (istenirse).

---

## 1. Tamamlanan Hazırlıklar (`public/images/`)

- [x] `temren` içindeki 4 adet `.HEIC` görseli `.jpg` formatına dönüştürüldü (`galeri-gorsel-fst.jpg`, `fst1.jpg`, `fast2.jpg`, `fst3.jpg`).
- [x] `public/images/` altındaki tüm görseller 3 sezon klasörüne ayrıştırıldı.
- [x] Yeni **1.5 Adana Temren** logoları `public/images/2026-2027/logolar/` klasörüne eklendi (5 dosya).
- [x] Yeni sponsorluk toplu görseli `public/images/2026-2027/sponsor/1.png` (3213×7559 px) olarak eklendi.
- [x] Yeni **2026–2027** ekip üyesi listesi (24 kişi) paylaşıldı ve plana işlendi.

```text
public/images/
├── 2024-2025/
│   ├── 2024-2025-arac/        # 24-25-arac.jpeg, arac-buyuk*, arac-kucuk*, atolyemiz.jpg, made-progress/
│   └── 2024-2025-fst/         # baslangic.jpeg, formula_student*, hakkimizda_section.jpeg, takim1.jpeg (not: shadowed-bg.HEIC var)
├── 2025-2026/
│   ├── 2025-arac-images/      # araba-egimli.jpeg, araba-on.png, araba-on-1.png, araba-yan.jpeg
│   ├── galeri/                # cufest/, fs25/, yapimasamasi25/, yapimasamasi26/, yilbasi25/
│   ├── gallery/               # (boş / eski klasör)
│   ├── gorsel/                # eski logolar, sosyal ikonlar, atolye.jpeg, el_kitabi_kapak.png, vb.
│   ├── hakkimizda-images/     # biz-kimiz.JPG, hakkimizda0..2.jpg
│   ├── sponsor-images/        # 2025-2026 sponsor logoları (36 dosya)
│   └── uyeler/                # 2025-2026 ekip üyeleri ve kedi departmanı (28 dosya)
└── 2026-2027/                 # YENİ SEZON — 1.5 ADANA TEMREN
    ├── 2026-2027-arac/        # (yeni sezon aracı görselleri eklenecek)
    ├── galeri/                # 11 adet FST '26 fotoğrafı (galeri-gorsel-fst* / fast*)
    ├── logolar/               # 5 adet yeni 1.5 Adana Temren logosu (eklendi)
    ├── sponsor/               # 1.png (3213x7559 px toplu sponsor afişi — tek tek kırpılabilir)
    ├── temren/                # araba-kapak.jpeg, araba-yazili.jpeg (+ maskot eklenecek)
    └── uyeler/                # (11 yeni üyenin fotoğrafları eklenecek)
```

---

## 2. Yeni Temren Logoları (`public/images/2026-2027/logolar/`)

Yeni logolarla birlikte marka renk paletinin **Kırmızı + Siyah + Beyaz** olarak mevcut site temasıyla birebir uyumlu devam ettiği teyit edildi:

| Dosya | Boyut & Format | İçerik | Planlanan Kullanım |
| :--- | :--- | :--- | :--- |
| `beyaz amblem beyaz yazı.png` | 6250×6250 px (şeffaf PNG) | Tam beyaz **1.5 Adana + Amblem + Temren** logosu | **Navbar** ve **Footer** (koyu zemin üzerinde çok net; boş kenar payı kırpılıp web boyutuna küçültülecek) |
| `TEMREN - 1.png` | 3891×2563 px (şeffaf PNG) | Yüksek çözünürlüklü kırmızı Temren amblemi (keskin ok-şimşek) | Hero/vitrin alanları, marka bölümü, yüksek çözünürlüklü ikon |
| `Nihai_logoamblemidwgşşkırmızı.png` | 687×471 px (şeffaf PNG) | Web boyutlu kırmızı Temren amblemi | **Favicon** (`index.html`) veya kompakt amblem alanı |
| `1.5 ADANA TEMREN TAKIMINDA - 1.png` | 2096×943 px (şeffaf PNG) | Kırmızı ok-uçlu **"Temren"** wordmark | Hero başlığı / Hakkımızda / marka vitrini |
| `Adsız Tasarım - 1.png` | 694×313 px (şeffaf PNG) | Beyaz ok-uçlu **"Temren"** wordmark | Koyu zemin üzerinde sade wordmark kullanımı |

- [ ] Uygulamaya geçildiğinde Türkçe karakter ve boşluk içeren logo adlarını web/GitHub Pages güvenliği için sadeleştirmek (örn. `temren-logo-white.png`, `temren-emblem-red.png`, `temren-wordmark-red.png`) ve `beyaz amblem beyaz yazı.png` etrafındaki boş şeffaf alanı kırpıp optimize etmek.

---

## 3. 2026–2027 Yeni Ekip Üyeleri Listesi (24 Kişi)

> **Sezon Seçimi Kuralı:** `Ekip Üyeleri` sayfasında **sezon seçici (`2026–2027` [Aktif] | `2025–2026`)** yer alacak. Eski `2025–2026` üyelerinin tamamı (ve Kedi Departmanı) `2025–2026` sekmesinde korunacak; `2026–2027` seçildiğinde aşağıdaki yeni kadro görünecek.

### Ana Sayfa Kaptanlar Vitrini (2026–2027 — 5 Kaptan)
1. **Ahmet Göksel Durmaz** — Genel Kaptan *(fotoğraf mevcut)*
2. **Mustafa Mert Abbak** — Teknik Kaptan *(fotoğraf mevcut)*
3. **Alp Kağan Manga** — Mekanik Departmanı Kaptanı *(fotoğraf mevcut)*
4. **Muhammed Furkan Kutlu** — Elektrik Departmanı Kaptanı *(fotoğraf mevcut)*
5. **Züleyha Nur Güneş** — Yazılım Departmanı Kaptanı *(fotoğraf mevcut)*

### Tam Kadro Tablosu (2026–2027)

| # | İsim-Soyisim | Departman | Rütbe | Fotoğraf / LinkedIn Durumu |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Ahmet Göksel Durmaz | Yönetim | Genel Kaptan | ✅ Mevcut (`2025-2026/uyeler/ahmet_goksel_durmaz.jpg`) |
| 2 | Mustafa Mert Abbak | Mekanik / Yönetim | Teknik Kaptan | ✅ Mevcut (`mustafa_mert_abbak.jpg`) |
| 3 | Zeynep M. WAHİD | BANDO | Sponsorluk Birim Lideri | ✅ Mevcut (`zeynep_vahid.jpg`) |
| 4 | Zeynep Derya Tekeci | BANDO | Medya ve Tasarım | ✅ Mevcut (`zeynep_derya_tekeci.jpg`) |
| 5 | Naz Yaman | BANDO | İnsan Kaynakları | ✅ Mevcut (`naz_yaman.jpg`) |
| 6 | Alp Kağan Manga | Mekanik | Mekanik Departmanı Kaptanı | ✅ Mevcut (`alp_kagan_manga.jpg`) |
| 7 | Nurhayat IŞIK | Mekanik | Fren Birim Lideri | ✅ Mevcut (`nurhayat_isik.jpg`) |
| 8 | Çınar Demir | Mekanik | Mekanik Departman Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 9 | Kadir Berk İBEKÇİ | Mekanik | Mekanik Departman Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 10 | Batuhan KOÇ | Mekanik | Mekanik Departman Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 11 | Emre Toğal | Mekanik | Mekanik Departman Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 12 | Aytaç Pozan | Mekanik | Mekanik Departman Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 13 | Muhammed Furkan Kutlu | Elektrik | Elektrik Departmanı Kaptanı / High-Voltage Birim Lideri | ✅ Mevcut (`muhammed_furkan_kutlu.jpg`) |
| 14 | Demir Tuna Torun | Elektrik | Low-Voltage Birim Lideri | ✅ Mevcut (`demir_torun.jpg`) |
| 15 | Züleyha Nur Güneş | Yazılım | Yazılım Departmanı Kaptanı / Otonom Birim Lideri | ✅ Mevcut (`zuleyha_nur_gules.jpg`) |
| 16 | Mert Özkara | Yazılım | Oyun Birim Lideri | ✅ Mevcut (`mert_ozkara.jpg`) |
| 17 | Rumeysa KÜÇÜK | Yazılım | Website Birim Lideri | ✅ Mevcut (`rumeysa_kucuk.jpg`) |
| 18 | Mehmet Emin AKGÜL | Yazılım | Embedded Birim Lideri | ⬜ Fotoğraf & LinkedIn eklenecek |
| 19 | Nisa ERDEM | Yazılım | Yazılım Departmanı Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 20 | Necdet Özdemir | Yazılım | Yazılım Departmanı Üyesi | ✅ Mevcut (`necdet_ozdemir.jpg`) |
| 21 | Muhammet Tuncay Yılmaz | Yazılım | Yazılım Departmanı Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 22 | Lidya Su Girginer | Yazılım | Yazılım Departmanı Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 23 | Hasan KAPAN | Yazılım | Yazılım Departmanı Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |
| 24 | Saliha KARAMAN | Yazılım | Yazılım Departmanı Üyesi | ⬜ Fotoğraf & LinkedIn eklenecek |

- **Özet:** 24 üyeden **13 kişinin** fotoğrafı ve LinkedIn linki `2025-2026/uyeler/` içinde hazır; **11 yeni üyenin** fotoğrafları `public/images/2026-2027/uyeler/` klasörüne eklenecek (fotoğraf gelene kadar kartlarda baş harf yer tutucusu zaten çalışıyor).
- [ ] Yeni 11 üyenin fotoğraflarını ve (varsa) LinkedIn linklerini eklemek.
- [ ] Kedi Departmanı / Maskotun `2026–2027` sekmesinde de görünüp görünmeyeceğini netleştirmek.

---

## 4. Sponsorlar Listesi (`public/images/2026-2027/sponsor/1.png` — 52 Sponsor)

> **Görsel İşleme Notu:** `1.png` **3213×7559 px** yüksek çözünürlükte ve beyaz arka planlıdır. Sitedeki `.sponsor-card` kutuları da zaten 150×150 px beyaz arka planlı olduğu için **tek tek logo yüklemenize gerek yoktur**; uygulamaya geçerken tüm yeni sponsor logoları `1.png` üzerinden otomatik ve net biçimde kırpılıp ayrıştırılabilir (22 sponsorun orijinal logosu ise `2025-2026/sponsor-images/` içinde zaten hazır).

### Katmanlara Göre 52 Sponsor
- **🥇 ALTIN (10):** İSÖZ Akü Paz. Ltd. Şti., Doğuş Composite, OnPlus Teknoloji Hizmetleri *(var)*, Magmaweld, KISSsoft, Fatih Oto Klima, Aslanlar Aluminium Systems, Germaksan *(var)*, NoktaDil *(var)*, Avioni Technologies *(var)*
- **🥈 GÜMÜŞ (14):** Eşme Makina, TeknoHan Mühendislik Makine, Numesys *(var)*, Ansys / Synopsys Elite Channel Partner *(güncel logo `1.png`'de)*, Petka *(var)*, Haker Makina, Ateks Engineering *(var)*, Boğaziçi Yazılım *(var)*, IPG, Cubicl *(var)*, Şifa Ana *(var)*, Makersan *(var)*, Festo, Mova
- **🥉 BRONZ (6):** ORS *(var)*, Çukurova Polistren Dekor, Würth Elektronik, Yağızlar Metal, MathWorks, Kromar
- **🤝 DESTEKÇİ (22):** Recber, Taha Raf Sistemleri, MSA *(var)*, Funda Hobi, Tasargem *(var)*, Acımak *(var)*, Aslan Çelik Boru *(var)*, Akcan İş Makinaları, Polat Teknik Hırdavat, Kastamonu Entegre, Groseri *(var)*, Bilgehan Grup *(var)*, EGE Bağlantı Elemanları, Cebeci İş Makinaları *(var)*, Han Kurukahvecisi *(var)*, Havelsan, Şef Kebap *(var)*, Şanal Petrol *(var)*, Bir Elektrik, Emremak *(var)*, Balıkçı *(var)*, Bomak *(var)*

- [x] `1.png` içindeki 52 sponsor logosunun tamamı yüksek kalitede kırpılıp `public/images/2026-2027/sponsor/` altında `altin/` (10), `gumus/` (14), `bronz/` (6) ve `destekci/` (22) klasörlerine kaydedildi (`1.png` yedek olarak korundu).
- [ ] `1.png` listesinin `2025–2026` sezonunun güncel sponsorları mı yoksa `2026–2027` sponsorları mı olacağını netleştirmek (ve yeni eklenen sponsorlar için tıklanabilir web sitesi linkleri istenip istenmediğini belirlemek).

---

## 5. Planlanan Kod Dosyası Sezon Yapısı (`src/`)

Uygulamaya başlandığında, tüm sezon bazlı verilerin (araç, ekip, sponsor, galeri, maskot) kod tarafında da temiz ayrılması için planlanan yapı:

```text
src/
└── data/
    └── seasons/
        ├── index.js           # Aktif sezon ('2026-2027') ve sezon listesi
        ├── 2024-2025/         # BAF01-KOZA araç ve 2024-2025 içerikleri (1.5 Adana Formula Student)
        ├── 2025-2026/         # BAF02-METAMORF, mevcut ekip, sponsorlar ve galeri arşivi (1.5 Adana Formula Student)
        └── 2026-2027/         # Yeni 1.5 Adana Temren kadro (24 kişi), sponsorlar, galeri, yeni araç ve maskot
```

- [ ] Sezon veri yapısını (`src/data/seasons/`) oluşturmak ve tüm TR/EN sayfalarını bu yapıya bağlamak.
- [ ] Tüm eski görsel yollarını yeni `public/images/2024-2025/`, `2025-2026/` ve `2026-2027/` klasörlerine güncellemek.

---

## 6. Marka Dönüşümü ve Sayfa Bazlı Değişiklikler (TR & EN)

> **Not:** Takım adı ve kurumsal kimlik **1.5 Adana Temren** olarak değişecek; katılınan uluslararası mühendislik yarışmasının adı olan **Formula Student** yarışma tanımlarında ve `/formulastudent` sayfasında korunacaktır.

### Global Kimlik & Ayarlar
- [x] `index.html`: `<title>1.5 Adana Temren</title>`, açıklama ve yeni kare kırmızı Temren amblemi (`public/favicon.png`).
- [x] `src/components/Navbar.jsx`: Yeni `TEMREN - 1.png` logosu ve `alt="1.5 Adana Temren"`.
- [x] `src/components/Footer.jsx`: Yeni `1.5 ADANA TEMREN TAKIMINDA - 1.png` logosu, alt başlık, telif (`© 2026–2027 1.5 Adana Temren`), yeni Instagram/LinkedIn/YouTube/TikTok linkleri ve taşınan sosyal medya ikon yolları.
- [x] `package.json` (`homepage`), `public/CNAME` ve SEO (`index.html`, `robots.txt`, `sitemap.xml`, `og-image.jpg`, `site.webmanifest`, `useSEO.js`): `birbucukadanatemren.com` alan adına geçirildi ve tam SEO kurulumu yapıldı.

### Sayfalar
- [x] **Ana Sayfa (`Home` / `HomeEng`):**
  - **Three.js 3D scroll animasyonu** (`src/components/home3d/initHome3D.js` & `Home3DExperience.jsx`) entegre edildi: `1.5` noktasından dönüşen 3D Formula lastiği, 3D Formula aracı, 3D Temren ok başları, virajlı pist ve `FINISH // 1.5 ADANA TEMREN` bitiş çizgisi, sağ kenar Formula araçlı özel kaydırma çubuğu ve alt bölüm geçiş HUD çubuğu.
  - Tüm sahne metinleri, linkler, istatistikler (`2023`, `25+`, `3`), **BTR01-TUĞRUL** vitrini ve 2026–2027’nin **5 Takım Kaptanı** (Genel, Teknik, Mekanik, Elektrik, Yazılım) güncel `temren-web-core` verileri ve `Montserrat` + `Plus Jakarta Sans` fontlarıyla entegre edildi. *(Maskot görselleri eklendiğinde maskot bölümü de eklenebilir.)*
- [x] **Araçlarımız (`Araclarimiz`, `Arac2025`, `Arac2026`, `Arac2027` — TR & EN):**
  - `/araclarimiz` 3 sezonluk kart vitrinine (`BTR01-TUĞRUL`, `BAF02-METAMORF`, `BAF01-KOZA`) ve yeni 1.5 Adana Temren motorsporları manifestosuna güncellendi.
  - **2026–2027 `BTR01-TUĞRUL` (`/2027arac`):** Yeni sayfa & rota oluşturuldu; *"Yeni Araç Görselleri Yakında Gelecek"* animasyonu, yeniden doğuş manifestosu ve Tuğrul Kuşu bilgi notu eklendi.
  - **2025–2026 `BAF02-METAMORF` (`/2026arac`):** Yer tutucu kaldırıldı, `2025-2026/2025-arac-images/` altındaki 4 gerçek araç fotoğrafıyla çok açılı galeri eklendi.
  - **2024–2025 `BAF01-KOZA` (`/2025arac`):** `2024-2025/2024-2025-arac/` altındaki güncel görsellere bağlandı.
- [x] **Ekip Üyeleri (`EkipUyeleri` / `EkipUyeleriEng`):**
  - Üste **Sezon Seçici** (`2026–2027` [Aktif] | `2025–2026` [Arşiv]) eklendi.
  - `2026–2027` sekmesinde 24 kişilik yeni 1.5 Adana Temren kadrosu yer alıyor (13 devam eden üyenin fotoğrafları ve LinkedIn'leri bağlandı; 11 yeni üye fotoğraf gelene kadar baş harf kartıyla gösteriliyor).
  - `2025–2026` sekmesinde eski tüm üyeler ve Kedi Departmanı `2025-2026/uyeler/` yollarıyla eksiksiz korundu.
- [x] **Sponsorlar (`Sponsorlar` / `SponsorlarEng`):**
  - **Sezon Seçici** (`2026–2027` [Aktif] | `2025–2026` [Arşiv]) eklendi.
  - `2026–2027` sekmesinde Altın (10), Gümüş (14), Bronz (6) ve Destekçi (22) olmak üzere 52 sponsor, `2025–2026` sekmesinde ise 24 arşiv sponsor yer alıyor.
  - Hero ve marka metinleri **1.5 Adana Temren** olarak güncellendi.
- [x] **Galeri (`Galeri` / `GaleriEng`):**
  - Sezon sekmeleri (`2026–2027` | `2025–2026` | `2024–2025`) ve klavye destekli lightbox eklendi; İngilizce sayfada `Fotoğraf` → `Photos` düzeltildi.
  - `2026–2027` sekmesi şimdilik boş bırakıldı ("Yeni Sezon Anıları Yakında" + 2025–2026 geçiş butonu).
  - `2025–2026` sekmesine `FS26` (11 fotoğraf), `CUFest` (6), `Yapım Aşaması 2026` (4) ve `Yılbaşı 2026` (9) eklendi.
  - `2024–2025` sekmesine `FS25` (8), `FS25 — Sahadan Kareler` (`fs25-2`, 7 web uyumlu fotoğraf) ve `Yapım Aşaması 2025` (4) eklendi.
- [x] **Biz Kimiz? (`Hakkimizda` / `HakkimizdaEng`):** Marka metni **1.5 Adana Temren** olarak güncellendi, `2026-2027/galeri/galeri-gorsel-fst3.jpg` görseli eklendi (kadraj ayarlandı), Atölye görseli aynı tutularak `2025-2026/gorsel/atolye.jpeg` yoluna bağlandı. *(Maskot eklenince isteğe bağlı maskot bölümü sonradan eklenebilir.)*
- [x] **Formula Student / Sürdürülebilirlik / Oyun:** İçerikleri aynı bırakıldı; yalnızca taşınan görsel yolları (`2024-2025/2024-2025-fst/formula_students.jpg`, `2025-2026/gorsel/el_kitabi_kapak.png`) ve `FormulaStudent` JSX `className` hatası düzeltildi.
- [x] **İletişim (`Iletisim` / `IletisimEng`):** Instagram (`@1.5adanatemren`), LinkedIn (`birbucukadanatemren`), YouTube (`@1.5adanaformula`) ve e-posta kartları güncellendi (2×2 dengeli düzen; TikTok footer'da yer alıyor).

---

## 7. Maskot Entegrasyon Fikirleri

Maskot görselleri eklendiğinde değerlendirilebilecek yerleşimler:
- [ ] **Ana Sayfa:** Maskot tanıtım bölümü (adı, hikâyesi, Temren ile bağlantısı).
- [ ] **Hakkımızda / Ekip Üyeleri:** Ekip kültürünün parçası olarak özel maskot kartı.
- [ ] **Boş / "Yakında" Alanları:** 2026–2027 araç/galeri gibi hazırlık aşamasındaki alanlarda veya `Oyun` sayfasında görsel eşlikçi.
- [ ] **Etkileşimli Dokunuş (Opsiyonel):** Sağ alt köşede küçük maskot rozeti veya "Yukarı Çık" butonu.

---

## 8. Tespit Edilen Mevcut Küçük Hatalar (Geçişte Düzeltilecek)

- [x] `src/pages/Home.jsx` & `src/pages/eng/HomeEng.jsx`: Kırık `/src/assets/images/arac_2026.jpg` yolu `araba-kapak.jpeg` ile düzeltildi.
- [x] `src/pages/eng/GaleriEng.jsx` (satır 154): Türkçe kalan `Fotoğraf` metni `Photos` yapıldı.
- [x] `src/pages/FormulaStudent.jsx` & `FormulaStudentEng.jsx` (satır 71, 86): `class=` ifadeleri React standardı `className=` yapıldı.
- [x] `src/pages/Iletisim.jsx` & `IletisimEng.jsx`: YouTube bağlantısı gerçek linkle güncellendi.
- [ ] (Opsiyonel) Kullanılacaksa `2024-2025/2024-2025-fst/shadowed-bg.HEIC` dosyasını `.jpg`'ye dönüştürmek; boş `2025-2026/gallery/` klasörünü kontrol etmek.

---

## 9. Netleştirilecek Kararlar ve Kalan Eksikler

- **Yeni Logo / Renk Paleti:** ✅ Logolar eklendi (`public/images/2026-2027/logolar/`), Kırmızı + Siyah + Beyaz tema korunuyor.
- **2026–2027 Ekip Listesi:** ✅ 24 kişi eklendi. _(Eksik: 11 yeni üyenin fotoğrafı `public/images/2026-2027/uyeler/` klasörüne ve varsa LinkedIn linkleri)_
- **Sponsorlar (`1.png` — 52 sponsor):** ✅ Liste eklendi; yüksek çözünürlükten kırpılabilir. _(Netleştirilecek: Bu 52 sponsor `2025–2026`'nın güncel listesi mi yoksa `2026–2027` listesi mi? Yeni sponsorlara web sitesi linki eklensin mi?)_
- **Domain, E-posta ve Sosyal Medya:** ✅ E-posta (`info@birbucukadanatemren.com`) ve sosyal medya hesapları güncellendi. _(Kalan: `public/CNAME` ve `package.json` domain'i `birbucukadanatemren.com`'a geçecekse güncellenecek.)_
- **2026–2027 Aracı Adı / Teknik Hedefleri:** ✅ Araç adı **BTR01-TUĞRUL** (yeniden doğuşun simgesi) olarak belirlendi ve `/2027arac` sayfası oluşturuldu. _(Teknik veriler ve görseller hazır olunca eklenecek.)_
- **Maskot Bilgileri:** _(Maskot görselleri, adı, hikâyesi ve sitede nerelerde kullanılacağı)_
- **Kedi Departmanı (2026–2027):** _(Sadece 2025–2026 arşivinde mi kalsın, 2026–2027 sekmesinde de görünsün mü?)_

---

## 10. Yeni Eklenecek Fikirler ve Notlar

_(Buraya aklınıza gelen yeni sayfa, özellik, tasarım fikri veya içerikleri ekleyebilirsiniz)_

- 
