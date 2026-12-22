import { Instagram, MessageCircle, SlidersHorizontal } from 'lucide-react';
import type { StoreConfig } from '../types/bakery';
import { normalizeWhatsappNumber } from '../utils/whatsapp';

interface StoreFooterProps {
  config: StoreConfig;
  onOpenCustomize: () => void;
}

export function StoreFooter({ config, onOpenCustomize }: StoreFooterProps) {
  const cleanPhone = normalizeWhatsappNumber(config.whatsappNumber);
  const displayPhone = cleanPhone.startsWith('962')
    ? `0${cleanPhone.slice(3)}`
    : cleanPhone;

  return (
    <footer id="contact" className="border-t border-line bg-surface/60 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-base font-bold text-ink">{config.name}</p>
          <p className="mt-1 text-xs text-muted">
            {config.city} · {config.workingDays} ({config.workingHours})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-ink">
          <a
            href={`https://wa.me/${cleanPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-sage"
          >
            <MessageCircle className="h-4 w-4 text-sage" aria-hidden="true" />
            <span dir="ltr" className="tabular-nums">
              {displayPhone}
            </span>
          </a>

          <a
            href={`https://instagram.com/${config.instagramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-sage"
          >
            <Instagram className="h-4 w-4 text-blush-strong" aria-hidden="true" />
            <span dir="ltr">@{config.instagramHandle}</span>
          </a>

          <button
            type="button"
            onClick={onOpenCustomize}
            className="inline-flex items-center gap-1.5 text-muted hover:text-ink cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>تخصيص</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
