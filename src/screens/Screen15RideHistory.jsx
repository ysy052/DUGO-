import React, { useState } from 'react';
import { ArrowLeft, Clock, MapPin, CreditCard, ChevronRight, Gift, FileText, CheckCircle2, X } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen15RideHistory = ({ onBack, onOpenDetail, isDarkMode = false }) => {
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const historyData = [
    {
      id: 'r_01',
      date: '2026. 11. 12 (목) 09:41',
      scooterName: '킥보드 #A302',
      from: '제1공학관 앞 P존',
      to: '명진당(도서관) P존',
      distance: '1.42 km',
      duration: '6분 14초',
      fare: 900,
      reward: '+150P 적립',
      paymentCard: '신한카드 (4521)',
      isStationReturn: true,
      status: '결제 완료'
    },
    {
      id: 'r_02',
      date: '2026. 11. 11 (수) 17:30',
      scooterName: '킥보드 #B108',
      from: '학생회관 앞 P존',
      to: '제1공학관 앞 P존',
      distance: '0.85 km',
      duration: '4분 10초',
      fare: 600,
      reward: '+150P 적립',
      paymentCard: '신한카드 (4521)',
      isStationReturn: true,
      status: '결제 완료'
    },
    {
      id: 'r_03',
      date: '2026. 11. 08 (일) 12:15',
      scooterName: '킥보드 #C204',
      from: '창조예술관 앞',
      to: '명지대사거리',
      distance: '2.10 km',
      duration: '9분 20초',
      fare: 1350,
      reward: '일반 주차 (정상 반납)',
      paymentCard: '현대카드 (8019)',
      isStationReturn: false,
      status: '결제 완료'
    }
  ];

  const handleOpenReceipt = (item) => {
    sound.init();
    if (onOpenDetail) {
      onOpenDetail(item);
    } else {
      setSelectedReceipt(item);
    }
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
      paddingTop: 'max(20px, calc(12px + env(safe-area-inset-top, 0px)))',
      paddingBottom: 'max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))',
      paddingLeft: 'max(20px, env(safe-area-inset-left, 20px))',
      paddingRight: 'max(20px, env(safe-area-inset-right, 20px))',
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      boxSizing: 'border-box',
      transition: 'background-color 0.3s ease'
    }}>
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
          이용 내역 및 영수증
        </span>
        <div style={{ width: '36px' }} />
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['all', 'month', 'three_months'].map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              padding: '6px 14px',
              borderRadius: '16px',
              backgroundColor: activeFilter === f ? '#FE6507' : cardBg,
              color: activeFilter === f ? '#FFFFFF' : textSecondary,
              border: 'none',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            {f === 'all' && '전체 (3건)'}
            {f === 'month' && '이번 달'}
            {f === 'three_months' && '최근 3개월'}
          </button>
        ))}
      </div>

      {/* History Items List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {historyData.map((item) => (
          <div
            key={item.id}
            onClick={() => handleOpenReceipt(item)}
            style={{
              backgroundColor: cardBg,
              borderRadius: '20px',
              padding: '16px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              transition: 'transform 0.15s ease'
            }}
            className="hover:scale-[1.01] active:scale-[0.99]"
          >
            {/* Header: Date & Status */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: '600', color: textSecondary }}>
                {item.date}
              </span>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                backgroundColor: 'rgba(52, 199, 89, 0.15)',
                color: '#34C759',
                padding: '2px 8px',
                borderRadius: '8px'
              }}>
                {item.status}
              </span>
            </div>

            {/* Route Summary */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '3px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#007AFF' }} />
                <div style={{ width: '1.5px', height: '18px', backgroundColor: border }} />
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FE6507' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
                  {item.from}
                </div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary, marginTop: '8px' }}>
                  {item.to}
                </div>
              </div>
            </div>

            {/* Metrics: Distance, Duration, Fare */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '8px',
              borderTop: `1px solid ${isDarkMode ? '#2C2C2E' : '#F0F0F0'}`
            }}>
              <div style={{ fontSize: '12px', color: textSecondary }}>
                {item.distance} · {item.duration}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {item.isStationReturn && (
                  <span style={{
                    fontSize: '10px',
                    fontWeight: '800',
                    color: '#34C759',
                    backgroundColor: 'rgba(52, 199, 89, 0.12)',
                    padding: '2px 6px',
                    borderRadius: '6px'
                  }}>
                    {item.reward}
                  </span>
                )}
                <span style={{ fontSize: '16px', fontWeight: '800', color: textPrimary }}>
                  {item.fare.toLocaleString()}원
                </span>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#FE6507' }}>영수증</span>
                <ChevronRight size={15} color={textSecondary} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Electronic Receipt Modal */}
      {selectedReceipt && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(8px)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: cardBg,
            borderRadius: '24px',
            padding: '24px',
            border: 'none',
            boxShadow: '0 20px 40px rgba(0,0,0,0.18)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileText size={18} color="#FE6507" />
                <h3 style={{ fontSize: '16px', fontWeight: '800', color: textPrimary }}>전자 영수증 상세</h3>
              </div>
              <button 
                onClick={() => setSelectedReceipt(null)}
                style={{ background: 'none', border: 'none', color: textSecondary, cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: textSecondary }}>이용 일시</span>
                <span style={{ fontWeight: '600', color: textPrimary }}>{selectedReceipt.date}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: textSecondary }}>이용 기기</span>
                <span style={{ fontWeight: '600', color: textPrimary }}>{selectedReceipt.scooterName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: textSecondary }}>총 주행 시간</span>
                <span style={{ fontWeight: '600', color: textPrimary }}>{selectedReceipt.duration}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: textSecondary }}>주행 거리</span>
                <span style={{ fontWeight: '600', color: textPrimary }}>{selectedReceipt.distance}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: textSecondary }}>결제 수단</span>
                <span style={{ fontWeight: '600', color: textPrimary }}>{selectedReceipt.paymentCard}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: textSecondary }}>스테이션 리워드</span>
                <span style={{ fontWeight: '700', color: '#34C759' }}>{selectedReceipt.reward}</span>
              </div>

              <div style={{ height: '1px', backgroundColor: border, margin: '6px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: '800', color: textPrimary }}>최종 결제 금액</span>
                <span style={{ fontSize: '20px', fontWeight: '800', color: '#FE6507' }}>
                  {selectedReceipt.fare.toLocaleString()}원
                </span>
              </div>
            </div>

            <button
              onClick={() => setSelectedReceipt(null)}
              className="btn-primary-black"
              style={{ width: '100%', padding: '14px', borderRadius: '20px', marginTop: '18px' }}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

