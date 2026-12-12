import React, { useState } from 'react';
import { Tilt3DFrame } from './Scene3DEmblem';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackText?: string;
  enable3D?: boolean;
  liteMode?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'school',
  fallbackText,
  enable3D = false,
  liteMode = false,
}) => {
  const [failed, setFailed] = useState(!src);

  const content =
    failed || !src ? (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-surface-container-high to-surface-container border border-primary/30 text-primary shadow-inner ${className}`}
        aria-label={alt}
      >
        {fallbackText ? (
          <span className="font-display font-bold text-xs tracking-wide">
            {fallbackText
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0]?.toUpperCase() || '')
              .join('')}
          </span>
        ) : (
          <span className="material-symbols-outlined text-xl">{fallbackIcon}</span>
        )}
      </div>
    ) : (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={className}
      />
    );

  if (!enable3D) {
    return content;
  }

  return (
    <Tilt3DFrame
      liteMode={liteMode}
      className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#ffdf9f]/45 via-[#d4a537]/20 to-transparent shadow-[0_14px_30px_-10px_rgba(0,13,42,0.75)] shrink-0"
    >
      {content}
    </Tilt3DFrame>
  );
};
