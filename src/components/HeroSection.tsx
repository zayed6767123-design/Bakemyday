import type { MenuItem, StoreConfig } from '../types/bakery';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  config: StoreConfig;
  featuredItem: MenuItem;
}

export function HeroSection({ config, featuredItem }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-line bg-cream">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 px-5 py-10 sm:px-6 md:grid-cols-12 md:py-12">
        <div className="md:col-span-6">
          <p className="text-xs font-medium text-muted">
            {config.city} · حجز قبل {config.minPrepDays} أيام · {config.workingDays}
          </p>

          <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">
            كيك منزلي طازج بالطلب
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            اختاري الأصناف اللي تعجبك مباشرة وأرسلي طلبك جاهزاً عبر واتساب بدون
            تعقيد.
          </p>

          <div className="mt-6">
            <a
              href="#menu"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-sage px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage-hover whitespace-nowrap"
            >
              تصفّح المنيو
            </a>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="overflow-hidden rounded-2xl bg-surface">
            <SafeImage
              src={featuredItem.image}
              alt={featuredItem.name}
              fallbackTitle={featuredItem.name}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
