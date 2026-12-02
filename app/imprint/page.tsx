import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Imprint · Planning Poker',
  description: 'Legal notice (Impressum) of Planning Poker.',
  alternates: { canonical: '/imprint' },
};

export default function Page() {
  return <LegalPage kind="imprint" />;
}
