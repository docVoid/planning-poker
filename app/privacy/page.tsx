import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy · Planning Poker',
  description: 'Privacy policy (Datenschutzerklärung) of Planning Poker.',
  alternates: { canonical: '/privacy' },
};

export default function Page() {
  return <LegalPage kind="privacy" />;
}
