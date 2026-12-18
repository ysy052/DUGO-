import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Bell, 
  Navigation, 
  QrCode, 
  Zap, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  X,
  Camera,
  CheckCircle2
} from 'lucide-react';
import { SegmentedBattery } from '../components/SegmentedBattery';
import { CuteScooterBattery } from '../components/CuteScooterBattery';
import { sound } from '../utils/soundEffects';

export const Screen04ScooterDetail = ({ 
  scooter = {
    id: 'A302',
    name: '킥보드 #A302',
    battery: 85,
    rangeKm: 31,
    distanceM: 45,
    walkMin: 1,
    locationName: '제1공학관 앞 지정 P존',
    returnPhoto: '/assets/return-photo-1.jpg',
    returnTime: '오늘 09:24 반납 완료 (18분 전)'
  }, 
  onBack, 
  onRentClick, 
  onFindRoute,
  isDarkMode = false 
}) => {
  const [isRinging, setIsRinging] = useState(false);

  const handleRingBell = () => {
    sound.init();
    sound.playBell();
    setIsRinging(true);
    setTimeout(() => setIsRinging(false), 1500);
  };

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
      paddingTop: 'max(20px, calc(12px + env(safe-area-inset-top, 0px)))',
      paddingBottom: 'max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))',
      paddingLeft: 'max(24px, env(safe-area-inset-left, 24px))',
      paddingRight: 'max(24px, env(safe-area-inset-right, 24px))',
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      boxSizing: 'border-box',
      transition: 'background-color 0.3s ease'
    }}>
      <div>
        {/* Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <button
            onClick={onBack}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: cardBg,
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: textPrimary
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <span style={{ fontSize: '15px', fontWeight: '700', color: textPrimary }}>
            기기 상세 정보
          </span>
          <button
            onClick={onBack}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'transparent',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: textSecondary
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Return Verification Photo Card */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '24px',
          padding: '16px',
          border: 'none',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          marginBottom: '16px',
          overflow: 'hidden'
        }}>
          {/* Header Row: Camera Title & Bell Button */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
            padding: '0 2px'
          }}>
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: '800',
                color: textPrimary
              }}>
                <Camera size={15} color="#FE6507" />
                <span>반납 시점 사진</span>
                <span style={{
                  fontSize: '10px',
                  backgroundColor: 'rgba(52, 199, 89, 0.15)',
                  color: '#34C759',
                  padding: '2px 7px',
                  borderRadius: '10px',
                  fontWeight: '700'
                }}>
                  인증 완료
                </span>
              </div>
              <p style={{
                fontSize: '11px',
                color: textSecondary,
                marginTop: '2px',
                fontWeight: '500'
              }}>
                킥보드에 부착된 카메라로 촬영된 실제 주차 사진입니다.
              </p>
            </div>

            {/* Bell button to locate */}
            <button
              onClick={handleRingBell}
              style={{
                padding: '6px 12px',
                borderRadius: '16px',
                backgroundColor: isRinging ? '#FE6507' : (isDarkMode ? '#2C2C2E' : '#FFFFFF'),
                color: isRinging ? '#FFFFFF' : textPrimary,
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '11px',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                transition: 'all 0.2s ease',
                flexShrink: 0
              }}
              className="hover:scale-105 active:scale-95"
            >
              <Bell size={13} className={isRinging ? 'animate-bounce' : ''} />
              <span>{isRinging ? '울리는 중' : '벨 울리기'}</span>
            </button>
          </div>

          {/* Actual Return Photo Frame */}
          <div style={{
            position: 'relative',
            width: '100%',
            height: '200px',
            borderRadius: '18px',
            overflow: 'hidden',
            backgroundColor: isDarkMode ? '#222328' : '#EAEAE6'
          }}>
            <img 
              src={scooter.returnPhoto || '/assets/return-photo-1.jpg'} 
              alt={`${scooter.name} 반납 시점 사진`} 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
              onError={(e) => {
                e.currentTarget.src = '/assets/return-photo-1.jpg';
              }}
            />

            {/* Photo Floating Badge: Timestamp */}
            <div style={{
              position: 'absolute',
              bottom: '10px',
              left: '10px',
              backgroundColor: 'rgba(0, 0, 0, 0.72)',
              backdropFilter: 'blur(10px)',
              color: '#FFFFFF',
              padding: '4px 10px',
              borderRadius: '10px',
              fontSize: '10.5px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}>
              <CheckCircle2 size={12} color="#34C759" />
              <span>{scooter.returnTime || '오늘 09:24 반납 완료'}</span>
            </div>

            {/* Photo Floating Badge: AI Verification */}
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              backgroundColor: 'rgba(254, 101, 7, 0.9)',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
              padding: '4px 9px',
              borderRadius: '10px',
              fontSize: '10px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <Sparkles size={11} />
              <span>AI 주차 인증</span>
            </div>
          </div>

          {/* Device Info & ID directly below photo */}
          <div style={{
            marginTop: '14px',
            padding: '0 4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '800', color: textPrimary, letterSpacing: '-0.3px' }}>
                  {scooter.name}
                </h2>
                <span style={{
                  fontSize: '10.5px',
                  fontWeight: '700',
                  color: '#FE6507',
                  backgroundColor: 'rgba(254, 101, 7, 0.12)',
                  padding: '2px 8px',
                  borderRadius: '8px'
                }}>
                  대여 가능
                </span>
              </div>
              <div style={{ fontSize: '11.5px', color: textSecondary, marginTop: '2px' }}>
                기기 고유 번호: DG-{scooter.id}-KR · DUGO Pro v2
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '11px',
              fontWeight: '600',
              color: '#34C759',
              backgroundColor: 'rgba(52, 199, 89, 0.1)',
              padding: '4px 8px',
              borderRadius: '8px'
            }}>
              <ShieldCheck size={13} />
              <span>안전 점검 완료</span>
            </div>
          </div>
        </div>

        {/* Status Metrics Grid: Battery & Estimated Range */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '16px',
        }}>
          {/* Battery Status */}
          <div style={{
            backgroundColor: cardBg,
            borderRadius: '20px',
            padding: '16px',
            border: 'none',
          }}>
            <div style={{ fontSize: '11px', fontWeight: '600', color: textSecondary, marginBottom: '8px' }}>
              배터리 잔량
            </div>
            <div style={{ marginTop: '4px' }}>
              <CuteScooterBattery percentage={scooter.battery} size="md" isDarkMode={isDarkMode} />
            </div>
          </div>

          {/* Estimated Riding Range */}
          <div style={{
            backgroundColor: cardBg,
            borderRadius: '20px',
            padding: '16px',
            border: 'none',
          }}>
            <div style={{ fontSize: '11px', fontWeight: '600', color: textSecondary, marginBottom: '8px' }}>
              주행 가능 거리
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px' }}>
              <span style={{ fontSize: '24px', fontWeight: '800', color: '#FE6507' }}>
                약 {scooter.rangeKm}
              </span>
              <span style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>km</span>
            </div>
            <div style={{ fontSize: '11px', color: textSecondary, marginTop: '8px' }}>
              캠퍼스 약 7~8회 왕복 가능
            </div>
          </div>
        </div>

        {/* Current Location & Fare Info */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '20px',
          padding: '16px 18px',
          border: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginBottom: '20px',
        }}>
          {/* Location row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <MapPin size={18} color="#FE6507" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
                {scooter.locationName}
              </div>
              <div style={{ fontSize: '11px', color: textSecondary, marginTop: '2px' }}>
                도보 {scooter.walkMin}분 ({scooter.distanceM}m)
              </div>
            </div>
          </div>

          <div style={{ height: '1px', backgroundColor: isDarkMode ? '#2C2C2E' : '#F0F0F0' }} />

          {/* Fare breakdown row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: textSecondary }}>이용 요금</span>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
                기본 0원 + 분당 150원
              </span>
              <div style={{ fontSize: '10px', color: '#34C759', fontWeight: '600' }}>
                잠금해제 무료 프로모션
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dual Action Buttons: 길찾기 & 대여하기 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '10px' }}>
        {/* 길찾기 / 위치 보기 */}
        <button
          onClick={onFindRoute}
          className="btn-secondary-white"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '14px',
            fontWeight: '700',
            backgroundColor: cardBg,
            color: textPrimary,
            border: 'none',
            gap: '6px'
          }}
        >
          <Navigation size={16} />
          <span>길찾기</span>
        </button>

        {/* 대여하기 (Vivid Orange Button) */}
        <button
          onClick={onRentClick}
          className="btn-primary-orange"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
            gap: '8px'
          }}
        >
          <QrCode size={18} />
          <span>대여하기</span>
        </button>
      </div>
    </div>
  );
};

