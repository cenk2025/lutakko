/**
 * Homepage FAQ — visible on the page AND emitted as FAQPage JSON-LD.
 * Answers are plain text (no HTML) so the same strings work in both places.
 * Keep every fact here in sync with data/venues.ts and public/llms.txt.
 */

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: Record<'fi' | 'en', FaqItem[]> = {
  fi: [
    {
      q: 'Mikä on Lutakko?',
      a: 'Lutakko on Jyväskylän keskustan kaupunginosa Jyväsjärven rannalla. Sen sydän on Lutakon satama – Päijänteen pohjoisin matkustajasatama – jonka ympärillä ovat Lutakonaukio, Tanssisali Lutakko, ravintolalaivat, saunat ja vierasvenesatama.',
    },
    {
      q: 'Missä Lutakon satama sijaitsee?',
      a: 'Lutakon satama on osoitteessa Lutakko, 40100 Jyväskylä, kävelymatkan päässä Jyväskylän keskustasta ja Matkakeskuksesta. Satamasta alkaa myös 13 kilometrin esteetön Rantaraitti.',
    },
    {
      q: 'Mitä tapahtumia Lutakossa on vuonna 2027?',
      a: 'Vuoden 2027 suuret tapahtumat ovat OlutSatama (kesäkuu, päivät vahvistuvat), SuomiPop 15.–17.7., Secto Rally Finland 29.7.–1.8. huoltoalueena Paviljonki sekä Finlandia Marathon 17.–18.9.',
    },
    {
      q: 'Missä Lutakossa voi syödä?',
      a: 'Lutakossa ovat muun muassa Saunaravintola Sataman Viilu, ravintolalaiva M/S Musta Magia, Konttiravintola Morton, Ravintolalaiva Gaia, Jyväskylän Sataman Kahvila vuoden 1919 puurakennuksessa sekä HIISI-panimon taproom. Arkilounasta saa Lutakko Ravintolasta, Fiilusta ja Ravintola Cubesta.',
    },
    {
      q: 'Voiko Lutakossa saunoa?',
      a: 'Voi. Saunaravintola Sataman Viilun löylyhuone on veden äärellä, ja satamassa toimii useita saunalauttoja. Lutakko.infon kautta voi myös hallita sauna- ja aktiviteettivarauksia.',
    },
    {
      q: 'Onko Lutakon satamassa vierasvenepaikkoja?',
      a: 'Kyllä. Satamassa on 46 vierasvenepaikkaa, joissa on sähkö, vesi, polttoaine ja saunamahdollisuus.',
    },
    {
      q: 'Mikä on Lutakko.info?',
      a: 'Lutakko.info on Voon IQ:n ylläpitämä kaksikielinen (suomi/englanti) kävijä- ja kumppanisivusto, joka kokoaa Lutakon tapahtumat, ravintolat, saunat ja palvelut yhteen paikkaan.',
    },
  ],
  en: [
    {
      q: 'What is Lutakko?',
      a: 'Lutakko is a central district of Jyväskylä, Finland, on the shore of Lake Jyväsjärvi. Its heart is Lutakon Satama – the northernmost passenger harbour of Lake Päijänne – surrounded by Lutakonaukio square, Tanssisali Lutakko, restaurant ships, saunas and the guest marina.',
    },
    {
      q: 'Where is Lutakon Satama?',
      a: 'Lutakon Satama is in Lutakko, 40100 Jyväskylä, within walking distance of the city centre and the Matkakeskus travel centre. The 13 km accessible Rantaraitti lakeside promenade starts at the harbour.',
    },
    {
      q: 'What events are held in Lutakko in 2027?',
      a: 'The major 2027 events are OlutSatama (June, dates to be announced), SuomiPop on 15–17 July, Secto Rally Finland on 29 July – 1 August with its service park at Paviljonki, and the Finlandia Marathon on 17–18 September.',
    },
    {
      q: 'Where can I eat in Lutakko?',
      a: 'Lutakko has Saunaravintola Sataman Viilu, the restaurant ship M/S Musta Magia, Konttiravintola Morton, Ravintolalaiva Gaia, Jyväskylän Sataman Kahvila in a 1919 timber building, and the HIISI brewery taproom, among others. Lutakko Ravintola, Fiilu and Ravintola Cube serve lunch on weekdays.',
    },
    {
      q: 'Can I go to the sauna in Lutakko?',
      a: 'Yes. Saunaravintola Sataman Viilu has a lakeside sauna, and several sauna rafts operate from the harbour. Sauna and activity bookings can also be managed through Lutakko.info.',
    },
    {
      q: 'Does Lutakon Satama have guest berths?',
      a: 'Yes. The harbour has 46 guest berths with shore power, water, fuel and sauna access.',
    },
    {
      q: 'What is Lutakko.info?',
      a: 'Lutakko.info is a bilingual (Finnish/English) visitor and partner site run by Voon IQ that brings Lutakko’s events, restaurants, saunas and services together in one place.',
    },
  ],
};
