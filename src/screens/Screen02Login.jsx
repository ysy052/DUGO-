import React, { useState } from 'react';
import { ArrowLeft, Check, ShieldCheck, Sparkles, Smartphone, ChevronRight } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen02Login = ({ onLoginSuccess, onBack, isDarkMode = false }) => {
  const [autoLogin, setAutoLogin] = useState(true);
  const [agreeAll, setAgreeAll] = useState(true);
  const [agreeService, setAgreeService] = useState(true);
  const [agreePrivacy, setAgreePrivacy] = useState(true);
  const [agreeLocation, setAgreeLocation] = useState(true);
  const [agreeMarketing, setAgreeMarketing] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleToggleAll = () => {
    const next = !agreeAll;
    setAgreeAll(next);
    setAgreeService(next);
    setAgreePrivacy(next);
    setAgreeLocation(next);
    setAgreeMarketing(next);
  };

  const handleSocialLogin = (provider) => {
    sound.init();
    sound.playUnlock();
    setIsLoggingIn(true);
    setTimeout(() => {
      onLoginSuccess({
        provider,
        name: '이서민',
        phone: '010-0000-0000',
        email: provider === 'kakao' ? 'seomin@kakao.com' : 'seomin@icloud.com',
        autoLogin
      });
    }, 700);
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
      paddingTop: 'max(24px, calc(16px + env(safe-area-inset-top, 0px)))',
      paddingBottom: 'max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))',
      paddingLeft: 'max(24px, env(safe-area-inset-left, 24px))',
      paddingRight: 'max(24px, env(safe-area-inset-right, 24px))',
      overflowY: 'auto',
      WebkitOverflowScrolling: 'touch',
      boxSizing: 'border-box',
      transition: 'background-color 0.3s ease'
    }}>
      <div>
        {/* Top Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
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
          <span style={{ fontSize: '14px', fontWeight: '600', color: textSecondary }}>
            간편 로그인
          </span>
          <div style={{ width: '36px' }} />
        </div>

        {/* Branding header with smooth sequential fade-in motion */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{
            fontSize: '26px',
            fontWeight: '800',
            color: textPrimary,
            letterSpacing: '-0.5px',
            lineHeight: 1.35,
            margin: 0
          }}>
            <div className="motion-stagger-1" style={{ color: '#FE6507' }}>
              반가워요!
            </div>
            <div className="motion-stagger-2" style={{ marginTop: '3px' }}>
              어디로든 가볍게 이동하세요
            </div>
          </h2>
          <p className="motion-stagger-3" style={{ fontSize: '13px', color: textSecondary, marginTop: '8px' }}>
            SNS 계정으로 간편하게 시작하세요
          </p>
        </div>

        {/* Social Login Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
          {/* Kakao Login */}
          <button
            onClick={() => handleSocialLogin('kakao')}
            disabled={isLoggingIn}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              width: '100%',
              padding: '16px',
              backgroundColor: '#FEE500',
              color: '#191919',
              border: 'none',
              borderRadius: '24px',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(254, 229, 0, 0.3)',
              transition: 'transform 0.15s ease',
            }}
            className="hover:scale-[1.01] active:scale-[0.98]"
          >
            {/* Kakao Bubble SVG */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#191919">
              <path d="M12 3C6.477 3 2 6.477 2 10.767c0 2.766 1.862 5.187 4.675 6.495l-1.188 4.364c-.105.385.334.686.666.452l5.228-3.48c.204.018.411.036.619.036 5.523 0 10-3.477 10-7.767C22 6.477 17.523 3 12 3z"/>
            </svg>
            <span>카카오로 3초 만에 시작하기</span>
          </button>

          {/* Apple Login */}
          <button
            onClick={() => handleSocialLogin('apple')}
            disabled={isLoggingIn}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              width: '100%',
              padding: '16px',
              backgroundColor: isDarkMode ? '#FFFFFF' : '#000000',
              color: isDarkMode ? '#000000' : '#FFFFFF',
              border: 'none',
              borderRadius: '24px',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
              transition: 'transform 0.15s ease',
            }}
            className="hover:scale-[1.01] active:scale-[0.98]"
          >
            {/* Apple Logo SVG */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.64 1.35-.57.65-1.07 1.72-.94 2.74 1.01.08 2.04-.49 2.66-1.24z"/>
            </svg>
            <span>Apple로 계속하기</span>
          </button>
        </div>

        {/* Auto-login toggle card */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 18px',
          backgroundColor: cardBg,
          borderRadius: '16px',
          border: 'none',
          marginBottom: '24px'
        }}>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
              자동 로그인
            </div>
            <div style={{ fontSize: '11px', color: textSecondary, marginTop: '2px' }}>
              앱 실행 시 로그인 유지
            </div>
          </div>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={autoLogin} 
              onChange={(e) => setAutoLogin(e.target.checked)} 
            />
            <span className="toggle-slider" />
          </label>
        </div>

        {/* Terms Agreement (Required on First Login) */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '18px',
          padding: '16px',
          border: 'none',
        }}>
          {/* Select all */}
          <div 
            onClick={handleToggleAll}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              paddingBottom: '12px',
              borderBottom: `1px solid ${isDarkMode ? '#1C1C1E' : '#F0F0F0'}`,
              cursor: 'pointer',
            }}
          >
            <div style={{
              width: '22px',
              height: '22px',
              borderRadius: '6px',
              backgroundColor: agreeAll ? '#FE6507' : 'transparent',
              border: agreeAll ? 'none' : `1.5px solid ${border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              transition: 'all 0.2s ease',
            }}>
              {agreeAll && <Check size={15} strokeWidth={3} />}
            </div>
            <span style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>
              약관 전체 동의하기
            </span>
          </div>

          {/* Sub items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
            <div 
              onClick={() => setAgreeService(!agreeService)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Check size={14} color={agreeService ? '#FE6507' : textSecondary} />
                <span style={{ fontSize: '12px', color: textPrimary }}>
                  [필수] 서비스 이용약관 동의
                </span>
              </div>
              <ChevronRight size={14} color={textSecondary} />
            </div>

            <div 
              onClick={() => setAgreePrivacy(!agreePrivacy)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Check size={14} color={agreePrivacy ? '#FE6507' : textSecondary} />
                <span style={{ fontSize: '12px', color: textPrimary }}>
                  [필수] 개인정보 수집 및 이용 동의
                </span>
              </div>
              <ChevronRight size={14} color={textSecondary} />
            </div>

            <div 
              onClick={() => setAgreeLocation(!agreeLocation)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Check size={14} color={agreeLocation ? '#FE6507' : textSecondary} />
                <span style={{ fontSize: '12px', color: textPrimary }}>
                  [필수] 위치기반 서비스 이용 동의
                </span>
              </div>
              <ChevronRight size={14} color={textSecondary} />
            </div>

            <div 
              onClick={() => setAgreeMarketing(!agreeMarketing)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Check size={14} color={agreeMarketing ? '#FE6507' : textSecondary} />
                <span style={{ fontSize: '12px', color: textSecondary }}>
                  [선택] 혜택 및 리워드 알림
                </span>
              </div>
              <ChevronRight size={14} color={textSecondary} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

