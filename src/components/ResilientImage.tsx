import React, { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackText?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'school',
  fallbackText,
}) => {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    const initials = fallbackText
      ? fallbackText
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase() || '')
          .join('')
      : '';

    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-surface-container-high to-surface-container border border-primary/25 text-primary ${className}`}
        aria-label={alt}
      >
        {initials ? (
          <span className="font-display font-bold text-xs tracking-wide">{initials}</span>
        ) : (
          <span className="material-symbols-outlined text-xl">{fallbackIcon}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
