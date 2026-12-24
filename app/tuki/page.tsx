import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { CompanyDetails } from '@/components/LegalPage';

// Support URL in App Store Connect and Google Play: must lead to actual contact information.
export const metadata: Metadata = {
  title: 'Tuki',
  description: 'Lutakko-sovelluksen ja Lutakko.info-sivuston tuki: yhteystiedot ja usein kysytyt kysymykset. Support.',
  alternates: { canonical: '/tuki/' },
};

export default function SupportPage() {
  return (
    <LegalPage
      title="Tuki."
      fi={
        <>
          <p>Apua Lutakko-sovellukseen ja Lutakko.info-sivustoon.</p>

          <h2>Ota yhteyttä</h2>
          <CompanyDetails idLabel="Y-tunnus" />
          <p>
            Kerro viestissä puhelimesi malli, iOS- tai Android-versio ja sovelluksen versio. Sovelluksen versio näkyy Lisää-välilehden
            alareunassa.
          </p>

          <h2>Usein kysyttyä</h2>
          <h3>Tarvitsenko tilin?</h3>
          <p>Et. Sovelluksessa ei ole kirjautumista.</p>
          <h3>Voinko varata tai ostaa lippuja sovelluksessa?</h3>
          <p>Et. Varaukset ja liput hoitaa aina ravintola tai tapahtuman järjestäjä omalla sivustollaan.</p>
          <h3>Mihin tallennetut paikat katosivat?</h3>
          <p>Ne ovat vain laitteellasi. Jos poistat sovelluksen, myös tallennukset poistuvat.</p>
          <h3>Tiedoissa on virhe. Mitä teen?</h3>
          <p>
            Lähetä meille sähköpostia. Korjaus tulee sovellukseen ilman päivitystä. Tarkista ajat ja hinnat aina järjestäjän
            sivuilta, sillä ne voivat muuttua.
          </p>
          <h3>Miten poistan sivuston tilin?</h3>
          <p>
            Lähetä pyyntö tiliisi liitetystä sähköpostiosoitteesta. Poistamme tilin ja sen tiedot viimeistään kuukauden
            kuluessa. Lue lisää <Link href="/tietosuoja/">tietosuojaselosteesta</Link>.
          </p>
        </>
      }
      en={
        <>
          <h2>Support in English</h2>
          <p>Help with the Lutakko app and the Lutakko.info website.</p>

          <h2>Contact us</h2>
          <CompanyDetails idLabel="Finnish business ID" />
          <p>
            Please include your phone model, iOS or Android version and app version. You can find the app version at the bottom of the More
            tab.
          </p>

          <h2>Common questions</h2>
          <h3>Do I need an account?</h3>
          <p>No. The app has no sign-in.</p>
          <h3>Can I book or buy tickets in the app?</h3>
          <p>No. Bookings and tickets are handled by the restaurant or event organiser on their own website.</p>
          <h3>Where did my saved places go?</h3>
          <p>They are stored only on your device. Deleting the app deletes them too.</p>
          <h3>Some information is wrong. What can I do?</h3>
          <p>
            Email us. Corrections reach the app without an update. Always check times and prices with the organiser, as they can
            change.
          </p>
          <h3>How do I delete my website account?</h3>
          <p>
            Write to us from the email address of your account. We delete the account and its data within one month. Read more in
            the <Link href="/tietosuoja/#en">privacy policy</Link>.
          </p>
        </>
      }
    />
  );
}
