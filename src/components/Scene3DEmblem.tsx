import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export type Emblem3DKind =
  | 'overdue'
  | 'attendance'
  | 'reports'
  | 'settings'
  | 'classes'
  | 'rollcall'
  | 'history';

interface Tilt3DFrameProps {
  children: React.ReactNode;
  className?: string;
  liteMode?: boolean;
}

export const Tilt3DFrame: React.FC<Tilt3DFrameProps> = ({
  children,
  className = '',
  liteMode = false,
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 240,
    damping: 22,
  });

  if (liteMode) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="w-full h-full relative"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface Scene3DEmblemProps {
  kind: Emblem3DKind;
  className?: string;
  liteMode?: boolean;
}

export const Scene3DEmblem: React.FC<Scene3DEmblemProps> = ({
  kind,
  className = 'w-16 h-16',
  liteMode = false,
}) => {
  const renderArtwork = () => {
    switch (kind) {
      case 'overdue':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id="ovGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffdf9f" />
                <stop offset="50%" stopColor="#d4a537" />
                <stop offset="100%" stopColor="#7c580a" />
              </linearGradient>
              <linearGradient id="ovGlass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#263454" />
                <stop offset="100%" stopColor="#0a1a39" />
              </linearGradient>
              <linearGradient id="ovRuby" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff8a80" />
                <stop offset="100%" stopColor="#c62828" />
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#ovGlass)" stroke="url(#ovGold)" strokeWidth="2.5" />
            <ellipse cx="60" cy="96" rx="26" ry="5" fill="#000d2a" opacity="0.65" />
            <rect x="34" y="24" width="52" height="8" rx="4" fill="url(#ovGold)" />
            <rect x="34" y="88" width="52" height="8" rx="4" fill="url(#ovGold)" />
            <path d="M40 32 H80 L64 58 L80 88 H40 L56 58 Z" fill="#1b2949" stroke="url(#ovGold)" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M46 37 H74 L60 54 Z" fill="url(#ovGold)" opacity="0.85" />
            <path d="M47 84 H73 L60 66 Z" fill="url(#ovRuby)" />
            <circle cx="88" cy="30" r="10" fill="url(#ovRuby)" stroke="#ffdf9f" strokeWidth="2" />
            <path d="M88 25 V31 M88 34 V35" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        );
      case 'attendance':
      case 'rollcall':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id="attGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffdf9f" />
                <stop offset="50%" stopColor="#d4a537" />
                <stop offset="100%" stopColor="#7a5708" />
              </linearGradient>
              <linearGradient id="attBoard" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#263454" />
                <stop offset="100%" stopColor="#081634" />
              </linearGradient>
              <linearGradient id="attGreen" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#attBoard)" stroke="url(#attGold)" strokeWidth="2.5" />
            <rect x="33" y="28" width="54" height="68" rx="10" fill="#132347" stroke="url(#attGold)" strokeWidth="2.5" />
            <rect x="46" y="20" width="28" height="14" rx="5" fill="url(#attGold)" />
            <rect x="43" y="46" width="34" height="6" rx="3" fill="#b4c6f7" opacity="0.45" />
            <rect x="43" y="58" width="26" height="6" rx="3" fill="#b4c6f7" opacity="0.35" />
            <circle cx="76" cy="78" r="16" fill="url(#attGreen)" stroke="#ffdf9f" strokeWidth="2.2" />
            <path d="M69 78 L74 83 L84 72" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'reports':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id="repGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffdf9f" />
                <stop offset="60%" stopColor="#d4a537" />
                <stop offset="100%" stopColor="#825c0b" />
              </linearGradient>
              <linearGradient id="repBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#263454" />
                <stop offset="100%" stopColor="#071532" />
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#repBg)" stroke="url(#repGold)" strokeWidth="2.5" />
            <rect x="26" y="64" width="16" height="28" rx="4" fill="#364872" stroke="#b4c6f7" strokeWidth="1.5" />
            <rect x="52" y="48" width="16" height="44" rx="4" fill="#526aa3" stroke="#b4c6f7" strokeWidth="1.5" />
            <rect x="78" y="30" width="16" height="62" rx="4" fill="url(#repGold)" stroke="#ffdf9f" strokeWidth="1.5" />
            <path d="M28 52 L54 38 L86 24" fill="none" stroke="#ffdf9f" strokeWidth="3" strokeLinecap="round" />
            <circle cx="86" cy="24" r="4.5" fill="#ffdf9f" />
          </svg>
        );
      case 'settings':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id="setGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffdf9f" />
                <stop offset="50%" stopColor="#d4a537" />
                <stop offset="100%" stopColor="#7a5708" />
              </linearGradient>
              <linearGradient id="setBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#263454" />
                <stop offset="100%" stopColor="#071532" />
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#setBg)" stroke="url(#setGold)" strokeWidth="2.5" />
            <g transform="translate(52,58)">
              <circle r="24" fill="url(#setGold)" />
              <circle r="11" fill="#0f1f3e" stroke="#ffdf9f" strokeWidth="2" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <rect
                  key={deg}
                  x="-5"
                  y="-30"
                  width="10"
                  height="9"
                  rx="2.5"
                  fill="url(#setGold)"
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>
            <g transform="translate(82,82)">
              <circle r="13" fill="#b4c6f7" stroke="#ffffff" strokeWidth="1.5" />
              <circle r="5" fill="#0f1f3e" />
            </g>
          </svg>
        );
      case 'classes':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id="clsGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffdf9f" />
                <stop offset="50%" stopColor="#d4a537" />
                <stop offset="100%" stopColor="#7a5708" />
              </linearGradient>
              <linearGradient id="clsBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#263454" />
                <stop offset="100%" stopColor="#071532" />
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#clsBg)" stroke="url(#clsGold)" strokeWidth="2.5" />
            <path d="M24 38 C40 32, 52 34, 60 40 C68 34, 80 32, 96 38 V84 C80 78, 68 80, 60 86 C52 80, 40 78, 24 84 Z" fill="#17284f" stroke="url(#clsGold)" strokeWidth="3" strokeLinejoin="round" />
            <line x1="60" y1="40" x2="60" y2="86" stroke="url(#clsGold)" strokeWidth="3" />
            <path d="M32 50 H52 M32 60 H50 M68 50 H88 M68 60 H86" stroke="#ffdf9f" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          </svg>
        );
      case 'history':
      default:
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id="hisGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffdf9f" />
                <stop offset="50%" stopColor="#d4a537" />
                <stop offset="100%" stopColor="#7a5708" />
              </linearGradient>
              <linearGradient id="hisBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#263454" />
                <stop offset="100%" stopColor="#071532" />
              </linearGradient>
            </defs>
            <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#hisBg)" stroke="url(#hisGold)" strokeWidth="2.5" />
            <rect x="26" y="32" width="68" height="60" rx="12" fill="#142347" stroke="url(#hisGold)" strokeWidth="2.5" />
            <rect x="26" y="32" width="68" height="18" rx="10" fill="url(#hisGold)" />
            <rect x="38" y="23" width="8" height="15" rx="4" fill="#ffdf9f" />
            <rect x="74" y="23" width="8" height="15" rx="4" fill="#ffdf9f" />
            <circle cx="44" cy="65" r="5" fill="#6ee7b7" />
            <circle cx="60" cy="65" r="5" fill="#6ee7b7" />
            <circle cx="76" cy="65" r="5" fill="#fbbf24" />
            <circle cx="44" cy="80" r="5" fill="#6ee7b7" />
            <circle cx="60" cy="80" r="5" fill="#ffdf9f" />
            <circle cx="76" cy="80" r="5" fill="#6ee7b7" />
          </svg>
        );
    }
  };

  return (
    <Tilt3DFrame className={`${className} shrink-0`} liteMode={liteMode}>
      <motion.div
        animate={liteMode ? undefined : { y: [0, -3, 0] }}
        transition={liteMode ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-full h-full"
      >
        {renderArtwork()}
      </motion.div>
    </Tilt3DFrame>
  );
};
