import React, { useState } from 'react';
import { CampusMap } from '../components/CampusMap';
import { SegmentedBattery } from '../components/SegmentedBattery';
import { CuteScooterBattery } from '../components/CuteScooterBattery';
import { ScreenSafetyGuide } from './ScreenSafetyGuide';
import { 
  Search, 
  MapPin, 
  QrCode, 
  User, 
  Sparkles, 
  LocateFixed, 
  Navigation2, 
  Bell, 
  ChevronRight,
  Shield,
  Layers
} from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen03HomeMap = ({
  scooters,
  selectedScooter,
  onSelectScooter,
  onOpenQr,
  onOpenDestination,
  onOpenMyPage,
  onOpenDetail,
  isDarkMode = false
}) => {
  const [showParkingStations, setShowParkingStations] = useState(false);
  const [selectedStation, setSelectedStation] = useState(null);
  const [showSafetyGuide, setShowSafetyGuide] = useState(false);

  const handleStationClick = (station) => {
    setSelectedStation(station);
    sound.init();
  };

  const cardBg = isDarkMode ? '#1C1C1E' : '#FFFFFF';
  const border = isDarkMode ? '#2C2C2E' : '#E5E5EA';
  const textPrimary = isDarkMode ? '#FFFFFF' : '#090808';
  const textSecondary = isDarkMode ? '#8E8E93' : '#636366';

  if (showSafetyGuide) {
    return (
      <ScreenSafetyGuide 
        onBack={() => setShowSafetyGuide(false)}
        onRetryReturn={() => setShowSafetyGuide(false)}
        isDarkMode={isDarkMode}
      />
    );
  }

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: isDarkMode ? '#121214' : '#fefef8',
      overflow: 'hidden'
    }}>
      {/* Top Floating Header Area: Search Bar & My Page (Seamless top bridge with safe margin) */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        paddingTop: 'max(40px, calc(2px + env(safe-area-inset-top, 38px)))',
        paddingBottom: '16px',
        paddingLeft: '16px',
        paddingRight: '16px',
        background: isDarkMode 
          ? 'linear-gradient(180deg, #121214 0%, #121214 74%, rgba(18,18,20,0) 100%)'
          : 'linear-gradient(180deg, #fefef8 0%, #fefef8 74%, rgba(254,254,248,0) 100%)',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        {/* Main Search Bar & Profile Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Destination Search Bar Button */}
          <div
            onClick={onOpenDestination}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
              padding: '12px 16px',
              borderRadius: '24px',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
              border: isDarkMode ? '1px solid #2C2C2E' : '1px solid rgba(0, 0, 0, 0.05)',
              cursor: 'pointer',
              transition: 'transform 0.15s ease',
            }}
            className="hover:scale-[1.01] active:scale-[0.99]"
          >
            <Search size={17} color="#FE6507" strokeWidth={2.5} />
            <span style={{ fontSize: '14px', fontWeight: '500', color: textSecondary }}>
              어디로 이동하시나요?
            </span>
          </div>

          {/* My Page Profile Button */}
          <button
            onClick={onOpenMyPage}
            title="마이페이지"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
              border: isDarkMode ? '1px solid #2C2C2E' : '1px solid rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
              cursor: 'pointer',
              position: 'relative'
            }}
            className="hover:scale-105 active:scale-95"
          >
            <User size={19} color={textPrimary} />
            {/* Notification pip */}
            <span style={{
              position: 'absolute',
              top: '9px',
              right: '9px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#FE6507',
              border: `2px solid ${cardBg}`
            }} />
          </button>
        </div>

        {/* Quick Filter Pill: 주변 주차 스테이션 보기 Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => {
              setShowParkingStations(!showParkingStations);
              sound.init();
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 13px',
              backgroundColor: showParkingStations 
                ? '#34C759' 
                : (isDarkMode ? '#1C1C1E' : '#FFFFFF'),
              color: showParkingStations ? '#FFFFFF' : textPrimary,
              borderRadius: '18px',
              border: isDarkMode ? '1px solid #2C2C2E' : '1px solid rgba(0, 0, 0, 0.05)',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: showParkingStations 
                ? '0 4px 14px rgba(52, 199, 89, 0.35)' 
                : '0 2px 8px rgba(0,0,0,0.04)',
              transition: 'all 0.2s ease',
            }}
            className="hover:scale-105 active:scale-95"
          >
            <Sparkles size={13} color={showParkingStations ? '#FFFFFF' : '#34C759'} />
            <span>주변 주차 스테이션 보기</span>
            {showParkingStations && (
              <span style={{
                fontSize: '10px',
                backgroundColor: 'rgba(255,255,255,0.25)',
                padding: '1px 6px',
                borderRadius: '8px',
              }}>
                +150P 적립
              </span>
            )}
          </button>

          {/* Safe Zone Info Badge (Tap to view Safety Guide) */}
          <div 
            onClick={() => {
              sound.init();
              setShowSafetyGuide(true);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '7px 11px',
              backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
              borderRadius: '18px',
              border: isDarkMode ? '1px solid #2C2C2E' : '1px solid rgba(0, 0, 0, 0.05)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              fontSize: '11px',
              fontWeight: '600',
              color: '#FE6507',
              cursor: 'pointer'
            }}
          >
            <Shield size={12} />
            <span>주행 안전 가이드 · 20km/h</span>
          </div>
        </div>
      </div>

      {/* Main Full-Height Interactive Map Canvas */}
      <div style={{ flex: 1, position: 'relative' }}>
        <CampusMap 
          selectedScooterId={selectedScooter?.id}
          onSelectScooter={(scooter) => {
            onSelectScooter(scooter);
            sound.init();
          }}
          scooters={scooters}
          showParkingStations={showParkingStations}
          selectedStationId={selectedStation?.id}
          onSelectStation={handleStationClick}
          isDarkMode={isDarkMode}
        />

        {/* Map Floating Control Buttons (Right Side) */}
        <div style={{
          position: 'absolute',
          right: '16px',
          bottom: selectedScooter ? '210px' : '100px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          zIndex: 50,
          transition: 'bottom 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          {/* Current Location Pin Button */}
          <button
            onClick={() => sound.init()}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: cardBg,
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
              cursor: 'pointer',
              color: textPrimary
            }}
            title="내 위치로 이동"
            className="hover:scale-105 active:scale-95"
          >
            <LocateFixed size={18} color="#007AFF" />
          </button>
        </div>
      </div>

      {/* Bottom Floating Card Area */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 90,
        padding: '0 16px max(20px, calc(10px + env(safe-area-inset-bottom, 0px))) 16px',
        pointerEvents: 'none',
      }}>
        {/* If scooter is selected -> Show Bottom Sheet Preview */}
        {selectedScooter ? (
          <div 
            onClick={onOpenDetail}
            style={{
              pointerEvents: 'auto',
              backgroundColor: cardBg,
              borderRadius: '26px',
              padding: '16px 18px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              cursor: 'pointer',
              animation: 'slideDownFade 0.25s ease-out',
            }}
            className="hover:shadow-lg transition-all"
          >
            {/* Drag Pill */}
            <div style={{
              width: '36px',
              height: '4px',
              borderRadius: '2px',
              backgroundColor: isDarkMode ? '#2C2C2E' : '#E5E5EA',
              margin: '0 auto 2px auto'
            }} />

            {/* Header: Return Photo Thumbnail, Scooter ID, Location & Battery */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {/* Return photo mini preview thumbnail */}
                <div style={{
                  position: 'relative',
                  width: '54px',
                  height: '54px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  boxShadow: '0 3px 10px rgba(0,0,0,0.1)',
                  border: `1.5px solid ${isDarkMode ? '#333742' : '#FFFFFF'}`,
                  backgroundColor: isDarkMode ? '#222328' : '#EAEAE6'
                }}>
                  <img 
                    src={selectedScooter.returnPhoto || '/assets/return-photo-1.jpg'} 
                    alt="반납 사진" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                      e.currentTarget.src = '/assets/return-photo-1.jpg';
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: 'rgba(0,0,0,0.65)',
                    color: '#FFFFFF',
                    fontSize: '8px',
                    fontWeight: '700',
                    textAlign: 'center',
                    padding: '1px 0'
                  }}>
                    반납사진
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ fontSize: '10px', fontWeight: '800', color: '#FE6507' }}>
                      NEARBY SCOOTER
                    </span>
                    <span style={{
                      fontSize: '9.5px',
                      backgroundColor: isDarkMode ? '#242426' : '#F2F2F7',
                      padding: '1px 5px',
                      borderRadius: '5px',
                      color: textSecondary,
                      fontWeight: '600'
                    }}>
                      도보 {selectedScooter.walkMin}분
                    </span>
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: textPrimary, marginTop: '2px' }}>
                    {selectedScooter.name}
                  </h3>
                  <p style={{ fontSize: '11px', color: textSecondary, marginTop: '1px' }}>
                    {selectedScooter.locationName}
                  </p>
                </div>
              </div>

              {/* Cute Scooter Battery UI */}
              <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                <CuteScooterBattery 
                  percentage={selectedScooter.battery} 
                  rangeKm={selectedScooter.rangeKm} 
                  size="md" 
                  isDarkMode={isDarkMode} 
                />
              </div>
            </div>

            {/* Action Buttons Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '8px', marginTop: '2px' }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDetail();
                }}
                className="btn-secondary-white"
                style={{
                  padding: '12px',
                  borderRadius: '18px',
                  fontSize: '13px',
                  backgroundColor: isDarkMode ? '#242426' : '#F6F6F4',
                  color: textPrimary,
                  border: 'none'
                }}
              >
                <span>상세 정보</span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenQr();
                }}
                className="btn-primary-orange"
                style={{
                  padding: '12px',
                  borderRadius: '18px',
                  fontSize: '14px',
                  fontWeight: '700',
                  gap: '6px'
                }}
              >
                <QrCode size={16} />
                <span>스캔하고 대여하기</span>
              </button>
            </div>
          </div>
        ) : (
          /* Default Floating QR Button when no scooter is selected */
          <div style={{ pointerEvents: 'auto', display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={onOpenQr}
              className="btn-primary-orange"
              style={{
                borderRadius: '32px',
                padding: '16px 28px',
                fontSize: '15px',
                fontWeight: '700',
                gap: '8px',
                boxShadow: '0 8px 24px rgba(254, 101, 7, 0.45)',
                maxWidth: '280px'
              }}
            >
              <QrCode size={19} />
              <span>QR 스캔하여 대여하기</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

