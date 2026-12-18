import React, { useEffect } from 'react';
import { CheckCircle2, Sparkles, Clock, MapPin, CreditCard, ChevronRight, Gift, Home } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/soundEffects';

export const Screen13ReturnSuccess = ({ 
  rideSummary, 
  onBackToHome, 
  onViewHistory,
  isDarkMode = false 
}) => {
  useEffect(() => {
    sound.init();
    sound.playSuccess();

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.45 },
        colors: ['#FE6507', '#34C759', '#FFD700', '#FFFFFF']
      });
    } catch (e) {}
  }, []);

  const totalTime = rideSummary?.formattedTime || '06:14';
  const totalFare = rideSummary?.fareWon || 900;
  const totalDistance = rideSummary?.distanceKm || '1.42';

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
      paddingTop: 'max(24px, calc(16px + env(safe-area-inset-top, 0px)))',
      paddingBottom: 'max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))',
      paddingLeft: 'max(20px, env(safe-area-inset-left, 20px))',
      paddingRight: 'max(20px, env(safe-area-inset-right, 20px))',
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      boxSizing: 'border-box',
      transition: 'background-color 0.3s ease'
    }}>
      <div>
        {/* Success Header with step-by-step sequential appearance */}
        <div style={{ textAlign: 'center', marginTop: '10px', marginBottom: '22px' }}>
          {/* Step 1: Icon appearance */}
          <div className="motion-stagger-1" style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            backgroundColor: 'rgba(52, 199, 89, 0.12)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            border: '2px solid rgba(52, 199, 89, 0.3)',
            animation: 'radarPulse 2s infinite'
          }}>
            <CheckCircle2 size={40} color="#34C759" strokeWidth={2.5} />
          </div>

          {/* Step 2: Main headline appearance */}
          <h2 className="motion-stagger-2" style={{ fontSize: '24px', fontWeight: '800', color: textPrimary, letterSpacing: '-0.3px', margin: 0 }}>
            안전하게 반납되었어요!
          </h2>

          {/* Step 3: Friendly subtext appearance */}
          <p className="motion-stagger-3" style={{ fontSize: '13px', color: textSecondary, marginTop: '8px' }}>
            오늘도 DUGO와 함께 쾌적한 이동이 되셨길 바랍니다.
          </p>
        </div>

        {/* Reward Points Card (Recommended Parking Bonus) */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(52, 199, 89, 0.15) 0%, rgba(52, 199, 89, 0.05) 100%)',
          borderRadius: '20px',
          padding: '16px 18px',
          border: 'none',
          marginBottom: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 4px 16px rgba(52, 199, 89, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#34C759',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(52, 199, 89, 0.3)'
            }}>
              <Gift size={20} />
            </div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#1B873F' }}>
                추천 스테이션 반납 리워드
              </div>
              <div style={{ fontSize: '11px', color: textSecondary, marginTop: '2px' }}>
                추천 스테이션 반납으로 리워드가 지급되었어요.
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '18px', fontWeight: '800', color: '#34C759' }}>
              +150P
            </span>
          </div>
        </div>

        {/* Ride Receipt Summary Card */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '22px',
          padding: '20px',
          border: 'none',
          marginBottom: '20px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#FE6507', letterSpacing: '0.5px' }}>
              RIDE SUMMARY
            </span>
            <span style={{
              fontSize: '11px',
              fontWeight: '700',
              backgroundColor: isDarkMode ? '#242426' : '#F2F2F7',
              color: textSecondary,
              padding: '2px 8px',
              borderRadius: '8px'
            }}>
              신한카드 자동결제
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Time */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: textSecondary }}>총 주행 시간</span>
              <span style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>{totalTime}</span>
            </div>

            {/* Distance */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: textSecondary }}>이동 거리</span>
              <span style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>{totalDistance} km</span>
            </div>

            {/* Station return */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: textSecondary }}>반납 위치</span>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#34C759' }}>명진당(도서관) P존</span>
            </div>

            <div style={{ height: '1px', backgroundColor: isDarkMode ? '#2C2C2E' : '#F0F0F0', margin: '4px 0' }} />

            {/* Final Fare & Auto payment */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <span style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>최종 결제 금액</span>
                <div style={{ fontSize: '11px', color: '#34C759', marginTop: '2px' }}>잠금해제 무료 프로모션 적용</div>
              </div>
              <span style={{ fontSize: '22px', fontWeight: '800', color: '#FE6507' }}>
                {totalFare}원
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* 확인 (홈으로 이동) Button */}
        <button
          onClick={onBackToHome}
          className="btn-primary-orange"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
            gap: '8px'
          }}
        >
          <Home size={18} />
          <span>확인 (홈으로 이동)</span>
        </button>

        {/* 이용 내역 상세 보기 Button */}
        <button
          onClick={onViewHistory}
          className="btn-secondary-white"
          style={{
            padding: '14px',
            borderRadius: '28px',
            fontSize: '14px',
            fontWeight: '600',
            backgroundColor: cardBg,
            color: textPrimary,
            border: 'none',
          }}
        >
          <span>이용 내역 및 전자 영수증 보기</span>
        </button>
      </div>
    </div>
  );
};

