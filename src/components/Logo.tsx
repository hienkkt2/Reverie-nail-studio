import React from 'react';

interface LogoProps {
  variant?: 'header' | 'stacked' | 'emblem-only';
  theme?: 'light' | 'dark';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LogoEmblem: React.FC<{ className?: string; size?: number }> = ({ 
  className = "w-10 h-10", 
  size = 48 
}) => {
  return (
    <svg 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`shrink-0 ${className}`}
      aria-label="Reverie Nail Studio Monogram"
    >
      <defs>
        {/* Rich Metallic Gold Gradient */}
        <linearGradient id="goldGradient" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFB76C" />
          <stop offset="30%" stopColor="#C39243" />
          <stop offset="60%" stopColor="#EED292" />
          <stop offset="85%" stopColor="#A87930" />
          <stop offset="100%" stopColor="#C89745" />
        </linearGradient>

        {/* Deep Emboss Shadow Gradient */}
        <linearGradient id="goldDark" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B28236" />
          <stop offset="100%" stopColor="#6C4C1B" />
        </linearGradient>

        <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#6A4E23" floodOpacity="0.2" />
        </filter>
      </defs>

      <g filter="url(#subtleGlow)">
        {/* Outer Circular Ring */}
        <circle 
          cx="100" 
          cy="100" 
          r="86" 
          stroke="url(#goldGradient)" 
          strokeWidth="3.5" 
        />

        {/* Inner Concentric Ring */}
        <circle 
          cx="100" 
          cy="100" 
          r="79" 
          stroke="url(#goldGradient)" 
          strokeWidth="1.6" 
          strokeOpacity="0.85" 
        />

        {/* Calligraphic Script Monogram 'R' with Brush Flourish */}
        {/* Top flourishing loop of R */}
        <path
          d="M 68 50 C 95 38, 140 52, 140 85 C 140 108, 115 118, 92 118"
          stroke="url(#goldGradient)"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Main curved spine of R */}
        <path
          d="M 72 52 C 100 48, 142 62, 138 90 C 134 112, 105 116, 78 116 C 52 116, 42 86, 72 64 C 98 44, 126 62, 120 94 C 114 122, 70 148, 48 136 C 42 132, 46 124, 62 122 C 92 120, 112 112, 122 134 C 130 150, 142 138, 154 118"
          stroke="url(#goldGradient)"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Inner delicate loop detail */}
        <path
          d="M 52 134 C 70 134, 110 120, 112 88 C 112 70, 92 62, 74 72 C 58 82, 54 102, 70 114 C 90 126, 114 114, 124 136 C 132 152, 146 136, 156 116"
          stroke="url(#goldGradient)"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Nail Polish Brush applicator tip on the right tail flourish */}
        <g transform="translate(154, 114) rotate(45)">
          {/* Brush Ferrule */}
          <rect x="-2" y="-5" width="4" height="4" rx="0.5" fill="url(#goldGradient)" />
          {/* Brush Bristles / Tip */}
          <path d="M -2.5 -5 C -2.5 -9, 2.5 -9, 2.5 -5 Z" fill="url(#goldGradient)" />
        </g>
      </g>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({ 
  variant = 'header', 
  theme = 'light',
  className = '' 
}) => {
  if (variant === 'emblem-only') {
    return <LogoEmblem className={className} />;
  }

  const isDark = theme === 'dark';

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <LogoEmblem className="w-16 h-16 sm:w-20 sm:h-20 mb-2.5" />
        <span className={`font-['Cinzel',serif] text-2xl sm:text-3xl font-semibold tracking-[0.22em] leading-none uppercase ${
          isDark ? 'text-[#F2EEE8]' : 'text-[#332C26]'
        }`}>
          REVERIE
        </span>
        <span className={`font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.32em] font-semibold mt-1.5 leading-none ${
          isDark ? 'text-[#A99C90]' : 'text-[#736557]'
        }`}>
          NAIL STUDIO
        </span>
      </div>
    );
  }

  // Default 'header' horizontal variant
  return (
    <div className={`flex items-center gap-3 sm:gap-3.5 text-left select-none ${className}`}>
      <LogoEmblem className="w-10 h-10 sm:w-11 sm:h-11 group-hover:scale-105 transition-transform" />
      <div className="flex flex-col justify-center">
        <span className={`font-['Cinzel',serif] text-lg sm:text-xl font-semibold tracking-[0.2em] leading-tight uppercase transition-colors ${
          isDark 
            ? 'text-[#F2EEE8] group-hover:text-[#E3A868]' 
            : 'text-[#332C26] group-hover:text-[#8C6228]'
        }`}>
          REVERIE
        </span>
        <span className={`font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.34em] font-semibold leading-tight mt-0.5 ${
          isDark ? 'text-[#A99C90]' : 'text-[#736557]'
        }`}>
          NAIL STUDIO
        </span>
      </div>
    </div>
  );
};
