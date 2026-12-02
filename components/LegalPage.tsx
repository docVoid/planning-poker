'use client';

import { formatLegalDate, LEGAL_UPDATED, type LegalBlock } from '@/lib/legal';
import { useLang, useT } from '@/lib/use-translations';
import { LinkButton } from './Button';
import { Hydrated } from './Providers';
import { RichText } from './RichText';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export type LegalKind = 'imprint' | 'privacy';

const ANCHOR_CLASS = 'underline decoration-2 underline-offset-4 hover:decoration-primary';

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case 'p':
      return (
        <p className="text-pretty">
          <RichText text={block.text} />
        </p>
      );
    case 'ul':
      return (
        <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-primary">
          {block.items.map((item) => (
            <li key={item} className="text-pretty pl-1">
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'address':
      return (
        <address className="font-semibold not-italic leading-relaxed">
          {block.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      );
  }
}

export function LegalPage({ kind }: { kind: LegalKind }) {
  const { legal } = useT();
  const lang = useLang();
  const doc = legal[kind];
  const showToc = doc.sections.length > 4;

  return (
    <Hydrated>
      <div className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main className="flex-1 px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
          <article className="mx-auto flex max-w-[760px] flex-col gap-8">
            <header className="flex flex-col gap-4">
              <h1
                className="font-display font-black uppercase leading-[.9] text-balance"
                style={{ fontSize: 'clamp(44px, 7vw, 80px)', textShadow: '4px 3px 0 var(--yellow)' }}
              >
                {doc.title}
              </h1>
              <p className="max-w-[620px] text-lg leading-snug text-pretty">{doc.lead}</p>
              {kind === 'privacy' && (
                <p className="font-mono text-[13px] font-semibold uppercase tracking-wide text-muted">
                  {legal.ui.updated}: {formatLegalDate(LEGAL_UPDATED, lang)}
                </p>
              )}
            </header>

            {showToc && (
              <nav
                aria-label={legal.ui.contents}
                className="rounded-[20px] border-2 border-line bg-surface p-5 shadow-[4px_4px_0_var(--shadow)]"
              >
                <p className="mb-3 font-display text-xl font-extrabold uppercase tracking-[.02em]">
                  {legal.ui.contents}
                </p>
                <ol className="grid list-decimal gap-x-8 gap-y-1.5 pl-5 sm:grid-cols-2">
                  {doc.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className={ANCHOR_CLASS}>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {doc.sections.map((section) => (
              <section key={section.id} aria-labelledby={`${section.id}-title`} id={section.id} className="scroll-mt-6">
                <h2
                  id={`${section.id}-title`}
                  className="mb-3 border-b-2 border-line pb-2 font-display text-3xl font-extrabold uppercase tracking-[.02em]"
                >
                  {section.title}
                </h2>
                <div className="flex flex-col gap-4 leading-relaxed">
                  {section.blocks.map((block, index) => (
                    <Block key={index} block={block} />
                  ))}
                </div>
              </section>
            ))}

            <div>
              <LinkButton href="/" size="md">
                {legal.ui.backHome}
              </LinkButton>
            </div>
          </article>
        </main>
        <SiteFooter />
      </div>
    </Hydrated>
  );
}
