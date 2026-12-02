import { parseInline } from '@/lib/legal';

export function RichText({ text }: { text: string }) {
  return parseInline(text).map((part, index) =>
    part.href ? (
      <a
        key={index}
        href={part.href}
        className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-primary"
        {...(part.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {part.text}
      </a>
    ) : (
      part.text
    ),
  );
}
