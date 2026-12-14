import { useState } from 'react';

interface BrewImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  isLogo?: boolean;
}

export function BrewImage({ src, alt, className = '', fallbackLabel, isLogo = false }: BrewImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-butter text-on-butter select-none ${className}`}
      >
        <span className="material-symbols-outlined text-[24px] text-light-primary" aria-hidden="true">
          {isLogo ? 'coffee' : 'local_cafe'}
        </span>
        {!isLogo && fallbackLabel ? (
          <span className="font-label text-label-sm uppercase text-center px-1 truncate max-w-full">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
