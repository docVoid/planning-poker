export const OPERATOR = {
  brand: 'p n g r t z',
  name: 'Jannik Pongratz',
  street: 'Grafensteinerweg 7',
  city: '89079 Ulm',
  country: { en: 'Germany', de: 'Deutschland' },
  contactUrl: 'https://pngrtz.com/contact',
  homeUrl: 'https://pngrtz.com',
  homeLabel: 'pngrtz.com',
} as const;

export const COPYRIGHT_YEAR = 2026;

export const LEGAL_UPDATED = '2026-12-02';

const EMAIL_CODES = [
  99, 111, 110, 116, 97, 99, 116, 64, 106, 110, 110, 107, 112, 110, 103, 114, 116, 122, 46, 99, 111, 109,
];

export function getEmail(): string {
  return String.fromCharCode(...EMAIL_CODES);
}

export type LegalBlock =
  { kind: 'p'; text: string } | { kind: 'ul'; items: string[] } | { kind: 'address'; lines: string[] };

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  title: string;
  lead: string;
  sections: LegalSection[];
}

export interface LegalTexts {
  imprint: LegalDocument;
  privacy: LegalDocument;
  ui: {
    imprint: string;
    privacy: string;
    footerLabel: string;
    contents: string;
    updated: string;
    backHome: string;
  };
}

export function formatLegalDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}

export type InlinePart = { text: string; href?: undefined } | { text: string; href: string };

const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+)\)/g;

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ text: match[1], href: match[2] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
