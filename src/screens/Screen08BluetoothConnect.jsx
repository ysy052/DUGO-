import React, { useState, useEffect } from 'react';
import { Bluetooth, Zap, CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen08BluetoothConnect = ({ 
  scooter, 
  onConnected, 
  isDarkMode = false 
}) => {
  const [step, setStep] = useState(1); // 1: Searching, 2: Pairing, 3: Unlocked / Connected
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    sound.init();
    
    // Step 1 -> Step 2
    const timer1 = setTimeout(() => {
      setStep(2);
      setProgress(65);
      sound.playScanBlip();
    }, 1000);

    // Step 2 -> Step 3
    const timer2 = setTimeout(() => {
      setStep(3);
      setProgress(100);
      sound.playUnlock();
    }, 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const bg = isDarkMode ? '#0E0E11' : '#fefef8';
  const cardBg = isDarkMode ? '#1C1C1E' : '#F8F9FA';
  const border = isDarkMode ? '#2C2C2E' : '#E5E5EA';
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
      paddingTop: 'max(32px, calc(16px + env(safe-area-inset-top, 0px)))',
      paddingBottom: 'max(36px, calc(16px + env(safe-area-inset-bottom, 0px)))',
      paddingLeft: 'max(24px, env(safe-area-inset-left, 24px))',
      paddingRight: 'max(24px, env(safe-area-inset-right, 24px))',
      overflow: 'hidden',
      boxSizing: 'border-box',
      transition: 'background-color 0.3s ease'
    }}>
      {/* Top Header */}
      <div>
        <h2 style={{ fontSize: '24px', fontWeight: '800', color: textPrimary, letterSpacing: '-0.3px', marginTop: '6px' }}>
          {step < 3 ? '킥보드와 연결 중입니다' : '연결이 완료되었어요!'}
        </h2>
        <p style={{ fontSize: '13px', color: textSecondary, marginTop: '6px' }}>
          {step === 1 && '기기 무선 신호를 탐색하고 있습니다...'}
          {step === 2 && `${scooter?.name || '킥보드 #A302'}와 보안 페어링 진행 중...`}
          {step === 3 && '전자식 브레이크 및 스마트 락 해제 완료!'}
        </p>
      </div>

      {/* Central Bluetooth Radar & Scooter Graphic */}
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '20px 0',
      }}>
        {/* Pulsing Bluetooth Ripple Circles */}
        <div style={{
          position: 'relative',
          width: '240px',
          height: '240px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {step < 3 && (
            <>
              <div style={{
                position: 'absolute',
                width: '240px',
                height: '240px',
                borderRadius: '50%',
                border: '1.5px dashed rgba(254, 101, 7, 0.25)',
                animation: 'radarPulse 2.4s infinite linear'
              }} />
              <div style={{
                position: 'absolute',
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                border: '1.5px solid rgba(254, 101, 7, 0.4)',
                animation: 'radarPulse 2.4s 0.6s infinite linear'
              }} />
            </>
          )}

          {/* Central Circular Beacon */}
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            backgroundColor: step === 3 ? '#34C759' : '#FE6507',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: step === 3 
              ? '0 12px 30px rgba(52, 199, 89, 0.45)' 
              : '0 12px 30px rgba(254, 101, 7, 0.45)',
            transition: 'all 0.4s ease',
            zIndex: 10
          }}>
            {step === 3 ? (
              <CheckCircle2 size={54} color="#FFFFFF" strokeWidth={2.5} />
            ) : (
              <Bluetooth size={50} color="#FFFFFF" className="animate-pulse" />
            )}
          </div>
        </div>

        {/* Scooter ID Card below beacon */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '16px',
          padding: '10px 18px',
          border: 'none',
          marginTop: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
        }}>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: step === 3 ? '#34C759' : '#FE6507',
          }} />
          <span style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
            {scooter?.name || '킥보드 #A302'}
          </span>
          <span style={{ fontSize: '12px', color: textSecondary }}>
            배터리 {scooter?.battery || 78}%
          </span>
        </div>
      </div>

      {/* Progress & Bottom Action Button */}
      <div>
        {/* Progress bar */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: '600', color: textSecondary, marginBottom: '6px' }}>
            <span>연결 상태</span>
            <span>{progress}%</span>
          </div>
          <div style={{
            width: '100%',
            height: '6px',
            backgroundColor: isDarkMode ? '#2C2C2E' : '#E5E5EA',
            borderRadius: '3px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: step === 3 ? '#34C759' : '#FE6507',
              borderRadius: '3px',
              transition: 'width 0.4s ease, background-color 0.4s ease'
            }} />
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onConnected}
          disabled={step < 3}
          className="btn-primary-orange"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
            opacity: step < 3 ? 0.6 : 1,
            cursor: step < 3 ? 'not-allowed' : 'pointer'
          }}
        >
          <span>{step < 3 ? '연결 중...' : '목적지 설정하고 주행 시작'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

