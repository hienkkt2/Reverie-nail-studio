import React from 'react';
import reverieLogoImg from '../assets/images/logo99.png';

interface LogoProps {
  variant?: 'header' | 'stacked' | 'emblem-only';
  theme?: 'light' | 'dark';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  customImageSrc?: string;
}

export const LogoEmblem: React.FC<{ className?: string; customImageSrc?: string }> = ({ 
  className = "w-10 h-10",
  customImageSrc = reverieLogoImg
}) => {
  if (customImageSrc) {
    return (
      <img 
        src={customImageSrc} 
        alt="Reverie Nail Studio" 
        className={`shrink-0 object-contain drop-shadow-xs ${className}`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <svg 
      viewBox="0 0 220 220" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`shrink-0 ${className}`}
      aria-label="Reverie Nail Studio Monogram"
    >
      <defs>
        {/* Luxury Gold Shimmer Gradient */}
        <linearGradient id="reverieGoldFoil" x1="20" y1="20" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECC875" />
          <stop offset="25%" stopColor="#C99738" />
          <stop offset="50%" stopColor="#F5DF9E" />
          <stop offset="75%" stopColor="#B38029" />
          <stop offset="100%" stopColor="#D9AA48" />
        </linearGradient>

        {/* Shading Gradient for Calligraphic Depth */}
        <linearGradient id="goldShade" x1="40" y1="30" x2="180" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BF8C30" />
          <stop offset="50%" stopColor="#E2BD6E" />
          <stop offset="100%" stopColor="#8C5E18" />
        </linearGradient>

        {/* Soft Emboss Dropshadow */}
        <filter id="goldEmboss" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0.5" dy="1.2" stdDeviation="1.2" floodColor="#422E13" floodOpacity="0.28" />
        </filter>
      </defs>

      <g filter="url(#goldEmboss)">
        {/* Outer Circular Ring */}
        <circle 
          cx="110" 
          cy="110" 
          r="94" 
          stroke="url(#reverieGoldFoil)" 
          strokeWidth="3.2" 
        />

        {/* Inner Thin Concentric Ring */}
        <circle 
          cx="110" 
          cy="110" 
          r="86" 
          stroke="url(#reverieGoldFoil)" 
          strokeWidth="1.6" 
          strokeOpacity="0.9" 
        />

        {/* Calligraphic Script Monogram 'R' - Replicating logonail.jpg curves */}
        {/* 1. Upper sweeping arch from top-left into the high curve */}
        <path
          d="M 75 42 C 96 28, 126 34, 142 60 C 154 78, 148 100, 130 112 C 114 122, 94 120, 80 114"
          stroke="url(#reverieGoldFoil)"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* 2. Main flowing calligraphy body of R with varied stroke profile */}
        <path
          d="M 82 46 C 112 36, 146 54, 142 86 C 138 114, 108 120, 82 120 C 54 120, 44 88, 74 62 C 104 38, 134 58, 126 92 C 118 126, 72 152, 48 140 C 40 134, 46 124, 66 122 C 98 120, 118 112, 128 136 C 136 154, 150 142, 166 114"
          stroke="url(#reverieGoldFoil)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* 3. Graceful inner loop flourish */}
        <path
          d="M 52 138 C 72 138, 114 124, 118 90 C 118 68, 96 60, 78 72 C 60 84, 56 104, 74 116 C 94 128, 118 114, 130 138 C 138 156, 152 140, 168 112"
          stroke="url(#goldShade)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* 4. Fine hair-line crossover accents matching the calligraphy */}
        <path
          d="M 48 140 C 76 138, 110 134, 134 112"
          stroke="url(#reverieGoldFoil)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* 5. Nail Polish Brush Applicator Tip at the end of the right tail (166, 114) */}
        <g transform="translate(166, 114) rotate(42)">
          {/* Metallic Ferrule (Brush Collar) */}
          <rect 
            x="-2.5" 
            y="-4.5" 
            width="5" 
            height="4" 
            rx="0.8" 
            fill="url(#reverieGoldFoil)" 
            stroke="url(#goldShade)" 
            strokeWidth="0.5" 
          />
          {/* Brush Bristles / Lacquer Applicator Tip */}
          <path 
            d="M -3 -4.5 C -3.2 -9, 3.2 -9, 3 -4.5 Z" 
            fill="url(#reverieGoldFoil)" 
            stroke="url(#goldShade)" 
            strokeWidth="0.5" 
          />
        </g>
      </g>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({ 
  variant = 'header', 
  theme = 'light',
  className = '',
  customImageSrc
}) => {
  if (variant === 'emblem-only') {
    return <LogoEmblem className={className} customImageSrc={customImageSrc} />;
  }

  const isDark = theme === 'dark';

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <LogoEmblem className="w-16 h-16 sm:w-20 sm:h-20 mb-3" customImageSrc={customImageSrc} />
        <span className={`font-['Cinzel',serif] text-2xl sm:text-3xl font-semibold tracking-[0.24em] leading-none uppercase ${
          isDark ? 'text-[#F2EEE8]' : 'text-[#332C26]'
        }`}>
          REVERIE
        </span>
        <span className={`font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.34em] font-semibold mt-2 leading-none ${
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
      <LogoEmblem className="w-10 h-10 sm:w-11 sm:h-11 group-hover:scale-105 transition-transform" customImageSrc={customImageSrc} />
      <div className="flex flex-col justify-center">
        <span className={`font-['Cinzel',serif] text-lg sm:text-xl font-semibold tracking-[0.22em] leading-tight uppercase transition-colors ${
          isDark 
            ? 'text-[#F2EEE8] group-hover:text-[#E3A868]' 
            : 'text-[#332C26] group-hover:text-[#8C6228]'
        }`}>
          REVERIE
        </span>
        <span className={`font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.36em] font-semibold leading-tight mt-0.5 ${
          isDark ? 'text-[#A99C90]' : 'text-[#736557]'
        }`}>
          NAIL STUDIO
        </span>
      </div>
    </div>
  );
};

