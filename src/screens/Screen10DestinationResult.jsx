import React from 'react';
import { ArrowLeft, Navigation, MapPin, Sparkles, QrCode, CheckCircle2, Zap } from 'lucide-react';
import { CampusMap } from '../components/CampusMap';
import { SegmentedBattery } from '../components/SegmentedBattery';
import { sound } from '../utils/soundEffects';

export const Screen10DestinationResult = ({ 
  destinationInfo = { destination: '명진당(도서관)', station: 'P1', distanceKm: '1.42', estMinutes: 6 },
  recommendedScooter,
  onBack, 
  onSelectScooterAndRent, 
  isDarkMode = false 
}) => {
  const bg = isDarkMode ? '#0E0E11' : '#fefef8';
  const cardBg = isDarkMode ? '#1C1C1E' : '#F8F9FA';
  const border = isDarkMode ? '#2C2C2E' : '#E5E5EA';
  const textPrimary = isDarkMode ? '#FFFFFF' : '#090808';
  const textSecondary = isDarkMode ? '#8E8E93' : '#636366';

  const scooter = recommendedScooter || {
    id: 'A302',
    name: '킥보드 #A302',
    battery: 78,
    rangeKm: 28,
    distanceM: 45,
    walkMin: 1,
    locationName: '제1공학관 앞 지정 P존',
  };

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
      {/* Top Header (Floating at safe margin) */}
      <div style={{
        position: 'absolute',
        top: 'max(48px, calc(10px + env(safe-area-inset-top, 0px)))',
        left: '16px',
        right: '16px',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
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
          backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
          border: isDarkMode ? '1px solid #2C2C2E' : '1px solid rgba(0,0,0,0.06)',
          padding: '8px 16px',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '13px',
          fontWeight: '700',
          color: textPrimary,
          boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
        }}>
          <Navigation size={14} color="#FE6507" />
          <span>목적지: {destinationInfo?.destination || '명진당(도서관)'}</span>
        </div>

        <div style={{ width: '38px' }} />
      </div>

      {/* Center Route Map Canvas */}
      <div style={{ flex: 1, position: 'relative' }}>
        <CampusMap 
          showRoute={true}
          showParkingStations={true}
          selectedStationId="P1"
          scooters={[scooter]}
          isDarkMode={isDarkMode}
        />
      </div>

      {/* Bottom Recommendation Card (Recommended Scooter & Recommended Parking Station) */}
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
        {/* Recommended Scooter Box */}
        <div style={{
          backgroundColor: isDarkMode ? '#242426' : '#fefef8',
          borderRadius: '18px',
          padding: '14px',
          border: 'none',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{
                fontSize: '10px',
                fontWeight: '800',
                backgroundColor: '#FE6507',
                color: '#FFFFFF',
                padding: '2px 6px',
                borderRadius: '8px'
              }}>
                가장 가까운 추천 킥보드
              </span>
              <span style={{ fontSize: '11px', color: textSecondary }}>
                도보 {scooter.walkMin}분 ({scooter.distanceM}m)
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Zap size={13} color="#34C759" />
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#34C759' }}>{scooter.battery}%</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: '800', color: textPrimary }}>
                {scooter.name}
              </h4>
              <p style={{ fontSize: '11px', color: textSecondary, marginTop: '1px' }}>
                {scooter.locationName}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: textPrimary }}>
                예상 요금 900원
              </span>
              <div style={{ fontSize: '10px', color: '#34C759', fontWeight: '600' }}>
                이동 예상 6분
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Parking Station Box */}
        <div style={{
          backgroundColor: isDarkMode ? '#242426' : '#E8F7EC',
          borderRadius: '16px',
          padding: '10px 14px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              backgroundColor: '#34C759',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800',
              fontSize: '11px'
            }}>
              P
            </div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: textPrimary }}>
                도착지 추천: 명진당 정문 P존
              </div>
              <div style={{ fontSize: '10px', color: textSecondary }}>
                도착지 도보 20m · 지정 스테이션 반납 시
              </div>
            </div>
          </div>

          <span style={{ fontSize: '12px', fontWeight: '800', color: '#1B873F' }}>
            +150P 적립
          </span>
        </div>

        {/* Action Button: Proceed to Rental */}
        <button
          onClick={() => {
            sound.init();
            onSelectScooterAndRent(scooter);
          }}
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
          <span>이 킥보드로 대여 시작하기</span>
        </button>
      </div>
    </div>
  );
};

