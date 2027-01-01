# sviapp.com (GitHub Pages)

Svi App Developer'ın sitesi. Alan adı: sviapp.com (CNAME). Ana sayfa `index.html`, her uygulamanın klasörü kendi destek/gizlilik sayfalarını tutar.

## Son işlemler
- 2027-01-02: `bilsem-yolu/deneme/BilsemYolu.apk` 2.1 (kod 3) ile değiştirildi (aynı yol): 2.0 telefonda (Xiaomi) kurulmuyordu; targetSdk 23→34, android:exported, resources.arsc sıkıştırmasız.
- 2027-01-02: `bilsem-yolu/deneme/BilsemYolu.apk` eklendi (sviapp.com/bilsem-yolu/deneme/BilsemYolu.apk): Bilsem Yolu'nun telefona doğrudan inen deneme APK'sı (2.0, kod 2; 1200 yeni BİLSEM düzeyi soru, sesli; kullanıcı onayıyla). Kaynak: proje klasörü bilsem-yolu (android/build.sh). Yeni sürümde aynı yola yazılır; mağazaya gönderilmedi.
- 2027-01-01: `hatim/indir/HatimKardesim.apk` (1.1.17, derleme 175, dal claude/cevrimici-1229) ve `hafiz-kardesim/deneme/HafizKardesim.apk` (1.0.7, derleme 90, aynı dal) yöneticiye günlük çevrimiçi sayısı eklenmiş deneme sürümleriyle değiştirildi (aynı yollar; mağazaya gönderilmedi).
- 2026-12-31: `kung-fu-soccer/gizlilik.html` eklendi (sviapp.com/kung-fu-soccer/gizlilik.html): Kung-fu Soccer'ın Google Play gizlilik politikası. Oyun veri toplamıyor, reklam ve ağ bağlantısı yok (0.10.0); bunlar eklenirse sayfa güncellenmeli.
- 2026-12-31: `ultimate-street-racing/gizlilik.html` güncellendi: oyun artık Google AdMob ile yarış sonu geçiş reklamı gösteriyor (Play 16, 1.1.1); "Reklamlar" bölümü eklendi, Play veri güvenliği formuyla uyumlu.
- 2026-12-28: `istanbul-bogazi/gizlilik/` eklendi (sviapp.com/istanbul-bogazi/gizlilik/): İstanbul Boğazı'nın Google Play ve App Store gizlilik politikası. Kaynak: candy-word deposu, bogaz-kosku dalı, `kosk/docs/gizlilik.md`; oyunun Ayarlar > Gizlilik düğmesi buraya açılır.
- 2026-12-28: `hafiz-kardesim/deneme/HafizKardesim.apk` derleme 87 ile değiştirildi (aynı yol; bildirim sunucusu bağlı, Hafızlık Programı yenilikleri; mağazaya gönderilmedi).
- 2026-12-28: `hafiz-kardesim/deneme/HafizKardesim.apk` derleme 85 ile değiştirildi (aynı yol; bildirim ve menü düzenlemesi, mağazaya gönderilmedi).
- 2026-12-27: `ultimate-street-racing/gizlilik.html` eklendi (Google Play ve App Store için gizlilik sayfası).
- 2026-12-27: `hatim/indir/HatimKardesim.apk` (1.1.17, derleme 173) ve `hafiz-kardesim/deneme/HafizKardesim.apk` (1.0.6, derleme 84) puanlama penceresi eklenmiş deneme sürümleriyle değiştirildi (aynı yollar).
- 2026-12-25: `istanbul-bogazi/panel/` eklendi (sviapp.com/istanbul-bogazi/panel/): İstanbul Boğazı oyununun yönetici paneli (oyuncu, bölük, sıklık, şikâyet; yalnız okur). Veri Firebase `oyun-kutusu-953d6`; erişimi oyunun `kosk/firestore.rules` dosyasındaki admin() korur (candy-word deposu, bogaz-kosku dalı). Ana sayfadan bağlantı verilmez, noindex.
- 2026-12-24: `hafiz-kardesim/deneme/HafizKardesim.apk` eklendi (sviapp.com/hafiz-kardesim/deneme/HafizKardesim.apk): Hafız Kardeşim'in telefona doğrudan inen deneme APK'sı (derleme 83; kullanıcı onayıyla, GitHub linki giriş istediği için). Kaynak: gizli hafiz-kardesim deposunun apk dalı. Yeni sürümde aynı yola yazılır; deneme bitince kullanıcı isterse kaldırılır. `hafiz-kardesim/indir/` (reklam yönlendirmesi) ayrıdır, dokunulmadı.
- 2026-12-19: `hatim/indir/HatimKardesim.apk` eklendi (sviapp.com/hatim/indir/HatimKardesim.apk): Hatim Kardeşim'in telefona doğrudan inen deneme APK'sı (kullanıcı GitHub linki istemedi; Firebase Spark planı APK barındırmaya izin vermiyor). Kaynak: gizli hatim-kardesim deposunun apk dalı. Yeni sürümde aynı yola yazılır.
- 2026-12-15: `volley-clash/volley-clash.apk` eklendi (sviapp.com/volley-clash/volley-clash.apk): Volley Clash'in telefona doğrudan inen test APK'sı (64 bit Android). Kaynak: gizli volley-clash deposu, CI'nin apk dalı. Yeni sürümde aynı yola yazılır.
- 2026-12-14: Ana sayfada Hafız Kardeşim satırına Google Play bağlantısı eklendi (com.sviapp.hafiz_kardesim, üretimde yayında).
- 2026-12-14: `hafiz-kardesim/indir/` eklendi (sviapp.com/hafiz-kardesim/indir/): telefona göre Play Store (com.sviapp.hafiz_kardesim) veya App Store (id6836739399) sayfasına yönlendirir; masaüstünde iki buton gösterir. Meta reklamlarında tek link olarak kullanılıyor.
- 2026-12-09: Oyun Kutusu oda paylaşım bağlantısı (sviapp.com/oyun-kutusu/oda/KOD) 404 veriyordu: kök `404.html` bu yolu `oyun-kutusu/oda.html?kod=KOD` sayfasına yönlendiriyor (kod, kopyala düğmesi, katılma adımları).
- 2026-12-07: Gemini işçi düzeni kuruldu: `AGENTS.md`, `GEMINI.md`, `docs/ARCHITECTURE.md` eklendi. Claude mimar; işler `gemini-task` etiketli issue olarak (İngilizce) açılır, Gemini/Jules `gemini/` ile başlayan dalda PR açar, Claude inceler, kullanıcı birleştirir. Mimari değişince `docs/ARCHITECTURE.md` de güncellenir.
- 2026-12-06: `bulmaca-sayfasi/inceleme-videosu-hesap.mp4` eklendi (App Store için 2. kayıt: Apple ile giriş, e-posta hesap açma/giriş/silme).
- 2026-12-06: `bulmaca-sayfasi/hesap-silme.html` eklendi (e-posta girişi nedeniyle Play'in istediği hesap silme sayfası), destek sayfasından bağlandı.
- 2026-12-05: `bulmaca-sayfasi/inceleme-videosu.mp4` (App Store inceleme ekran kaydı) eklendi; `bulmaca-sayfasi/gizlilik.html`'e Apple ile giriş ve e-posta ile giriş (Firebase Authentication, hesap silme) bölümleri eklendi.
- 2026-12-05: Svi App Developer logosu siteye işlendi: ana sayfa başlığında logo, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `site.webmanifest`, `img/` altında `svi-logo.png` (şeffaf), `svi-logo-256.png`, `icon-192.png`, `icon-512.png`, `og-image-1200x630.png` (link önizlemesi). Küçük boyutlar (favicon, apple-touch) `</>` işareti çıkarılmış sade S sürümüdür.

- 2026-12-05: Play Console geliştirici adı "svi.app developer" → "Svi App Developer" olarak değiştirildi (Google incelemesinde). Geliştirici sayfası (Hesap ayrıntıları > Google Play geliştirici profili): ikon `img/play/play-gelistirici-ikonu-512.png`, kapak `img/play/play-kapak-4096x2304.jpg` (1 MB sınırı nedeniyle JPEG), web sitesi https://sviapp.com, öne çıkan uygulama Hatim Kardeşim, en-US promosyon metni eklendi.

## Bekleyen işler
- Logo: Instagram (sviapp.developer), Meta Business Suite, X profil görselleri (kullanıcı yapacak; `img/instagram-profil-1080.png`).
- Play geliştirici adı incelemesinin onaylandığını kontrol et.

## Çalışma kuralları
- Geliştirici adı her yerde tam olarak "Svi App Developer" yazılır.
- Uygulama klasörlerindeki sayfalar ve ikonlar uygulamaya aittir; geliştirici logosu onların yerine konmaz.
- Mevcut sayfa ve linkler silinmez; değişiklik ekleyerek yapılır.
