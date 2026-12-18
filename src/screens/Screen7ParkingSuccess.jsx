import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Check, Sparkles, Leaf, ArrowRight, Share2, Receipt, Clock, Route, CreditCard } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen7ParkingSuccess = ({ rideSummary, onBackToHome }) => {
  useEffect(() => {
    sound.playSuccess();

    // Trigger celebratory confetti burst
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FE6807', '#FFA25B', '#34C759', '#090808']
      });
    } catch (e) {
      // ignore in environments without canvas
    }
  }, []);

  const durationText = rideSummary?.durationSeconds 
    ? `${Math.floor(rideSummary.durationSeconds / 60)}분 ${rideSummary.durationSeconds % 60}초`
    : '08분 14초';
  
  const distanceText = rideSummary?.distanceKm ? `${rideSummary.distanceKm} km` : '1.42 km';
  const fareWon = rideSummary?.fareWon || 1200;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100%',
      backgroundColor: '#fefef8',
      padding: '24px 20px 28px 20px',
      justifyContent: 'space-between',
      position: 'relative',
      overflowY: 'auto'
    }}>
      <div>
        {/* Celebration Pulse & Icon */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          marginTop: '12px',
          marginBottom: '24px'
        }}>
          <div style={{
            position: 'relative',
            width: '84px',
            height: '84px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px'
          }}>
            {/* Outer soft glow ring */}
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              backgroundColor: 'rgba(254, 104, 7, 0.15)',
              animation: 'radarPulse 2s infinite'
            }} />
            
            {/* Inner Blaze Orange Check Circle */}
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#FE6807',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(254, 104, 7, 0.45)',
              zIndex: 2
            }}>
              <Check size={36} color="#FFFFFF" strokeWidth={3} />
            </div>
          </div>

          <span style={{
            fontSize: '11px',
            fontWeight: '700',
            color: '#FE6807',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            marginBottom: '4px'
          }}>
            RETURN COMPLETED
          </span>

          <h1 style={{
            fontSize: '24px',
            fontWeight: '800',
            color: '#090808',
            letterSpacing: '-0.4px',
            marginBottom: '6px'
          }}>
            반납이 완료되었습니다!
          </h1>

          <p style={{ fontSize: '13px', color: '#8E8E93' }}>
            AI 주차 정합성 검증 완료 · 올바른 주차 매너 감사합니다
          </p>
        </div>

        {/* Manners Parking Bonus Reward Card */}
        <div style={{
          backgroundColor: '#FFF0E6',
          border: '1px solid #FFD0B3',
          borderRadius: '18px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: '#FE6807',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}>
              <Sparkles size={18} />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#090808' }}>
                AI 매너 주차 보너스
              </div>
              <div style={{ fontSize: '11px', color: '#FE6807', fontWeight: '600' }}>
                지정 P존 반납 적립 혜택
              </div>
            </div>
          </div>
          <span style={{ fontSize: '15px', fontWeight: '800', color: '#FE6807' }}>
            +200 P
          </span>
        </div>

        {/* Ride Receipt Summary Card */}
        <div style={{
          backgroundColor: '#F6F6F4',
          borderRadius: '20px',
          padding: '18px',
          marginBottom: '20px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '14px',
            paddingBottom: '12px',
            borderBottom: '1px solid #E5E5EA'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Receipt size={16} color="#090808" />
              <span style={{ fontSize: '13px', fontWeight: '700', color: '#090808' }}>
                이용 내역 영수증
              </span>
            </div>
            <span style={{ fontSize: '11px', color: '#8E8E93' }}>
              킥보드 #A302
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#636366' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={14} color="#8E8E93" />
                이용 시간
              </span>
              <strong style={{ color: '#090808' }}>{durationText}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#636366' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Route size={14} color="#8E8E93" />
                주행 거리
              </span>
              <strong style={{ color: '#090808' }}>{distanceText}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#636366' }}>
              <span>잠금해제 요금</span>
              <span style={{ color: '#34C759', fontWeight: '600' }}>0원 (신규 회원 프로모션)</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#636366' }}>
              <span>주행 시간 요금</span>
              <span style={{ color: '#090808' }}>{fareWon.toLocaleString()}원</span>
            </div>

            <div style={{ height: '1px', backgroundColor: '#E5E5EA', margin: '4px 0' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '700', color: '#090808', fontSize: '14px' }}>
                최종 결제 금액
              </span>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#FE6807' }}>
                {fareWon.toLocaleString()}원
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#8E8E93' }}>
              <span>결제 수단</span>
              <span>신한카드 (4281-****) 일시불</span>
            </div>
          </div>
        </div>

        {/* Eco Carbon Saving Badge */}
        <div style={{
          backgroundColor: '#F0FBF3',
          border: '1px solid #D5F2DE',
          borderRadius: '16px',
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '20px'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: '#34C759',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF'
          }}>
            <Leaf size={16} />
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#1C863B' }}>
              탄소 배출 182g CO₂ 절감
            </div>
            <div style={{ fontSize: '11px', color: '#529E6B' }}>
              어린 소나무 0.28그루 식재 효과와 동일합니다.
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          onClick={onBackToHome}
          className="btn-primary-orange"
        >
          <span>확인 (처음으로 돌아가기)</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

