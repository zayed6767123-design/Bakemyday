import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  FolderPlus,
  Link2,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_STORE_CONFIG } from '../data/menu';
import {
  NICHE_IDS,
  NICHE_PRESETS,
  getNichePreset,
} from '../data/niches';
import type {
  CustomThemeColors,
  FontKey,
  StoreConfig,
} from '../types/bakery';
import {
  type SavedPreview,
  deleteSavedPreview,
  downloadPreviewsBackup,
  duplicateSavedPreview,
  loadSavedPreviews,
  mergeImportedPreviews,
  upsertSavedPreview,
} from '../utils/previews';
import {
  buildClientShareUrl,
  copyTextSafely,
  getPreferredShareBaseUrl,
  isAiStudioHost,
  savePreferredShareBaseUrl,
} from '../utils/shareLink';
import {
  ARABIC_FONTS,
  FONT_PAIRINGS,
  PALETTE_GROUPS,
  PALETTE_PRESETS,
  type FontPairing,
  type FontScript,
  type PaletteGroup,
  ensureFontLoaded,
  ensurePreviewFontsForScript,
  getFontFamily,
  isDarkHex,
  resolveThemeColors,
} from '../utils/theme';

interface CustomizeModalProps {
  isOpen: boolean;
  config: StoreConfig;
  onClose: () => void;
  onSave: (next: StoreConfig) => void;
  onPreviewAsClient: (next: StoreConfig) => void;
}

type ModalTab = 'info' | 'colors' | 'fonts' | 'clients';
type FontSlot = 'displayFont' | 'bodyFont';
type FontScriptFilter = 'ar' | 'en' | 'all';

const COLOR_FIELDS: { key: keyof CustomThemeColors; label: string }[] = [
  { key: 'canvas', label: 'خلفية الصفحة' },
  { key: 'surface', label: 'خلفية البطاقات' },
  { key: 'sand', label: 'الأقسام والفوتر' },
  { key: 'accent', label: 'التمييز والأسعار' },
  { key: 'button', label: 'الأزرار الرئيسية' },
  { key: 'ink', label: 'لون النص' },
];

export function CustomizeModal({
  isOpen,
  config,
  onClose,
  onSave,
  onPreviewAsClient,
}: CustomizeModalProps) {
  const [draft, setDraft] = useState<StoreConfig>(config);
  const [activeTab, setActiveTab] = useState<ModalTab>('info');
  const [paletteGroup, setPaletteGroup] = useState<PaletteGroup>('all');
  const [fontSlot, setFontSlot] = useState<FontSlot>('displayFont');
  const [fontScript, setFontScript] = useState<FontScriptFilter>('ar');
  const [fontQuery, setFontQuery] = useState('');
  const [publicBaseUrl, setPublicBaseUrl] = useState<string>(
    getPreferredShareBaseUrl
  );
  const [generatedLink, setGeneratedLink] = useState('');
  const [copiedState, setCopiedState] = useState<'idle' | 'copied' | 'manual'>(
    'idle'
  );
  const [savedPreviews, setSavedPreviews] = useState<SavedPreview[]>([]);
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);
  const [clientNotice, setClientNotice] = useState('');
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const runningInAiStudio = isAiStudioHost();
  const copyTimerRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const configRef = useRef(config);
  configRef.current = config;

  useEffect(() => {
    if (!isOpen) return;
    const latest = configRef.current;
    setDraft({
      ...latest,
      customColors: resolveThemeColors(latest.palette, latest.customColors),
    });
    setPublicBaseUrl(getPreferredShareBaseUrl());
    setSavedPreviews(loadSavedPreviews());
    setClientNotice('');
    setGeneratedLink('');
    setCopiedState('idle');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeTab !== 'fonts') return;
    if (fontScript === 'all') {
      ensurePreviewFontsForScript('ar' as FontScript);
      ensurePreviewFontsForScript('en' as FontScript);
    } else {
      ensurePreviewFontsForScript(fontScript);
    }
  }, [isOpen, activeTab, fontScript]);

  const filteredPalettes = useMemo(() => {
    if (paletteGroup === 'all') return PALETTE_PRESETS;
    return PALETTE_PRESETS.filter((p) => p.group === paletteGroup);
  }, [paletteGroup]);

  const filteredPairings = useMemo(() => {
    if (fontScript === 'all') return FONT_PAIRINGS;
    return FONT_PAIRINGS.filter((p) => p.script === fontScript);
  }, [fontScript]);

  const filteredFonts = useMemo(() => {
    const q = fontQuery.trim().toLowerCase();
    return ARABIC_FONTS.filter((f) => {
      if (fontScript !== 'all' && f.script !== fontScript) return false;
      if (!q) return true;
      return (
        f.label.toLowerCase().includes(q) ||
        f.id.toLowerCase().includes(q) ||
        f.styleNote.toLowerCase().includes(q)
      );
    });
  }, [fontQuery, fontScript]);

  if (!isOpen) return null;

  const activeColors = resolveThemeColors(draft.palette, draft.customColors);
  const draftPreset = getNichePreset(draft.niche, activeColors);
  const buttonTextColor = isDarkHex(activeColors.button) ? '#F8F6F2' : '#1E1A17';
  const displayFontObj = ARABIC_FONTS.find((f) => f.id === draft.displayFont);
  const bodyFontObj = ARABIC_FONTS.find((f) => f.id === draft.bodyFont);

  const handlePresetSelect = (presetId: string) => {
    const preset = PALETTE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setDraft({
      ...draft,
      palette: preset.id,
      customColors: { ...preset.colors },
    });
  };

  const handleColorChange = (key: keyof CustomThemeColors, value: string) => {
    setDraft({
      ...draft,
      palette: 'custom',
      customColors: {
        ...activeColors,
        [key]: value,
      },
    });
  };

  const handleApplyPairing = (pair: FontPairing) => {
    ensureFontLoaded(pair.display);
    ensureFontLoaded(pair.body);
    setDraft({
      ...draft,
      displayFont: pair.display,
      bodyFont: pair.body,
    });
  };

  const handleFontChange = (slot: FontSlot, value: FontKey) => {
    ensureFontLoaded(value);
    setDraft({ ...draft, [slot]: value });
  };

  const buildNormalizedConfig = (): StoreConfig => {
    const parsedPrep = Number(draft.minPrepDays);
    const parsedDelivery = Number(draft.deliveryFee);

    return {
      ...draft,
      name: draft.name.trim() || DEFAULT_STORE_CONFIG.name,
      city: draft.city.trim() || DEFAULT_STORE_CONFIG.city,
      workingDays:
        draft.workingDays.trim() || DEFAULT_STORE_CONFIG.workingDays,
      workingHours:
        draft.workingHours.trim() || DEFAULT_STORE_CONFIG.workingHours,
      whatsappNumber:
        draft.whatsappNumber.trim() || DEFAULT_STORE_CONFIG.whatsappNumber,
      instagramHandle: '',
      photoTone: 'auto',
      minPrepDays: Number.isFinite(parsedPrep)
        ? Math.max(0, Math.min(10, Math.round(parsedPrep)))
        : DEFAULT_STORE_CONFIG.minPrepDays,
      deliveryFee: Number.isFinite(parsedDelivery)
        ? Math.max(0, parsedDelivery)
        : DEFAULT_STORE_CONFIG.deliveryFee,
      customColors: resolveThemeColors(draft.palette, draft.customColors),
    };
  };

  const handleCopyClientLink = async () => {
    const normalized = buildNormalizedConfig();
    const base = runningInAiStudio
      ? savePreferredShareBaseUrl(publicBaseUrl)
      : getPreferredShareBaseUrl();
    setPublicBaseUrl(base);
    const url = buildClientShareUrl(normalized, base);
    setGeneratedLink(url);
    const copied = await copyTextSafely(url);
    setCopiedState(copied ? 'copied' : 'manual');
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedState('idle');
      copyTimerRef.current = null;
    }, 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(buildNormalizedConfig());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E130D]/60 p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="تخصيص المعاينة"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="animate-subtle-rise flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3 sm:px-5">
          <div>
            <h2 className="font-display-ar text-lg font-bold text-ink">
              تخصيص المعاينة
            </h2>
            <p className="text-[11px] text-muted">
              <span className="font-num">{PALETTE_PRESETS.length}</span> لون ·{' '}
              <span className="font-num">{ARABIC_FONTS.length}</span> خط ·{' '}
              <span className="font-num">{FONT_PAIRINGS.length}</span> ثنائيات جاهزة
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 4 clean tabs */}
        <div
          className="grid shrink-0 grid-cols-4 gap-1 border-b border-line bg-sand/50 p-1.5"
          role="tablist"
          aria-label="أقسام التخصيص"
        >
          {(
            [
              { id: 'info', label: 'البيانات' },
              { id: 'colors', label: `الألوان (${PALETTE_PRESETS.length})` },
              { id: 'fonts', label: 'الخطوط' },
              { id: 'clients', label: `عملائي (${savedPreviews.length})` },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg py-2 text-[11px] font-semibold transition-colors cursor-pointer sm:text-xs ${
                  active
                    ? 'bg-espresso text-canvas shadow-xs'
                    : 'text-muted hover:bg-surface hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Live mini preview pinned above scrollable area for Colors & Fonts */}
        {(activeTab === 'colors' || activeTab === 'fonts') && (
          <div className="shrink-0 border-b border-line px-4 py-2.5 sm:px-5">
            <div
              className="rounded-xl border border-black/10 p-2.5 transition-colors"
              style={{
                backgroundColor: activeColors.canvas,
                color: activeColors.ink,
                fontFamily: getFontFamily(draft.bodyFont),
              }}
            >
              <div
                className="flex items-center justify-between gap-2.5 rounded-lg border border-black/10 px-2.5 py-2"
                style={{ backgroundColor: activeColors.surface }}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <div
                    className="photo-frame h-11 w-14 shrink-0 overflow-hidden rounded-md border border-black/10"
                    data-ambient={
                      draftPreset.heroSlides[0]?.ambientEdgeMatch
                        ? 'true'
                        : undefined
                    }
                  >
                    <img
                      src={draftPreset.coverImage}
                      alt={draftPreset.label}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p
                      dir="auto"
                      className="truncate text-base font-bold leading-snug"
                      style={{ fontFamily: getFontFamily(draft.displayFont) }}
                    >
                      {draft.name.trim() || DEFAULT_STORE_CONFIG.name}
                    </p>
                    <p className="truncate text-[10px] opacity-75">
                      {displayFontObj?.label} + {bodyFontObj?.label} ·{' '}
                      <span
                        className="font-num font-semibold"
                        style={{ color: activeColors.accent }}
                      >
                        24 د.أ
                      </span>
                    </p>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{
                    backgroundColor: activeColors.button,
                    color: buttonTextColor,
                  }}
                >
                  أضف للسلة
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable body */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
          {/* TAB 1: Niche / Photos + Store Details */}
          {activeTab === 'info' && (
            <div className="space-y-3.5">
              {/* 5 visual niche presets */}
              <div>
                <p className="mb-1.5 text-[11px] font-semibold text-ink">
                  اختر نوع الصور والمجال
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {NICHE_IDS.map((id) => {
                    const preset = NICHE_PRESETS[id];
                    const active = draft.niche === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setDraft({ ...draft, niche: id })}
                        className={`flex flex-col overflow-hidden rounded-xl border text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-espresso bg-caramel-soft ring-1 ring-espresso/25'
                            : 'border-line bg-canvas/60 hover:border-caramel/60'
                        }`}
                      >
                        <img
                          src={preset.coverImage}
                          alt={preset.label}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="aspect-square w-full object-cover"
                        />
                        <span className="truncate px-1 py-1 text-[10px] font-semibold text-ink">
                          {preset.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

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
                    onChange={(e) =>
                      setDraft({ ...draft, city: e.target.value })
                    }
                    placeholder="عمّان"
                    className="w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-sm text-ink focus:border-caramel focus:bg-white focus:outline-none"
                  />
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
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="cfg-days"
                    className="mb-1 block text-[11px] font-medium text-muted"
                  >
                    أيام الدوام
                  </label>
                  <input
                    id="cfg-days"
                    type="text"
                    value={draft.workingDays}
                    onChange={(e) =>
                      setDraft({ ...draft, workingDays: e.target.value })
                    }
                    placeholder="الأحد – الخميس"
                    className="w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-xs text-ink focus:border-caramel focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cfg-hours"
                    className="mb-1 block text-[11px] font-medium text-muted"
                  >
                    ساعات الدوام
                  </label>
                  <input
                    id="cfg-hours"
                    type="text"
                    value={draft.workingHours}
                    onChange={(e) =>
                      setDraft({ ...draft, workingHours: e.target.value })
                    }
                    placeholder="10:00 ص – 6:00 م"
                    className="w-full rounded-xl border border-line bg-canvas/70 px-3 py-2 text-xs text-ink focus:border-caramel focus:bg-white focus:outline-none"
                  />
                </div>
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

              {/* Studio logo download box */}
              <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas/70 p-2.5">
                <img
                  src="/src/assets/images/zd_agency_monogram_1797959674003.jpg"
                  alt="شعار ZD"
                  className="h-14 w-14 shrink-0 rounded-full border border-line object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-ink">شعار ZD</p>
                  <p className="text-[10px] text-muted">
                    اضغط مطوّلاً على الصورة لحفظها
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const res = await fetch(
                        '/src/assets/images/zd_agency_monogram_1797959674003.jpg'
                      );
                      const blob = await res.blob();
                      const imgUrl = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = imgUrl;
                      a.download = 'zd-logo.jpg';
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                      window.setTimeout(() => URL.revokeObjectURL(imgUrl), 2000);
                    } catch {
                      // long-press on the image works in restricted iframes
                    }
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-espresso px-3 py-1.5 text-[11px] font-medium text-canvas hover:bg-caramel cursor-pointer"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  <span>تحميل</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: 60 Curated Palettes + Filter Chips + 6 Custom Color Pickers */}
          {activeTab === 'colors' && (
            <div className="space-y-4">
              {/* Filter chips */}
              <div className="flex flex-wrap gap-1.5">
                {PALETTE_GROUPS.map((grp) => {
                  const active = paletteGroup === grp.id;
                  const count =
                    grp.id === 'all'
                      ? PALETTE_PRESETS.length
                      : PALETTE_PRESETS.filter((p) => p.group === grp.id).length;
                  return (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setPaletteGroup(grp.id)}
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-espresso bg-espresso text-canvas'
                          : 'border-line bg-canvas/70 text-muted hover:border-caramel/60 hover:text-ink'
                      }`}
                    >
                      {grp.label}{' '}
                      <span className="font-num opacity-75">{count}</span>
                    </button>
                  );
                })}
              </div>

              {/* 60 Palette cards */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {filteredPalettes.map((preset) => {
                  const active = draft.palette === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handlePresetSelect(preset.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-[11px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-espresso bg-caramel-soft text-espresso ring-1 ring-espresso/20'
                          : 'border-line bg-canvas/60 text-ink hover:border-caramel/60'
                      }`}
                    >
                      <span className="truncate">{preset.label}</span>
                      <span className="flex shrink-0 -space-x-1 space-x-reverse">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/20"
                          style={{ backgroundColor: preset.colors.canvas }}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/20"
                          style={{ backgroundColor: preset.colors.accent }}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/20"
                          style={{ backgroundColor: preset.colors.button }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 6 Full custom pickers */}
              <div className="border-t border-line pt-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-ink">
                    اختيار حر لأي لون
                  </p>
                  {draft.palette === 'custom' && (
                    <span className="text-[10px] font-medium text-caramel">
                      مخصّص
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {COLOR_FIELDS.map(({ key, label }) => {
                    const val = activeColors[key];
                    return (
                      <label
                        key={key}
                        htmlFor={`clr-${key}`}
                        className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-line bg-canvas/60 px-2.5 py-1.5 hover:border-caramel/60"
                      >
                        <div className="min-w-0">
                          <span className="block truncate text-[11px] font-medium text-ink">
                            {label}
                          </span>
                          <span
                            dir="ltr"
                            className="font-num block text-[10px] uppercase text-muted"
                          >
                            {val}
                          </span>
                        </div>
                        <input
                          id={`clr-${key}`}
                          type="color"
                          value={val}
                          onChange={(e) => handleColorChange(key, e.target.value)}
                          className="h-7 w-7 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-black/15 bg-transparent p-0"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Arabic + English Font Pairings & 56 Fonts */}
          {activeTab === 'fonts' && (
            <div className="space-y-4">
              {/* Language script filter (keeps font loading ultra-light!) */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    {
                      id: 'ar',
                      label: 'عربي',
                      count: ARABIC_FONTS.filter((f) => f.script === 'ar').length,
                    },
                    {
                      id: 'en',
                      label: 'English',
                      count: ARABIC_FONTS.filter((f) => f.script === 'en').length,
                    },
                    {
                      id: 'all',
                      label: 'الكل',
                      count: ARABIC_FONTS.length,
                    },
                  ] as const
                ).map((item) => {
                  const active = fontScript === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFontScript(item.id)}
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-espresso bg-espresso text-canvas'
                          : 'border-line bg-canvas/70 text-muted hover:border-caramel/60 hover:text-ink'
                      }`}
                    >
                      {item.label}{' '}
                      <span className="font-num opacity-75">{item.count}</span>
                    </button>
                  );
                })}
              </div>

              {/* 1-tap Font Pairings */}
              <div>
                <p className="mb-2 text-[11px] font-semibold text-ink">
                  ثنائيات جاهزة ({filteredPairings.length}) — ضغطة وحدة للأساسي والثانوي
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {filteredPairings.map((pair) => {
                    const active =
                      draft.displayFont === pair.display &&
                      draft.bodyFont === pair.body;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        onClick={() => handleApplyPairing(pair)}
                        className={`rounded-xl border px-3 py-2 text-right transition-colors cursor-pointer ${
                          active
                            ? 'border-espresso bg-caramel-soft text-espresso ring-1 ring-espresso/20'
                            : 'border-line bg-canvas/60 text-ink hover:border-caramel/60'
                        }`}
                      >
                        <span
                          dir={pair.script === 'en' ? 'ltr' : 'rtl'}
                          className="block truncate text-sm font-bold leading-snug"
                          style={{ fontFamily: getFontFamily(pair.display) }}
                        >
                          {pair.label}
                        </span>
                        <span
                          dir={pair.script === 'en' ? 'ltr' : 'rtl'}
                          className="mt-0.5 block truncate text-[10px] text-muted"
                          style={{ fontFamily: getFontFamily(pair.body) }}
                        >
                          {pair.mood}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Manual 56-font selector */}
              <div className="border-t border-line pt-3.5">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold text-ink">
                    اختيار فردي ({filteredFonts.length} خط)
                  </p>
                  <div className="flex rounded-full border border-line bg-sand/70 p-0.5 text-[10px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setFontSlot('displayFont')}
                      className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                        fontSlot === 'displayFont'
                          ? 'bg-espresso text-canvas'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      خط العنوان
                    </button>
                    <button
                      type="button"
                      onClick={() => setFontSlot('bodyFont')}
                      className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                        fontSlot === 'bodyFont'
                          ? 'bg-espresso text-canvas'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      خط النص
                    </button>
                  </div>
                </div>

                {/* Quick search */}
                <div className="relative mb-2.5">
                  <Search
                    className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={fontQuery}
                    onChange={(e) => setFontQuery(e.target.value)}
                    placeholder="ابحث (كايرو، أميري، Playfair، Inter...)"
                    className="w-full rounded-xl border border-line bg-canvas/70 py-1.5 pr-8 pl-3 text-xs text-ink placeholder:text-muted/70 focus:border-caramel focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  {filteredFonts.map((font) => {
                    const active = draft[fontSlot] === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => handleFontChange(fontSlot, font.id)}
                        className={`rounded-xl border px-3 py-2 text-right transition-colors cursor-pointer ${
                          active
                            ? 'border-espresso bg-caramel-soft text-espresso ring-1 ring-espresso/20'
                            : 'border-line bg-canvas/60 text-ink hover:border-caramel/60'
                        }`}
                      >
                        <span
                          dir={font.script === 'en' ? 'ltr' : 'rtl'}
                          className="block truncate text-sm font-bold leading-snug"
                          style={{ fontFamily: font.family }}
                        >
                          {font.label}
                        </span>
                        <span
                          dir={font.script === 'en' ? 'ltr' : 'rtl'}
                          className="block truncate text-[10px] text-muted"
                        >
                          {font.styleNote}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Independent Saved Client Previews */}
          {activeTab === 'clients' && (
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const normalized = buildNormalizedConfig();
                    const { list, saved } = upsertSavedPreview(normalized, null);
                    setSavedPreviews(list);
                    setActivePreviewId(saved.id);
                    setClientNotice(`تم حفظ «${saved.label}» كمعاينة مستقلة.`);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-espresso px-3.5 py-2 text-xs font-semibold text-canvas hover:bg-caramel cursor-pointer"
                >
                  <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>حفظ الحالي كعميل جديد</span>
                </button>

                {activePreviewId && (
                  <button
                    type="button"
                    onClick={() => {
                      const normalized = buildNormalizedConfig();
                      const { list, saved } = upsertSavedPreview(
                        normalized,
                        activePreviewId
                      );
                      setSavedPreviews(list);
                      setClientNotice(`تم تحديث «${saved.label}» فقط.`);
                    }}
                    className="rounded-full border border-espresso bg-surface px-3.5 py-2 text-xs font-semibold text-espresso hover:bg-caramel-soft cursor-pointer"
                  >
                    تحديث المفتوح
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas/60 px-3 py-2 text-[11px]">
                <span className="text-muted">نسخ احتياطي لملف JSON</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={savedPreviews.length === 0}
                    onClick={() => downloadPreviewsBackup(savedPreviews)}
                    className="inline-flex items-center gap-1 font-semibold text-ink hover:text-caramel disabled:opacity-40 cursor-pointer"
                  >
                    <Download className="h-3 w-3" aria-hidden="true" />
                    <span>تصدير</span>
                  </button>
                  <span className="text-line">|</span>
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex items-center gap-1 font-semibold text-ink hover:text-caramel cursor-pointer"
                  >
                    <Upload className="h-3 w-3" aria-hidden="true" />
                    <span>استيراد</span>
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (!file) return;
                      const text = await file.text();
                      const merged = mergeImportedPreviews(text);
                      if (!merged) {
                        setClientNotice('تعذّر قراءة الملف — تأكد إنه ملف JSON صالح.');
                        return;
                      }
                      setSavedPreviews(merged);
                      setClientNotice('تم استيراد المعاينات بنجاح.');
                    }}
                  />
                </div>
              </div>

              {clientNotice && (
                <p className="rounded-lg bg-caramel-soft px-3 py-1.5 text-[11px] font-medium text-espresso">
                  {clientNotice}
                </p>
              )}

              {savedPreviews.length === 0 ? (
                <div className="rounded-xl border border-dashed border-line bg-canvas/40 px-4 py-8 text-center">
                  <p className="text-xs font-semibold text-ink">
                    ما في معاينات محفوظة بعد
                  </p>
                  <p className="mt-1 text-[11px] text-muted">
                    جهّز متجر العميل واضغط «حفظ الحالي كعميل جديد» عشان تقدر ترجعله أو تكرره بأي وقت بدون ما يأثر على غيره.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {savedPreviews.map((entry) => {
                    const isActive = entry.id === activePreviewId;
                    const entryNiche = NICHE_PRESETS[entry.config.niche]?.label ?? entry.config.niche;
                    return (
                      <div
                        key={entry.id}
                        className={`rounded-xl border p-2.5 transition-colors ${
                          isActive
                            ? 'border-espresso bg-caramel-soft/50'
                            : 'border-line bg-canvas/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p dir="auto" className="truncate text-xs font-bold text-ink">
                              {entry.label}
                            </p>
                            <p className="mt-0.5 text-[10px] text-muted">
                              {entryNiche} · {entry.config.city}
                            </p>
                          </div>
                          <span className="flex shrink-0 -space-x-1 space-x-reverse pt-0.5">
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/20"
                              style={{ backgroundColor: entry.config.customColors?.canvas }}
                            />
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/20"
                              style={{ backgroundColor: entry.config.customColors?.button }}
                            />
                          </span>
                        </div>
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setDraft({
                                ...entry.config,
                                photoTone: 'auto',
                                customColors: resolveThemeColors(
                                  entry.config.palette,
                                  entry.config.customColors
                                ),
                              });
                              setActivePreviewId(entry.id);
                              setActiveTab('info');
                              setClientNotice(`تم فتح «${entry.label}» للتعديل.`);
                            }}
                            className="rounded-full bg-espresso px-3 py-1 text-[10px] font-semibold text-canvas hover:bg-caramel cursor-pointer"
                          >
                            فتح وتعديل
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              const base = runningInAiStudio
                                ? savePreferredShareBaseUrl(publicBaseUrl)
                                : getPreferredShareBaseUrl();
                              const url = buildClientShareUrl(
                                { ...entry.config, photoTone: 'auto' },
                                base
                              );
                              setGeneratedLink(url);
                              const ok = await copyTextSafely(url);
                              setCopiedState(ok ? 'copied' : 'manual');
                              setClientNotice(`تم تجهيز رابط «${entry.label}».`);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] font-semibold text-ink hover:border-caramel cursor-pointer"
                          >
                            <Link2 className="h-3 w-3" aria-hidden="true" />
                            <span>نسخ الرابط</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const next = duplicateSavedPreview(entry.id);
                              setSavedPreviews(next);
                              setClientNotice(`تم إنشاء نسخة مستقلة من «${entry.label}».`);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-[10px] font-semibold text-ink hover:border-caramel cursor-pointer"
                          >
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>تكرار</span>
                          </button>
                          <button
                            type="button"
                            aria-label={`حذف ${entry.label}`}
                            onClick={() => {
                              const next = deleteSavedPreview(entry.id);
                              setSavedPreviews(next);
                              if (activePreviewId === entry.id) {
                                setActivePreviewId(null);
                              }
                            }}
                            className="mr-auto flex h-6 w-6 items-center justify-center rounded-full text-muted hover:bg-[#FCE8E8] hover:text-[#9A3A3A] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Generated client share link box */}
        {generatedLink && (
          <div className="shrink-0 space-y-2 border-t border-line bg-canvas px-4 py-2.5 sm:px-5">
            {runningInAiStudio && (
              <div>
                <label
                  htmlFor="share-base-url"
                  className="mb-1 block text-[10px] font-medium text-muted"
                >
                  رابط موقعك المنشور (بدل رابط المعاينة الداخلي)
                </label>
                <input
                  id="share-base-url"
                  type="url"
                  dir="ltr"
                  value={publicBaseUrl}
                  onChange={(e) => {
                    const nextBase = e.target.value;
                    setPublicBaseUrl(nextBase);
                    setGeneratedLink(
                      buildClientShareUrl(buildNormalizedConfig(), nextBase)
                    );
                  }}
                  onBlur={() => {
                    const saved = savePreferredShareBaseUrl(publicBaseUrl);
                    setPublicBaseUrl(saved);
                    setGeneratedLink(
                      buildClientShareUrl(buildNormalizedConfig(), saved)
                    );
                  }}
                  placeholder="https://your-site.netlify.app"
                  className="font-num w-full rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[11px] text-ink focus:border-caramel focus:outline-none"
                />
              </div>
            )}

            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold text-ink">
                  {copiedState === 'copied'
                    ? 'تم نسخ رابط الزبون (بدون زر التعديل)'
                    : 'انسخ رابط الزبون (بدون زر التعديل)'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onPreviewAsClient(buildNormalizedConfig());
                    onClose();
                  }}
                  className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-caramel hover:underline cursor-pointer"
                >
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  <span>معاينة كزبون الآن</span>
                </button>
              </div>
              <input
                type="text"
                readOnly
                dir="ltr"
                value={generatedLink}
                onFocus={(e) => e.currentTarget.select()}
                aria-label="رابط الزبون الجاهز للمشاركة"
                className="font-num w-full rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[11px] text-ink focus:border-caramel focus:outline-none"
              />
              {runningInAiStudio && (
                <p className="mt-1 text-[10px] leading-relaxed text-muted">
                  الرابط يستخدم دومين موقعك مباشرة (بدون أي أثر للـ AI Studio). ارفع آخر تحديث لموقعك عشان يتفعّل الرابط للزباين.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-line bg-sand/70 px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...DEFAULT_STORE_CONFIG,
                customColors: { ...DEFAULT_STORE_CONFIG.customColors },
              })
            }
            className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-ink cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">الافتراضي</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyClientLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-espresso bg-surface px-3.5 py-2 text-xs font-semibold text-espresso hover:bg-caramel-soft cursor-pointer"
            >
              {copiedState === 'copied' ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>تم النسخ</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>نسخ رابط الزبون</span>
                </>
              )}
            </button>

            <button
              type="submit"
              className="rounded-full bg-espresso px-5 py-2 text-xs font-semibold text-canvas hover:bg-caramel cursor-pointer"
            >
              حفظ وتطبيق
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
