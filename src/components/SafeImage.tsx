import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush via-cream-surface to-sage-soft p-6 text-center text-ink-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <CakeSlice className="h-8 w-8 text-sage opacity-80" aria-hidden="true" />
        <span className="font-display-serif text-lg font-bold text-ink">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
