import { getEmail, type LegalTexts, OPERATOR } from '../legal';

const operatorAddress = [OPERATOR.brand, OPERATOR.name, OPERATOR.street, OPERATOR.city, OPERATOR.country.en];
const email = getEmail();
const mail = `[${email}](mailto:${email})`;

export const legalEn: LegalTexts = {
  ui: {
    imprint: 'Imprint',
    privacy: 'Privacy',
    footerLabel: 'Legal',
    contents: 'Contents',
    updated: 'As of',
    backHome: 'Back to start',
  },
  imprint: {
    title: 'Imprint',
    lead: 'Information pursuant to § 5 DDG (Digitale-Dienste-Gesetz, German Digital Services Act).',
    sections: [
      {
        id: 'operator',
        title: 'Site operator',
        blocks: [{ kind: 'address', lines: operatorAddress }],
      },
      {
        id: 'contact',
        title: 'Contact',
        blocks: [
          { kind: 'p', text: `Email: ${mail}` },
          { kind: 'p', text: `Contact form: [pngrtz.com/contact](${OPERATOR.contactUrl})` },
        ],
      },
      {
        id: 'about',
        title: 'About this service',
        blocks: [
          {
            kind: 'p',
            text: `Planning Poker is a free, non-commercial tool for estimating together as a team. It is part of the web presence of [${OPERATOR.homeLabel}](${OPERATOR.homeUrl}).`,
          },
        ],
      },
      {
        id: 'liability',
        title: 'Liability for content and links',
        blocks: [
          {
            kind: 'p',
            text: 'The content of this service is prepared with care. No guarantee can be given for its accuracy, completeness or timeliness. Names, room names and cards are entered by the participants themselves; the operator does not adopt them as their own.',
          },
          {
            kind: 'p',
            text: 'Anyone who wants to report a legal violation can reach the operator via the contact details above. Such content will be removed promptly after review.',
          },
        ],
      },
      {
        id: 'copyright',
        title: 'Copyright',
        blocks: [
          {
            kind: 'p',
            text: 'The content and works created by the operator are subject to German copyright law. Duplication, processing, distribution and any kind of exploitation outside the limits of copyright law require the written consent of the respective author.',
          },
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    lead: 'This explains which personal data is processed when you use Planning Poker, for what purpose and on what legal basis. The website pngrtz.com has its own, separate privacy policy.',
    sections: [
      {
        id: 'controller',
        title: 'Controller',
        blocks: [
          { kind: 'address', lines: operatorAddress },
          { kind: 'p', text: `Email: ${mail}` },
        ],
      },
      {
        id: 'overview',
        title: 'In short',
        blocks: [
          {
            kind: 'ul',
            items: [
              'No registration, no user accounts, no database. A room only exists while people are in it.',
              'No cookies, no tracking, no web analytics, no advertising, no newsletters.',
              'Fonts are served from our own server, not from Google. The QR code is generated in your browser.',
              'Only the people in the same room see your name, the room name and your cards. The operator does not store them.',
              'When you open the site and connect to a room, our providers (Vercel, Cloudflare) process technically necessary connection data such as your IP address.',
            ],
          },
        ],
      },
      {
        id: 'data',
        title: 'What data is processed',
        blocks: [
          {
            kind: 'ul',
            items: [
              'Access data (server logs): IP address, date and time, page requested, amount of data transferred, status code, browser and operating system information, referrer URL.',
              'Connection data of the room relay: IP address, time and duration of the connection, room code (part of the connection address).',
              'Room content you enter yourself: your display name, the room name, the chosen deck and your card. In addition a random participant ID, generated for your browser tab only, as well as presence and round information.',
              'Settings and temporary data in your browser (see “Local storage”).',
            ],
          },
        ],
      },
      {
        id: 'rooms',
        title: 'How a room works',
        blocks: [
          {
            kind: 'p',
            text: 'The browsers of everyone in a room are connected through a small relay that forwards messages to the other participants in memory only. There is no database and the operator does not log the content. As soon as the last person leaves, the room is gone.',
          },
          {
            kind: 'p',
            text: 'Cards are first sent only as a hash (SHA-256) and revealed once everybody has voted. Revealed cards, your display name and the room name are visible to everyone in the room. Anyone who knows the link or the room code can join. If you prefer not to, do not use your real name; a nickname is enough. The operator has no influence on screenshots or notes taken by other participants.',
          },
          {
            kind: 'p',
            text: 'Legal basis: Art. 6 para. 1 sentence 1 lit. b GDPR (providing the function you requested) and, alternatively, lit. f GDPR (legitimate interest in a working and secure service).',
          },
        ],
      },
      {
        id: 'hosting',
        title: 'Website hosting (Vercel)',
        blocks: [
          {
            kind: 'p',
            text: 'The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. When you visit, Vercel processes the access data listed above to deliver the pages and to keep the service secure and stable, for example to defend against attacks.',
          },
          {
            kind: 'p',
            text: 'Legal basis: legitimate interest in secure and efficient operation (Art. 6 para. 1 sentence 1 lit. f GDPR). Provider privacy information: [vercel.com/legal/privacy-policy](https://vercel.com/legal/privacy-policy).',
          },
        ],
      },
      {
        id: 'relay',
        title: 'Room relay (Cloudflare)',
        blocks: [
          {
            kind: 'p',
            text: 'The relay runs on Cloudflare Workers and Durable Objects of Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (EU contact: Cloudflare Germany GmbH, Rosental 7, 80331 München). Cloudflare processes your IP address and technical connection data to establish the connection and forwards room messages in encrypted form (WSS). The relay itself stores no content. Cloudflare operates a global network, so processing may also take place outside the EU.',
          },
          {
            kind: 'p',
            text: 'Legal basis: Art. 6 para. 1 sentence 1 lit. b GDPR and, alternatively, lit. f GDPR. Provider privacy information: [cloudflare.com/privacypolicy](https://www.cloudflare.com/privacypolicy/).',
          },
        ],
      },
      {
        id: 'storage',
        title: 'Local storage (no cookies)',
        blocks: [
          {
            kind: 'p',
            text: 'Planning Poker sets no cookies. It uses your browser’s storage so that the service works. This data never leaves your browser and is not sent to us.',
          },
          {
            kind: 'ul',
            items: [
              'Local storage (localStorage), key “pp:prefs”: your chosen language and theme (light/dark). Stays until you delete your browser data.',
              'Tab storage (sessionStorage), keys “pp:cid”, “pp:name:…”, “pp:vote:…”, “pp:create:…”: participant ID, your name in the room, your current card and the settings of a room you just created. This lets you stay in the room after a reload. Deleted when you close the tab.',
            ],
          },
          {
            kind: 'p',
            text: 'Access to this data is strictly necessary to provide the service you expressly requested (§ 25 para. 2 no. 2 TDDDG), so consent is not required. Any further processing is based on Art. 6 para. 1 sentence 1 lit. b and f GDPR.',
          },
        ],
      },
      {
        id: 'retention',
        title: 'Storage duration',
        blocks: [
          {
            kind: 'p',
            text: 'Room content exists only in the memory of the participating browsers and the relay and disappears when the room ends. Server logs are kept by the providers named above only as long as needed for operation and security; the providers set the exact periods. You can delete locally stored data in your browser at any time.',
          },
        ],
      },
      {
        id: 'transfers',
        title: 'International data transfers',
        blocks: [
          {
            kind: 'p',
            text: 'Vercel and Cloudflare are based in the USA. Transfers rely on the EU Commission’s adequacy decision for the EU-US Data Privacy Framework of 10 July 2023, where the providers are certified (list: [dataprivacyframework.gov](https://www.dataprivacyframework.gov/)), and additionally on standard contractual clauses (Art. 46 GDPR).',
          },
        ],
      },
      {
        id: 'security',
        title: 'Security',
        blocks: [
          {
            kind: 'p',
            text: 'The website and room connections are encrypted via HTTPS and WSS. We take appropriate technical and organizational measures to protect your data.',
          },
        ],
      },
      {
        id: 'rights',
        title: 'Your rights',
        blocks: [
          { kind: 'p', text: 'Under the GDPR you have the following rights (Articles 15 to 21 and 77):' },
          {
            kind: 'ul',
            items: [
              'Access to the data processed about you and a copy of it',
              'Rectification of inaccurate data or completion of incomplete data',
              'Erasure and restriction of processing',
              'Data portability',
              'Objection to processing based on Art. 6 para. 1 lit. e or f GDPR, on grounds relating to your particular situation',
              'Withdrawal of consent given, with effect for the future',
              'Lodging a complaint with a supervisory authority',
            ],
          },
          {
            kind: 'p',
            text: `To exercise your rights, an email to ${mail} is enough. The competent supervisory authority is the State Commissioner for Data Protection and Freedom of Information Baden-Württemberg ([baden-wuerttemberg.datenschutz.de](https://www.baden-wuerttemberg.datenschutz.de/)). You may also contact the authority where you live or work.`,
          },
          {
            kind: 'p',
            text: 'Providing your data is neither legally nor contractually required. Without a display name you cannot join a room, however. There is no automated decision-making, including profiling.',
          },
        ],
      },
      {
        id: 'changes',
        title: 'Changes',
        blocks: [
          {
            kind: 'p',
            text: 'If the service or the legal situation changes, this policy will be updated. The version published here applies.',
          },
        ],
      },
    ],
  },
};
