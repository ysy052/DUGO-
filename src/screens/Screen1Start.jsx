import React, { useEffect } from 'react';

export const Screen1Start = ({ onNext }) => {
  useEffect(() => {
    // Automatically transition to Map screen after 1.8 seconds
    const timer = setTimeout(() => {
      onNext();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div 
      onClick={onNext}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#E6E6E6',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '32px 28px 48px 28px',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      {/* Background Graphic or Splash Poster Image */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'url(./assets/splash-poster.png), url(/assets/splash-poster.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 1,
      }} />

      {/* Animated Brand Typography (Sliding down smoothly from top) */}
      <div 
        className="animate-slide-down"
        style={{
          position: 'relative',
          zIndex: 10,
          marginTop: '16px',
        }}
      >
        <h1 style={{
          fontSize: '76px',
          fontWeight: '300',
          color: '#FFFFFF',
          letterSpacing: '2px',
          lineHeight: 0.95,
          fontFamily: '"Inter", sans-serif',
          textShadow: '0 2px 16px rgba(0,0,0,0.12)',
        }}>
          DUGO
        </h1>

        <div style={{
          fontSize: '28px',
          fontWeight: '400',
          fontStyle: 'italic',
          color: '#FFFFFF',
          letterSpacing: '1px',
          lineHeight: 1.1,
          marginTop: '6px',
          textShadow: '0 2px 14px rgba(0,0,0,0.1)',
        }}>
          MOVE<br />FURTHER
        </div>
      </div>

      {/* Subtle Bottom Auto-Transition Indicator */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
      }}>
        <div style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: '#FE6807',
          animation: 'radarPulse 1.2s infinite',
        }} />
        <span style={{ fontSize: '11px', fontWeight: '500', color: 'rgba(9, 8, 8, 0.45)', letterSpacing: '0.5px' }}>
          스마트 공유 모빌리티 시작 중...
        </span>
      </div>
    </div>
  );
};
