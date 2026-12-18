import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen11ReturnAIAnalysis = ({ 
  onAnalysisComplete, 
  forceFailMode = false, 
  onToggleDemoMode,
  isDarkMode = false 
}) => {
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('주차 상태를 분석하고 있습니다...');
  const [isScanning, setIsScanning] = useState(true);

  // Progressive sensor check simulation
  useEffect(() => {
    sound.init();
    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      setProgress(Math.min(100, current));

      if (current === 20) {
        setStatusMessage('킥스탠드 거치 각도를 측정하고 있습니다');
        sound.playScanBlip();
      } else if (current === 50) {
        setStatusMessage('보행로 통행 폭 및 주차 위치를 확인하고 있습니다');
        sound.playScanBlip();
      } else if (current === 80) {
        setStatusMessage('지정 P존 반납 기준을 검증하고 있습니다');
        sound.playScanBlip();
      } else if (current >= 100) {
        clearInterval(interval);
        setIsScanning(false);
        setStatusMessage('주차 상태 분석이 완료되었습니다');

        setTimeout(() => {
          if (forceFailMode) {
            sound.playWarning();
            onAnalysisComplete(false); // Fail -> Screen 12
          } else {
            sound.playSuccess();
            onAnalysisComplete(true); // Success -> Screen 13
          }
        }, 700);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [forceFailMode, onAnalysisComplete]);

  const bg = isDarkMode ? '#0E0E11' : '#fefef8';
  const cardBg = isDarkMode ? '#1C1C1E' : '#FFFFFF';
  const textPrimary = isDarkMode ? '#FFFFFF' : '#090808';
  const textSecondary = isDarkMode ? '#8E8E93' : '#636366';

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      backgroundColor: bg,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      paddingTop: 'max(24px, calc(16px + env(safe-area-inset-top, 0px)))',
      paddingBottom: 'max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))',
      paddingLeft: 'max(20px, env(safe-area-inset-left, 20px))',
      paddingRight: 'max(20px, env(safe-area-inset-right, 20px))',
      overflow: 'hidden',
      boxSizing: 'border-box',
      transition: 'background-color 0.3s ease'
    }}>
      {/* Top Header - Removed the top orange pill tag as requested */}
      <div style={{ marginTop: '10px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', color: textPrimary, letterSpacing: '-0.4px', margin: 0 }}>
          주차 상태를 분석 중입니다.
        </h2>
        <p style={{ fontSize: '13px', color: textSecondary, marginTop: '6px', margin: '6px 0 0 0' }}>
          센서와 카메라를 통해 올바른 주차 여부를 확인합니다.
        </p>

        {/* Clear Notice Box */}
        <div style={{
          marginTop: '14px',
          padding: '10px 14px',
          backgroundColor: isDarkMode ? '#242426' : '#F6F6F4',
          borderRadius: '14px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Sparkles size={15} color="#FE6507" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '12px', color: textPrimary, fontWeight: '600', lineHeight: '1.4' }}>
            기기 센서로 안전 거치 상태를 자동 판정합니다.
          </span>
        </div>
      </div>

      {/* Central Clean Minimal Gray Scan Box with Simple Scooter Illustration */}
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '16px 0',
      }}>
        <style>{`
          @keyframes cleanScanLine {
            0% { top: 12%; opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { top: 88%; opacity: 0; }
          }
          @keyframes subtlePulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
          }
        `}</style>

        {/* Clean Light Gray Container */}
        <div style={{
          position: 'relative',
          width: '280px',
          height: '240px',
          backgroundColor: isDarkMode ? '#1C1C20' : '#F2F2F5',
          borderRadius: '26px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          boxShadow: isDarkMode ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(0,0,0,0.04)'
        }}>
          {/* Scanning Laser Beam Line */}
          {isScanning && (
            <div style={{
              position: 'absolute',
              left: '16px',
              right: '16px',
              height: '2.5px',
              background: 'linear-gradient(90deg, transparent 0%, #FE6507 50%, transparent 100%)',
              boxShadow: '0 0 12px #FE6507',
              borderRadius: '2px',
              zIndex: 10,
              animation: 'cleanScanLine 2s ease-in-out infinite alternate',
              pointerEvents: 'none'
            }} />
          )}

          {/* Simple & Clean Vector Scooter Illustration */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            animation: 'subtlePulse 3s ease-in-out infinite'
          }}>
            <svg 
              width="150" 
              height="120" 
              viewBox="0 0 120 96" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Ground Shadow */}
              <ellipse cx="60" cy="84" rx="48" ry="4" fill={isDarkMode ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0.06)"} />

              {/* Rear Wheel (Clean vector) */}
              <circle cx="28" cy="74" r="11" fill={isDarkMode ? "#2C2C2E" : "#1C1C1E"} />
              <circle cx="28" cy="74" r="5" fill={isDarkMode ? "#3A3A3C" : "#E5E5EA"} />

              {/* Front Wheel */}
              <circle cx="92" cy="74" r="11" fill={isDarkMode ? "#2C2C2E" : "#1C1C1E"} />
              <circle cx="92" cy="74" r="5" fill={isDarkMode ? "#3A3A3C" : "#E5E5EA"} />

              {/* Deck (Body Base - Orange Accent) */}
              <rect x="28" y="66" width="64" height="9" rx="4.5" fill="#FE6507" />

              {/* Kickstand (Firmly standing) */}
              <line x1="48" y1="71" x2="42" y2="82" stroke={isDarkMode ? "#8E8E93" : "#3A3A3C"} strokeWidth="3" strokeLinecap="round" />

              {/* Stem (Steering Column) */}
              <line x1="86" y1="67" x2="78" y2="28" stroke={isDarkMode ? "#E5E5EA" : "#1C1C1E"} strokeWidth="4.5" strokeLinecap="round" />

              {/* Handlebar */}
              <line x1="66" y1="28" x2="90" y2="28" stroke={isDarkMode ? "#E5E5EA" : "#1C1C1E"} strokeWidth="4" strokeLinecap="round" />
              {/* Handlebar Grips */}
              <circle cx="66" cy="28" r="2.5" fill="#FE6507" />
              <circle cx="90" cy="28" r="2.5" fill="#FE6507" />

              {/* Headlight */}
              <circle cx="82" cy="33" r="2" fill="#FFE600" />
            </svg>
          </div>
        </div>

        {/* Dynamic Status Progress Text */}
        <div style={{
          marginTop: '16px',
          textAlign: 'center',
          fontSize: '13.5px',
          fontWeight: '700',
          color: textPrimary
        }}>
          {statusMessage}
        </div>
      </div>

      {/* Bottom Progress Bar & Demo Toggle */}
      <div>
        {/* Progress Bar */}
        <div style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: '700', color: textSecondary, marginBottom: '6px' }}>
            <span>정밀 분석 진행도</span>
            <span style={{ color: '#FE6507' }}>{progress}%</span>
          </div>
          <div style={{
            width: '100%',
            height: '8px',
            backgroundColor: isDarkMode ? '#2C2C2E' : '#E5E5EA',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: '#FE6507',
              borderRadius: '4px',
              transition: 'width 0.1s linear'
            }} />
          </div>
        </div>

        {/* Presentation Demo Scenario Switcher (Success vs Fail) */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '16px',
          padding: '12px 16px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ fontSize: '12px', fontWeight: '700', color: textPrimary }}>
              테스트 시나리오: {forceFailMode ? '반납 실패' : '정상 반납'}
            </div>
            <div style={{ fontSize: '10px', color: textSecondary }}>
              토글하여 결과를 테스트할 수 있어요
            </div>
          </div>
          <button
            onClick={onToggleDemoMode}
            style={{
              padding: '6px 12px',
              borderRadius: '12px',
              border: 'none',
              backgroundColor: forceFailMode ? '#FF3B30' : '#34C759',
              color: '#FFFFFF',
              fontSize: '11px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            {forceFailMode ? '실패 모드 ON' : '성공 모드 ON'}
          </button>
        </div>
      </div>
    </div>
  );
};
