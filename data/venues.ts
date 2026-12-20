import type { Lang } from './content';
import type { FaqItem } from './faq';

export type VenueKind = 'venue' | 'event';

export interface VenueFact {
  fi: { label: string; value: string };
  en: { label: string; value: string };
}

export interface VenueCopy {
  hero: { eyebrow: string; title: string; subtitle: string };
  about: string;
  highlights: string[];
  /** Optional sales pitch copy for the "claim this listing" form. */
  pitch: string;
}

export interface VenueEntry {
  slug: string;
  kind: VenueKind;
  category: 'festivals-culture' | 'food-sauna' | 'marina-recreation' | 'business-majoitus';
  themeColor: string;
  themeRgb: [number, number, number];
  /** Optional hero image path under /public/ */
  image: string | null;
  url: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  facts: VenueFact[];
  /** Search-result title/description (Finnish). Falls back to the hero copy. */
  seo?: { title: string; description: string };
  /** Announced artists. Shown on the page and emitted as Event performers. */
  lineup?: string[];
  /** Show the accommodation section (data/accommodation.ts). */
  stay?: boolean;
  faq?: Record<Lang, FaqItem[]>;
  fi: VenueCopy;
  en: VenueCopy;
}

export const VENUES: VenueEntry[] = [
  /* ====================================================================== */
  /*  EVENTS                                                                */
  /* ====================================================================== */
  {
    slug: 'olutsatama',
    kind: 'event',
    category: 'festivals-culture',
    themeColor: '#fbbf24',
    themeRgb: [251, 191, 36],
    image: '/images/featured/festivals-culture/lutakonaukio-ilta.jpg',
    url: 'https://www.olutsatama.fi/',
    email: null,
    phone: null,
    address: 'Lutakonaukio, Jyväskylä',
    seo: {
      title: 'OlutSatama 2027 Jyväskylä: päivät, aukiolot ja liput',
      description:
        'OlutSatama 17.–19.6.2027 Lutakonaukiolla Jyväskylässä. Yli 200 panimoa, ruokaa ja ohjelmaa. Katso aukioloajat, ikäraja ja mistä liput ostetaan.',
    },
    facts: [
      { fi: { label: 'Päivämäärät', value: '17.–19.6.2027' }, en: { label: 'Dates', value: '17–19 Jun 2027' } },
      { fi: { label: 'Sijainti', value: 'Lutakonaukio, Satamakatu 3' }, en: { label: 'Location', value: 'Lutakonaukio square, Satamakatu 3' } },
      { fi: { label: 'Panimot', value: '200+ panimoa, 55 000+ kävijää (2016–2026)' }, en: { label: 'Breweries', value: '200+ breweries, 55,000+ visitors (2016–2026)' } },
      { fi: { label: 'Sisäänkäynti', value: 'Lutakonaukion puolelta, Sokos Hotel Paviljongin vieressä' }, en: { label: 'Entrance', value: 'Lutakonaukio side, next to Sokos Hotel Paviljonki' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Tapahtuma · Kesäkuu',
        title: 'OlutSatama 2027',
        subtitle: '"Suomen paras olut-tapahtuma" Lutakonaukiolla 17.–19.6.2027.',
      },
      about:
        'OlutSatama on Jyväskylän kesän odotetuin olut- ja ruokatapahtuma. Yli 200 panimon kattaus kerääntyy Lutakonaukiolle, ja kolme festivaalipäivää sisältävät myös ruokapisteitä sekä lavaohjelmaa. Vuonna 2027 tapahtuma järjestetään jo 11. kertaa.',
      highlights: [
        'To 17.6. klo 17–23 (vapaa pääsy) · Pe 18.6. klo 15–01 · La 19.6. klo 14–01',
        'Ikäraja K-18',
        '200+ panimoa, ruokapisteet, lavaohjelma',
        '55 000+ kävijää vuosina 2016–2026',
        'Liput: olutsatama.fi',
        'Yhteistyökumppanit: Aito Elämys, Teerenpeli, Harvestian, Maukka, WorkPower',
      ],
      pitch:
        'OlutSatama tavoittaa kymmenet tuhannet kävijät kesän huippuviikonloppuna. Brändi- ja sponsorinäkyvyydestä voi neuvotella suoraan tapahtumasivun kautta.',
    },
    en: {
      hero: {
        eyebrow: 'Event · June',
        title: 'OlutSatama 2027',
        subtitle: '“Finland’s best beer event” on Lutakonaukio square, 17–19 June 2027.',
      },
      about:
        'OlutSatama is Jyväskylä’s most anticipated summer beer-and-food festival. Over 200 breweries take over Lutakonaukio, and the three-day programme adds food vendors and live stage acts. The 2027 edition is its 11th.',
      highlights: [
        'Thu 17 Jun 17:00–23:00 (free entry) · Fri 18 Jun 15:00–01:00 · Sat 19 Jun 14:00–01:00',
        'Age limit 18+',
        '200+ breweries, food stalls, on-stage programme',
        '55,000+ visitors in 2016–2026',
        'Tickets: olutsatama.fi',
        'Partners: Aito Elämys, Teerenpeli, Harvestian, Maukka, WorkPower',
      ],
      pitch:
        'OlutSatama reaches tens of thousands of visitors during the peak summer weekend. Brand and sponsor visibility can be negotiated directly via this page.',
    },
  },

  {
    slug: 'suomipop',
    kind: 'event',
    category: 'festivals-culture',
    themeColor: '#fb7185',
    themeRgb: [251, 113, 133],
    image: null,
    url: 'https://suomipopfestivaali.fi/jyvaskyla/',
    email: null,
    phone: null,
    address: 'Lutakonaukio 1, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Päivämäärät', value: '15.–17.7.2027' }, en: { label: 'Dates', value: '15–17 Jul 2027' } },
      { fi: { label: 'Liput', value: 'suomipopfestivaali.fi/jyvaskyla/liput' }, en: { label: 'Tickets', value: 'suomipopfestivaali.fi/jyvaskyla/liput' } },
      { fi: { label: 'Sijainti', value: 'Lutakonaukio, Jyväskylä' }, en: { label: 'Location', value: 'Lutakonaukio square, Jyväskylä' } },
      { fi: { label: 'Ikäraja', value: 'K-18' }, en: { label: 'Age limit', value: '18+' } },
    ],
    seo: {
      title: 'Suomipop Festivaali Jyväskylä 2027: esiintyjät ja liput',
      description:
        'Suomipop Festivaali 15.–17.7.2027 Lutakonaukiolla Jyväskylässä. Katso esiintyjät (mm. Zen Café, Tehosekoitin, Erika Vikman), liput, pysäköinti ja majoitus.',
    },
    // Source: suomipopfestivaali.fi/jyvaskyla/ohjelma (checked 19 Dec 2026).
    lineup: [
      'Zen Café', 'Tehosekoitin', 'Ahti', 'Arttu Wiskari', 'Elastinen',
      'Erika Vikman', 'Minttu', 'Nelli Matula', 'Uniklubi', 'Vesterinen Yhtyeineen',
    ],
    stay: true,
    // Source: suomipopfestivaali.fi/jyvaskyla/info (checked 19 Dec 2026).
    faq: {
      fi: [
        { q: 'Milloin ja missä Suomipop Festivaali Jyväskylä 2027 järjestetään?', a: 'Suomipop Festivaali järjestetään 15.–17.7.2027 Lutakonaukiolla Jyväskylässä. Lähin osoite on Lutakonaukio 1, 40100 Jyväskylä, noin 600 metriä keskustasta.' },
        { q: 'Ketkä esiintyvät Suomipopissa 2027?', a: 'Tähän mennessä on julkistettu Zen Café, Tehosekoitin, Ahti, Arttu Wiskari, Elastinen, Erika Vikman, Minttu, Nelli Matula, Uniklubi ja Vesterinen Yhtyeineen. Lisää artisteja julkistetaan alkuvuodesta 2027.' },
        { q: 'Mistä Suomipopin liput ostetaan?', a: 'Viralliset lipunmyyjät ovat Tiketti ja Lippu.fi. Myynnissä on 1, 2 ja 3 päivän lippuja, ja VIP-liput tulevat myyntiin myöhemmin. Lutakko.info ei myy lippuja.' },
        { q: 'Mikä on Suomipopin ikäraja?', a: 'Tapahtuman ikäraja on 18 vuotta. Alle 18-vuotiaat eivät pääse alueelle edes huoltajan kanssa, joten ota mukaan voimassa oleva henkilöllisyystodistus.' },
        { q: 'Missä Suomipopin aikana voi pysäköidä?', a: 'Festivaalilla ei ole omaa pysäköintialuetta. Lähimmät parkkihallit ovat P-Paviljonki 1 ja P-Paviljonki 2. Uno Savolankadun kadunvarsipaikat sekä Fortunakujan ja Satamapuiston P-alueet eivät ole käytössä tapahtuman aikana.' },
        { q: 'Miten festivaalille pääsee junalla tai bussilla?', a: 'Lutakonaukio on Jyväskylän matkakeskuksen tuntumassa, ja perille pääsee kävellen Paviljonki-opasteita seuraamalla. Lähimmät paikallisbussit pysähtyvät Schaumannin puistotiellä noin 200 metrin päässä sekä Satamakadulla.' },
        { q: 'Missä Suomipopin aikana voi yöpyä?', a: 'Lähin hotelli on Solo Sokos Hotel Paviljonki Lutakonaukiolla. Keskustassa ovat muun muassa Original Sokos Hotel Alexandra, Scandic Jyväskylä City, Scandic Jyväskylä Station, Hotel Verso, Hotelli Yöpuu ja GreenStar. Asuntoja ja huoneita löytyy myös Airbnb:stä.' },
        { q: 'Paljonko majoitus Jyväskylässä maksaa heinäkuussa?', a: 'Heinäkuussa 2026 hotellihuone maksoi Jyväskylässä keskimäärin noin 139 euroa yöltä (Tilastokeskus) ja Airbnb-kohde noin 142 euroa yöltä (AirROI). Festivaaliviikonloppuna hinnat voivat olla selvästi korkeampia.' },
        { q: 'Missä festivaalin lähellä voi syödä?', a: 'Lutakossa ovat muun muassa Saunaravintola Sataman Viilu, Konttiravintola Morton ja Trattoria Aukio. Tarkista aukioloajat ravintolasta.' },
      ],
      en: [
        { q: 'When and where is Suomipop Festival Jyväskylä 2027?', a: 'Suomipop Festival takes place 15–17 July 2027 on Lutakonaukio square in Jyväskylä. The nearest address is Lutakonaukio 1, 40100 Jyväskylä, about 600 metres from the city centre.' },
        { q: 'Who is playing at Suomipop 2027?', a: 'Announced so far: Zen Café, Tehosekoitin, Ahti, Arttu Wiskari, Elastinen, Erika Vikman, Minttu, Nelli Matula, Uniklubi and Vesterinen Yhtyeineen. More artists will be announced in early 2027.' },
        { q: 'Where can I buy Suomipop tickets?', a: 'The official sellers are Tiketti and Lippu.fi. 1, 2 and 3-day tickets are on sale, and VIP tickets will follow later. Lutakko.info does not sell tickets.' },
        { q: 'What is the age limit?', a: 'The age limit is 18. Under-18s are not admitted even with a guardian, so bring a valid photo ID.' },
        { q: 'Where can I park during Suomipop?', a: 'The festival has no parking area of its own. The nearest car parks are P-Paviljonki 1 and P-Paviljonki 2. Street parking on Uno Savolankatu and the Fortunakuja and Satamapuisto parking areas are closed during the event.' },
        { q: 'How do I get there by train or bus?', a: 'Lutakonaukio is right by the Jyväskylä travel centre; walk and follow the Paviljonki signs. The nearest local buses stop on Schaumannin puistotie, about 200 metres away, and on Satamakatu.' },
        { q: 'Where can I stay during Suomipop?', a: 'The nearest hotel is Solo Sokos Hotel Paviljonki on Lutakonaukio. City-centre options include Original Sokos Hotel Alexandra, Scandic Jyväskylä City, Scandic Jyväskylä Station, Hotel Verso, Hotelli Yöpuu and GreenStar. Homes and rooms are also available on Airbnb.' },
        { q: 'How much does accommodation in Jyväskylä cost in July?', a: 'In July 2026 a hotel room in Jyväskylä cost about €139 per night on average (Statistics Finland) and an Airbnb about €142 per night (AirROI). Prices can be clearly higher on the festival weekend.' },
        { q: 'Where can I eat nearby?', a: 'Lutakko has the sauna restaurant Sataman Viilu, container restaurant Morton and Trattoria Aukio. Check opening hours with the restaurant.' },
      ],
    },
    fi: {
      hero: {
        eyebrow: 'Tapahtuma · Heinäkuu',
        title: 'Suomipop Festivaali Jyväskylä 2027',
        subtitle: 'Kolme päivää, kymmeniä artisteja, yksi rantanäkymä — Lutakko muuttuu Suomen suurimmaksi kesäsaliksi.',
      },
      about:
        'Suomipop Festivaali on yksi Suomen suurimmista kotimaisen popin festivaaleista. Heinäkuun puolivälin viikonloppu kokoaa Lutakon rantaan kymmenet artistit ja kymmenettuhannet kävijät — kaupungin keskusta kuuluu festivaalille kolmen päivän ajan.',
      highlights: [
        '15.–17.7.2027 Jyväskylässä',
        'Liput: suomipopfestivaali.fi/jyvaskyla/liput',
        'Päälava rannalla — Pohjoismaiden komein järvinäkymä esiintyjien takana',
        'Aukion ympärillä street food + pop-up-baareja',
        'Hotellit: Solo Sokos Hotel Paviljonki Lutakossa, Original Sokos Hotel Alexandra keskustassa',
      ],
      pitch:
        'SuomiPop on Jyväskylän kesän näkyvin tapahtuma. Brändinäkyvyys festivaalisivulla — bännerit, mainospaikat, ja tapahtumakohtaiset paketit.',
    },
    en: {
      hero: {
        eyebrow: 'Event · July',
        title: 'Suomipop Festival Jyväskylä 2027',
        subtitle: 'Three days, dozens of artists, one lakefront view — Lutakko becomes Finland’s biggest open-air living room.',
      },
      about:
        'SuomiPop is one of Finland’s biggest Finnish-pop festivals. A mid-July weekend gathers dozens of artists and tens of thousands of visitors to Lutakko — the city centre belongs to the festival for three days.',
      highlights: [
        '15–17 Jul 2027 in Jyväskylä',
        'Tickets: suomipopfestivaali.fi/jyvaskyla/liput',
        'Lakefront mainstage with the Nordics’ most cinematic backdrop',
        'Street food + pop-up bars around the square',
        'Hotels: Solo Sokos Hotel Paviljonki in Lutakko, Original Sokos Hotel Alexandra in the city centre',
      ],
      pitch:
        'SuomiPop is the most visible event of Jyväskylä’s summer. On-page brand visibility — banners, ad slots, event-specific sponsor packages.',
    },
  },

  {
    slug: 'secto-rally',
    kind: 'event',
    category: 'festivals-culture',
    themeColor: '#a78bfa',
    themeRgb: [167, 139, 250],
    image: '/images/featured/festivals-culture/secto-rally.jpg',
    url: 'https://sectorallyfinland.fi/',
    email: null,
    phone: null,
    address: 'Lutakonaukio 12, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Päivämäärät', value: '29.7.–1.8.2027' }, en: { label: 'Dates', value: '29 Jul – 1 Aug 2027' } },
      { fi: { label: 'Kilpailukeskus ja huoltoparkki', value: 'Paviljonki, Jyväskylä' }, en: { label: 'Rally HQ and service park', value: 'Paviljonki, Jyväskylä' } },
      { fi: { label: 'Liput', value: 'sectorallyfinland.coregoshop.com' }, en: { label: 'Tickets', value: 'sectorallyfinland.coregoshop.com' } },
      { fi: { label: 'Sarja', value: 'WRC — FIA World Rally Championship' }, en: { label: 'Series', value: 'WRC — FIA World Rally Championship' } },
    ],
    seo: {
      title: 'Secto Rally Finland 2027 Jyväskylä: päivät, liput, majoitus',
      description:
        'Suomen MM-ralli Secto Rally Finland ajetaan Jyväskylässä 29.7.–1.8.2027. Katso rallipassien hinnat, huoltoparkki, reitin julkistus ja majoitus.',
    },
    stay: true,
    // Source: sectorallyfinland.fi (/liputukk, news 8 Oct 2026), checked 19 Dec 2026.
    // Update after the route reveal in February 2027.
    faq: {
      fi: [
        { q: 'Milloin Secto Rally Finland 2027 ajetaan?', a: 'Suomen MM-ralli ajetaan Jyväskylässä ja sen lähialueilla 29.7.–1.8.2027. Se on rallin MM-sarjan kauden kymmenes osakilpailu.' },
        { q: 'Missä rallin huoltoparkki ja kilpailukeskus ovat?', a: 'Kilpailukeskus ja huoltoparkki ovat Jyväskylän Paviljongilla Lutakossa, lyhyen kävelymatkan päässä satamasta ja keskustasta. Virallinen lippupiste on osoitteessa Piippukatu 2.' },
        { q: 'Paljonko liput Secto Rally Finlandiin maksavat?', a: 'Vuoden 2027 rallipassi maksoi joulukuussa 2026 ennakkohintaan 110 euroa, Bikers’ Pass 120 euroa ja 12–17-vuotiaiden Rookie Pass 75 euroa. Ennakkohinnat ovat voimassa helmikuun reitinjulkistukseen asti. Passit myy virallinen lippukauppa, Lutakko.info ei myy lippuja.' },
        { q: 'Milloin erikoiskokeiden liput tulevat myyntiin?', a: 'Yksittäisten erikoiskokeiden liput tulevat myyntiin helmikuussa 2027 reitinjulkistuksen jälkeen. Sähköiset liput tulevat myyntiin viralliseen sovellukseen kevään 2027 aikana.' },
        { q: 'Pääsevätkö lapset ralliin ilmaiseksi?', a: 'Alle 12-vuotiaat pääsevät vanhempien seurassa maksutta kaikille erikoiskokeille sekä Paviljongin kilpailukeskuksen ja huoltoparkin tapahtumiin.' },
        { q: 'Miten erikoiskokeille pääsee Jyväskylästä?', a: 'Järjestäjä tarjoaa päivittäisiä maksullisia yleisökuljetuksia suosituimmille erikoiskokeille. Kohteet, lähtöpaikat ja aikataulut julkaistaan helmikuussa 2027 reitinjulkistuksen yhteydessä.' },
        { q: 'Missä rallin aikana voi yöpyä?', a: 'Huoltoparkkia lähin hotelli on Solo Sokos Hotel Paviljonki. Keskustassa ovat muun muassa Original Sokos Hotel Alexandra, Scandic Jyväskylä City, Scandic Jyväskylä Station, Hotel Verso, Hotelli Yöpuu ja GreenStar. Järjestäjän kumppani Elämysmatkat myy myös matkapaketteja, joihin kuuluu majoitus.' },
        { q: 'Paljonko majoitus Jyväskylässä maksaa heinäkuussa?', a: 'Heinäkuussa 2026 hotellihuone maksoi Jyväskylässä keskimäärin noin 139 euroa yöltä (Tilastokeskus) ja Airbnb-kohde noin 142 euroa yöltä (AirROI). Ralliviikonloppuna hinnat voivat olla selvästi korkeampia.' },
        { q: 'Missä huoltoparkin lähellä voi syödä?', a: 'Lutakossa ovat muun muassa Saunaravintola Sataman Viilu, Konttiravintola Morton ja Trattoria Aukio. Tarkista aukioloajat ravintolasta.' },
      ],
      en: [
        { q: 'When is Secto Rally Finland 2027?', a: 'Finland’s round of the World Rally Championship runs 29 July – 1 August 2027 in and around Jyväskylä. It is the tenth round of the season.' },
        { q: 'Where are the service park and rally HQ?', a: 'The rally HQ and service park are at Jyväskylä Paviljonki in Lutakko, a short walk from the harbour and the city centre. The official ticket office is at Piippukatu 2.' },
        { q: 'How much are tickets for Secto Rally Finland?', a: 'In December 2026 the early-bird price of a 2027 Rally Pass was €110, the Bikers’ Pass €120 and the Rookie Pass for ages 12–17 €75. Early-bird prices run until the route reveal in February. Passes are sold by the official ticket shop; Lutakko.info does not sell tickets.' },
        { q: 'When do special stage tickets go on sale?', a: 'Tickets for individual stages go on sale in February 2027 after the route reveal. Digital tickets will be available in the official app during spring 2027.' },
        { q: 'Do children get in free?', a: 'Under-12s accompanied by their parents get free entry to all special stages and to the rally HQ and service park events at Paviljonki.' },
        { q: 'How do I get to the stages from Jyväskylä?', a: 'The organiser runs daily paid spectator buses to the most popular stages. Destinations, departure points and timetables will be published with the route reveal in February 2027.' },
        { q: 'Where can I stay during the rally?', a: 'The hotel nearest the service park is Solo Sokos Hotel Paviljonki. City-centre options include Original Sokos Hotel Alexandra, Scandic Jyväskylä City, Scandic Jyväskylä Station, Hotel Verso, Hotelli Yöpuu and GreenStar. The organiser’s partner Elämysmatkat also sells packages that include accommodation.' },
        { q: 'How much does accommodation in Jyväskylä cost in July?', a: 'In July 2026 a hotel room in Jyväskylä cost about €139 per night on average (Statistics Finland) and an Airbnb about €142 per night (AirROI). Prices can be clearly higher on the rally weekend.' },
        { q: 'Where can I eat near the service park?', a: 'Lutakko has the sauna restaurant Sataman Viilu, container restaurant Morton and Trattoria Aukio. Check opening hours with the restaurant.' },
      ],
    },
    fi: {
      hero: {
        eyebrow: 'Tapahtuma · Heinä–elokuu',
        title: 'Secto Rally Finland 2027',
        subtitle: 'Suomen MM-ralli on yksi WRC-sarjan legendaarisimmista osakilpailuista — huoltoparkki on muutaman askeleen päässä satamasta.',
      },
      about:
        'Secto Rally Finland eli Suomen MM-ralli on Suomen suurin yleisötapahtuma ja yksi WRC-sarjan klassisimmista osakilpailuista. Vuonna 2027 ralli järjestetään 29.7.–1.8., ja kilpailukeskus ja huoltoparkki ovat jälleen Paviljongilla, kävelymatkan päähän Lutakon satamasta.',
      highlights: [
        '29.7.–1.8.2027 Jyväskylässä',
        'Kilpailukeskus ja huoltoparkki Paviljongilla, kävelymatkan päässä satamasta',
        'WRC-sarjan klassikko — kymmeniä tuhansia kansainvälisiä kävijöitä',
        'Lutakon ravintolat, sauna ja sataman terassit ovat ralliyleisön ydinkortteli',
        'Lipunmyynti ja ohjelma: sectorallyfinland.fi',
      ],
      pitch:
        'Ralli on satama-alueen näkyvin elokuun tapahtuma. Sponsorit ja näkyvyyspaketit voivat tavoittaa ralliviikonlopun aikana yli 100 000 kävijää.',
    },
    en: {
      hero: {
        eyebrow: 'Event · Jul–Aug',
        title: 'Secto Rally Finland 2027',
        subtitle: 'One of the most legendary rounds of the World Rally Championship — Service Park steps from the harbour.',
      },
      about:
        'Secto Rally Finland is Finland’s biggest public sporting event and one of the most iconic rounds of the WRC season. In 2027 it runs 29 July – 1 August, with the Service Park again at Paviljonki, a short walk from Lutakon Satama.',
      highlights: [
        '29 Jul – 1 Aug 2027 in Jyväskylä',
        'Service Park at Paviljonki — WRC garages within walking distance',
        'WRC classic — tens of thousands of international visitors',
        'Lutakko restaurants, saunas and harbour terraces are the rally crowd’s home block',
        'Tickets & programme: sectorallyfinland.fi',
      ],
      pitch:
        'The rally is the harbour district’s most visible August event. Sponsor packages can reach 100,000+ visitors over the rally weekend.',
    },
  },

  /* ====================================================================== */
  /*  VENUES — FOOD & SAUNA                                                 */
  /* ====================================================================== */
  {
    slug: 'viilu',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: '/images/featured/food-sauna/hero.jpg',
    url: 'https://satamanviilu.fi/',
    email: null,
    phone: null,
    address: 'Lutakon satama, Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Saunaravintola' }, en: { label: 'Type', value: 'Sauna restaurant' } },
      { fi: { label: 'Sijainti', value: 'Lutakon satama, Alvar Aallon veneen naapurissa' }, en: { label: 'Location', value: 'Lutakon Satama, next to Alvar Aalto’s boat' } },
      { fi: { label: 'Erikoisuus', value: 'Puuarkkitehtuuri, 270° järvinäköala' }, en: { label: 'Highlight', value: 'Timber pavilion, 270° lake view' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Ravintola · Sauna',
        title: 'Saunaravintola Sataman Viilu',
        subtitle: 'Veden ylle kelluva puuarkkitehtuuri — sauna on osa illallista.',
      },
      about:
        'Sataman Viilu on Lutakon satamassa toimiva saunaravintola, jonka puinen paviljonki kohoaa veden ylle Alvar Aallon veneen naapurissa. Saunaravintolassa yhdistyvät pohjoismainen makumaailma, 270° järvinäköala ja jatkuvat löylyt.',
      highlights: [
        'Saaristolaisen makuinen menu, illallinen järven äärellä',
        'Yksityiset löylyt ja sauna-ravintolapaketit',
        'Suunniteltu osaksi Lutakon arkkitehtuuripolkua',
        'Varaukset & menu: satamanviilu.fi',
      ],
      pitch:
        'Sataman Viilu on yksi sataman keskeisistä brändeistä. Listaa ravintolasi etusivulla, lisää oman sivun, ja kaappaa varauksia suoraan dashboardin kautta.',
    },
    en: {
      hero: {
        eyebrow: 'Restaurant · Sauna',
        title: 'Saunaravintola Sataman Viilu',
        subtitle: 'A timber pavilion hovering above the lake — sauna is part of dinner.',
      },
      about:
        'Sataman Viilu is the harbour’s sauna restaurant, a wooden pavilion that hovers over the lake right next to Alvar Aalto’s boat. The venue combines Nordic flavours, a 270° lake view and continuous löyly.',
      highlights: [
        'Archipelago-inspired menu, dinner by the lake',
        'Private löyly and sauna-dinner packages',
        'Part of Lutakko’s architecture trail',
        'Reservations & menu: satamanviilu.fi',
      ],
      pitch:
        'Sataman Viilu is one of the harbour’s signature brands. List on the homepage, claim a dedicated page, and capture bookings via the dashboard.',
    },
  },

  {
    slug: 'tanssisali-lutakko',
    kind: 'venue',
    category: 'festivals-culture',
    themeColor: '#fb7185',
    themeRgb: [251, 113, 133],
    image: '/images/featured/festivals-culture/tanssisali-lutakko.jpg',
    url: 'https://www.jelmu.net/',
    email: null,
    phone: null,
    address: 'Schaumanin puistotie 3, Lutakko, Jyväskylä',
    facts: [
      { fi: { label: 'Operaattori', value: 'Jyväskylän Elävän Musiikin Yhdistys (Jelmu ry)' }, en: { label: 'Operator', value: 'Jyväskylän Elävän Musiikin Yhdistys (Jelmu ry)' } },
      { fi: { label: 'Tyyppi', value: 'Rock-klubi vanhassa teollisuusrakennuksessa' }, en: { label: 'Type', value: 'Rock club in a heritage industrial building' } },
      { fi: { label: 'Ohjelmisto', value: 'Rock, punk, metalli, indie ympäri vuoden' }, en: { label: 'Programme', value: 'Rock, punk, metal, indie all year' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Klubi · Konsertit',
        title: 'Tanssisali Lutakko',
        subtitle: 'Suomen rakastetuin underground-konserttipaikka 1900-luvun alun teollisuusrakennuksessa.',
      },
      about:
        'Tanssisali Lutakko on Jelmu ry:n ylläpitämä legendaarinen rock-klubi Lutakonaukion laidalla. Vanhassa teollisuusrakennuksessa toimiva klubi on isännöinyt vuosikymmenten ajan kotimaisia ja kansainvälisiä rock-, punk-, metalli- ja indiekonsertteja.',
      highlights: [
        'Kuukausittain useita keikkoja — ohjelmistossa indiestä metallin perusteisiin',
        'Vanhassa teollisuusrakennuksessa Lutakonaukion vieressä',
        'Jelmu ry:n vapaaehtoiset pitävät kulttuurin elossa',
        'Ohjelma: jelmu.net',
      ],
      pitch:
        'Jelmu/Lutakko on Jyväskylän kulttuurihistorian ydintä. Sponsorinäkyvyys tukee konserttisarjaa ja toistuu kaikkien tapahtumien yhteydessä.',
    },
    en: {
      hero: {
        eyebrow: 'Club · Gigs',
        title: 'Tanssisali Lutakko',
        subtitle: 'Finland’s most beloved underground gig venue, set in an early-1900s industrial building.',
      },
      about:
        'Tanssisali Lutakko, run by Jelmu ry, is the legendary rock club right beside Lutakonaukio. Housed in a heritage industrial building, it has hosted Finnish and international rock, punk, metal and indie acts for decades.',
      highlights: [
        'Multiple gigs every month — indie to metal cornerstones',
        'Inside a turn-of-the-century industrial building beside Lutakonaukio',
        'Run by Jelmu ry volunteers keeping culture alive',
        'Programme: jelmu.net',
      ],
      pitch:
        'Jelmu/Lutakko is at the core of Jyväskylä’s cultural history. Sponsorship visibility supports the concert series and recurs across every show.',
    },
  },

  {
    slug: 'gaia',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: '/images/featured/food-sauna/gaia.jpg',
    url: null,
    email: null,
    phone: null,
    address: 'Lutakon satama, Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Historiallinen ravintolalaiva' }, en: { label: 'Type', value: 'Historic restaurant ship' } },
      { fi: { label: 'Sijainti', value: 'Lutakon vierasvenesatama' }, en: { label: 'Location', value: 'Lutakko guest marina' } },
      { fi: { label: 'Erikoisuus', value: 'Sisävesilaiva, à la carte ulapalla' }, en: { label: 'Highlight', value: 'Inland steamer, à la carte on the open lake' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Ravintolalaiva',
        title: 'Ravintolalaiva Gaia',
        subtitle: 'Historiallinen sisävesilaiva, jossa illallinen liikkuu ulapalle ja takaisin satamaan.',
      },
      about:
        'Ravintolalaiva Gaia on Lutakon satamassa kiinnittynyt historiallinen sisävesilaiva, joka tarjoaa à la carte -illallisia järvellä. Illalliskävely yhdistyy Päijänteen panoraamaan ja kelluvaan kannenpäälliseen terassiin.',
      highlights: [
        'À la carte illalliset järven ulapalla',
        'Kelluva terassikansi',
        'Historiallinen sisävesilaivan rakennelma',
        'Soveltuu yksityistilaisuuksiin ja häihin',
      ],
      pitch:
        'Lutakon satamassa kiinnittynyt Gaia tavoittaa kymmeniä tuhansia kävijöitä. Listaa ravintolan oma sivu, lisää menut ja varauspyynnöt.',
    },
    en: {
      hero: {
        eyebrow: 'Restaurant ship',
        title: 'Restaurant ship Gaia',
        subtitle: 'A historic inland steamer where dinner sails onto the open lake and back to the marina.',
      },
      about:
        'Gaia is a historic inland steamer moored in Lutakon Satama, serving à la carte dinners on the lake. The cruise dinner pairs Päijänne panoramas with a floating top-deck terrace.',
      highlights: [
        'À la carte dinners on the open lake',
        'Floating top-deck terrace',
        'Historic inland steamer hull',
        'Available for private events and weddings',
      ],
      pitch:
        'Moored in Lutakon Satama, Gaia is seen by tens of thousands of visitors. Claim a venue page, publish menus and capture booking enquiries.',
    },
  },

  {
    slug: 'musta-magia',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: null,
    url: 'https://mustamagia.fi/',
    email: 'info@mustamagia.fi',
    phone: '040 189 0801',
    address: 'Lutakon satama, Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Ravintolalaiva (Limanda)' }, en: { label: 'Type', value: 'Restaurant ship (Limanda)' } },
      { fi: { label: 'Kapasiteetti', value: '200 hengen ravintolalaiva + terassikansi' }, en: { label: 'Capacity', value: '200-seat ship + terrace deck' } },
      { fi: { label: 'Iltaohjelma', value: 'Karaoke pe–la (Mikon Karaoke), livemusiikki sunnuntaisin' }, en: { label: 'Evenings', value: 'Karaoke Fri–Sat (Mikon Karaoke), live music Sundays' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Ravintolalaiva',
        title: 'M/S Musta Magia',
        subtitle: '"Tervetuloa nauttimaan laivan antimista!" Limanda-ravintolalaiva 200 hengelle.',
      },
      about:
        'M/S Musta Magia on Lutakon satamassa toimiva 200-paikkainen ravintolalaiva, jossa toimii Limanda-ravintola. Karaokeillat perjantaisin ja lauantaisin sekä sunnuntain livemusiikki tekevät laivasta yhden Lutakon vilkkaimmista iltapaikoista. Toukokuun aukioloajat: ma–to 14–22, pe 14–01, la 12–01, su 12–22.',
      highlights: [
        '200-paikkainen ravintolalaiva',
        'Karaoke pe–la (Mikon Karaoke 21:00–00:30)',
        'Livemusiikki sunnuntaisin 19:00–21:00',
        'Tilattavissa yksityistilaisuuksiin (häät, syntymäpäivät, yritystilaisuudet)',
        'mustamagia.fi · 040 189 0801',
      ],
      pitch:
        'Musta Magia on luonnollinen sponsorimainoskumppani Lutakon iltatapahtumissa. Brändinäkyvyys laivan sivulla ja jaetuissa kampanjoissa.',
    },
    en: {
      hero: {
        eyebrow: 'Restaurant ship',
        title: 'M/S Musta Magia',
        subtitle: '“Welcome to enjoy the ship’s offerings!” The Limanda restaurant ship for 200.',
      },
      about:
        'M/S Musta Magia is a 200-seat restaurant ship at Lutakon Satama hosting the Limanda restaurant. Karaoke on Friday & Saturday nights plus Sunday live music make it one of Lutakko’s busiest evening venues. May hours: Mon–Thu 14:00–22:00, Fri 14:00–01:00, Sat 12:00–01:00, Sun 12:00–22:00.',
      highlights: [
        '200-seat restaurant ship',
        'Karaoke Fri & Sat (Mikon Karaoke 21:00–00:30)',
        'Live music Sundays 19:00–21:00',
        'Available for private events (weddings, birthdays, corporate)',
        'mustamagia.fi · 040 189 0801',
      ],
      pitch:
        'Musta Magia is a natural sponsor-ad partner for Lutakko evening events. Brand visibility on the ship’s page and shared campaigns.',
    },
  },

  {
    slug: 'morton',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: null,
    url: 'https://morton.fi/konttiravintola/jyvaskyla/',
    email: null,
    phone: '0400 416 372',
    address: 'Satamakatu 2, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Konttiravintola + kahvila' }, en: { label: 'Type', value: 'Container restaurant + café' } },
      { fi: { label: 'Tagline', value: '"Se alkuperäinen Konttiravintola"' }, en: { label: 'Tagline', value: '“The original container restaurant”' } },
      { fi: { label: 'Kausi', value: 'Avoinna kesäkaudella' }, en: { label: 'Season', value: 'Open through the summer season' } },
      { fi: { label: 'Toimitukset', value: 'Wolt' }, en: { label: 'Delivery', value: 'Wolt' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Ravintola · Konttiravintola',
        title: 'Konttiravintola Morton',
        subtitle: '"Se alkuperäinen Konttiravintola" Lutakon satamassa, Satamakatu 2:ssa.',
      },
      about:
        'Konttiravintola Morton on Lutakon sataman vilkkaimpia kesäravintoloita. Konttiarkkitehtuuri, kahvila ja avoin terassi tekevät paikasta sataman keskeisen kohtaamispaikan kesäaikaan. Wolt-toimitukset tuovat ravintolan myös koteihin.',
      highlights: [
        'Konttiarkkitehtuurinen ravintola + kahvila',
        'Avoinna kesäkaudella',
        'Wolt-toimitukset',
        'Soveltuu ryhmävarauksiin',
        'morton.fi · 0400 416 372',
      ],
      pitch:
        'Konttiravintola Morton tavoittaa kesäkauden vilkkaimmat kävijävirrat. Sponsoroitu kortti ravintolakategoriassa + dedikoitu venue-sivu.',
    },
    en: {
      hero: {
        eyebrow: 'Restaurant · Container',
        title: 'Konttiravintola Morton',
        subtitle: '“The original container restaurant” at Lutakon Satama, Satamakatu 2.',
      },
      about:
        'Konttiravintola Morton is one of Lutakon Satama’s busiest summer restaurants. The container architecture, café and open terrace make it a central meeting point at the harbour. Wolt brings the menu to your home.',
      highlights: [
        'Container-architecture restaurant + café',
        'Open through the summer season',
        'Wolt delivery',
        'Group bookings available',
        'morton.fi · 0400 416 372',
      ],
      pitch:
        'Morton catches the densest summer foot-traffic at the harbour. Sponsored card in the food category + dedicated venue page.',
    },
  },

  {
    slug: 'sataman-kahvila',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: '/images/featured/food-sauna/sataman-kahvila.jpg',
    url: 'https://msrhea.fi/jyvaskylan-sataman-kahvila/',
    email: 'myynti@msrhea.fi',
    phone: '0400 706 691',
    address: 'Lutakon vieraslaituri, Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Kahvila vuonna 1919 rakennetussa puurakennuksessa' }, en: { label: 'Type', value: 'Café in a timber building from 1919' } },
      { fi: { label: 'Operaattori', value: 'MatkaRhea' }, en: { label: 'Operator', value: 'MatkaRhea' } },
      { fi: { label: 'Aukiolo', value: 'Joka päivä 10–20, alkaen huhtikuusta' }, en: { label: 'Hours', value: 'Daily 10:00–20:00 from April' } },
      { fi: { label: 'Vieraspaikat', value: '17 € / vrk; max 4 h ilman lupaa' }, en: { label: 'Guest mooring', value: '€17 / day; max 4 h without permission' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Kahvila · 1919',
        title: 'Jyväskylän Sataman Kahvila',
        subtitle: '"Tervetuloa viihtymään." MatkaRhean kahvila vieraslaiturin vieressä Sataman Viilun naapurissa.',
      },
      about:
        'Vuonna 1919 rakennetussa keltaisessa puurakennuksessa toimiva kahvila on yksi sataman vanhimmista rakennuksista. MatkaRhean ylläpitämä kahvila tarjoaa tuoreita leivonnaisia, jäätelöä ja ranta-anniskelua joka päivä huhtikuun alusta.',
      highlights: [
        'Vuoden 1919 puurakennus vieraslaiturin vieressä',
        'Tuoreet leivonnaiset, jäätelö, A-oikeudet',
        'Avoinna joka päivä klo 10–20 huhtikuusta alkaen',
        'Vieraspaikat 17 € / vrk (max 4 h ilman lupaa)',
        'msrhea.fi/jyvaskylan-sataman-kahvila',
      ],
      pitch:
        'Sataman Kahvila on tunnistettava maamerkki Lutakossa. Dedikoitu venue-sivu, sponsoroitu kortti ja MatkaRhean risteilyjen ristiinmainonta.',
    },
    en: {
      hero: {
        eyebrow: 'Café · 1919',
        title: 'Jyväskylä Harbour Café (Sataman Kahvila)',
        subtitle: '“Welcome to enjoy yourself.” MatkaRhea’s café right by the guest dock, next to Sataman Viilu.',
      },
      about:
        'Set in a 1919 yellow timber building — one of the oldest at the harbour — Sataman Kahvila is run by MatkaRhea and serves fresh pastries, ice cream and licensed drinks daily from April onwards.',
      highlights: [
        '1919 timber building right by the guest dock',
        'Fresh pastries, ice cream, full A-licence',
        'Open daily 10:00–20:00 from April',
        'Guest mooring €17 / day (max 4 h without permission)',
        'msrhea.fi/jyvaskylan-sataman-kahvila',
      ],
      pitch:
        'Sataman Kahvila is a recognisable landmark in Lutakko. Dedicated venue page, sponsored card and cross-promotion with MatkaRhea cruises.',
    },
  },
];

/* ====================================================================== */
/*  STUBS — content to follow                                              */
/* ====================================================================== */

VENUES.push(
  {
    slug: 'saunalautta',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#fbbf24',
    themeRgb: [251, 191, 36],
    image: null,
    url: null,
    email: null,
    phone: null,
    address: 'Lutakon satama, Jyväskylä',
    facts: [],
    fi: {
      hero: {
        eyebrow: 'Saunalautat',
        title: 'Saunalautat Lutakon satamassa',
        subtitle: 'Lutakon sataman saunalauttojen varauskeskus — sisältö täydentyy pian.',
      },
      about: 'Sisältö lisätään pian. Tavoitteena on koota kaikkien Lutakon saunalauttayrittäjien varauskalenterit saman katon alle.',
      highlights: ['Sisältö täydentyy pian'],
      pitch:
        'Saunalauttojen varausalusta — Lutakossa toimii useita saunalauttayrittäjiä. Etsimme ensimmäisiä kumppaneita pilottiin.',
    },
    en: {
      hero: {
        eyebrow: 'Sauna rafts',
        title: 'Sauna rafts at Lutakon Satama',
        subtitle: 'Booking hub for Lutakko’s sauna rafts — content coming soon.',
      },
      about: 'Content to follow. The goal is to gather every Lutakko sauna-raft operator’s booking calendar under one roof.',
      highlights: ['Content coming soon'],
      pitch:
        'Sauna-raft booking platform — Lutakko hosts several sauna-raft operators. We are signing up first pilot partners.',
    },
  },
  {
    slug: 'trattoria-aukio',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: '/images/featured/food-sauna/trattoria-aukio.jpg',
    url: 'https://www.sokoshotels.fi/hotellit/jyvaskyla/solo-sokos-hotel-paviljonki/ravintolat',
    email: null,
    phone: null,
    address: 'Solo Sokos Hotel Paviljonki, Lutakonaukio 10, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Italialainen ravintola Solo Sokos Hotel Paviljongin yhteydessä' }, en: { label: 'Type', value: 'Italian restaurant inside Solo Sokos Hotel Paviljonki' } },
      { fi: { label: 'Slogan', value: '"Italialainen keittiö tulvillaan herkullisia makuja — La Tavola Italiana"' }, en: { label: 'Tagline', value: '"Italian kitchen filled with delicious flavours — La Tavola Italiana"' } },
      { fi: { label: 'Erikoisuus', value: 'Puu-uunissa paistetut pizzat, pasta, risotto, bruschetta, italialaiset viinit' }, en: { label: 'Highlights', value: 'Wood-oven pizzas, pasta, risotto, bruschetta, Italian wines' } },
      { fi: { label: 'Varaukset', value: 'raflaamo.fi/fi/ravintola/jyvaskyla/trattoria-aukio-jyvaskyla' }, en: { label: 'Reservations', value: 'raflaamo.fi/fi/ravintola/jyvaskyla/trattoria-aukio-jyvaskyla' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Italialainen ravintola',
        title: 'Trattoria Aukio',
        subtitle: '"La Tavola Italiana" — Solo Sokos Hotel Paviljongin italialainen ravintola Lutakonaukio 10:ssä.',
      },
      about:
        'Trattoria Aukio on Solo Sokos Hotel Paviljongin yhteydessä toimiva italialainen ravintola. Konsepti perustuu siihen, että italialainen ruoka, viini ja yhdessäolo kuuluvat yhteen — "La Tavola Italiana". Menulla pastat, risottot, bruschetat ja perinteisessä puu-uunissa paistetut, rapeapohjaiset pizzat. Italialaiset viinit lasittain tai pulloittain.',
      highlights: [
        'Italialainen keittiö Solo Sokos Hotel Paviljongin yhteydessä',
        'Puu-uunissa paistetut pizzat — "herkullisen rapeiksi"',
        'Pastat, risottot ja bruschetat tuoreilla raaka-aineilla',
        'Italialaiset viinit lasittain tai pulloittain',
        'Pöytävaraukset: raflaamo.fi/fi/ravintola/jyvaskyla/trattoria-aukio-jyvaskyla',
        'Osoite: Lutakonaukio 10, 40100 Jyväskylä (Solo Sokos Hotel Paviljonki)',
      ],
      pitch:
        'Trattoria Aukio on Lutakonaukion vakiintunut italialainen — kävijät messu- ja festivaalipäivinä täyttävät pöydät. Brändi-yhteistyö ja menu-näkyvyys Lutakko.infon Ruoka & Sauna -osiossa.',
    },
    en: {
      hero: {
        eyebrow: 'Italian restaurant',
        title: 'Trattoria Aukio',
        subtitle: '"La Tavola Italiana" — the Italian restaurant inside Solo Sokos Hotel Paviljonki at Lutakonaukio 10.',
      },
      about:
        'Trattoria Aukio operates inside Solo Sokos Hotel Paviljonki. The concept is built on the idea that Italian food, wine and togetherness belong together — "La Tavola Italiana." The menu features pasta, risotto, bruschetta and crispy wood-oven pizzas baked the traditional Italian way. Italian wines by the glass or bottle.',
      highlights: [
        'Italian kitchen inside Solo Sokos Hotel Paviljonki',
        'Wood-oven pizzas baked "deliciously crisp"',
        'Pasta, risotto and bruschetta with fresh seasonal ingredients',
        'Italian wines by the glass or bottle',
        'Reservations via raflaamo.fi/fi/ravintola/jyvaskyla/trattoria-aukio-jyvaskyla',
        'Address: Lutakonaukio 10, 40100 Jyväskylä (Solo Sokos Hotel Paviljonki)',
      ],
      pitch:
        'Trattoria Aukio is the established Italian restaurant on Lutakonaukio — diners fill the tables on fair and festival days. Brand partnerships and menu visibility in Lutakko.info’s Dine & Sauna section.',
    },
  },
  {
    slug: 'hiisi',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#a3e635',
    themeRgb: [163, 230, 53],
    image: '/images/featured/food-sauna/hiisi.jpg',
    url: 'https://hiisi.beer/en/taproom/',
    email: 'taproom@hiisi.beer',
    phone: '+358 50 339 9416',
    address: 'Lutakonaukio 3, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Taproom & bottleshop · ravintola ja baari' }, en: { label: 'Type', value: 'Taproom & bottleshop · restaurant and bar' } },
      { fi: { label: 'Lounas', value: 'Ma–pe 10:30–15:00, 15 € (päivän erikoinen, keitto, salaatti, leipä, juoma)' }, en: { label: 'Lunch', value: 'Mon–Fri 10:30–15:00, €15 (daily special, soup, salad, bread, drink)' } },
      { fi: { label: 'À la carte', value: 'Iltaisin ja viikonloppuisin — burgereita, snacksejä, pääruokia, jälkiruokia (gluteeniton & vegaani-vaihtoehdot)' }, en: { label: 'À la carte', value: 'Evenings & weekends — burgers, snacks, mains, desserts (GF & vegan options)' } },
      { fi: { label: 'Aukiolot', value: 'Ma–ke 10:30–16, to 10:30–21, pe 10:30–23, la 16–23, su suljettu' }, en: { label: 'Hours', value: 'Mon–Wed 10:30–16, Thu 10:30–21, Fri 10:30–23, Sat 16–23, Sun closed' } },
      { fi: { label: 'Bottleshop', value: 'Auki klo 21:00 asti' }, en: { label: 'Bottleshop', value: 'Open until 21:00' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Ravintola · Baari · Panimo',
        title: 'HIISI Taproom & Bottleshop',
        subtitle: 'Lutakonaukio 3 — pienpanimon ravintola, baari ja pullopuoti yhdessä.',
      },
      about:
        'HIISI Taproom & Bottleshop yhdistää pienpanimon, ravintolan ja baarin Lutakonaukion laidalla. Arkisin 15 € lounas, iltaisin à la carte: burgereita, snacksejä ja pääruokia. Gluteeniton ja vegaani-vaihtoehdot. Bottleshop tarjoaa HIISIn omat oluet kotiin vietäväksi.',
      highlights: [
        'Lounas ma–pe 10:30–15 · 15 € sis. päivän erikoisen, keiton, salaatin, leivän ja juoman',
        'À la carte: burgerit, snackit, pääruoat, jälkiruoat (GF & vegaani)',
        'Bottleshop auki klo 21:00 saakka',
        'Pöytävaraukset puhelimitse tai verkossa; 7+ hengen ryhmät sähköpostilla',
        'Olutmaisteluja ja yksityinen kabinetti ryhmille',
        'Sijainti: Lutakonaukio 3, 40100 Jyväskylä · taproom@hiisi.beer · +358 50 339 9416',
      ],
      pitch:
        'HIISI on Lutakon vahvin oluttuottaja. Brändi-yhteistyö (etusivun sponsoroitu kortti tai event-takeover festivaalisesonkina) tavoittaa olutyhteisön ja festivaalikävijät.',
    },
    en: {
      hero: {
        eyebrow: 'Restaurant · Bar · Brewery',
        title: 'HIISI Taproom & Bottleshop',
        subtitle: 'Lutakonaukio 3 — microbrewery restaurant, bar and bottle shop in one.',
      },
      about:
        'HIISI Taproom & Bottleshop combines a microbrewery, restaurant and bar right by Lutakonaukio square. Weekday €15 lunch and evening à la carte: burgers, snacks and mains, with gluten-free and vegan options. The Bottleshop sells HIISI’s own beers to take home.',
      highlights: [
        'Lunch Mon–Fri 10:30–15:00 · €15 incl. daily special, soup, salad, bread, drink',
        'À la carte: burgers, snacks, mains, desserts (GF & vegan)',
        'Bottleshop open until 21:00',
        'Table reservations by phone or online; groups of 7+ by email',
        'Beer tastings and a private cabinet for groups',
        'Location: Lutakonaukio 3, 40100 Jyväskylä · taproom@hiisi.beer · +358 50 339 9416',
      ],
      pitch:
        'HIISI is the strongest craft-beer producer in Lutakko. Brand partnerships (homepage sponsored card or festival-season event takeovers) reach the beer community and festival-goers.',
    },
  },
  {
    slug: 'finlandia-marathon',
    kind: 'event',
    category: 'festivals-culture',
    themeColor: '#a78bfa',
    themeRgb: [167, 139, 250],
    image: null,
    url: 'https://finlandiamarathon.fi/',
    email: 'fm@kesli.fi',
    phone: null,
    address: 'Lutakonaukio, 40100 Jyväskylä',
    seo: {
      title: 'Finlandia Marathon 2027 Jyväskylä: aikataulu ja matkat',
      description:
        'Finlandia Marathon juostaan Jyväskylässä 17.–18.9.2027. Katso aikataulu, matkat 5 kilometristä maratoniin, osallistumismaksut, pysäköinti ja lähtöpaikka.',
    },
    facts: [
      { fi: { label: 'Päivämäärät', value: '17.–18.9.2027' }, en: { label: 'Dates', value: '17–18 Sep 2027' } },
      { fi: { label: 'Lähtö', value: 'Lutakonaukio' }, en: { label: 'Start', value: 'Lutakonaukio square' } },
      { fi: { label: 'Tapahtumakeskus', value: 'Jyväskylän Paviljonki' }, en: { label: 'Event centre', value: 'Jyväskylän Paviljonki' } },
      { fi: { label: 'Matkat', value: 'Maraton, puolimaraton, 10 km, 5 km, maratonviesti' }, en: { label: 'Distances', value: 'Marathon, half marathon, 10 km, 5 km, marathon relay' } },
      { fi: { label: 'Järjestäjät', value: 'Keski-Suomen Liikunta ja Jyväskylän Kenttäurheilijat' }, en: { label: 'Organizers', value: 'Keski-Suomen Liikunta and Jyväskylän Kenttäurheilijat' } },
    ],
    // Source: finlandiamarathon.fi/yleisohjeet and /hinnat (checked 20 Dec 2026).
    faq: {
      fi: [
        { q: 'Milloin Finlandia Marathon 2027 juostaan?', a: 'Finlandia Marathon juostaan Jyväskylässä 17.–18.9.2027. Maraton starttaa lauantaina klo 12.00 ja puolimaraton klo 15.15. Perjantaina ovat Finlandia Vitonen ja Finlandiaviesti klo 17.30 sekä Valon Kymppi klo 20.00. Järjestäjä voi vielä tarkentaa aikataulua.' },
        { q: 'Mistä Finlandia Marathon lähtee?', a: 'Kaikkien matkojen lähtö on Lutakonaukiolla. Reitti kulkee pääosin tasaista Jyväskylän Rantaraittia pitkin, ja tapahtumakeskus on Jyväskylän Paviljongissa.' },
        { q: 'Paljonko osallistuminen maksaa?', a: 'Vuonna 2027 maraton maksaa 59–85 €, puolimaraton 54–80 €, Valon Kymppi 44–55 €, Finlandia Vitonen 27–37 € ja Finlandiaviesti 155–180 € joukkueelta. Hinta on edullisin, kun ilmoittaudut 31.5. mennessä. Ilmoittautuminen: finlandiamarathon.fi.' },
        { q: 'Mistä juoksijanumeron saa?', a: 'Numerot jaetaan Jyväskylän Paviljongissa perjantaina 17.9. klo 14–20 ja lauantaina 18.9. klo 9–14.15. Sisäänkäynti on Uno Savolankadun puolelta. Myös toinen henkilö voi hakea numeron puolestasi.' },
        { q: 'Missä maratonin aikana voi pysäköidä?', a: 'Lähimmät parkkihallit ovat P-Paviljonki 1 (Satamakatu 3) ja P-Paviljonki 2 (Uno Savolankatu 6). Ne voivat olla täynnä, joten auton voi jättää myös keskustaan ja kävellä Matkakeskuksen ylikulkusillan kautta.' },
      ],
      en: [
        { q: 'When is the Finlandia Marathon 2027?', a: 'The Finlandia Marathon takes place in Jyväskylä on 17–18 September 2027. The marathon starts on Saturday at 12:00 and the half marathon at 15:15. On Friday the 5 km run and the marathon relay start at 17:30 and the 10 km Valon Kymppi at 20:00. The organiser may still adjust the schedule.' },
        { q: 'Where does the Finlandia Marathon start?', a: 'All distances start on Lutakonaukio square. The route mostly follows the flat Rantaraitti lakeside trail, and the event centre is at Jyväskylän Paviljonki.' },
        { q: 'How much does it cost to take part?', a: 'In 2027 the marathon costs €59–85, the half marathon €54–80, the 10 km Valon Kymppi €44–55, the 5 km run €27–37 and the marathon relay €155–180 per team. Prices are lowest if you register by 31 May. Registration: finlandiamarathon.fi.' },
        { q: 'Where do I collect my race number?', a: 'Numbers are handed out at Jyväskylän Paviljonki on Friday 17 September 14:00–20:00 and Saturday 18 September 9:00–14:15. The entrance is on Uno Savolankatu. Someone else can collect your number for you.' },
        { q: 'Where can I park during the marathon?', a: 'The nearest car parks are P-Paviljonki 1 (Satamakatu 3) and P-Paviljonki 2 (Uno Savolankatu 6). They may be full, so you can also park in the city centre and walk over the travel centre footbridge.' },
      ],
    },
    fi: {
      hero: {
        eyebrow: 'Tapahtuma · Syyskuu',
        title: 'Finlandia Marathon 2027',
        subtitle: 'Jyväskylän maratonklassikko 17.–18.9.2027. Lähtö Lutakonaukiolta.',
      },
      about:
        'Finlandia Marathon on kaksipäiväinen juoksutapahtuma Jyväskylässä. Kaikki matkat lähtevät Lutakonaukiolta, ja reitti kulkee pääosin tasaista Jyväskylän Rantaraittia pitkin. Valittavana on maraton, puolimaraton, kymmenen ja viiden kilometrin juoksut sekä maratonviesti. Tapahtumakeskus on Jyväskylän Paviljongissa.',
      highlights: [
        'Pe 17.9. klo 17.30 Finlandia Vitonen ja Finlandiaviesti',
        'Pe 17.9. klo 20.00 Valon Kymppi',
        'La 18.9. klo 12.00 maraton',
        'La 18.9. klo 15.15 puolimaraton',
        'Ilmoittautuminen: finlandiamarathon.fi',
      ],
      pitch:
        'Finlandia Marathon — sponsoripaketit ja tapahtumakohtainen näkyvyys reittikartalla ja huoltopisteillä.',
    },
    en: {
      hero: {
        eyebrow: 'Event · September',
        title: 'Finlandia Marathon 2027',
        subtitle: 'Jyväskylä’s marathon classic, 17–18 September 2027. Starts on Lutakonaukio square.',
      },
      about:
        'The Finlandia Marathon is a two-day running event in Jyväskylä. All distances start on Lutakonaukio square, and the route mostly follows the flat Rantaraitti lakeside trail. You can choose the marathon, half marathon, 10 km, 5 km or the marathon relay. The event centre is at Jyväskylän Paviljonki.',
      highlights: [
        'Fri 17 Sep 17:30 Finlandia Vitonen (5 km) and marathon relay',
        'Fri 17 Sep 20:00 Valon Kymppi (10 km)',
        'Sat 18 Sep 12:00 marathon',
        'Sat 18 Sep 15:15 half marathon',
        'Registration: finlandiamarathon.fi',
      ],
      pitch:
        'Finlandia Marathon — sponsor packages and event-specific visibility on the route map and aid stations.',
    },
  },

  /* -------- Kansainväliset Suurmarkkinat -------- */
  {
    slug: 'kansainvaliset-suurmarkkinat',
    kind: 'event',
    category: 'festivals-culture',
    themeColor: '#fbbf24',
    themeRgb: [251, 191, 36],
    image: '/images/featured/festivals-culture/suurmarkkinat-sveitsi.jpg',
    url: 'https://www.eurooppamarkkinat.fi/jyvaskyla/',
    email: 'tmk@markkina.net',
    phone: '+358 20 749 8700',
    address: 'Lutakonaukio, 40100 Jyväskylä',
    seo: {
      title: 'Kansainväliset Suurmarkkinat Jyväskylä 10.–13.6.2027',
      description:
        'Kansainväliset Suurmarkkinat Lutakonaukiolla Jyväskylässä 10.–13.6.2027. Myyjiä yli 30 maasta, ruokaa ja käsitöitä. Aukioloajat ja maksuton sisäänpääsy.',
    },
    facts: [
      { fi: { label: 'Päivämäärät', value: '10.–13.6.2027' }, en: { label: 'Dates', value: '10–13 Jun 2027' } },
      { fi: { label: 'Aukiolot', value: 'To–La 10–20 · Su 10–18' }, en: { label: 'Hours', value: 'Thu–Sat 10:00–20:00 · Sun 10:00–18:00' } },
      { fi: { label: 'Sijainti', value: 'Lutakonaukio, Jyväskylä' }, en: { label: 'Location', value: 'Lutakonaukio square, Jyväskylä' } },
      { fi: { label: 'Maita', value: 'Yli 30 maan myyjät + suomalaiset alueet' }, en: { label: 'Countries', value: 'Vendors from 30+ countries + Finnish regions' } },
      { fi: { label: 'Sisäänpääsy', value: 'Maksuton' }, en: { label: 'Entry', value: 'Free' } },
      { fi: { label: 'Järjestäjä', value: 'TMK Tori- ja markkinakaupan palvelukeskus Oy' }, en: { label: 'Organizer', value: 'TMK Tori- ja markkinakaupan palvelukeskus Oy' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Tapahtuma · Kesäkuu',
        title: 'Kansainväliset Suurmarkkinat',
        subtitle: '10.–13.6.2027 Lutakonaukiolla — yli 30 maan myyjät, käsityöt, kansainvälinen ruoka ja lapsille karnevaaliattraktioita.',
      },
      about:
        'Jyväskylän Kansainväliset Suurmarkkinat tuovat Lutakonaukiolle yli 30 maan myyjät kesäkuun toisena viikonloppuna. Tarjolla erikoistuotteita, kansainvälisiä ruokapisteitä, käsitöitä, tekstiilejä ja lasten karnevaalia — konsepti perustuu siihen, että tuottajat itse esittelevät ja myyvät tuotteitaan.',
      highlights: [
        'To 10.6. 10–20 · Pe 11.6. 10–20 · La 12.6. 10–20 · Su 13.6. 10–18',
        'Yli 30 maan myyjät + suomalaiset alueet',
        'Kansainväliset ruokapisteet, käsityöt, tekstiilit, erikoistuotteet',
        'Lasten karnevaaliattraktioita',
        'Maksuton sisäänpääsy',
        'Järjestäjä: TMK Tori- ja markkinakaupan palvelukeskus Oy · +358 20 749 8700 · tmk@markkina.net',
        'eurooppamarkkinat.fi/jyvaskyla',
      ],
      pitch:
        'Suurmarkkinat tuovat Lutakonaukiolle tuhansia kävijöitä neljän päivän aikana. Brändi- ja sponsorinäkyvyys tapahtumasivulla tavoittaa kesäkauden avausyleisön.',
    },
    en: {
      hero: {
        eyebrow: 'Event · June',
        title: 'International Grand Markets',
        subtitle: '10–13 June 2027 on Lutakonaukio — vendors from 30+ countries, crafts, international food and a children’s carnival.',
      },
      about:
        'Jyväskylä International Grand Markets bring vendors from over 30 countries to Lutakonaukio for the second weekend of June. The market features specialty goods, international food stations, crafts, textiles and a children’s carnival — built on the idea that producers themselves present and sell their products.',
      highlights: [
        'Thu–Sat 10:00–20:00 · Sun 10:00–18:00',
        'Vendors from 30+ countries + Finnish regions',
        'International food stations, crafts, textiles, specialty goods',
        'Children’s carnival attractions',
        'Free entry',
        'Operator: TMK Tori- ja markkinakaupan palvelukeskus Oy · +358 20 749 8700 · tmk@markkina.net',
        'eurooppamarkkinat.fi/jyvaskyla',
      ],
      pitch:
        'The Grand Markets pull thousands of visitors to Lutakonaukio over four days — strong brand and sponsor visibility for the early-summer audience.',
    },
  },

  // Source: littleitaly.fi and jyvaskyla.fi events 2027 (checked 20 Dec 2026).
  {
    slug: 'little-italy',
    kind: 'event',
    category: 'festivals-culture',
    themeColor: '#fb7185',
    themeRgb: [251, 113, 133],
    image: '/images/featured/festivals-culture/lutakonaukio-3.jpg',
    url: 'https://www.littleitaly.fi/',
    email: null,
    phone: null,
    address: 'Lutakonaukio, 40100 Jyväskylä',
    seo: {
      title: 'Little Italy Festival Jyväskylä 2027: ajankohta ja paikka',
      description:
        'Little Italy Festival tuo italialaisen ruoan ja musiikin Jyväskylään alustavasti 12.–14.8.2027. Maksuton sisäänpääsy. Katso, mitä ajankohdasta tiedetään.',
    },
    facts: [
      { fi: { label: 'Päivämäärät', value: '12.–14.8.2027 (alustava)' }, en: { label: 'Dates', value: '12–14 Aug 2027 (preliminary)' } },
      { fi: { label: 'Sijainti', value: 'Lutakonaukio (paikka vahvistetaan)' }, en: { label: 'Location', value: 'Lutakonaukio square (venue to be confirmed)' } },
      { fi: { label: 'Sisäänpääsy', value: 'Maksuton' }, en: { label: 'Entry', value: 'Free' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Tapahtuma · Elokuu',
        title: 'Little Italy Festival 2027',
        subtitle: 'Italialaista ruokaa ja musiikkia Lutakossa elokuussa. Alustava ajankohta on 12.–14.8.2027.',
      },
      about:
        'Little Italy Festival kiertää Suomen kaupunkeja italialaisen ruoan, elävän musiikin ja pitkän yhteisen pöydän kanssa. Elokuussa 2026 festivaali järjestettiin Lutakonaukiolla. Vuoden 2027 ajankohta Jyväskylässä on alustavasti 12.–14.8., ja järjestäjä vahvistaa päivät ja paikan myöhemmin.',
      highlights: [
        'Alustava ajankohta 12.–14.8.2027, järjestäjä vahvistaa myöhemmin',
        'Italialaista ruokaa ja elävää musiikkia',
        'Maksuton sisäänpääsy',
        'Ajantasaiset tiedot: littleitaly.fi',
      ],
      pitch:
        'Little Italy tuo ruoan ystävät Lutakonaukiolle elokuussa. Kysy näkyvyydestä tapahtumasivulla.',
    },
    en: {
      hero: {
        eyebrow: 'Event · August',
        title: 'Little Italy Festival 2027',
        subtitle: 'Italian food and music in Lutakko in August. Preliminary dates are 12–14 August 2027.',
      },
      about:
        'Little Italy Festival tours Finnish cities with Italian food, live music and one long shared table. In August 2026 the festival was held on Lutakonaukio square. The 2027 dates in Jyväskylä are preliminarily 12–14 August, and the organiser will confirm the dates and venue later.',
      highlights: [
        'Preliminary dates 12–14 August 2027, to be confirmed by the organiser',
        'Italian food and live music',
        'Free entry',
        'Latest information: littleitaly.fi',
      ],
      pitch:
        'Little Italy brings food lovers to Lutakonaukio in August. Ask about visibility on the event page.',
    },
  },

  // Source: vauhtikiihtyyfestival.fi/jyvaskyla-2027 (checked 20 Dec 2026).
  {
    slug: 'vauhti-kiihtyy',
    kind: 'event',
    category: 'festivals-culture',
    themeColor: '#fb7185',
    themeRgb: [251, 113, 133],
    image: '/images/featured/festivals-culture/gallery-1.jpg',
    url: 'https://vauhtikiihtyyfestival.fi/jyvaskyla-2027/',
    email: 'info@vauhtikiihtyyfestivaali.fi',
    phone: null,
    address: 'Lutakonaukio, 40100 Jyväskylä',
    seo: {
      title: 'Vauhti Kiihtyy! Jyväskylä 27.–28.8.2027: liput ja tiedot',
      description:
        'Vauhti Kiihtyy! -festivaali Lutakonaukiolla Jyväskylässä 27.–28.8.2027. Katso päivät, ikäraja K-18, esiintyjätilanne ja mistä liput ostetaan.',
    },
    facts: [
      { fi: { label: 'Päivämäärät', value: '27.–28.8.2027' }, en: { label: 'Dates', value: '27–28 Aug 2027' } },
      { fi: { label: 'Sijainti', value: 'Lutakonaukio, Jyväskylä' }, en: { label: 'Location', value: 'Lutakonaukio square, Jyväskylä' } },
      { fi: { label: 'Ikäraja', value: 'K-18' }, en: { label: 'Age limit', value: '18+' } },
      { fi: { label: 'Liput', value: 'vauhtikiihtyyfestival.fi' }, en: { label: 'Tickets', value: 'vauhtikiihtyyfestival.fi' } },
      { fi: { label: 'Järjestäjä', value: 'Rauhala Events Oy' }, en: { label: 'Organizer', value: 'Rauhala Events Oy' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Tapahtuma · Elokuu',
        title: 'Vauhti Kiihtyy! Jyväskylä 2027',
        subtitle: 'Kaksipäiväinen musiikkifestivaali Lutakonaukiolla 27.–28.8.2027.',
      },
      about:
        'Vauhti Kiihtyy! on musiikkifestivaali, joka kiertää Suomen kaupunkeja. Jyväskylässä se järjestetään Lutakonaukiolla perjantaista lauantaihin 27.–28.8.2027. Vuoden 2027 esiintyjät julkistetaan myöhemmin.',
      highlights: [
        'Pe–la 27.–28.8.2027 Lutakonaukiolla',
        'Esiintyjät julkistetaan myöhemmin',
        'Ikäraja K-18',
        'Liput: vauhtikiihtyyfestival.fi',
      ],
      pitch:
        'Vauhti Kiihtyy! päättää Lutakonaukion festivaalikesän. Kysy näkyvyydestä tapahtumasivulla.',
    },
    en: {
      hero: {
        eyebrow: 'Event · August',
        title: 'Vauhti Kiihtyy! Jyväskylä 2027',
        subtitle: 'A two-day music festival on Lutakonaukio square, 27–28 August 2027.',
      },
      about:
        'Vauhti Kiihtyy! is a music festival that tours Finnish cities. In Jyväskylä it takes place on Lutakonaukio square from Friday to Saturday, 27–28 August 2027. The 2027 line-up will be announced later.',
      highlights: [
        'Fri–Sat 27–28 August 2027 on Lutakonaukio',
        'Line-up to be announced',
        'Age limit 18+',
        'Tickets: vauhtikiihtyyfestival.fi',
      ],
      pitch:
        'Vauhti Kiihtyy! closes the festival summer on Lutakonaukio. Ask about visibility on the event page.',
    },
  },

  // Source: wemmi.fi (checked 20 Dec 2026).
  {
    slug: 'wemmi',
    kind: 'event',
    category: 'festivals-culture',
    themeColor: '#fbbf24',
    themeRgb: [251, 191, 36],
    image: '/images/featured/business-majoitus/paviljonki.jpg',
    url: 'https://www.wemmi.fi/',
    email: null,
    phone: null,
    address: 'Lutakonaukio 12, 40100 Jyväskylä',
    seo: {
      title: 'Wemmi-sadonkorjuumarkkinat Jyväskylä 18.–19.9.2027',
      description:
        'Wemmi-sadonkorjuumarkkinat Jyväskylän Paviljongilla 18.–19.9.2027. Kotimaista ruokaa, syksyn satoa ja käsitöitä. Aukioloajat ja maksuton sisäänpääsy.',
    },
    facts: [
      { fi: { label: 'Päivämäärät', value: '18.–19.9.2027' }, en: { label: 'Dates', value: '18–19 Sep 2027' } },
      { fi: { label: 'Aukiolot', value: 'La 10–17 · Su 10–16' }, en: { label: 'Hours', value: 'Sat 10:00–17:00 · Sun 10:00–16:00' } },
      { fi: { label: 'Sijainti', value: 'Jyväskylän Paviljonki, sisä- ja ulkoalueet' }, en: { label: 'Location', value: 'Jyväskylän Paviljonki, indoors and outdoors' } },
      { fi: { label: 'Sisäänpääsy', value: 'Maksuton' }, en: { label: 'Entry', value: 'Free' } },
      { fi: { label: 'Järjestäjä', value: 'ProAgria Tapahtumat Oy' }, en: { label: 'Organizer', value: 'ProAgria Tapahtumat Oy' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Tapahtuma · Syyskuu',
        title: 'Wemmi-markkinat 2027',
        subtitle: 'Syksyn satoa, kotimaista ruokaa ja käsitöitä Paviljongilla 18.–19.9.2027.',
      },
      about:
        'Wemmi-sadonkorjuumarkkinat kokoavat kotimaisen ruoan ja käsityöt Jyväskylän Paviljongille. Myynnissä on luomu- ja lähiruokaa, syksyn satoa järvistä, pelloilta ja puutarhoista sekä kotimaisia kädentaidon tuotteita. Markkina-alue on katutasossa, joten liikkuminen onnistuu myös lastenvaunuilla ja apuvälineillä.',
      highlights: [
        'La 18.9. klo 10–17 · Su 19.9. klo 10–16',
        'Kotimaista luomu- ja lähiruokaa sekä syksyn satoa',
        'Kotimaisia käsitöitä, ruoka-annoksia ja kahvilatuotteita',
        'Maksuton sisäänpääsy',
        'Koirat ovat tervetulleita ulkoalueelle, mutta eivät sisätiloihin',
      ],
      pitch:
        'Wemmi tuo ruoan ja käsitöiden ystävät Paviljongille syyskuussa. Kysy näkyvyydestä tapahtumasivulla.',
    },
    en: {
      hero: {
        eyebrow: 'Event · September',
        title: 'Wemmi Harvest Market 2027',
        subtitle: 'Autumn harvest, Finnish food and crafts at Paviljonki, 18–19 September 2027.',
      },
      about:
        'The Wemmi harvest market gathers Finnish food and crafts at Jyväskylän Paviljonki. Stalls sell organic and local food, the autumn harvest from lakes, fields and gardens, and Finnish handicrafts. The market is all at street level, so it is easy to get around with a pram or mobility aid.',
      highlights: [
        'Sat 18 Sep 10:00–17:00 · Sun 19 Sep 10:00–16:00',
        'Finnish organic and local food and the autumn harvest',
        'Finnish crafts, meals and café products',
        'Free entry',
        'Dogs are welcome outdoors but not inside Paviljonki',
      ],
      pitch:
        'Wemmi brings food and craft lovers to Paviljonki in September. Ask about visibility on the event page.',
    },
  },

  /* -------- Konttiravintola Waves -------- */
  {
    slug: 'waves',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: null,
    url: null,
    email: null,
    phone: '050 366 6736',
    address: 'Satamakatu 2 B, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Konttiravintola · länsimaista keittiötä, burgereita ja salaatteja' }, en: { label: 'Type', value: 'Container restaurant · Western cuisine, burgers and salads' } },
      { fi: { label: 'Aukeaa', value: 'Klo 10:30 alkaen' }, en: { label: 'Opens', value: 'From 10:30' } },
      { fi: { label: 'Sijainti', value: 'Satamakatu 2 B — Konttiravintola Mortonin naapurissa' }, en: { label: 'Location', value: 'Satamakatu 2 B — next door to Konttiravintola Morton' } },
      { fi: { label: 'Asiakasarvio', value: 'Google 4,4 / 5 (86 arviota)' }, en: { label: 'Customer rating', value: 'Google 4.4 / 5 (86 reviews)' } },
      { fi: { label: 'Yhteistyö', value: 'Sandels-olutkumppani' }, en: { label: 'Partnership', value: 'Sandels beer partner' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Konttiravintola · Burger',
        title: 'Konttiravintola Waves',
        subtitle: 'Satamakatu 2 B — burgereita ja salaatteja kontista, Sandels-oluella.',
      },
      about:
        'Konttiravintola Waves on Lutakon sataman vilkkaimpia kesäravintoloita Satamakatu 2 B:ssä, Konttiravintola Mortonin naapurissa. Menulla burgereita, salaatteja ja länsimaista pikaruokaa, Sandels-olut kumppanina. Google-arviointi 4,4/5 (86 arviota).',
      highlights: [
        'Burgerit ja salaatit kontti-ravintolasta',
        'Sandels-olutkumppani',
        'Avoinna klo 10:30 alkaen',
        'Sijainti: Satamakatu 2 B, 40100 Jyväskylä',
        'Puhelin: 050 366 6736',
        'Google-arvio 4,4 / 5 (86 arviota)',
      ],
      pitch:
        'Konttiravintola Waves — dedikoitu sivu Lutakko.info-etusivulla, menut ja sponsoroitu kortti Ruoka-osiossa.',
    },
    en: {
      hero: {
        eyebrow: 'Container restaurant · Burgers',
        title: 'Konttiravintola Waves',
        subtitle: 'Satamakatu 2 B — burgers and salads from a container, with Sandels beer.',
      },
      about:
        'Konttiravintola Waves is one of Lutakon Satama’s busiest summer container restaurants at Satamakatu 2 B, right next door to Konttiravintola Morton. The menu features burgers, salads and Western fast food, with Sandels beer as the partner brand. 4.4 / 5 on Google (86 reviews).',
      highlights: [
        'Burgers and salads from a shipping-container kitchen',
        'Sandels beer partner',
        'Open from 10:30',
        'Location: Satamakatu 2 B, 40100 Jyväskylä',
        'Phone: 050 366 6736',
        'Google rating 4.4 / 5 (86 reviews)',
      ],
      pitch:
        'Konttiravintola Waves — dedicated page on Lutakko.info, menus and a sponsored card in the Food section.',
    },
  },
  {
    slug: 'lutakko-ravintola',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#fb923c',
    themeRgb: [251, 146, 60],
    image: null,
    url: 'https://lutakkoravintola.fi/',
    email: null,
    phone: '014 610 068',
    address: 'Schaumanin puistotie 10, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Pizzeria ja ravintola' }, en: { label: 'Type', value: 'Pizzeria and restaurant' } },
      { fi: { label: 'Lounas', value: 'Buffet arkisin 10:30–14:00, 12,50 €' }, en: { label: 'Lunch', value: 'Buffet on weekdays 10:30–14:00, €12.50' } },
      { fi: { label: 'Palvelut', value: 'Ravintola, nouto ja kotiinkuljetus' }, en: { label: 'Services', value: 'Dine-in, takeaway and home delivery' } },
      { fi: { label: 'Sijainti', value: 'Entinen Schaumanin vaneritehdas' }, en: { label: 'Location', value: 'Former Schauman plywood factory' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Pizzeria · Ravintola',
        title: 'Lutakko Ravintola',
        subtitle: 'Pizzaa, kebabia ja arkilounasta vanhassa vaneritehtaassa.',
      },
      about:
        'Lutakko Ravintola toimii entisen Schaumanin vaneritehtaan tiloissa, jotka rakennettiin 1920-luvulla. Listalla on pizzoja, kebabeja, pihvejä, burgereita, pastoja ja salaatteja. Arkisin tarjolla on lounasbuffet, jossa on vaihtuva pääruoka, salaattipöytä, juomat ja pieni jälkiruoka.',
      highlights: [
        'Pizzat, kebabit, pihvit, burgerit, pastat ja salaatit',
        'Lounasbuffet arkisin 10:30–14:00, 12,50 €',
        'Nouto ja kotiinkuljetus',
        'Lyhyt kävelymatka Paviljongista ja satamasta',
        'Osoite: Schaumanin puistotie 10, 40100 Jyväskylä',
      ],
      pitch:
        'Lutakko Ravintola — oma sivu Lutakko.infossa ja näkyvyys Ruoka & Sauna -osiossa. Ota sivu haltuun ja pidä tiedot ajan tasalla.',
    },
    en: {
      hero: {
        eyebrow: 'Pizzeria · Restaurant',
        title: 'Lutakko Ravintola',
        subtitle: 'Pizza, kebab and weekday lunch in an old plywood factory.',
      },
      about:
        'Lutakko Ravintola is housed in the former Schauman plywood factory, built in the 1920s. The menu covers pizzas, kebabs, steaks, burgers, pasta and salads. On weekdays there is a lunch buffet with a changing main course, a salad table, drinks and a small dessert.',
      highlights: [
        'Pizzas, kebabs, steaks, burgers, pasta and salads',
        'Lunch buffet on weekdays 10:30–14:00, €12.50',
        'Takeaway and home delivery',
        'A short walk from Paviljonki and the harbour',
        'Address: Schaumanin puistotie 10, 40100 Jyväskylä',
      ],
      pitch:
        'Lutakko Ravintola — its own page on Lutakko.info and visibility in the Dine & Sauna section. Claim the page and keep the details up to date.',
    },
  },
  {
    slug: 'fiilu',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#a3e635',
    themeRgb: [163, 230, 53],
    image: null,
    url: 'https://www.compass-group.fi/ravintolat-ja-ruokalistat/foodco/kaupungit/jyvaskyla/fiilu/',
    email: 'fiilu@compass-group.fi',
    phone: null,
    address: 'Piippukatu 11, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Lounasravintola Innova 1:ssä' }, en: { label: 'Type', value: 'Lunch restaurant in Innova 1' } },
      { fi: { label: 'Lounas', value: 'Arkisin 10:45–13:00, 13,00 €' }, en: { label: 'Lunch', value: 'Weekdays 10:45–13:00, €13.00' } },
      { fi: { label: 'Opiskelijat', value: 'Opiskelijalounas alkaen 3,10 €' }, en: { label: 'Students', value: 'Student lunch from €3.10' } },
      { fi: { label: 'Joulutauko', value: 'Suljettu 21.–27.12.2026, normaalit ajat 11.1.2027 alkaen' }, en: { label: 'Christmas break', value: 'Closed 21–27 December 2026, normal hours from 11 January 2027' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Lounasravintola',
        title: 'Fiilu',
        subtitle: 'Arkilounasta Innova 1:ssä, myös vegaanisena.',
      },
      about:
        'Fiilu on Compass Groupin lounasravintola Innova 1 -talossa Piippukadulla. Lounaalla on tarjolla useita vaihtoehtoja, myös kasvis- tai vegaaniruokaa, ja lista vaihtuu päivittäin. Päivän ruokalista on ravintolan omilla sivuilla.',
      highlights: [
        'Lounas arkisin 10:45–13:00, 13,00 €',
        'Opiskelijalounas alkaen 3,10 €',
        'Kasvis- tai vegaanivaihtoehto',
        'Päivittäin vaihtuva lista',
        'Osoite: Piippukatu 11, 40100 Jyväskylä',
      ],
      pitch:
        'Fiilu — oma sivu Lutakko.infossa ja näkyvyys Ruoka & Sauna -osiossa. Ota sivu haltuun ja pidä tiedot ajan tasalla.',
    },
    en: {
      hero: {
        eyebrow: 'Lunch restaurant',
        title: 'Fiilu',
        subtitle: 'Weekday lunch in Innova 1, with vegan options.',
      },
      about:
        'Fiilu is a Compass Group lunch restaurant in the Innova 1 building on Piippukatu. Lunch comes with several options, including vegetarian or vegan food, and the menu changes daily. The menu of the day is on the restaurant’s own website.',
      highlights: [
        'Lunch on weekdays 10:45–13:00, €13.00',
        'Student lunch from €3.10',
        'Vegetarian or vegan option',
        'Menu changes daily',
        'Address: Piippukatu 11, 40100 Jyväskylä',
      ],
      pitch:
        'Fiilu — its own page on Lutakko.info and visibility in the Dine & Sauna section. Claim the page and keep the details up to date.',
    },
  },
  {
    slug: 'ravintola-cube',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: null,
    url: 'https://juvenes.fi/en/restaurant-cube/',
    email: 'cube@juvenes.fi',
    phone: '0207 600 160',
    address: 'Piippukatu 2, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Lounasravintola ja kahvila Jamkin Lutakon kampuksella' }, en: { label: 'Type', value: 'Lunch restaurant and café on Jamk’s Lutakko campus' } },
      { fi: { label: 'Lounas', value: 'Ma–to 10:30–17:00, pe 10:30–16:00' }, en: { label: 'Lunch', value: 'Mon–Thu 10:30–17:00, Fri 10:30–16:00' } },
      { fi: { label: 'Aukiolot', value: 'Ma–to 7:45–17:00, pe 7:45–16:00' }, en: { label: 'Hours', value: 'Mon–Thu 7:45–17:00, Fri 7:45–16:00' } },
      { fi: { label: 'Joulutauko', value: 'Suljettu 21.12.2026–3.1.2027, poikkeusajat 4.–8.1.2027' }, en: { label: 'Christmas break', value: 'Closed 21 December 2026 – 3 January 2027, special hours 4–8 January 2027' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Lounasravintola · Kahvila',
        title: 'Ravintola Cube',
        subtitle: 'Lounasta ja kahvia Jamkin Lutakon kampuksella, kaikille avoinna.',
      },
      about:
        'Ravintola Cube on Juveneksen lounasravintola ja kahvila Jyväskylän ammattikorkeakoulun Lutakon kampuksella, Matkakeskuksen vieressä. Se palvelee opiskelijoiden lisäksi kaikkia lounas- ja kahvila-asiakkaita. Vegaaninen lounas on tarjolla joka päivä.',
      highlights: [
        'Aamiainen arkisin 7:45–10:00',
        'Lounas ma–to 10:30–17:00, pe 10:30–16:00',
        'Vegaaninen lounasvaihtoehto joka päivä',
        'Opiskelijalounas 3,10 €',
        'Osoite: Piippukatu 2, 40100 Jyväskylä',
      ],
      pitch:
        'Ravintola Cube — oma sivu Lutakko.infossa ja näkyvyys Ruoka & Sauna -osiossa. Ota sivu haltuun ja pidä tiedot ajan tasalla.',
    },
    en: {
      hero: {
        eyebrow: 'Lunch restaurant · Café',
        title: 'Ravintola Cube',
        subtitle: 'Lunch and coffee on Jamk’s Lutakko campus, open to everyone.',
      },
      about:
        'Ravintola Cube is a Juvenes lunch restaurant and café on the Lutakko campus of Jamk University of Applied Sciences, next to the Travel Centre. It serves all lunch and café customers, not only students. A vegan lunch is available every day.',
      highlights: [
        'Breakfast on weekdays 7:45–10:00',
        'Lunch Mon–Thu 10:30–17:00, Fri 10:30–16:00',
        'Vegan lunch option every day',
        'Student lunch €3.10',
        'Address: Piippukatu 2, 40100 Jyväskylä',
      ],
      pitch:
        'Ravintola Cube — its own page on Lutakko.info and visibility in the Dine & Sauna section. Claim the page and keep the details up to date.',
    },
  },
  {
    slug: 'lutakon-teeleidi',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#f472b6',
    themeRgb: [244, 114, 182],
    image: null,
    url: 'https://teeleidi.fi/lutakon-teeleidi',
    email: 'info@teeleidi.fi',
    phone: '010 336 0670',
    address: 'Schaumanin puistotie 2, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Teekahvila ja teekauppa' }, en: { label: 'Type', value: 'Tea room and tea shop' } },
      { fi: { label: 'Aukiolot', value: 'Ti–pe 11–19, la 12–17' }, en: { label: 'Hours', value: 'Tue–Fri 11–19, Sat 12–17' } },
      { fi: { label: 'Rakennus', value: 'Schaumanin tehtaanjohtajan yli satavuotias asunto' }, en: { label: 'Building', value: 'Over 100-year-old home of the Schauman factory manager' } },
      { fi: { label: 'Juhlatila', value: 'Flyygeli-Sali noin 35 hengelle' }, en: { label: 'Private events', value: 'Flyygeli-Sali hall for about 35 guests' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Teekahvila',
        title: 'Lutakon Teeleidi',
        subtitle: 'Teetä ja oman keittiön herkkuja yli satavuotiaassa talossa.',
      },
      about:
        'Lutakon Teeleidi on teekahvila ja teekauppa talossa, joka oli aikanaan Schaumanin tehtaanjohtajan asunto. Rakennuksen on suunnitellut Yrjö Blomstedt. Tarjolla on laaja teevalikoima ja oman keittiön herkkuja, ja yläkerrassa on juhlatila ryhmille.',
      highlights: [
        'Laaja teevalikoima ja teekauppa',
        'Oman keittiön herkut',
        'Juhlatila noin 35 hengelle ja pienempiä kabinetteja',
        'Saunatilat enintään 20 hengen ryhmille',
        'Osoite: Schaumanin puistotie 2, 40100 Jyväskylä',
      ],
      pitch:
        'Lutakon Teeleidi — oma sivu Lutakko.infossa ja näkyvyys Ruoka & Sauna -osiossa. Ota sivu haltuun ja pidä tiedot ajan tasalla.',
    },
    en: {
      hero: {
        eyebrow: 'Tea room',
        title: 'Lutakon Teeleidi',
        subtitle: 'Tea and homemade treats in a house over a century old.',
      },
      about:
        'Lutakon Teeleidi is a tea room and tea shop in a house that was once the home of the Schauman factory manager, designed by Yrjö Blomstedt. It offers a wide range of teas and treats from its own kitchen, and there is a function room upstairs for groups.',
      highlights: [
        'Wide range of teas and a tea shop',
        'Treats from its own kitchen',
        'Function room for about 35 guests and smaller private rooms',
        'Sauna facilities for groups of up to 20',
        'Address: Schaumanin puistotie 2, 40100 Jyväskylä',
      ],
      pitch:
        'Lutakon Teeleidi — its own page on Lutakko.info and visibility in the Dine & Sauna section. Claim the page and keep the details up to date.',
    },
  },
  {
    slug: 'kavaljeeri',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#fbbf24',
    themeRgb: [251, 191, 36],
    image: '/images/featured/marina-recreation/satama-jarvelta.jpg',
    url: 'https://kavaljeeri.fi/',
    email: 'info.kavaljeeri@gmail.com',
    phone: '044 746 3712',
    address: 'Satamakatu 8, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Ravintolalaiva ja aurinkoterassi' }, en: { label: 'Type', value: 'Restaurant ship and sun terrace' } },
      { fi: { label: 'Sijainti', value: 'Lutakon satama, laituri 3' }, en: { label: 'Location', value: 'Lutakko harbour, pier 3' } },
      { fi: { label: 'Kausi', value: 'Kesäkausi, aukiolot sään mukaan' }, en: { label: 'Season', value: 'Summer season, hours depend on the weather' } },
      { fi: { label: 'Ryhmät', value: 'Yksityistilaisuudet, 040 353 2100' }, en: { label: 'Groups', value: 'Private events, 040 353 2100' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Ravintolalaiva',
        title: 'Ravintolalaiva Kavaljeeri II',
        subtitle: 'Ruokaa, juomia ja aurinkoterassi sataman laiturissa 3.',
      },
      about:
        'Ravintolalaiva Kavaljeeri II on Lutakon satamassa laiturissa 3. Laivalla on aurinkoterassi ja uudistetut sisätilat, joten syömään pääsee myös sateella. Ajankohtaiset aukioloajat ja ohjelma löytyvät laivan omilta sivuilta ja somesta.',
      highlights: [
        'Aurinkoterassi satamassa',
        'Ruokaa ja juomia, sisätilat myös sadepäiville',
        'Yksityistilaisuudet ryhmille',
        'Sijainti: Satamakatu 8, laituri 3',
      ],
      pitch:
        'Ravintolalaiva Kavaljeeri II — oma sivu Lutakko.infossa ja näkyvyys Ruoka & Sauna -osiossa. Ota sivu haltuun ja pidä tiedot ajan tasalla.',
    },
    en: {
      hero: {
        eyebrow: 'Restaurant ship',
        title: 'Restaurant ship Kavaljeeri II',
        subtitle: 'Food, drinks and a sun terrace at pier 3 in the harbour.',
      },
      about:
        'The restaurant ship Kavaljeeri II is moored at pier 3 in Lutakko harbour. It has a sun terrace and renovated indoor seating, so you can eat on board in the rain too. Current opening hours and events are on the ship’s own website and social media.',
      highlights: [
        'Sun terrace in the harbour',
        'Food and drinks, with indoor seating for rainy days',
        'Private events for groups',
        'Location: Satamakatu 8, pier 3',
      ],
      pitch:
        'Restaurant ship Kavaljeeri II — its own page on Lutakko.info and visibility in the Dine & Sauna section. Claim the page and keep the details up to date.',
    },
  },

  {
    slug: 'alvar-aalto-vene',
    kind: 'venue',
    category: 'marina-recreation',
    themeColor: '#fb923c',
    themeRgb: [251, 146, 60],
    image: '/images/featured/marina-recreation/aalto-vene.jpg',
    url: 'https://visitjyvaskyla.fi/kohteet/alvaraalto-aallon-vene/',
    email: null,
    phone: null,
    address: 'Satamankärki, Lutakon satama, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Vene', value: 'Nemo propheta in patria, 1954–1955' }, en: { label: 'Boat', value: 'Nemo propheta in patria, 1954–1955' } },
      { fi: { label: 'Suunnittelija', value: 'Alvar Aalto' }, en: { label: 'Designer', value: 'Alvar Aalto' } },
      { fi: { label: 'Mitat', value: 'Pituus 10 m, leveys 2,5 m' }, en: { label: 'Size', value: '10 m long, 2.5 m wide' } },
      { fi: { label: 'Sijainti', value: 'Saunaravintola Sataman Viilun vieressä' }, en: { label: 'Location', value: 'Next to Sauna restaurant Sataman Viilu' } },
      { fi: { label: 'Esteettömyys', value: 'Pääsy pyörätuolilla' }, en: { label: 'Accessibility', value: 'Wheelchair accessible' } },
    ],
    seo: {
      title: 'Alvar Aallon vene Lutakon satamassa, Jyväskylä',
      description: 'Alvar Aallon suunnittelema vene Nemo propheta in patria on esillä Lutakon satamassa Sataman Viilun vieressä. Veneen tarina ja lyhyt esittely Aallosta.',
    },
    faq: {
      fi: [
        { q: 'Kuka oli Alvar Aalto?', a: 'Alvar Aalto (1898–1976) on yksi kansainvälisesti tunnetuimmista suomalaisista arkkitehdeista ja muotoilijoista. Hän syntyi Kuortaneella, muutti viisivuotiaana Jyväskylään, kävi täällä koulunsa ja perusti kaupunkiin ensimmäisen arkkitehtitoimistonsa vuonna 1923. Hän suunnitteli rakennuksiinsa usein myös huonekalut ja valaisimet.' },
        { q: 'Mitä veneen nimi tarkoittaa?', a: 'Nemo propheta in patria on latinaa ja tarkoittaa, ettei kukaan ole profeetta omalla maallaan.' },
        { q: 'Mitä muita Aallon kohteita Jyväskylässä on?', a: 'Säynätsalon kunnantalo, Muuratsalon koetalo ja Jyväskylän yliopiston Aalto-kampus kuuluvat Aallon arkkitehtuurin 13 kohteeseen, jotka hyväksyttiin Unescon maailmanperintöluetteloon heinäkuussa 2026. Kaupungissa on myös Alvar Aalto -museo.' },
      ],
      en: [
        { q: 'Who was Alvar Aalto?', a: 'Alvar Aalto (1898–1976) is one of the internationally best-known Finnish architects and designers. Born in Kuortane, he moved to Jyväskylä at the age of five, went to school here and founded his first architecture office in the city in 1923. He often designed the furniture and lighting for his buildings too.' },
        { q: 'What does the boat’s name mean?', a: 'Nemo propheta in patria is Latin for “nobody is a prophet in their own land”.' },
        { q: 'What other Aalto sites are there in Jyväskylä?', a: 'Säynätsalo Town Hall, Muuratsalo Experimental House and the University of Jyväskylä’s Aalto Campus are among the 13 Aalto sites inscribed on the UNESCO World Heritage List in July 2026. The city also has the Alvar Aalto Museum.' },
      ],
    },
    fi: {
      hero: {
        eyebrow: 'Näyttely · Arkkitehtuuri',
        title: 'Alvar Aallon vene',
        subtitle: 'Nemo propheta in patria omassa lasipaviljongissaan sataman kärjessä.',
      },
      about:
        'Alvar Aalto suunnitteli veneen matkoihin, joita hän teki vaimonsa Elissa Aallon kanssa kesäpaikkaansa Muuratsalon koetalolle. Puuveneen rakensivat Säynätsalossa vuosina 1954–1955 veneenveistäjä Lauri Kosola ja kirvesmies Väinö Jokinen. Nyt kunnostettu vene on pysyvästi esillä sille rakennetussa suojassa, ja sen yhteydessä on Alvar Aalto -museon pienoisnäyttely. Aalto (1898–1976) on yksi maailman tunnetuimmista suomalaisista arkkitehdeista. Hän kasvoi Jyväskylässä ja perusti tänne ensimmäisen toimistonsa vuonna 1923.',
      highlights: [
        'Mustaksi maalatut kyljet, mahonkiset kannet ja messinkihelat',
        'Veneellä tehtiin myös ostosmatkoja ja kestittiin vieraita',
        'Alvar Aalto -museon pienoisnäyttely veneen yhteydessä',
        'Venesuojan pääsuunnittelija on arkkitehti Tapani Tommila, Sweco',
      ],
      pitch:
        'Alvar Aallon vene — näkyvyyttä Lutakon arkkitehtuurikohteen yhteydessä Kulttuuri & liikunta -osiossa.',
    },
    en: {
      hero: {
        eyebrow: 'Exhibition · Architecture',
        title: 'Alvar Aalto’s boat',
        subtitle: 'Nemo propheta in patria in its own glass shelter at the tip of the harbour.',
      },
      about:
        'Alvar Aalto designed the boat for trips with his wife Elissa Aalto to their summer home, Muuratsalo Experimental House. Boatwright Lauri Kosola and woodworker Väinö Jokinen built it in Säynätsalo in 1954–1955. Now restored, the wooden boat is on permanent display in a shelter made for it, together with a miniature exhibition by the Alvar Aalto Museum. Aalto (1898–1976) is one of the world’s best-known Finnish architects. He grew up in Jyväskylä and founded his first office here in 1923.',
      highlights: [
        'Black-painted sides, mahogany covers and brass fittings',
        'Also used for shopping trips and for hosting guests',
        'Miniature exhibition by the Alvar Aalto Museum',
        'Boat shelter by Sweco, main designer architect Tapani Tommila',
      ],
      pitch:
        'Alvar Aalto’s boat — visibility alongside Lutakko’s architecture landmark in the Culture & sports section.',
    },
  },
  {
    slug: 'k-supermarket-lutakko',
    kind: 'venue',
    category: 'food-sauna',
    themeColor: '#fb923c',
    themeRgb: [251, 146, 60],
    image: '/images/featured/food-sauna/k-supermarket.jpg',
    url: 'https://www.k-ruoka.fi/kauppa/k-supermarket-lutakko',
    email: null,
    phone: '044 775 0754',
    address: 'Lutakonaukio 1, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Ruokakauppa' }, en: { label: 'Type', value: 'Grocery store' } },
      { fi: { label: 'Aukiolot', value: 'Ma–pe 7–22, la 8–22, su 11–22' }, en: { label: 'Hours', value: 'Mon–Fri 7–22, Sat 8–22, Sun 11–22' } },
      { fi: { label: 'Palvelut', value: 'Postin ja Matkahuollon paketit, Veikkaus, salaattibaari, parkkihalli' }, en: { label: 'Services', value: 'Posti and Matkahuolto parcels, Veikkaus, salad bar, parking garage' } },
      { fi: { label: 'Sijainti', value: 'Innova 4, Lutakonaukion laidalla' }, en: { label: 'Location', value: 'Innova 4, on the edge of Lutakonaukio' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Ruokakauppa',
        title: 'K-Supermarket Lutakko',
        subtitle: 'Ruokakauppa Lutakonaukion laidalla, avoinna joka päivä.',
      },
      about:
        'K-Supermarket Lutakko on ruokakauppa Innova 4 -talon katutasossa, lyhyen kävelymatkan päässä satamasta ja Paviljongista. Täältä saa eväät rantaan, veneelle tai hotellihuoneeseen. Juhlapyhien poikkeusajat kannattaa tarkistaa kaupasta.',
      highlights: [
        'Avoinna ma–pe 7–22, la 8–22, su 11–22',
        'Postin pakettiautomaatti ja Matkahuolto',
        'Salaattibaari, sushia ja take away -kahvia',
        'Osoite: Lutakonaukio 1, 40100 Jyväskylä',
      ],
      pitch:
        'K-Supermarket Lutakko — oma sivu Lutakko.infossa ja näkyvyys Ruoka & Sauna -osiossa. Ota sivu haltuun ja pidä tiedot ajan tasalla.',
    },
    en: {
      hero: {
        eyebrow: 'Grocery store',
        title: 'K-Supermarket Lutakko',
        subtitle: 'A grocery store on the edge of Lutakonaukio, open every day.',
      },
      about:
        'K-Supermarket Lutakko is a grocery store on the ground floor of the Innova 4 building, a short walk from the harbour and Paviljonki. Pick up food for the shore, the boat or your hotel room. Check with the store for public holiday hours.',
      highlights: [
        'Open Mon–Fri 7–22, Sat 8–22, Sun 11–22',
        'Posti parcel locker and Matkahuolto',
        'Salad bar, sushi and takeaway coffee',
        'Address: Lutakonaukio 1, 40100 Jyväskylä',
      ],
      pitch:
        'K-Supermarket Lutakko — its own page on Lutakko.info and visibility in the Dine & Sauna section. Claim the page and keep the details up to date.',
    },
  },

  /* -------- Reserved Gym -------- */
  {
    slug: 'reserved-gym',
    kind: 'venue',
    category: 'festivals-culture',
    themeColor: '#22d3ee',
    themeRgb: [34, 211, 238],
    image: null,
    url: 'https://www.reservedgym.fi/',
    email: 'info@reservedgym.fi',
    phone: '+358 50 581 5372',
    address: 'Lutakonaukio 1, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Yksityinen kuntosali (tuntivaraus)' }, en: { label: 'Type', value: 'Private booking gym (hourly)' } },
      { fi: { label: 'Sijainti', value: 'Lutakonaukio 1, panoraamanäkymä aukiolle' }, en: { label: 'Location', value: 'Lutakonaukio 1, panoramic view over the square' } },
      { fi: { label: 'Konsepti', value: 'Varaa koko sali itsellesi tai pienelle ryhmälle (1 + 3 valmentajaa)' }, en: { label: 'Concept', value: 'Book the whole gym for yourself or a small group (1 + 3 trainers)' } },
      { fi: { label: 'Varaus', value: 'erp.asio.fi/onlinekalenturi/reservedgym' }, en: { label: 'Booking', value: 'erp.asio.fi/onlinekalenturi/reservedgym' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Liikunta · Kuntosali',
        title: 'Reserved Gym',
        subtitle: '"Yksityinen kuntosali Jyväskylän keskustassa" — Lutakonaukio 1.',
      },
      about:
        'Reserved Gym on tuntiperusteinen yksityiskuntosali Lutakonaukion laidalla. Varaa koko sali itsellesi tai pienelle ryhmälle — ei kuukausimaksua, vain tuntivarauksia. Sopii personal trainerille ja asiakkaalle (1 + jopa 3 valmentajaa per vuoro). Salin panoraamanäkymä avautuu Lutakonaukiolle.',
      highlights: [
        'Tuntivaraus — koko sali käytössäsi varauksen ajan',
        'Ei kuukausi- tai vuosijäsenmaksua',
        'Panoraamanäkymä Lutakonaukiolle',
        'Sopii personal trainereille (1 valmentaja + 3 asiakasta)',
        'Varaus: erp.asio.fi/onlinekalenturi/reservedgym',
        'Yhteys: info@reservedgym.fi · +358 50 581 5372',
      ],
      pitch:
        'Reserved Gym — Lutakko.info kävijöille suunnattu kuntosalivaraus. Voimme nostaa salin Liikunta-osion ykköskorttina ja ohjata varauksia.',
    },
    en: {
      hero: {
        eyebrow: 'Sports · Gym',
        title: 'Reserved Gym',
        subtitle: '"A private gym in the heart of Jyväskylä" — Lutakonaukio 1.',
      },
      about:
        'Reserved Gym is an hourly-booked private gym at the edge of Lutakonaukio. Reserve the entire facility for yourself or a small group — no monthly fees, just per-use bookings. Ideal for personal trainers and their clients (1 trainer + up to 3 clients per slot). Panoramic view over Lutakonaukio square.',
      highlights: [
        'Hourly booking — the whole gym is yours for the slot',
        'No monthly or annual membership fees',
        'Panoramic view over Lutakonaukio square',
        'Ideal for personal trainers (1 trainer + 3 clients)',
        'Booking: erp.asio.fi/onlinekalenturi/reservedgym',
        'Contact: info@reservedgym.fi · +358 50 581 5372',
      ],
      pitch:
        'Reserved Gym — visitor-facing booking partner for Lutakko.info. We can feature the gym as the top card in the Sports section and route bookings.',
    },
  },

  /* -------- Kielo Innova 1 -------- */
  {
    slug: 'innova-1',
    kind: 'venue',
    category: 'business-majoitus',
    themeColor: '#a78bfa',
    themeRgb: [167, 139, 250],
    image: '/images/featured/business-majoitus/innova-1.jpg',
    url: 'https://www.kielotoimitilat.fi/property/piippukatu-11/',
    email: 'minna.hamalainen@kielotoimitilat.fi',
    phone: '+358 40 564 8042',
    address: 'Piippukatu 11, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Operaattori', value: 'Kielo Toimitilat' }, en: { label: 'Operator', value: 'Kielo Toimitilat' } },
      { fi: { label: 'Sertifikaatti', value: 'BREEAM Very Good · 100 % vihreä sähkö ja kaukolämpö' }, en: { label: 'Certification', value: 'BREEAM Very Good · 100% green electricity & district heating' } },
      { fi: { label: 'Palvelut', value: 'Ravintola Fiilu, kokouskeskus, sauna ("Lutakon Huippu"), parkkihalli + sähköauton lataus, pyöräpaikat + e-pyörät' }, en: { label: 'Amenities', value: 'Fiilu restaurant, conference centre, "Lutakon Huippu" sauna, parking + EV charging, bike storage + e-bikes' } },
      { fi: { label: 'Etäisyydet', value: 'Linja-autoasema 400 m · juna-asema 400 m · lentokenttä 23 km' }, en: { label: 'Distances', value: 'Bus station 400 m · train station 400 m · airport 23 km' } },
      { fi: { label: 'Vuokraus', value: 'Minna Hämäläinen, Key Account Manager' }, en: { label: 'Leasing', value: 'Minna Hämäläinen, Key Account Manager' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Business · Toimitila',
        title: 'Innova 1',
        subtitle: 'Piippukatu 11 — Kielon edustava ja kestävän kehityksen mukainen toimistorakennus Lutakossa.',
      },
      about:
        'Innova 1 on Lutakon sydämessä sijaitseva moderni toimistorakennus, joka yhdistää keskeisen sijainnin, laadukkaat palvelut ja kestävän kehityksen. Joustavat ja muunneltavat toimitilat eri kokoisille yrityksille. BREEAM Very Good -sertifioitu, 100 % vihreä energia.',
      highlights: [
        'Osoite: Piippukatu 11, 40100 Jyväskylä',
        'BREEAM Very Good -sertifikaatti',
        'Ravintola Fiilu, kokouskeskus, sauna ja edustustila "Lutakon Huippu"',
        'Parkkihalli sähköauton latausasemilla; pyöräpaikat ja yhteiskäyttöiset e-pyörät',
        'Linja-autoasema ja juna-asema 400 m päässä',
        'Vuokraus: Minna Hämäläinen +358 40 564 8042 · minna.hamalainen@kielotoimitilat.fi',
      ],
      pitch:
        'Innova 1 — Lutakon yritysverkoston ydin. Lutakko.info voi yhdistää toimistovuokrauksen ja kävijä- / asiakasakvisitiopaketit yhdeksi kanavaksi.',
    },
    en: {
      hero: {
        eyebrow: 'Business · Office',
        title: 'Innova 1',
        subtitle: 'Piippukatu 11 — Kielo’s flagship sustainable office building in the heart of Lutakko.',
      },
      about:
        'Innova 1 is a modern office building in the heart of Lutakko combining central location, premium services and sustainability. Flexible, customisable spaces for companies of every size. BREEAM Very Good certification, 100% green energy.',
      highlights: [
        'Address: Piippukatu 11, 40100 Jyväskylä',
        'BREEAM Very Good certification',
        'Fiilu restaurant, conference centre, sauna and "Lutakon Huippu" representation space',
        'Parking garage with EV charging; bike storage + shared e-bikes',
        'Bus & train stations within 400 m',
        'Leasing: Minna Hämäläinen +358 40 564 8042 · minna.hamalainen@kielotoimitilat.fi',
      ],
      pitch:
        'Innova 1 — the core of Lutakko’s business network. Lutakko.info can bundle office leasing with visitor and client-acquisition packages.',
    },
  },

  /* -------- Kielo Innova 2 -------- */
  {
    slug: 'innova-2',
    kind: 'venue',
    category: 'business-majoitus',
    themeColor: '#a78bfa',
    themeRgb: [167, 139, 250],
    image: '/images/featured/business-majoitus/innova-2.jpg',
    url: 'https://www.kielotoimitilat.fi/property/lutakonaukio-7/',
    email: 'minna.hamalainen@kielotoimitilat.fi',
    phone: '+358 40 564 8042',
    address: 'Lutakonaukio 7, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Operaattori', value: 'Kielo Toimitilat' }, en: { label: 'Operator', value: 'Kielo Toimitilat' } },
      { fi: { label: 'Sertifikaatti', value: 'LEED Platinum · 100 % vihreä energia' }, en: { label: 'Certification', value: 'LEED Platinum · 100% green energy' } },
      { fi: { label: 'Kerroksia', value: '6' }, en: { label: 'Floors', value: '6' } },
      { fi: { label: 'Vapaina nyt', value: '112 m², 163 m², 166 m² yksiköt' }, en: { label: 'Available now', value: '112 m², 163 m², 166 m² units' } },
      { fi: { label: 'Palvelut', value: 'Parkkihalli + EV-lataus, sauna, kokoustilat, aulapalvelu, catering' }, en: { label: 'Amenities', value: 'Parking + EV charging, sauna, meeting rooms, lobby service, catering' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Business · Toimitila',
        title: 'Innova 2',
        subtitle: 'Lutakonaukio 7 — "Kestävää toimitilaa Lutakon sydämessä", LEED Platinum.',
      },
      about:
        'Innova 2 on kuusikerroksinen, LEED Platinum -sertifioitu toimistorakennus Jyväsjärven rannassa, Lutakon ytimessä. Joustavat toimitilakoot, sauna, kokoustilat ja kaikki Innova 1:n palvelut kävelymatkan päässä. Vapaina nyt 112 m², 163 m² ja 166 m² yksiköt.',
      highlights: [
        'Osoite: Lutakonaukio 7, 40100 Jyväskylä',
        '6 kerrosta · LEED Platinum · 100 % vihreä energia',
        'Vapaana 112 m², 163 m², 166 m²',
        'Parkkihalli + EV-lataus, sauna, kokoustilat, aulapalvelu',
        'Naapurin Innova 1:n ravintola, Paviljonki vieressä',
        'Vuokraus: Minna Hämäläinen +358 40 564 8042',
      ],
      pitch:
        'Innova 2 — premium-toimitilakumppani Lutakko.infon Business-osiossa.',
    },
    en: {
      hero: {
        eyebrow: 'Business · Office',
        title: 'Innova 2',
        subtitle: 'Lutakonaukio 7 — "Sustainable office space in Lutakko’s heart", LEED Platinum.',
      },
      about:
        'Innova 2 is a six-storey, LEED Platinum-certified office building on the shore of Jyväsjärvi, at the heart of Lutakko. Flexible unit sizes, sauna, meeting rooms and all Innova 1 services within walking distance. Available now: 112 m², 163 m², 166 m² units.',
      highlights: [
        'Address: Lutakonaukio 7, 40100 Jyväskylä',
        '6 floors · LEED Platinum · 100% green energy',
        'Available: 112 m², 163 m², 166 m²',
        'Parking + EV charging, sauna, meeting rooms, lobby service',
        'Restaurant in adjacent Innova 1; Paviljonki convention centre next door',
        'Leasing: Minna Hämäläinen +358 40 564 8042',
      ],
      pitch:
        'Innova 2 — premium office partner in Lutakko.info’s Business section.',
    },
  },

  /* -------- Jyväskylän Paviljonki -------- */
  {
    slug: 'paviljonki',
    kind: 'venue',
    category: 'business-majoitus',
    themeColor: '#a78bfa',
    themeRgb: [167, 139, 250],
    image: '/images/featured/business-majoitus/paviljonki.jpg',
    url: 'https://www.paviljonki.fi/',
    email: 'paviljonki@paviljonki.fi',
    phone: '+358 14 339 8100',
    address: 'Lutakonaukio 12, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Messukeskus, kongressitalo ja konserttisali (Jyväskylän Messut Oy)' }, en: { label: 'Type', value: 'Exhibition centre, congress house and concert hall (operated by Jyväskylän Messut Oy)' } },
      { fi: { label: 'Slogan', value: '"Suomen monipuolisin tapahtumatalo"' }, en: { label: 'Tagline', value: '"Finland’s most versatile event house"' } },
      { fi: { label: 'Käyttötarkoitukset', value: 'Messut, kongressit, seminaarit, yritystapahtumat, konsertit, gaalat' }, en: { label: 'Use cases', value: 'Trade fairs, congresses, seminars, corporate events, concerts, galas' } },
      { fi: { label: 'Palvelut', value: 'Omat ravintolat, AV-tekniikka, parkkihalli, Paviljonki Productions -tapahtumatuotanto' }, en: { label: 'Services', value: 'In-house restaurants, AV technology, parking, Paviljonki Productions in-house event management' } },
      { fi: { label: 'Tunnettuja tapahtumia 2027', value: 'Secto Rally Finland Servicepark 29.7.–1.8. · messut ja kongressit ympäri vuoden · Jyväskylä Sinfonia -konsertit' }, en: { label: 'Notable events 2027', value: 'Secto Rally Finland Service Park 29 Jul – 1 Aug · trade fairs and congresses year-round · Jyväskylä Sinfonia concerts' } },
      { fi: { label: 'Y-tunnus', value: '0626505-0' }, en: { label: 'Business ID', value: '0626505-0' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Business · Tapahtumatalo',
        title: 'Jyväskylän Paviljonki',
        subtitle: '"Suomen monipuolisin tapahtumatalo" Lutakonaukion vieressä — messut, kongressit, konsertit ja yritystapahtumat saman katon alla.',
      },
      about:
        'Paviljonki on Jyväskylän pääasiallinen tapahtumatalo ja Lutakon ydinrakennuksia: messukeskus, kongressisali ja konserttitila samassa kompleksissa Lutakonaukion laidalla. Operaattorina toimii Jyväskylän Messut Oy. Paikalla järjestetään ympäri vuoden suuria messuja, kongresseja, konsertteja, yritystapahtumia ja gaaloja — sekä toistuvasti Secto Rally Finlandin Servicepark. Talossa toimii myös oma tapahtumatuotantotiimi (Paviljonki Productions).',
      highlights: [
        'Osoite: Lutakonaukio 12, 40100 Jyväskylä',
        '"Suomen monipuolisin tapahtumatalo" — messut, kongressit, konsertit, gaalat',
        'Operaattori: Jyväskylän Messut Oy (Y 0626505-0)',
        'Omat ravintolat, AV-tekniikka, parkkihalli, Paviljonki Productions -tapahtumatuotanto',
        'Tunnettuja tapahtumia 2027: Secto Rally Finland Servicepark 29.7.–1.8., messut ja kongressit ympäri vuoden, Jyväskylä Sinfonia',
        'Yhteys: +358 14 339 8100 · paviljonki@paviljonki.fi · paviljonki.fi',
      ],
      pitch:
        'Paviljonki on Lutakon yritys- ja tapahtumaverkoston ydin. Lutakko.info voi yhdistää näkyvyyspaketit, oheistapahtumat ja kävijöiden palvelut yhden kanavan kautta — etusivun sponsoroitu kortti tai event-takeover -slotti messuviikkojen ympärille.',
    },
    en: {
      hero: {
        eyebrow: 'Business · Event house',
        title: 'Jyväskylän Paviljonki',
        subtitle: '"Finland’s most versatile event house" right beside Lutakonaukio — trade fairs, congresses, concerts and corporate events under one roof.',
      },
      about:
        'Paviljonki is Jyväskylä’s principal event house and one of Lutakko’s core buildings: an exhibition centre, congress hall and concert venue in a single complex beside Lutakonaukio square. Operated by Jyväskylän Messut Oy, it hosts trade fairs, congresses, concerts, corporate events and galas year-round — and is the recurring home of the Secto Rally Finland Service Park. The in-house team Paviljonki Productions handles full event production.',
      highlights: [
        'Address: Lutakonaukio 12, 40100 Jyväskylä',
        '"Finland’s most versatile event house" — trade fairs, congresses, concerts, galas',
        'Operator: Jyväskylän Messut Oy (Business ID 0626505-0)',
        'In-house restaurants, AV technology, parking, Paviljonki Productions event production',
        'Notable events 2027: Secto Rally Finland Service Park 29 Jul – 1 Aug · trade fairs and congresses year-round · Jyväskylä Sinfonia',
        'Contact: +358 14 339 8100 · paviljonki@paviljonki.fi · paviljonki.fi',
      ],
      pitch:
        'Paviljonki is the core of Lutakko’s business and event network. Lutakko.info can route visibility packages, side events and visitor services through one channel — homepage sponsored card or event-takeover slot around major fair weeks.',
    },
  },

  /* -------- Solo Sokos Hotel Paviljonki -------- */
  {
    slug: 'solo-sokos-hotel-paviljonki',
    kind: 'venue',
    category: 'business-majoitus',
    themeColor: '#a78bfa',
    themeRgb: [167, 139, 250],
    image: '/images/featured/business-majoitus/solo-sokos-hotel.jpg',
    url: 'https://www.sokoshotels.fi/hotellit/jyvaskyla/solo-sokos-hotel-paviljonki',
    email: 'Paviljonki.Jyvaskyla@sokoshotels.fi',
    phone: '+358 20 1234 645',
    address: 'Lutakonaukio 10, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Tyyppi', value: 'Sokoksen lippulaiva-hotelli (Solo-konsepti) messu- ja festivaalikävijöille' }, en: { label: 'Type', value: 'Sokos flagship hotel (Solo concept) for fair and festival visitors' } },
      { fi: { label: 'Huonetyypit', value: 'Solo King / Twin / Triple (26–28 m²), Supreme (35 m²), Ultimate (63–100 m²) — myös saunalliset ja terassihuoneet' }, en: { label: 'Room types', value: 'Solo King / Twin / Triple (26–28 m²), Supreme (35 m²), Ultimate (63–100 m²) — incl. rooms with sauna and terrace' } },
      { fi: { label: 'Sauna ja kuntosali', value: 'Ylimmässä kerroksessa järvinäkymin — sauna ma–pe 17–22, la–su myös 8–10; kuntosali ma–pe 6:30–21:30, la–su 7:30–21:30' }, en: { label: 'Sauna & gym', value: 'Top floor with lake views — sauna Mon–Fri 17:00–22:00, Sat–Sun also 08:00–10:00; gym Mon–Fri 06:30–21:30, Sat–Sun 07:30–21:30' } },
      { fi: { label: 'Aamiainen', value: '2. kerros — ma–pe 6:15–10, la–su 7:30–12' }, en: { label: 'Breakfast', value: '2nd floor — Mon–Fri 06:15–10:00, Sat–Sun 07:30–12:00' } },
      { fi: { label: 'Ravintola', value: 'Trattoria Aukio (italialainen) talossa — puu-uunipizzat, pasta, risotto' }, en: { label: 'Restaurant', value: 'Trattoria Aukio (Italian) on-site — wood-oven pizza, pasta, risotto' } },
      { fi: { label: 'Sertifikaatit', value: 'Green Key · Sustainable Travel Finland · "Finland’s Most Trusted Hotel Chain" 2023' }, en: { label: 'Certifications', value: 'Green Key · Sustainable Travel Finland · "Finland’s Most Trusted Hotel Chain" 2023' } },
      { fi: { label: 'Etäisyydet', value: '5 min kävelymatkan keskustasta · matkakeskus vieressä · Paviljongin naapurissa' }, en: { label: 'Distances', value: '5 min walk to city centre · travel centre next door · adjacent to Paviljonki' } },
      { fi: { label: 'Lemmikit', value: 'Lemmikkihuoneita saatavilla' }, en: { label: 'Pets', value: 'Pet-friendly rooms available' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Hotelli · Majoitus',
        title: 'Solo Sokos Hotel Paviljonki',
        subtitle: 'Lutakonaukio 10 — Sokoksen lippulaiva-hotelli messu- ja festivaalikävijöille, vieressä Paviljonki ja vieraslaituri.',
      },
      about:
        'Solo Sokos Hotel Paviljonki on Sokos Hotels -ketjun lippulaiva Jyväskylässä. Hotelli sijaitsee aivan Paviljongin vieressä Lutakonaukiolla, viiden minuutin kävelymatkan päässä keskustasta. Huoneluokat Solo Kingistä Ultimate-terassihuoneeseen, ylimmässä kerroksessa sauna ja kuntosali järvinäkymin, talossa italialainen Trattoria Aukio. Hotelli on Green Key- ja Sustainable Travel Finland -sertifioitu.',
      highlights: [
        'Osoite: Lutakonaukio 10, 40100 Jyväskylä',
        'Sauna ja kuntosali ylimmässä kerroksessa, järvinäkymin',
        'Aamiainen 2. kerroksessa — ma–pe 6:15–10, la–su 7:30–12',
        'Trattoria Aukio (italialainen) talossa — pizzaa, pastaa, risottoa',
        'Huonetyypit Solo King / Twin / Triple, Supreme + sauna, Ultimate Terrace',
        'Ilmainen Wi-Fi ja Chromecast joka huoneessa · sähköauton lataus · kesäpyörät',
        'Green Key · Sustainable Travel Finland · Finland’s Most Trusted Hotel Chain 2023',
        'Lemmikkihuoneita saatavilla',
        'Varaukset: sokoshotels.fi · +358 20 1234 645 · Paviljonki.Jyvaskyla@sokoshotels.fi',
      ],
      pitch:
        'Solo Sokos Hotel Paviljonki on Lutakon ainoa täyden palvelun hotelli ja luonnollinen kumppani messukäynteihin, kongresseihin ja festivaaliviikonloppuihin. Lutakko.info voi yhdistää huonevaraukset Paviljongin ja festivaalien näkyvyyspaketteihin.',
    },
    en: {
      hero: {
        eyebrow: 'Hotel · Accommodation',
        title: 'Solo Sokos Hotel Paviljonki',
        subtitle: 'Lutakonaukio 10 — Sokos flagship hotel for fair and festival visitors, next door to Paviljonki and the guest marina.',
      },
      about:
        'Solo Sokos Hotel Paviljonki is the Sokos Hotels flagship in Jyväskylä. Located right next to Paviljonki on Lutakonaukio, a five-minute walk to the city centre. Room categories from Solo King to the Ultimate Terrace; top floor sauna and gym with lake views; in-house Italian restaurant Trattoria Aukio. Green Key and Sustainable Travel Finland certified.',
      highlights: [
        'Address: Lutakonaukio 10, 40100 Jyväskylä',
        'Sauna and gym on the top floor with lake views',
        'Breakfast on 2nd floor — Mon–Fri 06:15–10:00, Sat–Sun 07:30–12:00',
        'Trattoria Aukio (Italian) on-site — pizza, pasta, risotto',
        'Room types: Solo King / Twin / Triple, Supreme + sauna, Ultimate Terrace',
        'Free Wi-Fi and Chromecast in every room · EV charging · summer bicycles',
        'Green Key · Sustainable Travel Finland · Finland’s Most Trusted Hotel Chain 2023',
        'Pet-friendly rooms available',
        'Bookings: sokoshotels.fi · +358 20 1234 645 · Paviljonki.Jyvaskyla@sokoshotels.fi',
      ],
      pitch:
        'Solo Sokos Hotel Paviljonki is the only full-service hotel in Lutakko — a natural partner for fair visits, congresses and festival weekends. Lutakko.info can bundle room bookings with Paviljonki and festival visibility packages.',
    },
  },

  /* -------- Kielo Innova 4 -------- */
  {
    slug: 'innova-4',
    kind: 'venue',
    category: 'business-majoitus',
    themeColor: '#a78bfa',
    themeRgb: [167, 139, 250],
    image: '/images/featured/business-majoitus/innova-4.jpg',
    url: 'https://www.kielotoimitilat.fi/property/lutakonaukio-1/',
    email: 'minna.hamalainen@kielotoimitilat.fi',
    phone: '+358 40 564 8042',
    address: 'Lutakonaukio 1, 40100 Jyväskylä',
    facts: [
      { fi: { label: 'Operaattori', value: 'Kielo Toimitilat' }, en: { label: 'Operator', value: 'Kielo Toimitilat' } },
      { fi: { label: 'Sertifikaatti', value: 'LEED Gold · 100 % vihreä energia' }, en: { label: 'Certification', value: 'LEED Gold · 100% green energy' } },
      { fi: { label: 'Vapaina nyt', value: '51 m² ja 69 m² toimistot' }, en: { label: 'Available now', value: '51 m² and 69 m² offices' } },
      { fi: { label: 'Palvelut', value: 'Parkkihalli + EV-lataus, sauna (Vasikkasaari-järvinäkymin), kokoustilat, kuntosali (Reserved Gym), ruokakauppa' }, en: { label: 'Amenities', value: 'Parking + EV charging, sauna (Vasikkasaari lake views), meeting rooms, gym (Reserved Gym), grocery store' } },
    ],
    fi: {
      hero: {
        eyebrow: 'Business · Toimitila',
        title: 'Innova 4',
        subtitle: 'Lutakonaukio 1 — "Viihtyisä työympäristö Lutakon sydämessä", LEED Gold.',
      },
      about:
        'Innova 4 on LEED Gold -sertifioitu moderni toimistorakennus Lutakon sydämessä. Joustavat toimistokoot pienille ja keskisuurille yrityksille; talossa kuntosali (Reserved Gym), ruokakauppa, sauna järvinäkymin, kokoustilat ja parkkihalli sähköauton latauksella.',
      highlights: [
        'Osoite: Lutakonaukio 1, 40100 Jyväskylä',
        'LEED Gold · 100 % vihreä energia',
        'Vapaana 51 m² ja 69 m² toimistot',
        'Talossa: kuntosali (Reserved Gym), ruokakauppa, kokoustilat',
        'Sauna Vasikkasaaren järvinäkymin',
        'Linja-auto- ja juna-asema 750 m päässä',
      ],
      pitch:
        'Innova 4 — kompaktit toimistot ja Lutakko.infon ristiinmainonta naapuripalveluista (mm. Reserved Gym samassa rakennuksessa).',
    },
    en: {
      hero: {
        eyebrow: 'Business · Office',
        title: 'Innova 4',
        subtitle: 'Lutakonaukio 1 — "A pleasant work environment in Lutakko’s heart", LEED Gold.',
      },
      about:
        'Innova 4 is a LEED Gold-certified modern office building at the heart of Lutakko. Flexible office sizes for small and mid-sized companies; the building hosts a gym (Reserved Gym), a grocery store, a lake-view sauna, meeting rooms and a parking garage with EV charging.',
      highlights: [
        'Address: Lutakonaukio 1, 40100 Jyväskylä',
        'LEED Gold · 100% green energy',
        'Available: 51 m² and 69 m² offices',
        'In-building: gym (Reserved Gym), grocery store, meeting rooms',
        'Sauna with Vasikkasaari lake views',
        'Bus & train stations within 750 m',
      ],
      pitch:
        'Innova 4 — compact offices and Lutakko.info cross-promotion with neighbouring services (incl. Reserved Gym in the same building).',
    },
  },
);

export function getVenue(slug: string): VenueEntry | undefined {
  return VENUES.find((v) => v.slug === slug);
}

export const VENUES_BY_CATEGORY: Record<string, VenueEntry[]> = VENUES.reduce(
  (acc, v) => {
    acc[v.category] = acc[v.category] ?? [];
    acc[v.category].push(v);
    return acc;
  },
  {} as Record<string, VenueEntry[]>,
);
