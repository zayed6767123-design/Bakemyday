import { Instagram, MessageCircle, SlidersHorizontal } from 'lucide-react';
import type { StoreConfig } from '../types/bakery';
import { normalizeWhatsappNumber } from '../utils/whatsapp';

interface StoreFooterProps {
  config: StoreConfig;
  showCustomize: boolean;
  onOpenCustomize: () => void;
}

export function StoreFooter({
  config,
  showCustomize,
  onOpenCustomize,
}: StoreFooterProps) {
  const cleanPhone = normalizeWhatsappNumber(config.whatsappNumber);
  const displayPhone = cleanPhone.startsWith('962')
    ? `0${cleanPhone.slice(3)}`
    : cleanPhone;

  return (
    <footer id="contact" className="border-t border-line bg-sand text-ink">
      <div className="mx-auto max-w-6xl px-3.5 py-9 sm:px-6 sm:py-11">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-line pb-6 md:flex-row md:items-end">
          <div>
            <p
              dir="auto"
              className="font-display-ar text-2xl font-bold text-ink sm:text-3xl"
            >
              {config.name}
            </p>
            <p className="mt-1.5 text-xs text-muted sm:text-sm">
              {config.city} · {config.workingDays} ({config.workingHours})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-ink">
            <a
              href={`https://wa.me/${cleanPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-caramel"
            >
              <MessageCircle className="h-4 w-4 text-caramel" aria-hidden="true" />
              <span dir="ltr" className="font-num">
                {displayPhone}
              </span>
            </a>

            <a
              href={`https://instagram.com/${config.instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-caramel"
            >
              <Instagram className="h-4 w-4 text-caramel" aria-hidden="true" />
              <span dir="ltr" className="font-num">
                @{config.instagramHandle}
              </span>
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-3 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © <span className="font-num">{new Date().getFullYear()}</span>{' '}
            {config.name} · كليك · زين كاش · أورانج موني · كاش
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="https://instagram.com/zayed.builds"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-caramel"
            >
              <Instagram className="h-3.5 w-3.5 text-caramel" aria-hidden="true" />
              <span>
                بدك موقع مثل هذا؟{' '}
                <span dir="ltr" className="font-num font-semibold text-ink">
                  @zayed.builds
                </span>
              </span>
            </a>

            {showCustomize && (
              <button
                type="button"
                onClick={onOpenCustomize}
                className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تخصيص المعاينة</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
