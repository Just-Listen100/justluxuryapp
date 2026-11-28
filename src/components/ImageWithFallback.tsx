import {Shield} from 'lucide-react';
import React, {useState} from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Security visual'}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-secondary via-card to-background border border-border text-muted-foreground ${className}`}
      >
        <Shield className="size-8 text-brass/60" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-serif text-sm tracking-wide text-foreground/70">
          {fallbackTitle || alt || 'Just Luxury Services'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
