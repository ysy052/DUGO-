import React, { useState } from 'react';
import { CampusMap } from '../components/CampusMap';
import { SegmentedBattery } from '../components/SegmentedBattery';
import { ScooterIllustration } from '../components/ScooterIllustration';
import { Search, MapPin, ArrowRight, QrCode, LocateFixed, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEffects';

const SCOOTERS_DATA = [
  {
    id: 'A302',
    name: '킥보드 #A302',
    battery: 78,
    rangeKm: 28,
    distanceM: 45,
    walkMin: 1,
    locationName: '제1공학관 앞 지정 P존',
    x: 35,
    y: 42,
    baseFare: 0,
    perMinFare: 150,
  },
  {
    id: 'B108',
    name: '킥보드 #B108',
    battery: 94,
    rangeKm: 35,
    distanceM: 160,
    walkMin: 3,
    locationName: '명진당(도서관) 정문 P존',
    x: 65,
    y: 28,
    baseFare: 0,
    perMinFare: 150,
  },
  {
    id: 'C204',
    name: '킥보드 #C204',
    battery: 42,
    rangeKm: 15,
    distanceM: 80,
    walkMin: 2,
    locationName: '학생회관 측면 P존',
    x: 20,
    y: 62,
    baseFare: 0,
    perMinFare: 150,
  },
  {
    id: 'D501',
    name: '킥보드 #D501',
    battery: 15,
    rangeKm: 5,
    distanceM: 290,
    walkMin: 5,
    locationName: '창조예술관 앞 거치 구역',
    x: 82,
    y: 72,
    baseFare: 0,
    perMinFare: 150,
  }
];

const DESTINATION_PRESETS = [
  '명진당(도서관)',
  '제1공학관',
  '학생회관',
  '창조예술관',
  '명지대사거리'
];

export const Screen2Map = ({ onRentClick, onOpenQrDirect }) => {
  const [selectedScooter, setSelectedScooter] = useState(SCOOTERS_DATA[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState('명진당(도서관)');

  const handleSelectScooter = (scooter) => {
    setSelectedScooter(scooter);
    sound.init();
  };

  const handleStartRent = () => {
    sound.init();
    // Flow: Scooter Selection -> Rent Click -> QR Scanner!
    onRentClick(selectedScooter);
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#F6F6F4',
      overflow: 'hidden'
    }}>
      {/* Top Floating Search & Location Header */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '16px',
        right: '16px',
        zIndex: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}>
        {/* Search input field */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#fefef8',
          borderRadius: '24px',
          padding: '10px 16px',
          boxShadow: '0 6px 20px rgba(9, 8, 8, 0.08)',
          border: '1px solid rgba(0,0,0,0.04)',
          gap: '10px'
        }}>
          <Search size={18} color="#8E8E93" />
          <input 
            type="text"
            placeholder="목적지를 검색하세요"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: 'none',
              outline: 'none',
              fontSize: '14px',
              fontFamily: 'inherit',
              width: '100%',
              backgroundColor: 'transparent',
              color: '#090808'
            }}
          />
          <button
            onClick={() => {
              setSearchQuery('명진당');
              setSelectedDestination('명진당(도서관)');
            }}
            style={{
              border: 'none',
              background: '#FFF0E6',
              color: '#FE6807',
              borderRadius: '14px',
              padding: '4px 10px',
              fontSize: '11px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            검색
          </button>
        </div>

        {/* Quick Destination Chips (Yongin Myongji Univ. Area) */}
        <div style={{
          display: 'flex',
          gap: '6px',
          overflowX: 'auto',
          paddingBottom: '2px',
        }}>
          {DESTINATION_PRESETS.map((dest) => {
            const isPicked = selectedDestination === dest;
            return (
              <button
                key={dest}
                onClick={() => setSelectedDestination(dest)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '5px 12px',
                  borderRadius: '16px',
                  backgroundColor: isPicked ? '#FFFFFF' : 'rgba(255,255,255,0.85)',
                  border: isPicked ? '1.5px solid #FE6807' : '1px solid rgba(0,0,0,0.06)',
                  color: isPicked ? '#FE6807' : '#636366',
                  fontSize: '12px',
                  fontWeight: isPicked ? '700' : '500',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
              >
                <MapPin size={11} color={isPicked ? '#FE6807' : '#8E8E93'} />
                <span>{dest}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Map View (Myongji Univ. Natural Science Campus, Yongin) */}
      <div style={{ flex: 1, position: 'relative' }}>
        <CampusMap 
          selectedScooterId={selectedScooter.id}
          onSelectScooter={handleSelectScooter}
          scooters={SCOOTERS_DATA}
          showRoute={true}
        />

        {/* Current City Location Tag */}
        <div style={{
          position: 'absolute',
          top: '90px',
          left: '16px',
          backgroundColor: 'rgba(9, 8, 8, 0.75)',
          backdropFilter: 'blur(8px)',
          color: '#FFFFFF',
          padding: '4px 10px',
          borderRadius: '12px',
          fontSize: '10px',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          zIndex: 30,
        }}>
          <MapPin size={11} color="#FE6807" />
          <span>용인시 처인구 명지대 일대</span>
        </div>

        {/* Floating Map Utility Buttons */}
        <div style={{
          position: 'absolute',
          right: '16px',
          bottom: '240px',
          zIndex: 35,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}>
          <button
            onClick={() => handleSelectScooter(SCOOTERS_DATA[0])}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#fefef8',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
              cursor: 'pointer'
            }}
            title="내 위치로 이동"
          >
            <LocateFixed size={20} color="#090808" />
          </button>

          <button
            onClick={handleStartRent}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#090808',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
              cursor: 'pointer'
            }}
            title="QR 코드 스캔 대여"
          >
            <QrCode size={19} color="#FFFFFF" />
          </button>
        </div>
      </div>

      {/* Bottom Sheet Card - Exactly styled from Figma "04 / SCOOTER UI CARDS" */}
      <div style={{
        backgroundColor: '#fefef8',
        borderTopLeftRadius: '28px',
        borderTopRightRadius: '28px',
        padding: '18px 20px 24px 20px',
        boxShadow: '0 -8px 30px rgba(9, 8, 8, 0.08)',
        zIndex: 50,
      }}>
        {/* Drag handle */}
        <div style={{
          width: '36px',
          height: '4px',
          backgroundColor: '#E5E5EA',
          borderRadius: '2px',
          margin: '0 auto 12px auto'
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <span style={{
              fontSize: '11px',
              fontWeight: '600',
              color: '#8E8E93',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '3px'
            }}>
              NEARBY SCOOTER
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#090808', letterSpacing: '-0.3px' }}>
                {selectedScooter.name}
              </h2>
              <span style={{
                fontSize: '11px',
                fontWeight: '600',
                color: '#FE6807',
                backgroundColor: '#FFF0E6',
                padding: '2px 8px',
                borderRadius: '10px'
              }}>
                도보 {selectedScooter.walkMin}분 ({selectedScooter.distanceM}m)
              </span>
            </div>
            <div style={{ fontSize: '12px', color: '#636366', marginTop: '3px' }}>
              {selectedScooter.locationName}
            </div>
          </div>

          {/* Segmented Battery from Figma Design System */}
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '11px', color: '#8E8E93', display: 'block', marginBottom: '4px' }}>
              배터리 잔량
            </span>
            <SegmentedBattery percentage={selectedScooter.battery} size="md" />
          </div>
        </div>

        {/* Scooter Visual & Specs Card */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#F6F6F4',
          borderRadius: '18px',
          padding: '12px 16px',
          marginBottom: '14px',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <div style={{ fontSize: '11px', color: '#8E8E93' }}>주행 가능 거리</div>
            <div style={{ fontSize: '16px', fontWeight: '700', color: '#090808' }}>
              약 {selectedScooter.rangeKm} km
            </div>
            <div style={{ fontSize: '11px', color: '#34C759', fontWeight: '600' }}>
              ● 첫 탑승 무료 잠금해제 혜택
            </div>
          </div>

          <div style={{ width: '80px', height: '62px' }}>
            <ScooterIllustration />
          </div>
        </div>

        {/* Pricing Info */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 4px 14px 4px',
          fontSize: '12px',
          color: '#636366'
        }}>
          <span>이용 요금</span>
          <span style={{ fontWeight: '600', color: '#090808' }}>
            기본료 0원 + 분당 150원
          </span>
        </div>

        {/* Action Button: '대여하기 →' -> Navigates to QR Code Scan Screen */}
        <button 
          onClick={handleStartRent}
          className="btn-primary-orange"
        >
          <span>대여하기</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
