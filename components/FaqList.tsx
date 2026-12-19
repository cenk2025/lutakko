import type { FaqItem } from '@/data/faq';

/**
 * Uses native <details> so every answer is in the static HTML (crawlers and
 * AI assistants read it without running JS) while staying collapsible.
 */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="mt-10 space-y-3">
      {items.map((item) => (
        <details
          key={item.q}
          className="group rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur transition-colors open:border-white/20 open:bg-white/[0.06] sm:px-6"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-white sm:text-lg [&::-webkit-details-marker]:hidden">
            <h3 className="font-medium">{item.q}</h3>
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="h-4 w-4 shrink-0 text-white/60 transition-transform group-open:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </summary>
          <p className="mt-3 text-sm font-light leading-relaxed text-white/75 sm:text-base">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
