import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { NichePreset } from '../data/niches';
import type { MenuCategory, StoreConfig } from '../types/bakery';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  config: StoreConfig;
  preset: NichePreset;
  activeCategory: MenuCategory;
  onSelectCategory: (cat: MenuCategory) => void;
  isPaused?: boolean;
}

export function HeroSection({
  config,
  preset,
  activeCategory,
  onSelectCategory,
  isPaused = false,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = preset.heroSlides;

  useEffect(() => {
    setSlideIndex(0);
  }, [preset.id]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const current = slides[slideIndex] ?? slides[0];

  const jumpToCategory = (cat: MenuCategory) => {
    onSelectCategory(cat);
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="bg-canvas">
      {/* Full-width compact hero slideshow banner */}
      <div
        className="photo-frame relative h-[44vh] min-h-[280px] max-h-[440px] w-full overflow-hidden bg-espresso"
        data-ambient={current.ambientEdgeMatch ? 'true' : undefined}
      >
        <SafeImage
          src={current.image}
          alt={current.alt}
          fallbackTitle={config.name}
          className="h-full w-full object-cover object-center transition-opacity duration-300"
        />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#24160F]/85 via-[#24160F]/30 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 z-[2] mx-auto max-w-6xl px-3.5 pb-6 sm:px-6 sm:pb-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-lg text-white">
              <p className="mb-1 text-[11px] font-medium text-[#E8C49F] sm:text-xs">
                <span>{current.kicker}</span>
                <span className="mx-1.5 text-white/40" aria-hidden="true">·</span>
                <span>{config.city}</span>
              </p>

              <h1
                dir="auto"
                className="font-display-ar text-balance text-3xl font-bold leading-[1.2] text-white sm:text-5xl"
              >
                {config.name}
              </h1>

              <p className="mt-1.5 text-sm font-medium text-white/95 sm:text-base">
                {current.title}
              </p>

              <p className="mt-1 max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
                {current.subtitle}
              </p>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => jumpToCategory(current.category)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-surface px-5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-[#E8C49F] cursor-pointer sm:min-h-[42px] sm:px-6 sm:text-sm"
                >
                  <span>{current.cta}</span>
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {slides.length > 1 && (
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="شرائح العرض"
              >
                {slides.map((s, idx) => {
                  const active = idx === slideIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={s.alt}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        active ? 'w-7 bg-[#E8C49F]' : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Compact clickable visual category cards */}
      <div
        id="categories"
        className="scroll-mt-20 mx-auto max-w-6xl px-3.5 pt-7 pb-3 sm:px-6 sm:pt-10 sm:pb-5"
      >
        <div className="mb-4 sm:mb-5">
          <p className="text-[11px] font-medium text-caramel sm:text-xs">تصفّح سريع</p>
          <h2 className="font-display-ar mt-0.5 text-xl font-bold text-ink sm:text-2xl">
            {preset.categoryHeading}
          </h2>
        </div>

        <div
          className={`grid gap-2.5 sm:gap-5 ${
            preset.categories.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
          }`}
        >
          {preset.categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const countNum = preset.items.filter(
              (item) => item.category === cat.id
            ).length;
            const countStr = String(countNum).padStart(2, '0');
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => jumpToCategory(cat.id)}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-surface text-right transition-colors cursor-pointer sm:rounded-2xl ${
                  isSelected
                    ? 'border-caramel ring-2 ring-caramel/35'
                    : 'border-line hover:border-caramel/60'
                }`}
              >
                <div
                  className="photo-frame relative w-full overflow-hidden bg-sand"
                  data-ambient={cat.ambientEdgeMatch ? 'true' : undefined}
                >
                  <SafeImage
                    src={cat.image}
                    alt={cat.label}
                    fallbackTitle={cat.label}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-1.5 px-2.5 py-2 sm:px-4 sm:py-3">
                  <div className="min-w-0">
                    <span className="font-display-ar block truncate text-xs font-bold text-ink sm:text-base">
                      {cat.label}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 text-[10px] text-muted sm:text-xs">
                      <span className="font-num">{countStr}</span>
                      <span>{countNum === 1 ? 'صنف' : 'أصناف'}</span>
                    </span>
                  </div>
                  <span
                    className={`hidden h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors sm:flex ${
                      isSelected
                        ? 'bg-caramel text-white'
                        : 'bg-sand text-ink group-hover:bg-espresso group-hover:text-canvas'
                    }`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
