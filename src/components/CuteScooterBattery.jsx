import React from 'react';
import { Zap } from 'lucide-react';

// 아기자기하고 귀여운 킥보드 모양 배터리 인디케이터
export const CuteScooterBattery = ({ 
  percentage = 78, 
  size = 'md', // 'sm' | 'md' | 'lg'
  showText = true,
  rangeKm = null,
  isDarkMode = false
}) => {
  // Color by percentage
  let statusColor = '#34C759'; // Green default (> 50%)
  let bgFillColor = 'rgba(52, 199, 89, 0.15)';
  if (percentage <= 20) {
    statusColor = '#FF3B30'; // Red
    bgFillColor = 'rgba(255, 59, 48, 0.15)';
  } else if (percentage <= 50) {
    statusColor = '#FE6507'; // Blaze Orange
    bgFillColor = 'rgba(254, 101, 7, 0.15)';
  }

  // Dimensions
  const isSm = size === 'sm';
  const isLg = size === 'lg';
  const svgWidth = isSm ? 54 : isLg ? 84 : 68;
  const svgHeight = isSm ? 38 : isLg ? 60 : 48;

  // Battery bar fill width (deck inside)
  const deckFillWidth = Math.max(4, Math.round((percentage / 100) * 32));

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: isSm ? '6px' : '10px',
      userSelect: 'none'
    }}>
      {/* Cute Scooter Vector Graphic */}
      <div style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.06))'
      }}>
        <svg 
          width={svgWidth} 
          height={svgHeight} 
          viewBox="0 0 72 52" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle Ambient Glow for Battery */}
          <circle cx="42" cy="42" r="14" fill={bgFillColor} />

          {/* Rear Wheel (Cute Thick Donut) */}
          <circle cx="16" cy="42" r="7" fill="#1C1C1E" stroke="#5E5E62" strokeWidth="2.5" />
          <circle cx="16" cy="42" r="2.5" fill="#FFFFFF" />

          {/* Front Wheel */}
          <circle cx="56" cy="42" r="7" fill="#1C1C1E" stroke="#5E5E62" strokeWidth="2.5" />
          <circle cx="56" cy="42" r="2.5" fill="#FFFFFF" />

          {/* Cute Kickstand (little tick) */}
          <line x1="28" y1="41" x2="24" y2="48" stroke="#3A3A3C" strokeWidth="2.5" strokeLinecap="round" />

          {/* Deck (Body Base - Houses the battery gauge) */}
          {/* Outer Deck Capsule */}
          <rect x="16" y="34" width="40" height="9" rx="4.5" fill="#2C2C2E" />
          {/* Inner Battery Fill Level */}
          <rect 
            x="18" 
            y="35.5" 
            width={deckFillWidth} 
            height="6" 
            rx="3" 
            fill={statusColor} 
            style={{ transition: 'width 0.4s ease' }}
          />

          {/* Stem & Steering Column (Curved & Friendly) */}
          <path 
            d="M 52 35 L 47 14" 
            stroke="#FE6507" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
          />
          {/* Front Fork Joint Accent */}
          <circle cx="53" cy="38" r="2" fill="#FE6507" />

          {/* Handlebar (Cute T-Bar with Rounded Grips) */}
          <path 
            d="M 40 14 L 54 14" 
            stroke="#1C1C1E" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
          />
          {/* Handlebar Grips */}
          <circle cx="40" cy="14" r="2" fill="#FE6507" />
          <circle cx="54" cy="14" r="2" fill="#FE6507" />

          {/* Mini Headlight */}
          <circle cx="50" cy="17" r="1.5" fill="#FFE600" />
        </svg>

        {/* Mini Flash Badge */}
        <div style={{
          position: 'absolute',
          top: '-2px',
          right: '-2px',
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          backgroundColor: statusColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 2px 6px ${statusColor}66`
        }}>
          <Zap size={8} color="#FFFFFF" strokeWidth={3} fill="#FFFFFF" />
        </div>
      </div>

      {/* Percentage & Range Details */}
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
            <span style={{ 
              fontSize: isSm ? '14px' : isLg ? '18px' : '15px', 
              fontWeight: '800', 
              color: statusColor,
              letterSpacing: '-0.2px'
            }}>
              {percentage}%
            </span>
          </div>
          {rangeKm !== null && (
            <span style={{ 
              fontSize: isSm ? '10px' : '11px', 
              color: isDarkMode ? '#8E8E93' : '#636366',
              fontWeight: '600',
              marginTop: '1px'
            }}>
              약 {rangeKm}km 가능
            </span>
          )}
        </div>
      )}
    </div>
  );
};
