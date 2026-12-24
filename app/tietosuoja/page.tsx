import type { Metadata } from 'next';
import LegalPage, { CompanyDetails } from '@/components/LegalPage';
import { COMPANY } from '@/lib/company';

// Privacy policy URL in App Store Connect and Google Play, also linked from the app (More tab).
// Keep it in step with what the code stores, and update UPDATED when it changes.
const UPDATED = { fi: '24.12.2026', en: '24 December 2026' };

export const metadata: Metadata = {
  title: 'Tietosuojaseloste',
  description: 'Miten Lutakko.info-sivusto ja Lutakko-sovellus käsittelevät tietojasi. Privacy policy.',
  alternates: { canonical: '/tietosuoja/' },
};

const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Tietosuojaseloste."
      fi={
        <>
          <p>
            Seloste koskee Lutakko-sovellusta (iPhone ja Android) ja Lutakko.info-verkkosivustoa. Päivitetty {UPDATED.fi}.
          </p>

          <h2>1. Rekisterinpitäjä</h2>
          <CompanyDetails idLabel="Y-tunnus" />

          <h2>2. Lutakko-sovellus</h2>
          <p>
            <strong>Sovellus ei kerää henkilötietojasi.</strong> Siinä ei ole käyttäjätiliä, mainoksia, analytiikkaa
            eikä seurantaa.
          </p>
          <ul>
            <li>Tallentamasi paikat ja tapahtumat sekä kielivalinta pysyvät vain laitteellasi. Ne poistuvat, kun poistat sovelluksen.</li>
            <li>Sovellus ei pyydä sijaintiasi, yhteystietojasi, kuviasi eikä kameraa.</li>
            <li>Kun lisäät tapahtuman kalenteriin, avautuu puhelimen oma kalenterinäkymä. Sovellus ei näe kalenteriasi.</li>
            <li>Sovellus hakee uusimmat sisällöt ja kuvat Lutakko.info-palvelimelta. Palvelin näkee silloin IP-osoitteesi ja tavanomaiset lokitiedot, kuten missä tahansa verkkohaussa.</li>
            <li>iPhonessa kartan näyttää Apple Kartat. Androidissa karttakuvan toimittaa OpenFreeMap, joka näkee karttaa ladattaessa IP-osoitteesi ja katsomasi kartta-alueen. Kumpikin käsittelee tietoja omien ehtojensa mukaan.</li>
            <li>Apple ja Google käsittelevät sovelluskauppojensa lataustietoja omien ehtojensa mukaan.</li>
          </ul>

          <h2>3. Lutakko.info-sivusto</h2>
          <p>Sivustoa voi käyttää ilman tiliä. Jos luot tilin, käsittelemme näitä tietoja:</p>
          <ul>
            <li><strong>Tili:</strong> sähköpostiosoite ja salasanan tiiviste.</li>
            <li><strong>Profiili:</strong> nimi, puhelinnumero ja kielivalinta, jos annat ne.</li>
            <li><strong>Varaukset ja kalenterimerkinnät:</strong> kohde, aika, henkilömäärä, lisätiedot ja muistutusvalinta. Uusia varauksia ei tällä hetkellä oteta vastaan.</li>
            <li><strong>Tekniset tiedot:</strong> palvelimien lokitiedot, kuten IP-osoite ja selaimen tyyppi.</li>
          </ul>
          <p>
            Jos tilaat uutiskirjeen, lähetämme sinulle vahvistuslinkin valitsemallasi kielellä. Lisäämme osoitteesi postituslistalle vasta, kun avaat linkin. Tallennamme silloin sähköpostiosoitteesi ja tilausajan. Tiliä ei tarvita.
          </p>

          <h2>4. Käyttötarkoitus ja peruste</h2>
          <ul>
            <li><strong>Tili, profiili ja varaukset:</strong> palvelun tarjoaminen sinulle (sopimus).</li>
            <li><strong>Uutiskirje:</strong> kirjeen lähettäminen sinulle (suostumus). Voit perua suostumuksen milloin vain jokaisen kirjeen linkistä tai kirjoittamalla osoitteeseen {mail}.</li>
            <li><strong>Lokitiedot ja bottien torjunta:</strong> sivuston turvallisuus (oikeutettu etu).</li>
          </ul>
          <p>Emme myy tietojasi emmekä käytä niitä mainonnan kohdentamiseen.</p>

          <h2>5. Tietojen käsittelijät</h2>
          <ul>
            <li><strong>Supabase:</strong> tietokanta ja kirjautuminen. Tietokanta on EU:ssa (Pariisi).</li>
            <li><strong>Vercel:</strong> sivuston ylläpito ja jakelu.</li>
            <li><strong>Cloudflare Turnstile:</strong> bottien tunnistus kirjautumisikkunassa.</li>
            <li><strong>Resend (Yhdysvallat):</strong> uutiskirjeen vahvistusviestit, postituslista ja lähetys. Tilaus kulkee voon.fi-palvelimemme kautta.</li>
            <li><strong>Zoner:</strong> muiden sähköpostien lähetys.</li>
          </ul>
          <p>
            Osa palveluntarjoajista on yhdysvaltalaisia. Jos tietoja siirtyy EU- ja ETA-alueen ulkopuolelle, siirto perustuu
            EU:n komission vakiolausekkeisiin tai muuhun tietosuoja-asetuksen mukaiseen perusteeseen.
          </p>

          <h2>6. Säilytysaika</h2>
          <p>
            Tilin, profiilin ja varausten tiedot säilyvät, kunnes pyydät niiden poistamista. Poistamme ne viimeistään kuukauden
            kuluessa pyynnöstä. Uutiskirjeen tilaustiedot säilyvät, kunnes perut tilauksen. Varmuuskopiot ja lokit poistuvat palveluntarjoajien omien aikataulujen mukaan.
          </p>

          <h2>7. Evästeet ja selaimen tallennustila</h2>
          <p>
            Tallennamme selaimeesi vain kielivalinnan ja kirjautumisen istuntotiedon. Cloudflare Turnstile voi käyttää
            välttämättömiä evästeitä kirjautumisikkunassa. Sivustolla ei ole analytiikka- eikä mainosevästeitä.
          </p>

          <h2>8. Oikeutesi</h2>
          <p>
            Voit pyytää tietosi nähtäväksi, korjattavaksi, poistettavaksi tai siirrettäväksi, rajoittaa niiden käsittelyä tai
            vastustaa sitä. Kirjoita osoitteeseen {mail}. Vastaamme viimeistään kuukauden kuluessa.
          </p>
          <p>
            Voit myös tehdä valituksen tietosuojavaltuutetulle: <a href="https://tietosuoja.fi">tietosuoja.fi</a>.
          </p>

          <h2>9. Muutokset</h2>
          <p>Päivitämme selostetta, kun sovellus tai sivusto muuttuu. Uusin versio on aina tällä sivulla.</p>
        </>
      }
      en={
        <>
          <h2>Privacy policy in English</h2>
          <p>This policy covers the Lutakko app (iPhone and Android) and the Lutakko.info website. Updated {UPDATED.en}.</p>

          <h2>1. Controller</h2>
          <CompanyDetails idLabel="Finnish business ID" />

          <h2>2. The Lutakko app</h2>
          <p>
            <strong>The app does not collect your personal data.</strong> It has no user accounts, ads, analytics or tracking.
          </p>
          <ul>
            <li>Saved places and events and your language choice stay on your device. They are removed when you delete the app.</li>
            <li>The app does not ask for your location, contacts, photos or camera.</li>
            <li>When you add an event to your calendar, the phone’s own calendar screen opens. The app cannot see your calendar.</li>
            <li>The app downloads the latest content and photos from the Lutakko.info server. The server then sees your IP address and ordinary log data, as with any web request.</li>
            <li>On iPhone the map is provided by Apple Maps. On Android the map comes from OpenFreeMap, which sees your IP address and the area you view when the map loads. Each handles this data under its own terms.</li>
            <li>Apple and Google handle downloads from their app stores under their own terms.</li>
          </ul>

          <h2>3. The Lutakko.info website</h2>
          <p>You can use the website without an account. If you create one, we process:</p>
          <ul>
            <li><strong>Account:</strong> email address and a hash of your password.</li>
            <li><strong>Profile:</strong> name, phone number and language, if you give them.</li>
            <li><strong>Bookings and calendar entries:</strong> item, time, party size, notes and reminder choice. New bookings are not accepted at the moment.</li>
            <li><strong>Technical data:</strong> server logs such as IP address and browser type.</li>
          </ul>
          <p>
            If you subscribe to the newsletter, we email you a confirmation link in the language you chose. We add your address to the
            mailing list only after you open the link, and then store your email address and the time you subscribed. No account is
            needed.
          </p>

          <h2>4. Purpose and legal basis</h2>
          <ul>
            <li><strong>Account, profile and bookings:</strong> providing the service to you (contract).</li>
            <li><strong>Newsletter:</strong> sending it to you (consent). You can withdraw your consent at any time from the link in every issue or by writing to {mail}.</li>
            <li><strong>Logs and bot protection:</strong> keeping the website secure (legitimate interest).</li>
          </ul>
          <p>We do not sell your data or use it to target advertising.</p>

          <h2>5. Processors</h2>
          <ul>
            <li><strong>Supabase:</strong> database and sign-in. The database is in the EU (Paris).</li>
            <li><strong>Vercel:</strong> website hosting and delivery.</li>
            <li><strong>Cloudflare Turnstile:</strong> bot detection in the sign-in window.</li>
            <li><strong>Resend (United States):</strong> newsletter confirmation emails, mailing list and sending. Sign-ups pass through our voon.fi server.</li>
            <li><strong>Zoner:</strong> sending other email.</li>
          </ul>
          <p>
            Some of these providers are based in the United States. If data is transferred outside the EU and EEA, the transfer
            relies on the European Commission’s standard contractual clauses or another basis allowed by the GDPR.
          </p>

          <h2>6. Retention</h2>
          <p>
            Account, profile and booking data is kept until you ask us to delete it. We delete it within one month of your
            request. Newsletter details are kept until you unsubscribe. Backups and logs expire on the providers’ own schedules.
          </p>

          <h2>7. Cookies and browser storage</h2>
          <p>
            We store only your language choice and sign-in session in your browser. Cloudflare Turnstile may use strictly
            necessary cookies in the sign-in window. There are no analytics or advertising cookies.
          </p>

          <h2>8. Your rights</h2>
          <p>
            You can ask to see, correct, delete or transfer your data, and restrict or object to its processing. Write to{' '}
            {mail}. We reply within one month.
          </p>
          <p>
            You can also complain to the Finnish Data Protection Ombudsman: <a href="https://tietosuoja.fi/en">tietosuoja.fi</a>.
          </p>

          <h2>9. Changes</h2>
          <p>We update this policy when the app or the website changes. The latest version is always on this page.</p>
        </>
      }
    />
  );
}
