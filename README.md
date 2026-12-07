# 🌷 Bloom – Kişiselleştirilmiş Yaşam, Rutin, Cilt Bakımı & Okul Yönetimi (PWA)

**Bloom**, günlük hayatı daha düzenli, dengeli ve keyifli hale getirmek için tasarlanmış, çevrimdışı çalışabilen (PWA), tamamen kişiselleştirilebilir bir yaşam yönetimi uygulamasıdır. Günlük rutinleri (okul/iş günü ve boş/dinlenme günü ayrımlı), yaşa ve cinsiyete özel cilt bakımını, beslenme ve kalori takibini, su tüketimini, egzersizleri, akademik ders/AKTS takibini ve kişisel gelişimi tek bir yerde birleştirir.

---

## ✨ Temel Özellikler

### 1. 👤 Kişiselleştirilmiş Başlangıç (Onboarding: İsim, Yaş & Cinsiyet)
- İlk açılışta (veya **Rutinlerim / Cilt Bakımı / Ayarlar** sayfalarındaki **👤 Yaş & Cinsiyet** butonuyla) kullanıcının **Adı**, **Yaşı (10–99)** ve **Cinsiyeti** (`🌸 Kadın`, `🌿 Erkek`, `✨ Belirtme`) alınır.
- Girdiği isim tüm uygulama başlıklarına, karşılama ekranına ve yedekleme dosyası adına (`bloom-<isim>-yedek-YYYY-AA-GG.json`) otomatik yansır.
- Girilen **yaş** ve **cinsiyete** göre hem **Günlük Rutinler** hem de **Sabah & Akşam Cilt Bakım Rutinleri** otomatik olarak kişiye özel hazırlanır; kullanıcı daha sonra dilediği adımı ekleyip çıkarabilir veya sıralamasını değiştirebilir.

---

### 2. 🗓️ Başlıklarına ve Gün Tipine Göre Ayrı Günlük Rutinler (Yaşa Özel)
Günlük rutinler birbirinin kopyası değildir; günün temposuna ve kullanıcının yaş grubuna göre **3 ayrı başlık** altında yapılandırılmıştır:

1. **🎒 1. Okul / İş Günü Sabah Rutini (`school`)**
   - Ders, kampüs veya mesai günleri için erken uyanış, hızlı ve odaklı sabah bakımı, kahvaltı, ders/toplantı programı kontrolü ve çanta/evden çıkış hazırlığı adımlarını içerir.
2. **🏡 2. Boş Gün / Dinlenme Günü Rutini (`off`)**
   - Tatil, hafta sonu ve dinlenme günleri için alarmsız/dinlenmiş uyanış, sabah esnemesi veya doğa yürüyüşü, uzun ve keyifli kahvaltı, oda/yaşam alanı düzeni, haftalık hafif tekrar veya hobi ve zihinsel yenilenme adımlarını içerir.
3. **🌙 3. Akşam & Uyku Öncesi Rutini (`evening`)**
   - Günü kapatma, günün ders/iş tekrarını tamamlama, ertesi günün hazırlığı, ağız ve gece cilt bakımı, kitap okuma / günlük yazma ve kaliteli uykuya geçiş adımlarını içerir.

#### Yaş Gruplarına Göre Rutin Profilleri
| Yaş Grubu | Okul / İş Günü Sabah Başlığı | Boş Gün / Dinlenme Günü Başlığı | Akşam & Uyku Rutini Başlığı |
| :--- | :--- | :--- | :--- |
| **🎒 10–17 Yaş** *(Lise & Gençlik)* | Okul Günü Sabah Rutini (07:00 uyanış, okul kahvaltısı, ders programı & okul çantası) | Boş Gün & Hafta Sonu Dinlenme Rutini (09:00 alarmsız uyanış, aile kahvaltısı, masa düzeni, 40 dk test/tekrar & hobi) | Akşam Ödev, Hazırlık & Uyku Rutini (ödev, 20-30 soru pratik, çanta hazırlığı, cilt bakımı, 22:30 uyku) |
| **🎓 18–24 Yaş** *(Üniversite & Genç Yetişkin)* | Kampüs / Ders & İş Günü Sabah Rutini (07:30 uyanış, protein kahvaltısı, amfi/slayt kontrolü, laptop & matara hazırlığı) | Boş Gün & Dinlenme / Yenilenme Rutini (09:00 uyanış, esneme, uzun kahvaltı & kahve, haftalık oda/çamaşır düzeni, 45 dk vize/proje odak, açık hava/sosyal vakit) | Akşam Tekrar, Bakım & Uyku Rutini (20 dk ders notu tekrarı, yarınki kombin/çanta, çift aşamalı cilt bakımı, 23:30 uyku) |
| **💼 25–34 Yaş** *(Kariyer, İş & Aktif Yaşam)* | İş & Mesai Günü Sabah Rutini (07:00 uyanış, boyun/sırt esnemesi, C vitamini & SPF, toplantı/3 kritik hedef planı, öğle paketi) | İzin Günü & Dinlenme / Kendine Zaman Rutini (08:30 alarmsız uyanış, 15 dk sabah yogası/mobilite, uzun kahvaltı, haftalık yemek/alışveriş planı, dijital detoks) | Akşam Dijital Kapanış, Bakım & Dinlenme Rutini (19:30 iş bildirimlerini kapatma, 25 dk yürüyüş/pilates, aktif gece cilt bakımı, 23:00 uyku) |
| **🌿 35–49 Yaş** *(Denge, Sağlık & Üretkenlik)* | İş & Aktif Gün Sabah Rutini (06:45 uyanış, 2 bardak su, 10 dk eklem mobilite, peptit/SPF bakım, protein/lif kahvaltı & takviyeler) | Dinlenme Günü, Sağlık & Yaşam Dengesi Rutini (08:00 sakin uyanış, 20 dk yürüyüş/esneme, aile kahvaltısı, ev/bahçe düzeni, doğa/kültür & kendine şefkat molası) | Akşam Gevşeme, Onarım & Kaliteli Uyku Rutini (15 dk sindirim yürüyüşü, retinol/peptit gece bakımı, nefes gevşemesi & şükür günlüğü, 22:45 uyku) |
| **🌺 50+ Yaş** *(Zindelik, Canlılık & Sağlıklı Yaşam)* | Planlı & Aktif Gün Sabah Rutini (06:30 uyanış, yatakta eklem gerinmesi, ılık su, 20 dk sabah yürüyüşü, Akdeniz kahvaltısı, ilaç/vitamin takibi) | Huzurlu Dinlenme, Doğa & Keyif Günü Rutini (07:30 huzurlu uyanış, nefes/eklem esnetme, uzun kahvaltı, 30 dk doğa/sahil yürüyüşü veya bahçe bakımı, sohbet & kitap) | Akşam Sağlık, Bakım & Huzurlu Uyku Rutini (akşam yürüyüşü/bacak dinlendirme, akşam ilaç/vitamin kontrolü, yoğun gece/boyun/el bakımı, bitki çayı, 22:15 uyku) |

- **Enerji Modları:** Her gün için `🌸 Normal gün`, `⚡ Yoğun gün` veya `🌙 Dinlenme günü` seçilerek görev listesi o günkü enerji seviyesine göre otomatik sadeleştirilebilir.
- **Canlı Geçiş & Özelleştirme (Aktif / Pasif Ayrımı):** Rutinlerim sayfasında **☀️ Bugünün Aktif Rutini**, **🗓️ Diğer Gün Planı (Pasif Şablon)** ve **✏️ Tümünü Düzenle** sekmeleri ayrı tutulur; aktif ve pasif planlar birbirine karışmaz. Mobilde tablo yerine dikey kart düzenleyici kullanılır.
- **Yaşa Göre Dinamik Gün Etiketleri:** Gün tipi çipleri, Yarın sekmesi hazırlık notları ve Ayarlar başlıkları kullanıcının yaş grubuna göre otomatik uyarlanır (`10–17 Yaş`: `🎒 Okul Günü`, `18–24 Yaş`: `🎓 Kampüs / Ders Günü`, `25–49 Yaş`: `💼 İş / Mesai Günü`, `50+ Yaş`: `🌺 Planlı / Aktif Gün`).
- **⏰ Sıradaki Adım Vurgusu & Geri Al (Undo):** Günün saatine göre sıradaki tamamlanmamış rutin adımı hem Ana Sayfa'da hem de Rutinlerim sayfasında `⏰ Sıradaki` rozetiyle öne çıkarılır; rutin, hedef veya su kaydı silindiğinde 5 saniyelik `↩️ Geri Al` bildirimi sunulur.

---

### 3. 🧴 Yaş ve Cinsiyete Göre Akıllı Cilt Bakım Rutini (Sabah & Akşam)
- **Yaşa Özel Cilt Bakımı:**
  - **10–17 Yaş:** Genç cilt bariyeri & sebum dengesi (nazik su bazlı jel, yağsız nemlendirici, komedojenik olmayan SPF 50+, akşam lokal BHA/Centella).
  - **18–24 Yaş:** Nem, ışıltı & gözenek/bariyer bakımı (Hyaluronik Asit / Niacinamide %5 serum, dengeleyici tonik, su bazlı nemlendirici & SPF 50+).
  - **25–34 Yaş:** Antioksidan koruma & ilk çizgi önleme (Sabah C Vitamini serumu, kafeinli göz çevresi kremi, SPF 50+; akşam düşük oranlı Retinol/Peptit serum ve seramid gece kremi).
  - **35–49 Yaş:** Elastikiyet, Peptit/Retinol & leke koruması (Peptit esansı, C Vitamini + Peptit serum, sıkılaştırıcı göz ve boyun kremi, PA++++ leke karşıtı SPF 50+; akşam Retinol/Bakuchiol ve yoğun onarıcı gece/boyun kremi).
  - **50+ Yaş:** Olgun cilt, boyun/dekolte & yoğun lipid onarımı (Kurutmayan süt/krem temizleyici, kolajen/panthenol nem esansı, C Vitamini + Peptit + Q10 serum, göz & dudak çevresi kremi, yüz/boyun/dekolte kremi ve akşam yoğun el/boyun/gece onarım kremi).
- **Cinsiyete & İsteğe Bağlı Cilt Profiline Göre Uyarlama:**
  - **Erkek (`🌿 Erkek`)** seçildiğinde **hiçbir yaş grubunda `"Makyaj temizleme"` adımı yer almaz**; bunun yerine yüz/sakal arındırıcı jel, tıraş sonrası yatıştırıcı tonik ve parlama karşıtı nemlendirici adımları gelir.
  - **Kadın (`🌸 Kadın`)** seçildiğinde akşam rutininde yaş grubuna uygun çift aşamalı temizlik (`Makyaj & SPF temizleme`) yer alır.
  - **🧬 İsteğe Bağlı Cilt Profili (`Cilt Tipi`, `Hassasiyet`, `Öncelik`, `Alerji Notu`):** Kullanıcı dilerse onboarding'de veya Cilt Bakımı sayfasından cilt profilini belirleyebilir; yüksek hassasiyette sert asitler/retinol yerine yatıştırıcı bariyer alternatifleri önerilir, alerji notuyla çakışan içeriklerde uyarı gösterilir.
  - **💡 Şeffaflık & 🛡️ Güven Notu:** Sayfada adımların neden önerildiğini açıklayan kısa bir özet ve önerilerin tıbbi/dermatolojik tanı yerine geçmediğini belirten güven notu yer alır.
- **Sabit & Düzenlenebilir Adımlar:** `🪥 Diş fırçalama` ve `🧼 Yüz yıkama` sabit adımlardır; diğer tüm ürün ve adımlar düzenlenebilir, sıralanabilir veya yeni ürün eklenebilir.
- **Çift Yönlü Senkronizasyon & Ana Sayfa Cilt Bakım Kartı:** Cilt Bakımı sayfasındaki sabah/akşam adımlarının tamamı işaretlendiğinde Günlük Rutin'deki `"Cilt bakımımı yap"` görevi otomatik tamamlanır (ve tersi de geçerlidir). Ana Sayfa'daki **🧴 Cilt Bakımım** kartından sabah/akşam ilerlemesi takip edilebilir ve sıradaki cilt bakım adımı tek dokunuşla tamamlanabilir.

---

### 4. 🥗 3 Katmanlı Beslenme & Kalori Hesaplama Stüdyosu
- **1. Katman (Yerel Veritabanı & Canlı Arama):** ~150 Türk ve dünya mutfağı yemeği için 100g bazlı kalori, protein, karbonhidrat ve yağ değerleri; yazarken açılan canlı öneri listesi ve yemek içeriğine göre dinamik porsiyon/birim seçenekleri (`1 kase (250g)`, `1 porsiyon`, `1 dilim`, `1 adet` vb.).
- **2. Katman (OpenFoodFacts Türkiye/Global):** Yerel listede bulunmayan paketli veya özel ürünler için ücretsiz OpenFoodFacts API araması (3.5 sn zaman aşımı korumalı).
- **3. Katman (İsteğe Bağlı Gemini 2.5 Flash & Yeni Yemek Öğretme):** Ayarlar'dan kendi ücretsiz Google Gemini API anahtarını giren kullanıcılar için fotoğraf veya metinden yapay zeka tahmini; anahtarsız kullanımda ise **"➕ Yeni Yemek Öğret"** paneliyle kendi yemeklerini yerel veritabanına kalıcı kaydetme.

---

### 5. 📚 Okulum, AKTS Ağırlıklı GANO & Kalıcı Odak Zamanlayıcısı
- **Temiz Başlangıç:** Uygulama hazır derslerle dolu gelmez; kullanıcı kendi derslerini ve AKTS kredilerini ekler.
- **Satır İçi Hızlı Ders Ekleme:** Sınav, Not veya Çalışma Kaydı eklerken modaldan çıkmadan `+ Yeni ders ekle` seçeneğiyle anında ders oluşturulabilir.
- **AKTS Ağırlıklı Ortalama & 4.00 GANO:** Geçme notu (varsayılan 60) ve AKTS kredilerine göre ağırlıklı genel ortalama, harf notu (`AA`–`FF`) ve 4.00 üzerinden GANO hesaplanır.
- **Kalıcı Odak Zamanlayıcısı:** Kronometre başlangıç zamanı `localStorage` üzerinde saklanır; sayfalar arasında gezinirken üst barda canlı rozet (`⏱️ SS:DD`) görünür ve sayfa yenilense bile süre kaybolmaz.

---

### 6. 💧 Su Takibi, 🏋️‍♂️/🧘‍♀️ Yaşa & Cinsiyete Özel Egzersiz ve 🌳 Dinamik Bahçe
- **Yaş ve Cinsiyete Göre Haftalık Egzersiz Programı:**
  - Onboarding'de girilen yaş grubu (`10–17`, `18–24`, `25–34`, `35–49`, `50+`) ve cinsiyete göre haftalık egzersiz planı, haftalık dakika hedefi (`140–180 dk`) ve egzersiz ikonları (`🏋️‍♂️/🧘‍♀️`, `🚶‍♂️/🚶‍♀️`, `🏊‍♂️/🏊‍♀️`, `🏃‍♂️/💃`) otomatik uyarlanır.
  - Egzersiz sayfasındaki yaş grubu çipleriyle istenen yaş grubunun haftalık antrenman programı tek dokunuşla yüklenebilir ve gün gün özelleştirilebilir.
- **Su Takibi & Bahçe Damlaları:** Günlük su hedefi, hızlı `+100 / +200 / +300 / +500 ml` butonları; içilen her `250 ml` su bahçe için `1 su damlası` kazandırır.
- **Kişiye Uygun Egzersiz Programı:** Yaş grubu ve cinsiyet profiline göre haftalık plan ile dengeli, kuvvet/kardiyo ve nazik hareket şablonları uyarlanır; kullanıcı kendi planını düzenlediğinde bu plan korunur.
- **Yaşayan Bahçe:** Görevlerden kazanılan XP ve su damlalarıyla Tohum'dan Çiçek Açmış Ağaç'a kadar 6 büyüme aşaması; günün saatine göre (Sabah, Öğle, Gün Batımı, Gece) otomatik değişen gökyüzü ve açılıp gizlenebilen bahçe öğeleri.

---

### 7. 📱 Mobil Uyumluluk (iPhone 11 – iPhone 18 Pro Max), Temalar & PWA Güncelleme Mimarisi
- **iOS & Mobil Ergonomi:** iPhone 11 (`375×812`) ile iPhone 18 Pro Max (`440×956`) arasındaki tüm ekran boyutlarında yatay taşma (`horizontal overflow`) olmadan çalışır; alt menüdeki `⋯ Menü` çekmecesi tüm bölümlere etiketli ve geniş dokunma alanlı (`≥44px`) erişim sunar, `16px` input font boyutuyla iOS Safari otomatik yakınlaştırmasını engeller.
- **Kompakt Ana Sayfa & Hızlı İşlemler:** Üstte `⚡ Hızlı İşlemler` şeridi (`+200 ml Su`, `+ Öğün`, `+ Egzersiz`, `🧴 Cilt Bakımı`, `⏱ Odak`), temel günlük takip kartları ve katlanabilir ikincil özet alanıyla günlük kullanım sadeleştirilmiştir.
- **5 Tema Paleti & 🌙 Yumuşak Gece Modu:** Ayarlar'dan `🌷 Klasik Soft`, `🌸 Gül & Lavanta`, `🌿 Adaçayı & Orman`, `🌊 Okyanus & Dingin` veya `☀️ Sıcak Toprak` paletleri seçilebilir ve üst bardan tek dokunuşla Gece/Gündüz moduna geçilebilir.
- **Anında PWA Güncellemesi:** `sw.js` ağ öncelikli (`network-first`, `cache: 'no-store'`) stratejiyle çalışır. Yeni bir sürüm yayınlandığında eski önbellekleri temizler ve **Ayarlar > Uygulamayı Şimdi Güncelle** butonuyla tek dokunuşla son sürüme geçiş sağlar.

### 8. 🌿 Temalar & kişisel ana sayfa
- **İki görünüm:** Ayarlar > Temalar bölümünden orijinal pembe/pastel **Bloom Klasik** ve krem, bej, adaçayı, taupe ve lavanta tonlu **Soft Living** arasında istenildiği zaman geçiş yapılır. İlk kullanımda Bloom Klasik seçilidir; tercih cihazda ayrı saklanır ve kullanıcı verisini/yedek biçimini değiştirmez. Soft Living'de DM Serif Display başlıkları ve Manrope arayüz metinleri kullanılır; çevrimdışında sistem yazı tiplerine dönülür.
- **Kişisel karşılama:** Onboarding'de kaydedilen isim ana sayfada ve karşılama ekranında kullanılır.
- **Düzenlenebilir dashboard:** Ana sayfadaki su, hedef, rutin, cilt bakımı, beslenme, ders çalışma, hareket, My Journey ve günlük okuma kartları gösterilip gizlenebilir. Seçim cihazda ayrı bir arayüz tercihi olarak saklanır; mevcut uygulama verilerine veya yedekleme biçimine dokunmaz. Günlük ilerleme ve görevler daima görünür kalır.
- **My Journey:** Bahçe büyümesini, XP seviyesini ve o hafta adım atılan günleri tek bir yaşam yolculuğu özetinde birleştirir.
- **Erişilebilir navigasyon:** Masaüstü yan menüsü ve mobil alt navigasyon gerçek klavye erişimli düğmeler ve aktif sayfa durumu kullanır.

---

## 🚀 GitHub Pages ile Yayınlama

`.github/workflows/pages.yml` workflow'u `main` dalına her push yapıldığında uygulamayı GitHub Pages'e yayınlar. İlk yayınlamada repository ayarlarında **Settings > Pages > Build and deployment > Source** bölümünü **GitHub Actions** olarak seçin. İsterseniz workflow'u **Actions** sekmesinden `workflow_dispatch` ile de elle çalıştırabilirsiniz.

Yayınlanan sayfa `index.html` olarak sunulur; PWA'nın mevcut `index5.html` başlangıç adresi de korunur. Service worker (`sw.js`) ve `manifest.webmanifest` aynı dizinde yayınlandığından Pages alt yolunda da sorunsuz çalışır.

### Sesli giriş ve okuma

**Ayarlar → Ses** bölümünden STT tanıma dilini, seslendirme dilini ve okuma hızını kaydedebilir, iki modeli ve çalışma zamanı dosyalarını çevrimdışı kullanım için indirebilirsiniz. İndirme ilerlemesi bu bölümde görünür; dosyalar sürümler arası korunan PWA önbelleğinde saklanır (tarayıcı depolama alanı temizlenirse tekrar indirmek gerekir). Günlük formunda veya dersin genel sekmesindeki not alanında hedefi seçip **Dinlemeyi başlat** ve **Dinlemeyi bitir** düğmelerini kullanın. Metin eklenebilir ya da alanın üzerine yazılabilir; günlük kaydedilmeden önce düzenlenir, ders notları mevcut davranışla otomatik kaydedilir. Alan kayıt sırasında değiştirilirse ses sonucu üzerine yazılmaz. Seçili alan **Seçili alanı oku** ile seslendirilir; oynatma kontrolü not alanının yanındadır.

`cipetpet` 0.2.0, Duyu-small ile kayıt tamamlandıktan sonra sonuç üretir; canlı ara transkript sunmaz. Antalia mevcut modelde yalnızca Türkçe okur; dil tercihi gelecekteki model seçenekleri için saklanır. Duyu Türkçe ve İngilizceyi tanır. Ses verisi uygulamanın sunucusuna gönderilmez; modeller cihazda çalışır. HTTPS/localhost, mikrofon izni, Web Audio ve Web Worker gerekir. Android WebView mikrofon izni bu depoda yapılandırılmadığından sesli giriş orada desteklenmeyebilir. İzin verilmezse veya destek yoksa normal metin girişi çalışır.

Pages yayını `npm ci` ve `cipetpet pull` ile aynı kökte yaklaşık 77 MiB model/ONNX dosyasını oluşturur. Yerel statik sunum için Node 20+ ile:

```sh
npm ci --ignore-scripts
npx --no-install cipetpet pull --dir cipetpet
cp node_modules/cipetpet/dist/browser/cipetpet.min.js node_modules/cipetpet/dist/browser/worker.js cipetpet/
python3 -m http.server 8000
```

`http://localhost:8000/index5.html` adresini açın. Modeller ilk kullanımda indirilebilir veya Ayarlar'daki indirme düğmesiyle önceden önbelleğe alınabilir. Modeller ve çalışma zamanı büyük olduğundan indirme, bellek ve depolama gereksinimleri cihazlara göre değişir; GitHub Pages çapraz-kaynak yalıtımı sağlamadığında ONNX tek iş parçacığında çalışır.

`npm run test:voice` ses adaptörü ve metin aktarımını sınar. Tarayıcıda ayrıca izin reddi, boş kayıt, iptal, sayfadan ayrılma, alan değiştirme, okuma/durdurma ve ilk indirme sonrası çevrimdışı kullanım denenmelidir.
