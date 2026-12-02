import { getEmail, type LegalTexts, OPERATOR } from '../legal';

const operatorAddress = [OPERATOR.brand, OPERATOR.name, OPERATOR.street, OPERATOR.city, OPERATOR.country.de];
const email = getEmail();
const mail = `[${email}](mailto:${email})`;

export const legalDe: LegalTexts = {
  ui: {
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    footerLabel: 'Rechtliches',
    contents: 'Inhalt',
    updated: 'Stand',
    backHome: 'Zur Startseite',
  },
  imprint: {
    title: 'Impressum',
    lead: 'Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz).',
    sections: [
      {
        id: 'operator',
        title: 'Anbieter',
        blocks: [{ kind: 'address', lines: operatorAddress }],
      },
      {
        id: 'contact',
        title: 'Kontakt',
        blocks: [
          { kind: 'p', text: `E-Mail: ${mail}` },
          { kind: 'p', text: `Kontaktformular: [pngrtz.com/contact](${OPERATOR.contactUrl})` },
        ],
      },
      {
        id: 'about',
        title: 'Über dieses Angebot',
        blocks: [
          {
            kind: 'p',
            text: `Planning Poker ist ein kostenloses, nicht kommerzielles Werkzeug zum gemeinsamen Schätzen im Team. Es gehört zum Webangebot von [${OPERATOR.homeLabel}](${OPERATOR.homeUrl}).`,
          },
        ],
      },
      {
        id: 'liability',
        title: 'Haftung für Inhalte und Links',
        blocks: [
          {
            kind: 'p',
            text: 'Die Inhalte dieses Angebots werden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität kann jedoch keine Gewähr übernommen werden. Die Namen, Raumnamen und Karten, die Teilnehmende in einem Raum eingeben, stammen von diesen selbst; der Anbieter macht sie sich nicht zu eigen.',
          },
          {
            kind: 'p',
            text: 'Wer auf einen Rechtsverstoß hinweisen möchte, erreicht den Anbieter unter den oben genannten Kontaktdaten. Entsprechende Inhalte werden nach Prüfung unverzüglich entfernt.',
          },
        ],
      },
      {
        id: 'copyright',
        title: 'Urheberrecht',
        blocks: [
          {
            kind: 'p',
            text: 'Die vom Anbieter erstellten Inhalte und Werke unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Urhebers.',
          },
        ],
      },
    ],
  },
  privacy: {
    title: 'Datenschutzerklärung',
    lead: 'Hier steht, welche personenbezogenen Daten bei der Nutzung von Planning Poker verarbeitet werden, wozu und auf welcher Rechtsgrundlage. Für die Website pngrtz.com gilt die dortige, separate Datenschutzerklärung.',
    sections: [
      {
        id: 'controller',
        title: 'Verantwortlicher',
        blocks: [
          { kind: 'address', lines: operatorAddress },
          { kind: 'p', text: `E-Mail: ${mail}` },
        ],
      },
      {
        id: 'overview',
        title: 'Das Wichtigste in Kürze',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Keine Registrierung, keine Benutzerkonten, keine Datenbank. Ein Raum existiert nur, solange Personen darin sind.',
              'Keine Cookies, kein Tracking, keine Webanalyse, keine Werbung, keine Newsletter.',
              'Schriftarten werden von unserem eigenen Server ausgeliefert, nicht von Google. Der QR-Code wird direkt in deinem Browser erzeugt.',
              'Name, Raumname und Karten sehen nur die Personen im selben Raum. Der Anbieter speichert sie nicht.',
              'Beim Aufruf und bei der Raumverbindung verarbeiten unsere Dienstleister (Vercel, Cloudflare) technisch notwendige Verbindungsdaten wie die IP-Adresse.',
            ],
          },
        ],
      },
      {
        id: 'data',
        title: 'Welche Daten verarbeitet werden',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Zugriffsdaten (Server-Logs): IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge, Statuscode, Browser- und Betriebssysteminformationen, Referrer-URL.',
              'Verbindungsdaten zum Raum-Relay: IP-Adresse, Zeitpunkt und Dauer der Verbindung, Raumcode (Teil der Adresse der Verbindung).',
              'Rauminhalte, die du selbst eingibst: dein Anzeigename, der Raumname, das gewählte Kartenset und deine Karte. Dazu kommen eine zufällige, nur für deinen Browser-Tab erzeugte Teilnehmer-Kennung sowie Anwesenheits- und Rundeninformationen.',
              'Einstellungen und Zwischenspeicher in deinem Browser (siehe Abschnitt „Lokaler Speicher“).',
            ],
          },
        ],
      },
      {
        id: 'rooms',
        title: 'Wie ein Raum funktioniert',
        blocks: [
          {
            kind: 'p',
            text: 'Die Browser aller Personen im Raum sind über ein kleines Relay verbunden, das die Nachrichten ausschließlich im Arbeitsspeicher an die anderen Teilnehmenden weiterleitet. Es gibt keine Datenbank und keine Protokollierung der Inhalte durch den Anbieter. Sobald die letzte Person den Raum verlässt, ist er weg.',
          },
          {
            kind: 'p',
            text: 'Karten werden zunächst nur als Prüfsumme (SHA-256) übertragen und erst aufgedeckt, wenn alle abgestimmt haben. Aufgedeckte Karten, dein Anzeigename und der Raumname sind für alle Personen im Raum sichtbar. Jede Person, die den Link oder den Raumcode kennt, kann beitreten. Gib deshalb am besten keinen Klarnamen ein, wenn du das nicht möchtest; ein Spitzname genügt. Auf Screenshots oder Notizen anderer Teilnehmender hat der Anbieter keinen Einfluss.',
          },
          {
            kind: 'p',
            text: 'Rechtsgrundlage ist Art. 6 Abs. 1 Satz 1 lit. b DSGVO (Bereitstellung der von dir angeforderten Funktion), hilfsweise lit. f DSGVO (berechtigtes Interesse an einem funktionierenden, sicheren Angebot).',
          },
        ],
      },
      {
        id: 'hosting',
        title: 'Hosting der Website (Vercel)',
        blocks: [
          {
            kind: 'p',
            text: 'Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Beim Aufruf verarbeitet Vercel die oben genannten Zugriffsdaten, um die Seiten auszuliefern und die Sicherheit und Stabilität des Dienstes zu gewährleisten, etwa zur Abwehr von Angriffen.',
          },
          {
            kind: 'p',
            text: 'Rechtsgrundlage: berechtigtes Interesse an einem sicheren und effizienten Betrieb (Art. 6 Abs. 1 Satz 1 lit. f DSGVO). Datenschutzhinweise des Anbieters: [vercel.com/legal/privacy-policy](https://vercel.com/legal/privacy-policy).',
          },
        ],
      },
      {
        id: 'relay',
        title: 'Raum-Relay (Cloudflare)',
        blocks: [
          {
            kind: 'p',
            text: 'Das Relay läuft auf Cloudflare Workers und Durable Objects der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (EU-Vertretung: Cloudflare Germany GmbH, Rosental 7, 80331 München). Cloudflare verarbeitet deine IP-Adresse und technische Verbindungsdaten, um die Verbindung herzustellen, und leitet die Raumnachrichten verschlüsselt (WSS) weiter. Das Relay selbst speichert keine Inhalte. Cloudflare betreibt ein weltweites Netzwerk; die Verarbeitung kann daher auch außerhalb der EU erfolgen.',
          },
          {
            kind: 'p',
            text: 'Rechtsgrundlage: Art. 6 Abs. 1 Satz 1 lit. b DSGVO, hilfsweise lit. f DSGVO. Datenschutzhinweise des Anbieters: [cloudflare.com/privacypolicy](https://www.cloudflare.com/privacypolicy/).',
          },
        ],
      },
      {
        id: 'storage',
        title: 'Lokaler Speicher (keine Cookies)',
        blocks: [
          {
            kind: 'p',
            text: 'Planning Poker setzt keine Cookies. Es nutzt den Speicher deines Browsers, damit der Dienst funktioniert. Die Daten verlassen deinen Browser nicht und werden nicht an uns übertragen.',
          },
          {
            kind: 'ul',
            items: [
              'Lokaler Speicher (localStorage), Schlüssel „pp:prefs“: gewählte Sprache und gewähltes Design (hell/dunkel). Bleibt bis zum Löschen der Browserdaten erhalten.',
              'Tab-Speicher (sessionStorage), Schlüssel „pp:cid“, „pp:name:…“, „pp:vote:…“, „pp:create:…“: Teilnehmer-Kennung, dein Name im Raum, deine aktuelle Karte und die Einstellungen eines gerade erstellten Raums. Das ermöglicht, nach einem Neuladen im Raum zu bleiben. Wird beim Schließen des Tabs gelöscht.',
            ],
          },
          {
            kind: 'p',
            text: 'Der Zugriff auf diese Daten ist für den von dir ausdrücklich gewünschten Dienst unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG), eine Einwilligung ist daher nicht nötig. Eine eventuelle weitere Verarbeitung beruht auf Art. 6 Abs. 1 Satz 1 lit. b und f DSGVO.',
          },
        ],
      },
      {
        id: 'retention',
        title: 'Speicherdauer',
        blocks: [
          {
            kind: 'p',
            text: 'Rauminhalte existieren nur im Arbeitsspeicher der beteiligten Browser und des Relays und sind weg, sobald der Raum endet. Server-Logs werden von den genannten Dienstleistern nur so lange aufbewahrt, wie es für Betrieb und Sicherheit erforderlich ist; die konkreten Fristen legen die Dienstleister fest. Lokal gespeicherte Daten kannst du jederzeit in deinem Browser löschen.',
          },
        ],
      },
      {
        id: 'transfers',
        title: 'Datenübermittlung in Drittländer',
        blocks: [
          {
            kind: 'p',
            text: 'Vercel und Cloudflare haben ihren Sitz in den USA. Die Übermittlung erfolgt auf Grundlage des Angemessenheitsbeschlusses der EU-Kommission zum EU-US Data Privacy Framework vom 10. Juli 2023, soweit die Anbieter dort zertifiziert sind (Liste: [dataprivacyframework.gov](https://www.dataprivacyframework.gov/)), und ergänzend auf Grundlage von Standardvertragsklauseln (Art. 46 DSGVO).',
          },
        ],
      },
      {
        id: 'security',
        title: 'Sicherheit',
        blocks: [
          {
            kind: 'p',
            text: 'Die Website und die Raumverbindungen sind per HTTPS bzw. WSS verschlüsselt. Wir treffen angemessene technische und organisatorische Maßnahmen, um deine Daten zu schützen.',
          },
        ],
      },
      {
        id: 'rights',
        title: 'Deine Rechte',
        blocks: [
          { kind: 'p', text: 'Du hast nach der DSGVO folgende Rechte (Art. 15 bis 21 und 77):' },
          {
            kind: 'ul',
            items: [
              'Auskunft über die zu dir verarbeiteten Daten und Kopie dieser Daten',
              'Berichtigung unrichtiger oder Vervollständigung unvollständiger Daten',
              'Löschung und Einschränkung der Verarbeitung',
              'Datenübertragbarkeit',
              'Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO aus Gründen, die sich aus deiner besonderen Situation ergeben',
              'Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft',
              'Beschwerde bei einer Aufsichtsbehörde',
            ],
          },
          {
            kind: 'p',
            text: `Zur Ausübung deiner Rechte genügt eine E-Mail an ${mail}. Zuständige Aufsichtsbehörde ist der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg ([baden-wuerttemberg.datenschutz.de](https://www.baden-wuerttemberg.datenschutz.de/)). Du kannst dich auch an die Behörde an deinem Wohn- oder Arbeitsort wenden.`,
          },
          {
            kind: 'p',
            text: 'Die Bereitstellung deiner Daten ist weder gesetzlich noch vertraglich vorgeschrieben. Ohne Anzeigename kannst du einem Raum jedoch nicht beitreten. Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt.',
          },
        ],
      },
      {
        id: 'changes',
        title: 'Änderungen',
        blocks: [
          {
            kind: 'p',
            text: 'Wenn sich der Dienst oder die Rechtslage ändert, passe ich diese Erklärung an. Es gilt die jeweils hier veröffentlichte Fassung.',
          },
        ],
      },
    ],
  },
};
