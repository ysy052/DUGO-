import React from 'react';
import { 
  ArrowLeft, 
  User, 
  Clock, 
  CreditCard, 
  Settings, 
  ChevronRight, 
  Gift, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen14MyPage = ({ 
  user = { name: '이서민', phone: '010-0000-0000', points: 2450 },
  onBack,
  onOpenHistory,
  onOpenPayment,
  onOpenSettings,
  onOpenPersonalInfo,
  isDarkMode = false
}) => {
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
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
            마이페이지
          </span>
          <div style={{ width: '36px' }} />
        </div>

        {/* User Profile Card */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '24px',
          padding: '20px',
          border: 'none',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px'
        }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            backgroundColor: 'rgba(254, 101, 7, 0.15)',
            color: '#FE6507',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            fontWeight: '800'
          }}>
            MJ
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '800', color: textPrimary }}>
                {user.name} 님
              </h2>
              <span style={{
                fontSize: '10px',
                fontWeight: '800',
                backgroundColor: '#FE6507',
                color: '#FFFFFF',
                padding: '2px 8px',
                borderRadius: '10px'
              }}>
                VIP 라이더
              </span>
            </div>
            <div style={{ fontSize: '12px', color: textSecondary, marginTop: '2px' }}>
              {user.phone} · 안전 매너 98점 (A+)
            </div>
          </div>
        </div>

        {/* Reward Points Card */}
        <div style={{
          background: isDarkMode ? '#242426' : 'linear-gradient(135deg, #FFF0E6 0%, #FFFFFF 100%)',
          borderRadius: '20px',
          padding: '16px 20px',
          border: 'none',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: '700', color: '#FE6507' }}>
              <Gift size={13} />
              <span>DUGO REWARD POINTS</span>
            </div>
            <div style={{ fontSize: '22px', fontWeight: '800', color: textPrimary, marginTop: '4px' }}>
              {user.points.toLocaleString()} <span style={{ fontSize: '14px', fontWeight: '600' }}>P</span>
            </div>
            <div style={{ fontSize: '11px', color: textSecondary, marginTop: '2px' }}>
              추천 P존 반납 적립 포인트
            </div>
          </div>

          <span style={{
            fontSize: '11px',
            fontWeight: '700',
            backgroundColor: 'rgba(52, 199, 89, 0.15)',
            color: '#34C759',
            padding: '4px 10px',
            borderRadius: '10px'
          }}>
            자동 할인 적용
          </span>
        </div>

        {/* Menu Items with DISTINCT 개인정보 and 설정 Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* 1. 개인정보 (Personal Information) */}
          <div
            onClick={() => {
              sound.init();
              onOpenPersonalInfo();
            }}
            style={{
              backgroundColor: cardBg,
              borderRadius: '18px',
              padding: '15px 18px',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
            className="hover:scale-[1.01] active:scale-[0.99]"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                color: '#34C759'
              }}>
                <User size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>
                  개인정보 및 계정 관리
                </div>
                <div style={{ fontSize: '11px', color: textSecondary, marginTop: '1px' }}>
                  회원 정보 및 계정 연동
                </div>
              </div>
            </div>
            <ChevronRight size={16} color={textSecondary} />
          </div>

          {/* 2. 결제수단 관리 / 카드 설정 */}
          <div
            onClick={() => {
              sound.init();
              onOpenPayment();
            }}
            style={{
              backgroundColor: cardBg,
              borderRadius: '18px',
              padding: '15px 18px',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
            className="hover:scale-[1.01] active:scale-[0.99]"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                color: '#007AFF'
              }}>
                <CreditCard size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>
                  결제수단 관리
                </div>
                <div style={{ fontSize: '11px', color: textSecondary, marginTop: '1px' }}>
                  등록 카드 및 자동결제
                </div>
              </div>
            </div>
            <ChevronRight size={16} color={textSecondary} />
          </div>

          {/* 3. 서비스 설정 (Settings) */}
          <div
            onClick={() => {
              sound.init();
              onOpenSettings();
            }}
            style={{
              backgroundColor: cardBg,
              borderRadius: '18px',
              padding: '15px 18px',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
            className="hover:scale-[1.01] active:scale-[0.99]"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                color: '#FE6507'
              }}>
                <Settings size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>
                  서비스 설정
                </div>
                <div style={{ fontSize: '11px', color: textSecondary, marginTop: '1px' }}>
                  화면 테마, 알림 및 권한
                </div>
              </div>
            </div>
            <ChevronRight size={16} color={textSecondary} />
          </div>

          {/* 4. 주행 이용 내역 */}
          <div
            onClick={() => {
              sound.init();
              onOpenHistory();
            }}
            style={{
              backgroundColor: cardBg,
              borderRadius: '18px',
              padding: '15px 18px',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
            className="hover:scale-[1.01] active:scale-[0.99]"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                color: '#8E8E93'
              }}>
                <Clock size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>
                  주행 이용 내역
                </div>
                <div style={{ fontSize: '11px', color: textSecondary, marginTop: '1px' }}>
                  이용 기록 및 전자 영수증
                </div>
              </div>
            </div>
            <ChevronRight size={16} color={textSecondary} />
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <p style={{ fontSize: '11px', color: textSecondary }}>
          DUGO v2.4 · 고객센터 1588-0000
        </p>
      </div>
    </div>
  );
};
