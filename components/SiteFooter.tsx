'use client';

import Link from 'next/link';
import { COPYRIGHT_YEAR, OPERATOR } from '@/lib/legal';
import { useT } from '@/lib/use-translations';

const LINK_CLASS = 'underline decoration-2 underline-offset-4 hover:decoration-primary';

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { legal } = useT();
  return (
    <footer
      className={`flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t-2 border-line px-4 text-muted sm:px-8 lg:px-12 ${
        compact ? 'py-2 text-[13px]' : 'py-4 text-sm'
      }`}
    >
      <span>
        © {COPYRIGHT_YEAR} {OPERATOR.name}
      </span>
      <nav aria-label={legal.ui.footerLabel} className="flex gap-5 font-semibold text-ink">
        <Link href="/imprint" className={LINK_CLASS}>
          {legal.ui.imprint}
        </Link>
        <Link href="/privacy" className={LINK_CLASS}>
          {legal.ui.privacy}
        </Link>
      </nav>
    </footer>
  );
}
