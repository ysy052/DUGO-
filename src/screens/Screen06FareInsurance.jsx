import React, { useState } from 'react';
import { ArrowLeft, Shield, ShieldCheck, Check, Zap, Info, ChevronRight, CreditCard, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen06FareInsurance = ({ 
  scooter, 
  onBack, 
  onContinue, 
  isDarkMode = false 
}) => {
  const [selectedPlan, setSelectedPlan] = useState('standard'); // 'basic' | 'standard' | 'premium'

  const insurancePlans = [
    {
      id: 'basic',
      name: 'Basic 플랜',
      price: '+0원',
      badge: '기본 보장',
      deductible: '자기부담금 최대 50만원',
      desc: '대인 5,000만원 / 대물 1,000만원 한도 내 보장',
      accent: '#8E8E93',
    },
    {
      id: 'standard',
      name: 'Standard 플랜',
      price: '+300원',
      badge: '라이더 85% 선택',
      deductible: '자기부담금 최대 10만원',
      desc: '대인 1억원 / 대물 2,000만원 + 라이더 상해 치료비 지원',
      accent: '#FE6507',
      isPopular: true,
    },
    {
      id: 'premium',
      name: 'Premium 안심 플랜',
      price: '+600원',
      badge: '완전 면책',
      deductible: '자기부담금 0원 (전액 면제)',
      desc: '대인 무한 / 대물 5,000만원 + 라이더 치료비 1,000만원 100% 보장',
      accent: '#34C759',
    },
  ];

  const handleSelect = (planId) => {
    setSelectedPlan(planId);
    sound.init();
  };

  const handleNext = () => {
    sound.init();
    onContinue({
      plan: selectedPlan,
      planInfo: insurancePlans.find(p => p.id === selectedPlan)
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
            요금 및 보험 플랜 선택
          </span>
          <div style={{ width: '36px' }} />
        </div>

        {/* Fare Overview Card */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '22px',
          padding: '16px 18px',
          border: 'none',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: '700', color: '#FE6507', letterSpacing: '0.4px' }}>
              FARE STRUCTURE
            </span>
            <span style={{
              fontSize: '10px',
              backgroundColor: 'rgba(52, 199, 89, 0.15)',
              color: '#34C759',
              padding: '2px 8px',
              borderRadius: '10px',
              fontWeight: '700'
            }}>
              잠금해제 무료
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '800', color: textPrimary }}>
                기본 0원 <span style={{ fontSize: '14px', fontWeight: '600', color: textSecondary }}>+ 분당 150원</span>
              </div>
              <div style={{ fontSize: '11px', color: textSecondary, marginTop: '2px' }}>
                선택 기기: {scooter?.name || '킥보드 #A302'}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '11px', color: '#34C759', fontWeight: '600' }}>
                스테이션 반납 시 150P 적립
              </span>
            </div>
          </div>
        </div>

        {/* Insurance Selection Section */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>
              라이더 안심 보험 플랜 선택
            </h3>
            <span style={{ fontSize: '11px', color: textSecondary }}>
              1회 대여 적용
            </span>
          </div>

          {/* Plan Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {insurancePlans.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => handleSelect(plan.id)}
                  style={{
                    backgroundColor: cardBg,
                    borderRadius: '18px',
                    padding: '14px 16px',
                    border: isSelected 
                      ? '2px solid #FE6507' 
                      : 'none',
                    boxShadow: isSelected 
                      ? '0 6px 18px rgba(254, 101, 7, 0.15)' 
                      : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                  className="hover:scale-[1.01] active:scale-[0.99]"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        border: isSelected ? '5px solid #FE6507' : `2px solid ${isDarkMode ? '#3A3A3C' : '#D1D1D6'}`,
                        backgroundColor: '#fefef8',
                        transition: 'all 0.2s ease'
                      }} />
                      <span style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>
                        {plan.name}
                      </span>
                      {plan.isPopular && (
                        <span style={{
                          fontSize: '10px',
                          fontWeight: '800',
                          backgroundColor: '#FE6507',
                          color: '#FFFFFF',
                          padding: '1px 6px',
                          borderRadius: '8px',
                        }}>
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <span style={{
                      fontSize: '14px',
                      fontWeight: '800',
                      color: isSelected ? '#FE6507' : textPrimary
                    }}>
                      {plan.price}
                    </span>
                  </div>

                  <div style={{ marginLeft: '26px' }}>
                    <div style={{ fontSize: '11px', fontWeight: '700', color: plan.accent, marginBottom: '2px' }}>
                      {plan.deductible}
                    </div>
                    <div style={{ fontSize: '11px', color: textSecondary, lineHeight: '1.3' }}>
                      {plan.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Registered Payment Card Auto-Notice (No separate payment screen during rental!) */}
        <div style={{
          backgroundColor: isDarkMode ? '#242426' : '#F6F6F4',
          borderRadius: '16px',
          padding: '12px 14px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CreditCard size={16} color="#007AFF" />
            <div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: textPrimary }}>
                결제 수단: 신한카드 (4521)
              </div>
              <div style={{ fontSize: '10px', color: textSecondary }}>
                반납 시 등록 카드로 자동 결제됩니다
              </div>
            </div>
          </div>
          <span style={{ fontSize: '10px', fontWeight: '700', color: '#34C759', backgroundColor: 'rgba(52, 199, 89, 0.15)', padding: '2px 6px', borderRadius: '6px' }}>
            자동결제 ON
          </span>
        </div>
      </div>

      {/* Bottom Continue Button -> Directly transitions to Bluetooth Pairing! */}
      <div>
        <button
          onClick={handleNext}
          className="btn-primary-orange"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
            gap: '8px'
          }}
        >
          <span>대여 및 블루투스 연결 시작</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};
