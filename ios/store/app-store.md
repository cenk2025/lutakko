# Lutakko – App Store Connect

Formlara girilecek hazır cevaplar. Adımların sırası: [MOBIL-UYGULAMA-REHBERI.md](../MOBIL-UYGULAMA-REHBERI.md).

## Yeni uygulama kaydı (Apps → + → New App)

| Alan | Değer |
|---|---|
| Platforms | iOS |
| Name | `Lutakko – Jyväskylän satama` |
| Primary Language | Finnish |
| Bundle ID | `fi.voon.lutakko` |
| SKU | `lutakko-ios` |
| User Access | Full Access |

## Ad ve adresler

| Alan | Finnish | English (U.S.) |
|---|---|---|
| Name (≤30) | `Lutakko – Jyväskylän satama` | `Lutakko: Jyväskylä Harbour` |
| Subtitle (≤30) | `Tapahtumat, ruoka ja saunat` | `Events, food and saunas` |
| Privacy Policy URL | `https://lutakko.info/tietosuoja/` | `https://lutakko.info/tietosuoja/#en` |
| Support URL | `https://lutakko.info/tuki/` | `https://lutakko.info/tuki/#en` |
| Marketing URL | `https://lutakko.info/` | `https://lutakko.info/` |

- **Category:** Travel, ikinci: Food & Drink
- **Copyright:** `2026 Voon IQ Oy`
- **Version:** `1.0.0` (build ile aynı)
- **Price:** ücretsiz. **Release:** Manually release this version

## Keywords (≤100 bayt, ä ve ö iki bayt sayılır)

Marka ve etkinlik adı yazma, Apple bunu reddedebilir (2.3.7).

Finnish:

```text
tapahtuma,festivaali,opas,ravintola,sauna,hotelli,keikka,kartta,ralli,olut,konsertti,matkailu
```

English:

```text
finland,festival,restaurant,sauna,hotel,concert,travel,guide,map,lake,rally,marina,visit,beer
```

## Promotional Text (≤170)

Finnish:

```text
Kesän 2027 tapahtumat, sataman ravintolat ja saunat yhdessä sovelluksessa. Lisää tapahtuma kalenteriin ja katso reitti kartalta.
```

English:

```text
Summer 2027 events, harbour restaurants and saunas in one app. Add an event to your calendar and find your way on the map.
```

## Description (≤4000)

Finnish:

```text
Lutakko on Jyväskylän satama ja tapahtumakortteli Jyväsjärven rannalla. Sovelluksesta löydät tapahtumat, ravintolat, saunat ja majoituksen.

TAPAHTUMAT
Katso, mitä Lutakossa tapahtuu seuraavaksi: päivät, paikat ja julkistetut esiintyjät. Lisää tapahtuma kalenteriin yhdellä painalluksella.

RAVINTOLAT JA SAUNAT
Ravintolalaivat, saunaravintola, konttiravintola ja kahvila samassa satamassa.

KARTTA
Kaikki paikat kartalla. Avaa kävelyreitti Apple Kartoissa.

MAJOITUS
Lähimmät hotellit ja suuntaa antavat hinnat tapahtumavieraalle.

TALLENNETUT
Merkitse suosikit sydämellä. Ne pysyvät vain puhelimessasi.

Sovellus toimii suomeksi ja englanniksi, myös ilman verkkoyhteyttä. Siinä ei ole käyttäjätiliä, mainoksia eikä seurantaa.

Liput ja varaukset hoitaa aina tapahtuman järjestäjä tai ravintola omalla sivustollaan. Tarkista ajat ja hinnat järjestäjältä ennen lähtöä.

Sovelluksen on tehnyt Voon IQ Oy Jyväskylässä.
```

English:

```text
Lutakko is the harbour and event district of Jyväskylä, Finland, on the shore of Lake Jyväsjärvi. The app brings together its events, restaurants, saunas and places to stay.

EVENTS
See what is coming up next: dates, venues and announced artists. Add an event to your calendar with one tap.

RESTAURANTS AND SAUNAS
Restaurant ships, a sauna restaurant, a container restaurant and a café in the same harbour.

MAP
Every place on the map. Open walking directions in Apple Maps.

WHERE TO STAY
The nearest hotels and typical prices for event visitors.

SAVED
Mark your favourites with the heart. They stay on your phone only.

The app works in Finnish and English, also without a connection. It has no accounts, ads or tracking.

Tickets and bookings are always handled by the event organiser or restaurant on their own website. Please check times and prices with the organiser before you go.

Made by Voon IQ Oy in Jyväskylä, Finland.
```

## Ekran görüntüleri

`ios/screenshots.sh` üretir. Önce Finnish, sonra English sayfasına, numara sırasıyla yükle.

| Klasör | Ölçü | App Store Connect alanı |
|---|---|---|
| `screenshots/<dil>/iphone-6.3` | 1206 × 2622 | iPhone, medium display (**zorunlu**) |
| `screenshots/<dil>/iphone-6.9` | 1320 × 2868 | iPhone, large display |

Sıra: ana sayfa, etkinlikler, SuomiPop, yerler, Sataman Viilu, harita. Görünen her şey uygulamanın kendisi; kişisel veri yok.

## App Privacy

**Data Not Collected.** "Do you or your third-party partners collect data from this app?" → **No**.

Dayanak: hesap, analitik, reklam ve üçüncü taraf paket yok. Favoriler ve dil yalnızca telefonda. Uygulama sadece
lutakko.info'dan içerik indirir. `Commerce/Features.swift` içindeki bir özellik açılırsa bu cevap **değişir**.

## Age Rating

| Soru | Cevap |
|---|---|
| Alcohol, Tobacco, or Drug Use or References | **Infrequent** (bira festivali ve restoranlar anlatılıyor) |
| Unrestricted Web Access | No (bağlantılar Safari'de açılır) |
| User-Generated Content, Messaging, Advertising | No |
| Gambling, Contests, Loot Boxes | No |
| Şiddet, cinsellik, korku, küfür, sağlık | None |

Yaş sınırını Apple cevaplardan hesaplar.

## Diğer sorular

- **Content Rights** (üçüncü taraf içeriği): **Yes**, gerekli haklar var. Yer ve etkinlik adları ile bilgileri gösteriliyor;
  fotoğraflar Cenk Yakinlar'a ait.
- **Export Compliance:** sorulmaz, `ITSAppUsesNonExemptEncryption = false` build'in içinde.
- **EU trader status:** trader, Voon IQ Oy.

## App Review Information

- **Sign-in required:** hayır
- **Contact:** ad, telefon (+358 ile) ve e-postayı formda kendin yaz
- **Notes:**

```text
Lutakko is a guide to the Lutakko harbour district in Jyväskylä, Finland. No account is needed, and every feature is available right after launch.

It is a native SwiftUI app, not a wrapped website: it works offline with bundled content and adds a native map of the venues, saved places, search, and adding events to the calendar through the system event sheet.

How to try it:
- Events tab > open an event > "Lisää kalenteriin" (Add to calendar)
- Map tab > tap a pin > open the place
- More tab > language switch (Suomi / English), support and privacy policy

The app sells nothing. It has no ads, analytics, tracking or user-generated content, and it asks for no permissions. Tickets, bookings and hotels open on the organiser's own website in Safari. Event and place names are used only to describe what happens in the area. The photos are our own.
```
