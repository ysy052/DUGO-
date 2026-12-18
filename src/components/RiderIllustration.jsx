import React from 'react';

export const RiderIllustration = ({ className = "w-full h-auto" }) => {
  return (
    <svg 
      viewBox="0 0 160 160" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Ground line */}
      <line x1="20" y1="144" x2="140" y2="144" stroke="#E5E5EA" strokeWidth="2" strokeDasharray="4 4" />
      
      {/* Scooter Rear Wheel */}
      <circle cx="44" cy="134" r="14" fill="#090808" />
      <circle cx="44" cy="134" r="5" fill="#FE6807" />

      {/* Scooter Front Wheel */}
      <circle cx="120" cy="134" r="14" fill="#090808" />
      <circle cx="120" cy="134" r="5" fill="#FE6807" />

      {/* Scooter Base Deck */}
      <path d="M 44 130 L 118 126" stroke="#090808" strokeWidth="6" strokeLinecap="round" />
      
      {/* Scooter Stem */}
      <line x1="114" y1="126" x2="102" y2="76" stroke="#090808" strokeWidth="4.5" strokeLinecap="round" />

      {/* Handlebar */}
      <line x1="94" y1="76" x2="108" y2="76" stroke="#090808" strokeWidth="4" strokeLinecap="round" />

      {/* Rider: Head with helmet */}
      <circle cx="92" cy="38" r="13" fill="#090808" />
      {/* Helmet visor / orange accent */}
      <path d="M 97 34 Q 106 38 103 44" stroke="#FE6807" strokeWidth="2.5" strokeLinecap="round" />

      {/* Rider: Body torso (leaning forward aerodynamically) */}
      <path 
        d="M 88 51 C 82 58 74 72 74 88 C 74 98 80 102 84 102" 
        stroke="#090808" 
        strokeWidth="11" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />

      {/* Rider: Backpack */}
      <rect x="63" y="62" width="13" height="22" rx="6" fill="#FE6807" />

      {/* Rider: Arms to handlebar */}
      <path 
        d="M 85 62 L 95 72 L 102 76" 
        stroke="#090808" 
        strokeWidth="5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />

      {/* Rider: Legs on deck */}
      <path 
        d="M 84 100 L 80 114 L 70 126" 
        stroke="#090808" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M 84 102 L 90 116 L 85 126" 
        stroke="#2A2A2E" 
        strokeWidth="5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
};

