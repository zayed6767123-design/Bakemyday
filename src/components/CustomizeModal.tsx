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

const PALETTES: {
  id: PaletteKey;
  label: string;
  swatchClasses: [string, string, string];
}[] = [
  {
    id: 'blush-sage',
    label: 'بيج وشوكولاتة',
    swatchClasses: ['bg-[#F8F3EC]', 'bg-[#A86B3B]', 'bg-[#362218]'],
  },
  {
    id: 'caramel',
    label: 'كراميل دافئ',
    swatchClasses: ['bg-[#F7F1E7]', 'bg-[#B57338]', 'bg-[#432818]'],
  },
  {
    id: 'berry',
    label: 'موكا وتوت',
    swatchClasses: ['bg-[#F6F0EE]', 'bg-[#9E5947]', 'bg-[#3D1F24]'],
  },
];

export function CustomizeModal({
  isOpen,
  config,
  onClose,
  onSave,
}: CustomizeModalProps) {
  const [draft, setDraft] = useState<StoreConfig>(config);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(config);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, config, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrep = Number(draft.minPrepDays);
    const parsedDelivery = Number(draft.deliveryFee);

    onSave({
      ...draft,
      name: draft.name.trim() || DEFAULT_STORE_CONFIG.name,
      city: draft.city.trim() || DEFAULT_STORE_CONFIG.city,
      whatsappNumber:
        draft.whatsappNumber.trim() || DEFAULT_STORE_CONFIG.whatsappNumber,
      instagramHandle:
        draft.instagramHandle.replace(/^@/, '').trim() ||
        DEFAULT_STORE_CONFIG.instagramHandle,
      minPrepDays: Number.isFinite(parsedPrep)
        ? Math.max(0, Math.min(10, Math.round(parsedPrep)))
        : DEFAULT_STORE_CONFIG.minPrepDays,
      deliveryFee: Number.isFinite(parsedDelivery)
        ? Math.max(0, parsedDelivery)
        : DEFAULT_STORE_CONFIG.deliveryFee,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E130D]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="تخصيص بيانات المحل"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="animate-subtle-rise w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <h2 className="font-display-ar text-lg font-bold text-ink">
            تخصيص بيانات المحل
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-sand cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3 px-5 py-4">
          <div>
            <label
              htmlFor="cfg-name"
              className="mb-1 block text-[11px] font-medium text-muted"
            >
              اسم المحل
            </label>
            <input
              id="cfg-name"
              type="text"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="اسم المحل"
              className="w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-sm text-ink focus:border-caramel focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="cfg-city"
                className="mb-1 block text-[11px] font-medium text-muted"
              >
                المدينة
              </label>
              <input
                id="cfg-city"
                type="text"
                value={draft.city}
                onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                placeholder="المدينة"
                className="w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-sm text-ink focus:border-caramel focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="cfg-ig"
                className="mb-1 block text-[11px] font-medium text-muted"
              >
                حساب إنستغرام
              </label>
              <input
                id="cfg-ig"
                type="text"
                dir="ltr"
                value={draft.instagramHandle}
                onChange={(e) =>
                  setDraft({ ...draft, instagramHandle: e.target.value })
                }
                placeholder="instagram"
                className="font-num w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-right text-sm text-ink focus:border-caramel focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cfg-wa"
              className="mb-1 block text-[11px] font-medium text-muted"
            >
              رقم الواتساب
            </label>
            <input
              id="cfg-wa"
              type="tel"
              dir="ltr"
              value={draft.whatsappNumber}
              onChange={(e) =>
                setDraft({ ...draft, whatsappNumber: e.target.value })
              }
              placeholder="079xxxxxxx"
              className="font-num w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-right text-sm text-ink focus:border-caramel focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="cfg-prep"
                className="mb-1 block text-[11px] font-medium text-muted"
              >
                أيام التحضير
              </label>
              <input
                id="cfg-prep"
                type="number"
                min={0}
                max={10}
                value={draft.minPrepDays}
                onChange={(e) =>
                  setDraft({ ...draft, minPrepDays: Number(e.target.value) })
                }
                className="font-num w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-sm text-ink focus:border-caramel focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="cfg-delivery"
                className="mb-1 block text-[11px] font-medium text-muted"
              >
                رسوم التوصيل (د.أ)
              </label>
              <input
                id="cfg-delivery"
                type="number"
                min={0}
                step={0.5}
                value={draft.deliveryFee}
                onChange={(e) =>
                  setDraft({ ...draft, deliveryFee: Number(e.target.value) })
                }
                className="font-num w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-sm text-ink focus:border-caramel focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {PALETTES.map((palette) => {
              const active = draft.palette === palette.id;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => setDraft({ ...draft, palette: palette.id })}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-[11px] font-medium cursor-pointer ${
                    active
                      ? 'border-espresso bg-caramel-soft text-espresso'
                      : 'border-line bg-canvas/70 text-ink'
                  }`}
                >
                  <div className="flex gap-1">
                    {palette.swatchClasses.map((swatchClass) => (
                      <span
                        key={swatchClass}
                        className={`h-3.5 w-3.5 rounded-full border border-black/10 ${swatchClass}`}
                      />
                    ))}
                  </div>
                  <span>{palette.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line bg-sand/70 px-5 py-3">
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
            className="rounded-full bg-espresso px-5 py-2 text-xs font-medium text-canvas hover:bg-caramel cursor-pointer"
          >
            حفظ
          </button>
        </div>
      </form>
    </div>
  );
}
