# Mobil uygulama rehberi: fikirden App Store'a

VoonGo ve BikeBack'i Apple'a gönderirken yapılanlardan çıkarıldı ve Apple'ın Aralık 2026 kurallarıyla karşılaştırıldı.
Her yeni uygulamada baştan sona kullan. Lutakko'nun durumu [en altta](#lutakko-denetimi-19122026).

**Kim:** 🧑 sen (hesap, şifre, para ve hukuki beyan gerektirir) · 🤖 Claude

## 1. Hesap ve şirket (bir kez)

- [ ] 🧑 Apple Developer Program, **şirket** hesabı (Organization). D-U-N-S numarası ister, yılda 99 $, uygulama sayısı sınırsız. Üyelik biterse uygulamalar mağazadan kalkar.
- [ ] 🧑 App Store Connect → **Business**: sözleşmeler ve **AB satıcı (trader) bilgisi**. Telefon ve e-posta doğrulanır, belge yüklenir. Adres, telefon ve e-posta mağazada **herkese görünür**. Doğrulanmamışsa uygulama AB'de yayınlanmaz, o yüzden ilk bunu yap.
- [ ] 🤖 Şirketin resmi adı, Y-tunnus, adresi ve destek e-postası tek bir dosyada dursun.

## 2. Proje temeli

- [ ] 🤖 Bundle ID `fi.voon.<uygulama>`. Yayından sonra **değişmez**.
- [ ] 🤖 Sürüm `1.0.0`. Her yüklemede build numarası artar, Apple aynı numarayı ikinci kez kabul etmez.
- [ ] 🤖 Güncel SDK (şu an en az Xcode 26 / iOS 26 SDK).
- [ ] 🤖 Proje Mac'in iç diskinde. exFAT harici disk imzalamayı bozar.
- [ ] 🤖 iPhone mu, iPad de mi? iPad desteği sonradan **kaldırılamaz** ve ayrı düzen ile ekran görüntüsü ister.
- [ ] 🤖 İkon 1024 × 1024, saydamlık yok; açık, koyu ve tinted sürüm. 🧑 Logonun kullanım hakkı sende olmalı.
- [ ] 🤖 Açılış ekranı, açık ve koyu tema.
- [ ] 🤖 Gizli anahtar uygulamanın içinde **yok**. Yalnızca herkese açık anahtar, o da RLS ile.

## 3. Apple'ın uygulama içinde aradıkları

Her uygulama:

- [ ] 🤖 **Gizlilik politikası bağlantısı** uygulamanın içinde, kolay bulunur yerde (5.1.1).
- [ ] 🤖 Destek ve iletişim bağlantısı, sürüm numarası.
- [ ] 🤖 Web sitesinin kopyası değil, gerçek uygulama: harita, kayıt, çevrimdışı çalışma gibi (4.2).
- [ ] 🤖 Boş ekran, "yakında", deneme metni ve bozuk bağlantı yok (2.1).
- [ ] 🤖 İzinler yalnızca gerektiğinde istenir ve nedeni fi/en yazılır.
- [ ] 🤖 `PrivacyInfo.xcprivacy`: toplanan veri, takip ve "required reason" API'leri.
- [ ] 🤖 `ITSAppUsesNonExemptEncryption = false` (yalnızca HTTPS kullanılıyorsa).

Yalnızca varsa:

- [ ] 🤖 **Hesap:** uygulama içinden silme, "şifremi unuttum", Google Play için ayrıca web'de silme sayfası. Onay e-postası için 🧑 kendi SMTP'n; Supabase'in varsayılanı yalnızca ekibe gönderir.
- [ ] 🤖 **Kullanıcı içeriği:** kurallar, filtre, şikâyet, engelleme, iletişim (1.2). Özel mesajlarda da. 🧑 Şikâyetlere her gün bakılır.
- [ ] 🤖 **Yapay zekâ:** ilk gönderimden önce şirketin adı ve giden veri gösterilip izin istenir; izin geri alınabilir; cevap şikâyet edilebilir (5.1.2).
- [ ] 🤖 **Resmî konular:** "devlet ya da polis hizmeti değildir" ifadesi ve resmî kaynaklara bağlantı.
- [ ] 🤖 **Dijital satış:** Apple'ın uygulama içi satın alması.

## 4. Web sayfaları

- [ ] 🤖 `/tietosuoja`: fi + en. **Koda bakılarak** yazılır. Mobil uygulama, işleyen şirketler, saklama süresi ve haklar bulunur.
- [ ] 🤖 `/tuki`: gerçek iletişim bilgisi ve sık sorulanlar.
- [ ] 🤖 `/poista-tili`: hesap varsa.
- [ ] 🤖 Sayfalar **yayında** 200 döndürür, menü ve sitemap'te bulunur.
- [ ] 🧑 Destek e-postasına gerçekten cevap verilir.

## 5. Test

- [ ] 🤖 Birim testleri, Release derlemesi, en eski ve en yeni iOS.
- [ ] 🤖 Küçük ve büyük iPhone, yatay, koyu tema. iPad: yalnızca iPhone uygulaması da iPad'de açılabilmeli, Apple orada deneyebilir.
- [ ] 🤖 En büyük yazı boyutu, VoiceOver adları, 44 pt dokunma alanı, 4,5:1 kontrast. Arapça/Farsça varsa sağdan sola düzen.
- [ ] 🤖 **Her dış bağlantı tek tek açılır**, ikinci bir giriş isteyen sayfaya gönderilmez.
- [ ] 🤖 İnternetsiz açılış.
- [ ] 🧑 **Gerçek iPhone'da TestFlight.** Simülatör ve tarayıcı yetmez.

## 6. Mağaza sayfası

- [ ] 🤖 Ad ≤30, alt başlık ≤30, anahtar kelimeler ≤100 **bayt**, tanıtım ≤170, açıklama ≤4000. Anahtar kelimelerde marka adı olmaz. Fince ana dil, English (U.S.) ek dil.
- [ ] 🤖 Ekran görüntüleri: uygulamanın kendisi, kurgusal kişiler, saydamlık yok, dil başına 1–10 adet.

| Ekran | Ölçü (px) | Durum |
|---|---|---|
| iPhone medium (6,1"/6,3") | 1206 × 2622 veya 1179 × 2556 | **zorunlu** |
| iPhone large (6,9") | 1320 × 2868 | önerilir |
| iPhone Duo | dış 1398 × 2034, iç 2007 × 2853 | **Nisan 2027'den itibaren** iOS 27.1+ SDK ile zorunlu |
| iPad 13" | 2064 × 2752 | iPad destekleniyorsa |

- [ ] 🤖 Kategori, copyright, destek, gizlilik ve tanıtım adresleri.
- [ ] 🤖 Hazır cevaplar `store/app-store.md` içinde: gizlilik etiketleri, yaş sınırı, inceleme notu (İngilizce).

## 7. Gönderim

1. [ ] 🧑 App Store Connect → Apps → **+ → New App**. Kaydı **önce elle** aç; yükleme aracı açarsa ana dil İngilizce olur.
2. [ ] 🤖🧑 Build al ve yükle. Şifre ve kod yalnızca Apple'ın penceresine ya da terminale yazılır, sohbete asla.
   - Expo: `eas build --profile production --platform ios`, sonra `eas submit --platform ios --latest`
   - Xcode: [aşağıda](#lutakkoyu-yükleme)
   - Build'i her zaman düzeltme `main`'e girdikten **sonra** al.
   - App Store Connect API anahtarı istenirse `APP_MANAGER` yetkisi yeter.
   - Dağıtım sertifikası ekipte ortaktır: varsa yeniden kullan, iptal etme.
3. [ ] 🧑 İşlenmesini bekle (5–15 dakika), TestFlight'tan kur ve dene. Hata varsa düzelt, yeni build al.
4. [ ] 🧑 App Information, App Privacy, Pricing and Availability, yaş sınırı, sürüm sayfası. Her sayfada **Save**.
5. [ ] 🧑 Giriş gerekiyorsa içi dolu bir inceleme hesabı. Şifresi başka yerde kullanılmaz, onaya kadar silinmez.
6. [ ] 🧑 Doğru **build numarasını** seç, **Manually release this version**'ı işaretle.
7. [ ] 🧑 Sayfaları birlikte kontrol ettikten sonra **Add for Review → Submit**.

## 8. Yayından sonra

- [ ] 🧑 Ret gelirse metni aynen Claude'a ver, düzeltip Resolution Center'dan cevapla.
- [ ] 🧑 Onaydan sonra **Release**. Yorumlar, e-postalar ve Xcode → Organizer → Crashes izlenir.
- [ ] 🤖 Her güncellemede: build ve sürüm artar, "What's New" yazılır, bağlantılar yeniden denenir, gizlilik cevapları kodla karşılaştırılır.
- [ ] 🧑 Üyelik ve trader bilgisi her yıl kontrol edilir.

## VoonGo ve BikeBack'ten dersler

| Ne oldu | Kural |
|---|---|
| Gerçek telefonda 5 bozuk bağlantı çıktı, yeni build gerekti | Bütün bağlantıları yüklemeden önce dene |
| Menü, ayrı hesap isteyen başka siteye gidiyordu, üçüncü build gerekti | Uygulamadan ikinci girişe gönderme |
| İki ekran iPhone'da çöküyordu, tarayıcıda görünmemişti | Gerçek iOS'ta dene |
| Gizlilik metni taslağı kodla uyuşmuyordu | Metni koddan yaz |
| 6,9" görüntüler zorunlu alana girmedi | 1206 × 2622 setini hazırla |
| Sürüm 0.1.0 kalmıştı | Build'den önce 1.0.0 yap |
| Gizlilik sayfası mobil uygulamadan söz etmiyordu | Uygulama bölümü ekle |

---

## Lutakko denetimi (19.12.2026)

| Konu | Durum | Not |
|---|---|---|
| Apple Developer üyeliği | ✅ | Voon IQ Oy, VoonGo ile aynı ekip. Projede ayarlı |
| Bundle ID, sürüm, SDK | ✅ düzeltildi | `fi.voon.lutakko`, 1.0 → **1.0.0 (1)**, iOS 27.3 SDK |
| İkon | ✅ düzeltildi | Tinted sürüm eklendi |
| Gizlilik politikası | ✅ eklendi | Site `/tietosuoja/` + uygulamada Lisää. Önceden 404'tü |
| Destek sayfası | ✅ eklendi | Site `/tuki/` + uygulamada Lisää, sürüm numarasıyla |
| Privacy manifest, şifreleme beyanı | ✅ | Takip ve veri toplama yok |
| İzinler | ✅ | Hiç istemiyor |
| Hesap, kullanıcı içeriği, yapay zekâ, satış | ✅ yok | Rezervasyon, bilet ve reklam kapalı |
| Dış bağlantılar | ✅ | 30 adresin hepsi açıldı |
| En büyük yazı boyutu | ✅ düzeltildi | Yer satırları bölünüyor, kart metni kesiliyordu |
| Yatay ekran | ✅ düzeltildi | Ana sayfa başlığı ekran dışında kalıyordu |
| iOS 27 | ✅ düzeltildi | Arama alanı gizliydi, fotoğraf üstündeki simgeler zor görünüyordu |
| iPad'de iPhone görünümü | ✅ | Bütün sekmeler açıldı |
| Mağaza metinleri ve cevaplar | ✅ eklendi | [store/app-store.md](store/app-store.md) |
| Ekran görüntüleri | ✅ eklendi | fi + en, iki ölçü, 24 adet. `ios/screenshots.sh` |
| iPhone Duo | ⏳ Nisan 2027 | Duo için iOS 27.1+ simülatörü gerekiyor, bu Mac'te yok. Düzen ve görüntüler denenmedi |
| VoiceOver ile kullanım | ⏳ | Apple'ın otomatik denetimi yapıldı, sesle gezilmedi |
| **Logo hakkı** | 🧑 açık | "L" şeklinin kaynağı doğrulanmadı. Ret ya da telif sorunu çıkarabilir |
| **"Virallinen" ifadesi** | 🧑 açık | Site kendini limanın *resmî* sitesi olarak tanıtıyor. Yetkin yoksa değiştirilmeli. Mağaza metninde bu iddia yok |
| **Sitedeki uutiskirje formu** | 🧑 açık | "Tilauksesi on rekisteröity" diyor ama adresi kaydetmiyor. Uygulamada yok, sitede düzeltilmeli |
| **Gerçek iPhone testi** | 🧑 açık | TestFlight ile |
| **App Store Connect kaydı ve formlar** | 🧑 açık | Cevaplar hazır |
| **Trader durumu** | 🧑 kontrol et | VoonGo için girildiyse Lutakko'da da geçerli mi bak |

## Lutakko'yu yükleme

Lutakko Expo değil, Xcode projesi. `eas` komutları burada **çalışmaz**.

1. Bu değişiklikler `main`'de ve `lutakko.info/tietosuoja/` açılıyor olmalı. `ios/sync-content.sh` ile içeriği tazele.
2. Xcode → **Settings → Accounts** → + ile Apple Developer hesabını ekle. Ekip listesinde **Voon IQ Oy** görünmeli.
3. [developer.apple.com → Identifiers](https://developer.apple.com/account/resources/identifiers/list) → + → App IDs → App → `fi.voon.lutakko`. Ek yetenek seçme.
4. App Store Connect'te kaydı aç ([değerler](store/app-store.md)).
5. `ios/Lutakko.xcodeproj` dosyasını aç. Üstte şema **Lutakko**, cihaz **Any iOS Device**.
6. **Product → Archive**. Sertifikayı Xcode kendisi oluşturur.
7. Açılan Organizer'da **Distribute App → App Store Connect**. Bu yalnızca TestFlight'a yükler, yayınlamaz.
8. TestFlight'ta dene:
   - [ ] Beş sekme, açık ve koyu tema, iki dil
   - [ ] Kalenteriin ekleme, yol tarifi, telefon ve web bağlantıları
   - [ ] Kalple kaydet, uygulamayı kapatıp aç
   - [ ] Uçak modunda açılış
   - [ ] Lisää → Tuki ve Tietosuojaseloste
   - [ ] Ana ekranda ikon: açık, koyu, tinted
9. Formları doldur, build'i seç, incelemeye gönder.

Sonraki yüklemelerde build numarası artmalı: hedef → **General → Build**.
