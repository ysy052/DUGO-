import React from 'react';

export const ScooterIllustration = ({ className = "w-full h-auto", style = {} }) => {
  return (
    <svg 
      viewBox="0 0 240 220" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <defs>
        <linearGradient id="deckGrad" x1="40" y1="170" x2="200" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2A2A2E" />
          <stop offset="0.6" stopColor="#1E1E22" />
          <stop offset="1" stopColor="#FE6807" />
        </linearGradient>
        <linearGradient id="stemGrad" x1="165" y1="30" x2="185" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F5F7" />
          <stop offset="1" stopColor="#D2D2D7" />
        </linearGradient>
        <filter id="shadowGlow" x="20" y="185" width="200" height="25" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="4" />
          <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.18 0"/>
        </filter>
      </defs>

      {/* Ground subtle shadow */}
      <ellipse cx="120" cy="195" rx="85" ry="7" fill="black" filter="url(#shadowGlow)" />

      {/* Rear Wheel (Left) */}
      <circle cx="58" cy="180" r="22" fill="#1C1C1E" stroke="#E5E5EA" strokeWidth="2.5" />
      <circle cx="58" cy="180" r="14" fill="#090808" />
      <circle cx="58" cy="180" r="6" fill="#FE6807" />
      {/* Rear Fender & Brake light */}
      <path d="M 40 178 C 40 162 55 152 75 156" stroke="#FE6807" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="36" y="165" width="4" height="6" rx="2" fill="#FF3B30" />

      {/* Main Base Deck */}
      <path 
        d="M 58 174 L 175 168 C 182 168 186 164 188 158 L 195 130 C 196 126 193 124 189 126 L 180 132 C 176 135 170 142 165 148 L 70 162 Z" 
        fill="url(#deckGrad)" 
      />
      {/* Deck rubber top strip */}
      <rect x="75" y="166" width="95" height="4.5" rx="2" fill="#090808" />
      <rect x="85" y="167" width="20" height="2" rx="1" fill="#FE6807" />

      {/* Front Fork & Suspension */}
      <path d="M 188 158 L 196 178" stroke="#8E8E93" strokeWidth="5" strokeLinecap="round" />

      {/* Front Wheel (Right) */}
      <circle cx="196" cy="180" r="22" fill="#1C1C1E" stroke="#E5E5EA" strokeWidth="2.5" />
      <circle cx="196" cy="180" r="14" fill="#090808" />
      <circle cx="196" cy="180" r="6" fill="#FE6807" />

      {/* Front Stem Column */}
      <line x1="184" y1="160" x2="160" y2="45" stroke="url(#stemGrad)" strokeWidth="8" strokeLinecap="round" />
      {/* Accent Orange Ring */}
      <rect x="160.5" y="65" width="7" height="6" rx="1" transform="rotate(7.5 160.5 65)" fill="#FE6807" />

      {/* Headlight & Digital Display stem top */}
      <circle cx="159" cy="42" r="5" fill="#090808" />
      <path d="M 158 40 L 152 41" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

      {/* Handlebar & Grips */}
      <path d="M 144 43 Q 159 38 178 40" stroke="#090808" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="141" y="41" width="7" height="4" rx="1" fill="#FE6807" />
      <rect x="174" y="38" width="7" height="4" rx="1" fill="#FE6807" />
    </svg>
  );
};

