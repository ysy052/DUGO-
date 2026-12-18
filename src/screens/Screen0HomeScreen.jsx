import React, { useState } from 'react';
import { sound } from '../utils/soundEffects';
import { 
  Camera, 
  Calendar, 
  Clock, 
  Compass, 
  CloudSun, 
  Phone, 
  MessageCircle, 
  Music, 
  Image, 
  Bell, 
  FileText, 
  Settings, 
  Calculator, 
  Heart,
  Sparkles
} from 'lucide-react';

export const Screen0HomeScreen = ({ onLaunchApp }) => {
  const [isLaunching, setIsLaunching] = useState(false);
  const [pressedApp, setPressedApp] = useState(null);

  const handleDugoClick = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setPressedApp('dugo');
    try {
      sound.playUnlock();
    } catch (err) {}

    setIsLaunching(true);
    setTimeout(() => {
      onLaunchApp();
    }, 280);
  };

  const handleDummyAppClick = (name) => {
    setPressedApp(name);
    try {
      sound.playScanBlip();
    } catch (err) {}
    setTimeout(() => setPressedApp(null), 200);
  };

  // Black-based minimal iOS Home Screen Apps arranged in 4x3 grid
  const gridApps = [
    // Row 1
    { id: 'calendar', name: '캘린더', icon: <Calendar size={25} color="#FFFFFF" strokeWidth={2.2} /> },
    { id: 'camera', name: '카메라', icon: <Camera size={25} color="#FFFFFF" strokeWidth={2.2} /> },
    { id: 'map', name: '지도', icon: <Compass size={25} color="#FFFFFF" strokeWidth={2.2} /> },
    { id: 'weather', name: '날씨', icon: <CloudSun size={25} color="#FFFFFF" strokeWidth={2.2} /> },

    // Row 2
    { id: 'photos', name: '사진', icon: <Image size={25} color="#FFFFFF" strokeWidth={2.2} /> },
    { id: 'clock', name: '시계', icon: <Clock size={25} color="#FFFFFF" strokeWidth={2.2} /> },
    { id: 'notes', name: '메모', icon: <FileText size={25} color="#FFFFFF" strokeWidth={2.2} /> },
    { id: 'settings', name: '설정', icon: <Settings size={25} color="#FFFFFF" strokeWidth={2.2} /> },

    // Row 3: DUGO App sitting naturally alongside other daily apps!
    { id: 'dugo', name: 'DUGO', isDugo: true },
    { id: 'calc', name: '계산기', icon: <Calculator size={25} color="#FFFFFF" strokeWidth={2.2} /> },
    { id: 'health', name: '건강', icon: <Heart size={25} color="#FFFFFF" strokeWidth={2.2} /> },
    { id: 'notifs', name: '알림', icon: <Bell size={25} color="#FFFFFF" strokeWidth={2.2} /> },
  ];

  const dockApps = [
    { name: '전화', icon: <Phone size={22} color="#FFFFFF" strokeWidth={2.2} /> },
    { name: 'Safari', icon: <Compass size={22} color="#FFFFFF" strokeWidth={2.2} /> },
    { name: '메시지', icon: <MessageCircle size={22} color="#FFFFFF" strokeWidth={2.2} /> },
    { name: '음악', icon: <Music size={22} color="#FFFFFF" strokeWidth={2.2} /> },
  ];

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      paddingTop: 'max(48px, calc(16px + env(safe-area-inset-top, 0px)))',
      paddingBottom: 'max(24px, calc(12px + env(safe-area-inset-bottom, 0px)))',
      paddingLeft: 'max(22px, env(safe-area-inset-left, 22px))',
      paddingRight: 'max(22px, env(safe-area-inset-right, 22px))',
      backgroundColor: '#fefef8',
      backgroundImage: 'radial-gradient(circle at 50% 10%, rgba(254, 101, 7, 0.05) 0%, rgba(254, 254, 248, 0) 65%)',
      color: '#090808',
      overflow: 'hidden',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      boxSizing: 'border-box'
    }}>
      {/* Launching Zoom Overlay */}
      {isLaunching && (
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#fefef8',
          zIndex: 100,
          opacity: 0,
          animation: 'fadeIn 0.28s forwards'
        }} />
      )}

      {/* Top iOS Minimal Clock & Weather Widget (Refined Minimalist Glass Look) */}
      <div style={{ marginTop: '0px' }}>
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '26px',
          padding: '16px 20px',
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.04)',
          border: '1px solid rgba(0, 0, 0, 0.04)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#8E8E93', letterSpacing: '-0.2px' }}>
              11월 24일 화요일
            </div>
            <div style={{ fontSize: '33px', fontWeight: '800', letterSpacing: '-0.6px', marginTop: '1px', color: '#090808' }}>
              09:41
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', justifyContent: 'flex-end', color: '#FE6507' }}>
              <CloudSun size={20} />
              <span style={{ fontSize: '15px', fontWeight: '800' }}>19°</span>
            </div>
            <div style={{ fontSize: '11px', color: '#8E8E93', marginTop: '2px', fontWeight: '600' }}>
              용인시 처인구 · 맑음
            </div>
          </div>
        </div>
      </div>

      {/* 4x3 iOS Grid with DUGO App and black-based simplified apps */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        columnGap: '16px',
        rowGap: '22px',
        margin: '20px 0',
        textAlign: 'center'
      }}>
        {gridApps.map((app) => {
          if (app.isDugo) {
            // DUGO App Icon - New high-res icon matching user's uploaded reference
            return (
              <div 
                key={app.id}
                onClick={handleDugoClick}
                role="button"
                tabIndex={0}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  transform: pressedApp === 'dugo' ? 'scale(0.92)' : 'scale(1)',
                  transition: 'transform 0.15s ease',
                  WebkitTapHighlightColor: 'transparent'
                }}
              >
                <div style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  backgroundColor: '#FE6507',
                  boxShadow: '0 4px 12px rgba(254, 101, 7, 0.25)',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  <img 
                    src="./assets/dugo-app-icon.png" 
                    alt="DUGO"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    onError={(e) => {
                      e.currentTarget.src = '/assets/dugo-app-icon.png';
                    }}
                  />
                </div>
                <span style={{
                  fontSize: '11.5px',
                  fontWeight: '700',
                  color: '#090808',
                  letterSpacing: '-0.1px'
                }}>
                  DUGO
                </span>
              </div>
            );
          }

          // Other Regular Apps - Black based minimal style
          return (
            <div 
              key={app.id}
              onClick={() => handleDummyAppClick(app.name)}
              role="button"
              tabIndex={0}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                transform: pressedApp === app.name ? 'scale(0.92)' : 'scale(1)',
                transition: 'transform 0.15s ease',
                WebkitTapHighlightColor: 'transparent'
              }}
            >
              <div style={{
                width: '58px',
                height: '58px',
                borderRadius: '16px',
                backgroundColor: '#1C1C1E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                border: 'none'
              }}>
                {app.icon}
              </div>
              <span style={{
                fontSize: '11px',
                fontWeight: '600',
                color: '#3A3A3C',
                letterSpacing: '-0.1px'
              }}>
                {app.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Page Indicator Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '8px' }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#090808', opacity: 0.8 }} />
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#090808', opacity: 0.2 }} />
      </div>

      {/* Bottom iOS Dock (Light Glass & Black Base Apps) */}
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '32px',
        padding: '12px 16px',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        border: '1px solid rgba(0, 0, 0, 0.04)',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)'
      }}>
        {dockApps.map((dock, idx) => (
          <div
            key={idx}
            onClick={() => handleDummyAppClick(dock.name)}
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '15px',
              backgroundColor: '#1C1C1E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
              border: 'none',
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent'
            }}
          >
            {dock.icon}
          </div>
        ))}
      </div>
    </div>
  );
};
