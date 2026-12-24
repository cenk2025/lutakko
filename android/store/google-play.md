# Lutakko – Google Play Console

Formlara girilecek hazır cevaplar. Hesap: Voon IQ Oy, şirket hesabı.

## Sıra

1. Terminalde bir kez `android/create-upload-key.sh` çalıştır. Oluşan `upload.jks` ve `keystore.properties`
   dosyalarını güvenli bir yere yedekle. Kimseye gönderme, sohbete yazma.
2. `.aab` dosyasını üret (`android/README.md`).
3. Play Console → **Create app**: ad `Lutakko – Jyväskylän satama`, dil Finnish (fi-FI), App, Free.
4. **Internal testing** → yeni sürüm → `.aab` dosyasını yükle. **Play App Signing** açık kalsın.
5. Test e-postalarını ekle, linki gerçek bir Android telefonda aç ve dene.
6. Aşağıdaki formları doldur, sonra **Production** için incelemeye gönder.

## Mağaza sayfası

| Alan | Finnish (varsayılan) | English (en-GB) |
|---|---|---|
| App name (≤30) | `Lutakko – Jyväskylän satama` | `Lutakko: Jyväskylä Harbour` |
| Short description (≤80) | `Jyväskylän sataman tapahtumat, ravintolat, saunat ja kartta yhdessä.` | `Events, restaurants, saunas and a map of Jyväskylä harbour in one app.` |
| App icon | `icon-512.png` | aynı |
| Feature graphic | `feature-fi.jpg` | `feature-en.jpg` |
| Phone screenshots | `screenshots/fi/01–06.jpg` | `screenshots/en/01–06.jpg` |

- **App category:** Travel & Local
- **Email:** `info@lutakko.info` · **Website:** `https://lutakko.info/`
- **Privacy policy:** `https://lutakko.info/tietosuoja/`

### Full description, Finnish

```text
Lutakko on Jyväskylän satama ja tapahtumakortteli Jyväsjärven rannalla. Sovelluksesta löydät tapahtumat, ravintolat, saunat ja majoituksen.

TAPAHTUMAT
Katso, mitä Lutakossa tapahtuu seuraavaksi: päivät, paikat ja julkistetut esiintyjät. Lisää tapahtuma kalenteriin yhdellä painalluksella.

RAVINTOLAT JA SAUNAT
Ravintolalaivat, saunaravintola, konttiravintola ja kahvila samassa satamassa.

KARTTA
Kaikki paikat kartalla. Avaa kävelyreitti karttasovelluksessa.

MAJOITUS
Lähimmät hotellit ja suuntaa antavat hinnat tapahtumavieraalle.

TALLENNETUT
Merkitse suosikit sydämellä. Ne pysyvät vain puhelimessasi.

Sovellus toimii suomeksi ja englanniksi, karttaa lukuun ottamatta myös ilman verkkoyhteyttä. Siinä ei ole käyttäjätiliä, mainoksia eikä seurantaa.

Liput ja varaukset hoitaa aina tapahtuman järjestäjä tai ravintola omalla sivustollaan. Tarkista ajat ja hinnat järjestäjältä ennen lähtöä.

Sovelluksen on tehnyt Voon IQ Oy Jyväskylässä.
```

### Full description, English

```text
Lutakko is the harbour and event district of Jyväskylä, Finland, on the shore of Lake Jyväsjärvi. The app brings together its events, restaurants, saunas and places to stay.

EVENTS
See what is coming up next: dates, venues and announced artists. Add an event to your calendar with one tap.

RESTAURANTS AND SAUNAS
Restaurant ships, a sauna restaurant, a container restaurant and a café in the same harbour.

MAP
Every place on the map. Open walking directions in your maps app.

WHERE TO STAY
The nearest hotels and typical prices for event visitors.

SAVED
Mark your favourites with the heart. They stay on your phone only.

The app works in Finnish and English, and everything except the map also works without a connection. It has no accounts, ads or tracking.

Tickets and bookings are always handled by the event organiser or restaurant on their own website. Please check times and prices with the organiser before you go.

Made by Voon IQ Oy in Jyväskylä, Finland.
```

## App content

| Form | Cevap |
|---|---|
| App access | All functionality is available without special access (giriş yok) |
| Ads | No, my app does not contain ads |
| Content rating | Kategori: All other app types. Alkolden söz ediliyor (bira festivali, restoranlar): Yes. Şiddet, cinsellik, kumar, küfür, kullanıcı içeriği, satın alma, konum paylaşımı: No |
| Target audience | 18 and over (bira festivali K-18; çocuklara yönelik değil) |
| Data safety | Kullanıcı verisi toplanıyor veya paylaşılıyor mu: **No** |
| Government / Financial / Health app | No |
| Advertising ID | No |

**Data safety dayanağı:** hesap, analitik ve reklam yok. Kaydedilen yerler ve dil yalnızca telefonda, Google
yedeğine de gitmez. Uygulama lutakko.info'dan içerik, OpenFreeMap'ten harita indirir; ikisi de yalnızca her
internet isteğinde görülen IP adresini görür. Sponsor, rezervasyon veya analitik eklenirse bu cevap **değişir**.
