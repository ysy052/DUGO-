import React, { useState } from 'react';
import { ArrowLeft, Search, MapPin, Sparkles, Navigation, Clock, Check, ChevronRight } from 'lucide-react';
import { CampusMap } from '../components/CampusMap';
import { sound } from '../utils/soundEffects';

export const Screen09DestinationSetting = ({ 
  onBack, 
  onConfirmDestination, 
  isDarkMode = false 
}) => {
  const [destinationQuery, setDestinationQuery] = useState('명진당(도서관)');

  const recentDestinations = [
    { name: '명진당(도서관)', dist: '1.42km', time: '6분', tag: '중앙도서관 정문 P존' },
    { name: '제1공학관', dist: '450m', time: '2분', tag: '공학관 앞 P존' },
    { name: '학생회관', dist: '850m', time: '3분', tag: '학관 측면 P존' },
    { name: '창조예술관', dist: '1.80km', time: '8분', tag: '창조관 앞 P존' },
    { name: '명지대사거리', dist: '2.30km', time: '10분', tag: '사거리 역세권 P존' },
  ];

  const handleSelect = (name) => {
    sound.init();
    setDestinationQuery(name);
    // Proceed to Screen 10 (Destination Result Screen with Recommended Scooter + Recommended Parking Station)
    onConfirmDestination({
      destination: name,
      station: 'P1',
      distanceKm: '1.42',
      estMinutes: 6,
    });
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
      paddingLeft: 'max(20px, env(safe-area-inset-left, 20px))',
      paddingRight: 'max(20px, env(safe-area-inset-right, 20px))',
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      boxSizing: 'border-box',
      transition: 'background-color 0.3s ease'
    }}>
      <div>
        {/* Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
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
            목적지 설정
          </span>
        </div>

        {/* Search Field */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: isDarkMode ? '#242426' : '#fefef8',
          padding: '13px 16px',
          borderRadius: '16px',
          border: 'none',
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.04)',
          marginBottom: '20px'
        }}>
          <Search size={18} color="#FE6507" />
          <input
            type="text"
            value={destinationQuery}
            onChange={(e) => setDestinationQuery(e.target.value)}
            placeholder="어디로 이동하시나요?"
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              fontSize: '14px',
              fontWeight: '600',
              color: textPrimary,
              outline: 'none'
            }}
          />
        </div>

        {/* Recent & Popular Destinations List */}
        <div>
          <div style={{ fontSize: '12px', fontWeight: '700', color: textSecondary, marginBottom: '10px', letterSpacing: '0.4px' }}>
            최근 및 추천 목적지
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {recentDestinations.map((d, i) => (
              <div
                key={i}
                onClick={() => handleSelect(d.name)}
                style={{
                  backgroundColor: cardBg,
                  borderRadius: '16px',
                  padding: '13px 16px',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                className="hover:scale-[1.01] active:scale-[0.99]"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: 'none'
                  }}>
                    <MapPin size={16} color="#FE6507" />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
                      {d.name}
                    </div>
                    <div style={{ fontSize: '11px', color: textSecondary, marginTop: '1px' }}>
                      {d.tag}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#FE6507' }}>
                      {d.time}
                    </div>
                    <div style={{ fontSize: '10px', color: textSecondary }}>
                      {d.dist}
                    </div>
                  </div>
                  <ChevronRight size={15} color={textSecondary} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Search Action */}
      <div style={{ marginTop: '20px' }}>
        <button
          onClick={() => handleSelect(destinationQuery)}
          className="btn-primary-orange"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
            gap: '8px'
          }}
        >
          <Navigation size={17} />
          <span>목적지 경로 및 추천 킥보드 찾기</span>
        </button>
      </div>
    </div>
  );
};
