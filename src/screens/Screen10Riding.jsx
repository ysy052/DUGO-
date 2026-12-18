import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lightbulb, 
  Bell, 
  Lock, 
  Unlock, 
  Sparkles, 
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';
import { sound } from '../utils/soundEffects';
import { RiderScene } from '../components/RiderScene';
import { ScreenSafetyGuide } from './ScreenSafetyGuide';

export const Screen10Riding = ({ 
  scooter, 
  destinationInfo, 
  onFinishRide, 
  gender = 'female',
  isDarkMode = false 
}) => {
  const [seconds, setSeconds] = useState(45);
  const [speed, setSpeed] = useState(16);
  const [isLocked, setIsLocked] = useState(false);
  const [isLightOn, setIsLightOn] = useState(true);
  const [showSafetyGuide, setShowSafetyGuide] = useState(false);

  // Live in-ride timer & speed simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);

      // Slight speed variance between 15 and 18 km/h
      if (!isLocked) {
        setSpeed(Math.floor(15 + Math.sin(Date.now() / 900) * 2));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isLocked]);

  const formatTime = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Base 900 KRW + 150 KRW per minute
  const estimatedFare = Math.max(900, Math.ceil(seconds / 60) * 150);

  const handleToggleLock = () => {
    try {
      sound.playScanBlip();
    } catch (e) {}
    setIsLocked(!isLocked);
  };

  const handleRingBell = () => {
    try {
      sound.playBell();
    } catch (e) {}
  };

  const handleReturn = () => {
    try {
      sound.playScanBlip();
    } catch (e) {}
    onFinishRide({
      durationSeconds: seconds,
      formattedTime: formatTime(seconds),
      fareWon: estimatedFare,
      distanceKm: '1.42',
      scooterName: scooter?.name || '킥보드 #A302'
    });
  };

  if (showSafetyGuide) {
    return (
      <ScreenSafetyGuide 
        onBack={() => setShowSafetyGuide(false)}
        onRetryReturn={() => setShowSafetyGuide(false)}
        isDarkMode={isDarkMode}
      />
    );
  }

  const bg = isDarkMode ? '#0E0E11' : '#F6F6F4';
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
      overflow: 'hidden'
    }}>
      {/* 1. Top Turn-by-Turn GPS Navigation Banner */}
      <div 
        onClick={() => {
          sound.init();
          setShowSafetyGuide(true);
        }}
        style={{
          backgroundColor: isDarkMode ? '#0E0E11' : '#fefef8',
          color: textPrimary,
          borderBottom: isDarkMode ? '1px solid #242426' : '1px solid #ECECE6',
          paddingTop: 'max(52px, calc(16px + env(safe-area-inset-top, 44px)))',
          paddingBottom: '16px',
          paddingLeft: '18px',
          paddingRight: '18px',
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer'
        }}
        title="주행 안전 가이드 확인"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Orange Shield / Turn Icon */}
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            backgroundColor: '#FE6507',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            {destinationInfo?.hasDestination !== false ? (
              <ArrowUpRight size={22} color="#FFFFFF" strokeWidth={2.4} />
            ) : (
              <ShieldCheck size={22} color="#FFFFFF" strokeWidth={2.4} />
            )}
          </div>

          <div>
            <div style={{ fontSize: '15px', fontWeight: '800', letterSpacing: '-0.3px', color: textPrimary }}>
              {destinationInfo?.hasDestination !== false ? '80m 앞 우회전' : '자율 안전 주행 중'}
            </div>
            <div style={{ fontSize: '11px', color: textSecondary, marginTop: '2px' }}>
              {destinationInfo?.hasDestination !== false 
                ? `목적지: ${destinationInfo?.destination || '명진당(도서관)'} 방면` 
                : '캠퍼스 내 권장 제한속도 20km/h 준수'}
            </div>
          </div>
        </div>

        {/* Speed Limit 20 Red Circle Badge */}
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          border: '3px solid #FF3B30',
          backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
          color: textPrimary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '13px',
          fontWeight: '900',
          flexShrink: 0
        }}>
          20
        </div>
      </div>

      {/* 2. Main Rider Character Scene (Female/Male Rider with kinetic windlines) */}
      <div style={{
        flex: 1,
        position: 'relative',
        backgroundColor: isDarkMode ? '#121215' : '#F6F6F4',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px 16px',
        overflow: 'hidden'
      }}>
        {/* Top Floating Scooter Pill */}
        <div style={{
          position: 'absolute',
          top: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
          padding: '7px 14px',
          borderRadius: '20px',
          boxShadow: '0 3px 12px rgba(0,0,0,0.06)',
          fontSize: '11.5px',
          fontWeight: '700',
          color: textPrimary,
          zIndex: 20,
          whiteSpace: 'nowrap'
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: '#34C759',
            boxShadow: '0 0 8px #34C759'
          }} />
          <span>실시간 안전 주행 중 · {scooter?.name || '킥보드 #A302'}</span>
        </div>

        {/* Dynamic Animated Rider Character Scene (Cute compact scale) */}
        <div style={{ width: '50%', maxWidth: '195px', marginTop: '10px', marginBottom: '6px' }}>
          <RiderScene gender={gender} color="#FE6507" />
        </div>

        {/* Center Reward Chip */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          backgroundColor: isDarkMode ? 'rgba(52, 199, 89, 0.16)' : '#EAF7ED',
          padding: '7px 14px',
          borderRadius: '16px',
          fontSize: '12px',
          fontWeight: '800',
          color: isDarkMode ? '#34C759' : '#238636'
        }}>
          <Sparkles size={14} color="#34C759" />
          <span>지정 P존 반납 시 +150P 리워드 자동 지급</span>
        </div>

        {/* Right Floating Control Buttons (Light, Bell, Lock) */}
        <div style={{
          position: 'absolute',
          right: '16px',
          top: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          zIndex: 25
        }}>
          {/* Headlight button */}
          <button
            onClick={() => {
              setIsLightOn(!isLightOn);
              try { sound.playScanBlip(); } catch (e) {}
            }}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: isLightOn ? '#FE6507' : cardBg,
              color: isLightOn ? '#FFFFFF' : textPrimary,
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
              cursor: 'pointer'
            }}
            title="헤드라이트 점등"
          >
            <Lightbulb size={20} />
          </button>

          {/* Bell sound button */}
          <button
            onClick={handleRingBell}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: cardBg,
              color: textPrimary,
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
              cursor: 'pointer'
            }}
            title="경적 벨"
          >
            <Bell size={20} />
          </button>

          {/* Lock toggle button */}
          <button
            onClick={handleToggleLock}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: isLocked ? '#FF3B30' : cardBg,
              color: isLocked ? '#FFFFFF' : textPrimary,
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
              cursor: 'pointer'
            }}
            title="임시 잠금"
          >
            {isLocked ? <Lock size={20} /> : <Unlock size={20} />}
          </button>
        </div>

        {/* Lock Notice Overlay if Locked */}
        {isLocked && (
          <div style={{
            position: 'absolute',
            top: '60px',
            left: '20px',
            right: '70px',
            backgroundColor: '#FF3B30',
            color: '#FFFFFF',
            padding: '10px 14px',
            borderRadius: '14px',
            fontSize: '12px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            zIndex: 30,
            boxShadow: '0 4px 16px rgba(255, 59, 48, 0.4)'
          }}>
            <Lock size={16} />
            <span>기기가 일시 정지(잠금) 상태입니다.</span>
          </div>
        )}
      </div>

      {/* 3. Bottom Live HUD Dashboard (4 Metrics Row) */}
      <div style={{
        width: '100%',
        boxSizing: 'border-box',
        backgroundColor: cardBg,
        borderTopLeftRadius: '28px',
        borderTopRightRadius: '28px',
        boxShadow: '0 -6px 24px rgba(0,0,0,0.06)',
        paddingTop: '16px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingBottom: 'max(16px, calc(14px + env(safe-area-inset-bottom, 12px)))',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 20
      }}>
        {/* 4-Column Grid: 속도 / 시간 / 요금 / 배터리 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '8px',
          textAlign: 'center'
        }}>
          {/* 1. Speed */}
          <div style={{
            backgroundColor: isDarkMode ? '#242426' : '#fefef8',
            padding: '10px 4px',
            borderRadius: '14px'
          }}>
            <div style={{ fontSize: '10.5px', color: textSecondary, fontWeight: '600' }}>현재 속도</div>
            <div style={{ fontSize: '18px', fontWeight: '800', color: textPrimary, marginTop: '2px' }}>
              {isLocked ? 0 : speed} <span style={{ fontSize: '10px', fontWeight: '600' }}>km/h</span>
            </div>
          </div>

          {/* 2. Duration */}
          <div style={{
            backgroundColor: isDarkMode ? '#242426' : '#fefef8',
            padding: '10px 4px',
            borderRadius: '14px'
          }}>
            <div style={{ fontSize: '10.5px', color: textSecondary, fontWeight: '600' }}>이용 시간</div>
            <div style={{ fontSize: '18px', fontWeight: '800', color: '#FE6507', marginTop: '2px' }}>
              {formatTime(seconds)}
            </div>
          </div>

          {/* 3. Fare */}
          <div style={{
            backgroundColor: isDarkMode ? '#242426' : '#fefef8',
            padding: '10px 4px',
            borderRadius: '14px'
          }}>
            <div style={{ fontSize: '10.5px', color: textSecondary, fontWeight: '600' }}>예상 요금</div>
            <div style={{ fontSize: '17px', fontWeight: '800', color: textPrimary, marginTop: '2px' }}>
              {estimatedFare}원
            </div>
          </div>

          {/* 4. Battery */}
          <div style={{
            backgroundColor: isDarkMode ? '#242426' : '#fefef8',
            padding: '10px 4px',
            borderRadius: '14px'
          }}>
            <div style={{ fontSize: '10.5px', color: textSecondary, fontWeight: '600' }}>배터리</div>
            <div style={{ fontSize: '17px', fontWeight: '800', color: '#34C759', marginTop: '2px' }}>
              {scooter?.battery || 78}%
            </div>
          </div>
        </div>

        {/* Sub-banner: 추천 P존 반납 시 150P 적립 / 가까운 P존 도보 1분 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 4px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Sparkles size={13} color="#34C759" />
            <span style={{ fontSize: '11px', fontWeight: '700', color: '#34C759' }}>
              추천 P존 반납 시 150P 적립!
            </span>
          </div>

          <span style={{ fontSize: '11px', color: textSecondary, fontWeight: '500' }}>
            가까운 P존 도보 1분
          </span>
        </div>

        {/* 4. Main Action Button: 반납하기 (주행 종료) */}
        <button
          onClick={handleReturn}
          className="btn-primary-orange"
          style={{
            padding: '16px',
            borderRadius: '30px',
            fontSize: '16px',
            fontWeight: '700',
            backgroundColor: '#090808',
            color: '#FFFFFF',
            border: 'none',
            boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
            cursor: 'pointer'
          }}
        >
          <span>반납하기 (주행 종료)</span>
        </button>
      </div>
    </div>
  );
};
