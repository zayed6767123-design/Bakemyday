import { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { DEFAULT_STORE_CONFIG } from '../data/menu';
import type { PaletteKey, StoreConfig } from '../types/bakery';

interface CustomizeModalProps {
  isOpen: boolean;
  config: StoreConfig;
  onClose: () => void;
  onSave: (next: StoreConfig) => void;
}

const PALETTES: { id: PaletteKey; label: string; swatches: [string, string, string] }[] = [
  { id: 'blush-sage', label: 'وردي ومريمي', swatches: ['#FAF6F1', '#F3E0E3', '#526956'] },
  { id: 'caramel', label: 'كراميل', swatches: ['#FAF7F2', '#EFE0D1', '#5E483A'] },
  { id: 'berry', label: 'توت', swatches: ['#FAF7F8', '#F2DCE3', '#6D3D4F'] },
];

export function CustomizeModal({
  isOpen,
  config,
  onClose,
  onSave,
}: CustomizeModalProps) {
  const [draft, setDraft] = useState<StoreConfig>(config);

  useEffect(() => {
    if (isOpen) setDraft(config);
  }, [isOpen, config]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...draft,
      name: draft.name.trim() || DEFAULT_STORE_CONFIG.name,
      city: draft.city.trim() || DEFAULT_STORE_CONFIG.city,
      whatsappNumber: draft.whatsappNumber.trim() || DEFAULT_STORE_CONFIG.whatsappNumber,
      instagramHandle:
        draft.instagramHandle.replace(/^@/, '').trim() ||
        DEFAULT_STORE_CONFIG.instagramHandle,
      minPrepDays: Math.max(0, Math.min(10, Number(draft.minPrepDays) || 3)),
      deliveryFee: Math.max(0, Number(draft.deliveryFee) || 0),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#211B18]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="animate-soft-fade w-full max-w-sm overflow-hidden rounded-2xl bg-white"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <h2 className="text-base font-bold text-ink">تخصيص بيانات المحل</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-surface cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3.5 px-5 py-4">
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="اسم المحل"
            className="w-full rounded-lg border border-line bg-cream/40 px-3.5 py-2.5 text-sm text-ink focus:border-sage focus:outline-none"
          />

          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={draft.city}
              onChange={(e) => setDraft({ ...draft, city: e.target.value })}
              placeholder="المدينة"
              className="w-full rounded-lg border border-line bg-cream/40 px-3.5 py-2.5 text-sm text-ink focus:border-sage focus:outline-none"
            />
            <input
              type="text"
              dir="ltr"
              value={draft.instagramHandle}
              onChange={(e) =>
                setDraft({ ...draft, instagramHandle: e.target.value })
              }
              placeholder="instagram"
              className="w-full rounded-lg border border-line bg-cream/40 px-3.5 py-2.5 text-right text-sm text-ink focus:border-sage focus:outline-none"
            />
          </div>

          <input
            type="tel"
            dir="ltr"
            value={draft.whatsappNumber}
            onChange={(e) =>
              setDraft({ ...draft, whatsappNumber: e.target.value })
            }
            placeholder="رقم الواتساب (079xxxxxxx)"
            className="w-full rounded-lg border border-line bg-cream/40 px-3.5 py-2.5 text-right text-sm text-ink focus:border-sage focus:outline-none"
          />

          <div className="grid grid-cols-3 gap-2 pt-1">
            {PALETTES.map((palette) => {
              const active = draft.palette === palette.id;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => setDraft({ ...draft, palette: palette.id })}
                  className={`flex flex-col items-center gap-1.5 rounded-lg border p-2.5 text-[11px] font-medium cursor-pointer ${
                    active ? 'border-sage bg-sage-soft' : 'border-line bg-cream/40'
                  }`}
                >
                  <div className="flex gap-1">
                    {palette.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="h-3.5 w-3.5 rounded-full border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <span>{palette.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line bg-cream/50 px-5 py-3">
          <button
            type="button"
            onClick={() => setDraft(DEFAULT_STORE_CONFIG)}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-ink cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>الافتراضي</span>
          </button>

          <button
            type="submit"
            className="rounded-lg bg-sage px-5 py-2 text-xs font-semibold text-white hover:bg-sage-hover cursor-pointer"
          >
            حفظ
          </button>
        </div>
      </form>
    </div>
  );
}
