import { useEffect, useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  objectPosition?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
  objectPosition,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand via-canvas to-caramel-soft p-6 text-center text-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <CakeSlice className="h-8 w-8 text-caramel opacity-80" aria-hidden="true" />
        <span className="font-display-ar text-lg font-semibold text-ink">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={objectPosition ? { objectPosition } : undefined}
      className={className}
    />
  );
}
