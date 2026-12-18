import React, { useState } from 'react';
import { ArrowLeft, Navigation, Bell, QrCode, Footprints, Zap, Sparkles } from 'lucide-react';
import { CampusMap } from '../components/CampusMap';
import { SegmentedBattery } from '../components/SegmentedBattery';
import { sound } from '../utils/soundEffects';

export const Screen05RouteToScooter = ({ 
  scooter, 
  onBack, 
  onStartRental, 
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
      overflow: 'hidden',
      transition: 'background-color 0.3s ease'
    }}>
      {/* Top Header & Walking Guidance HUD (Positioned at safe margin) */}
      <div style={{
        position: 'absolute',
        top: 'max(48px, calc(10px + env(safe-area-inset-top, 0px)))',
        left: '16px',
        right: '16px',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        {/* Navigation Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={onBack}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
              border: isDarkMode ? '1px solid #2C2C2E' : '1px solid rgba(0,0,0,0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: textPrimary,
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
            }}
          >
            <ArrowLeft size={18} />
          </button>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
            border: isDarkMode ? '1px solid #2C2C2E' : '1px solid rgba(0,0,0,0.06)',
            padding: '6px 14px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: '700',
            color: textPrimary,
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
          }}>
            <Footprints size={15} color="#007AFF" />
            <span>킥보드까지 도보 길찾기</span>
          </div>

          <div style={{ width: '38px' }} />
        </div>

        {/* Turn-by-Turn Walking Banner */}
        <div style={{
          backgroundColor: '#007AFF',
          color: '#FFFFFF',
          borderRadius: '18px',
          padding: '12px 16px',
          boxShadow: '0 8px 24px rgba(0, 122, 255, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Navigation size={18} color="#FFFFFF" />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: '800' }}>
                도보 {scooter?.walkMin || 1}분 ({scooter?.distanceM || 45}m)
              </div>
              <div style={{ fontSize: '11px', opacity: 0.85, marginTop: '1px' }}>
                제1공학관 정문 방향으로 30m 이동 후 우측
              </div>
            </div>
          </div>

          {/* Bell button to locate sound */}
          <button
            onClick={handleRingBell}
            style={{
              padding: '6px 10px',
              borderRadius: '12px',
              backgroundColor: isRinging ? '#FFFFFF' : 'rgba(255,255,255,0.25)',
              color: isRinging ? '#007AFF' : '#FFFFFF',
              border: 'none',
              fontSize: '11px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s ease'
            }}
          >
            <Bell size={13} className={isRinging ? 'animate-bounce' : ''} />
            <span>{isRinging ? '벨 울림!' : '벨 울리기'}</span>
          </button>
        </div>
      </div>

      {/* Center Interactive Walking Map Canvas */}
      <div style={{ flex: 1, position: 'relative' }}>
        <CampusMap 
          selectedScooterId={scooter?.id}
          scooters={[scooter]}
          showRoute={true}
          routeType="walking"
          showParkingStations={false}
          isDarkMode={isDarkMode}
        />
      </div>

      {/* Bottom Arrival Confirmation Card */}
      <div style={{
        backgroundColor: cardBg,
        borderTop: 'none',
        padding: '16px 20px max(24px, calc(12px + env(safe-area-inset-bottom, 0px))) 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 50,
        boxShadow: '0 -10px 30px rgba(0,0,0,0.08)'
      }}>
        {/* Scooter mini recap */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#FE6507' }}>TARGET VEHICLE</span>
              <span style={{ fontSize: '10px', color: textSecondary }}>{scooter?.locationName}</span>
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: '800', color: textPrimary, marginTop: '2px' }}>
              {scooter?.name}
            </h3>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '14px', fontWeight: '800', color: '#34C759' }}>
              {scooter?.battery}%
            </div>
            <span style={{ fontSize: '11px', color: textSecondary }}>약 {scooter?.rangeKm}km 가능</span>
          </div>
        </div>

        {/* Start Rental Button */}
        <button
          onClick={onStartRental}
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
          <span>도착 완료 · QR 스캔하고 대여하기</span>
        </button>
      </div>
    </div>
  );
};

