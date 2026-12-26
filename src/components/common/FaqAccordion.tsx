import { useState } from 'react';
import type { FaqItem } from '../../constants/content';

interface FaqAccordionProps {
  items: FaqItem[];
  ariaLabel?: string;
}

export default function FaqAccordion({ items, ariaLabel = 'Frequently asked questions' }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="grid gap-3" aria-label={ariaLabel}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-[20px] border bg-sand shadow-soft transition-colors duration-200 ${
              isOpen ? 'border-teal/40' : 'border-ink/14'
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 rounded-[20px] px-6 py-4 text-left text-[1.04rem] font-bold tracking-[-0.015em] text-deep-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-deep-green/18 bg-beige/70 text-teal transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen ? 'rotate-45 bg-teal text-sand border-teal' : 'rotate-0'
                  }`}
                >
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 pt-0 text-[0.95rem] leading-[1.64] text-ink/75">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
