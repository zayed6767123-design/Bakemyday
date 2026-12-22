import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getFaqItems } from '../data/menu';
import type { StoreConfig } from '../types/bakery';

interface HowItWorksAndFaqProps {
  config: StoreConfig;
}

export function HowItWorksAndFaq({ config }: HowItWorksAndFaqProps) {
  const faqItems = useMemo(() => getFaqItems(config), [config]);
  const [openId, setOpenId] = useState<string>(faqItems[0]?.id ?? '');

  return (
    <section id="faq" className="scroll-mt-20 bg-canvas py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-3.5 sm:px-6">
        <div className="text-center">
          <p className="text-[11px] font-medium text-caramel sm:text-xs">
            مساعدة سريعة
          </p>
          <h2 className="font-display-ar mt-0.5 text-xl font-bold text-ink sm:text-2xl">
            الأسئلة الشائعة
          </h2>
        </div>

        <div className="mt-6 divide-y divide-line border-y border-line">
          {faqItems.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="flex w-full items-center justify-between gap-4 py-3.5 text-right text-sm font-medium text-ink transition-colors hover:text-caramel cursor-pointer sm:py-4 sm:text-[15px]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-caramel transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-xs leading-relaxed text-muted sm:text-sm">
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
