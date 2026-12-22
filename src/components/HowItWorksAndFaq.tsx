import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/menu';

export function HowItWorksAndFaq() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  return (
    <section id="faq" className="border-t border-line bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-ink">
          الأسئلة الشائعة
        </h2>

        <div className="mt-8 divide-y divide-line border-y border-line">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-right text-sm font-semibold text-ink transition-colors hover:text-sage cursor-pointer sm:text-base"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sage' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
