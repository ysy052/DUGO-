import React, { useState } from 'react';
import { ArrowLeft, User, Phone, Check, ShieldCheck, CreditCard, ChevronRight, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen17PersonalInfo = ({ 
  user = { name: '이서민', phone: '010-0000-0000', email: 'seomin@kakao.com' },
  onBack, 
  onManagePayment,
  onUpdateUser,
  isDarkMode = false,
  showToast
}) => {
  const [phone, setPhone] = useState(user.phone);
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const gender = user.gender || 'female';
  
  const pickGender = (g, label) => { 
    sound.init(); 
    if (onUpdateUser) onUpdateUser({ gender: g }); 
    showToast?.(`라이더 캐릭터가 '${label}'(으)로 변경되었습니다.`);
  };

  const handlePhoneToggle = () => {
    sound.init();
    if (isEditingPhone) {
      showToast?.(`휴대폰 번호가 ${phone}(으)로 저장되었습니다.`);
      if (onUpdateUser) onUpdateUser({ phone });
    }
    setIsEditingPhone(!isEditingPhone);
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
            개인정보 및 계정 관리
          </span>
          <div style={{ width: '36px' }} />
        </div>

        {/* Basic Info Section */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '20px',
          padding: '18px',
          border: 'none',
          marginBottom: '16px'
        }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: '#FE6507', marginBottom: '14px', letterSpacing: '0.4px' }}>
            기본 회원 정보
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Name */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: textSecondary }}>이름</span>
              <span style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>{user.name}</span>
            </div>

            {/* Gender */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '13px', color: textSecondary }}>성별</div>
                <div style={{ fontSize: '10px', color: textSecondary, marginTop: '2px', opacity: 0.8 }}>주행 화면 라이더 캐릭터에 반영돼요</div>
              </div>
              <div style={{ display: 'flex', padding: '3px', borderRadius: '12px', backgroundColor: isDarkMode ? '#2C2C2E' : '#EDEDF0', gap: '2px' }}>
                {[['female', '여자'], ['male', '남자']].map(([key, label]) => (
                  <button key={key} onClick={() => pickGender(key, label)} style={{
                    padding: '6px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                    fontSize: '12px', fontWeight: '800',
                    backgroundColor: gender === key ? '#FE6507' : 'transparent',
                    color: gender === key ? '#FFFFFF' : textSecondary,
                    transition: 'all 0.2s ease'
                  }}>{label}</button>
                ))}
              </div>
            </div>

            {/* Phone */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: textSecondary }}>휴대폰 번호</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {isEditingPhone ? (
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      width: '120px',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      border: '1px solid #FE6507',
                      backgroundColor: isDarkMode ? '#2C2C2E' : '#FFFFFF',
                      fontSize: '13px',
                      fontWeight: '600',
                      color: textPrimary,
                      outline: 'none'
                    }}
                  />
                ) : (
                  <span style={{ fontSize: '14px', fontWeight: '600', color: textPrimary }}>{phone}</span>
                )}
                <button
                  onClick={handlePhoneToggle}
                  style={{
                    padding: '3px 10px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: isEditingPhone ? '#FE6507' : (isDarkMode ? '#2C2C2E' : '#EDEDF0'),
                    fontSize: '11px',
                    fontWeight: '700',
                    color: isEditingPhone ? '#FFFFFF' : textSecondary,
                    cursor: 'pointer'
                  }}
                >
                  {isEditingPhone ? '저장' : '변경'}
                </button>
              </div>
            </div>

            {/* License verification */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: textSecondary }}>운전면허 인증</span>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                backgroundColor: 'rgba(52, 199, 89, 0.15)',
                color: '#34C759',
                padding: '2px 8px',
                borderRadius: '8px'
              }}>
                제2종 보통 인증완료
              </span>
            </div>
          </div>
        </div>

        {/* Linked Social Logins Section */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '20px',
          padding: '18px',
          border: 'none',
          marginBottom: '16px'
        }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: textSecondary, marginBottom: '14px', letterSpacing: '0.4px' }}>
            연동된 간편 로그인 정보
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Kakao */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: '#FEE500',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#191919">
                    <path d="M12 3C6.477 3 2 6.477 2 10.767c0 2.766 1.862 5.187 4.675 6.495l-1.188 4.364c-.105.385.334.686.666.452l5.228-3.48c.204.018.411.036.619.036 5.523 0 10-3.477 10-7.767C22 6.477 17.523 3 12 3z"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>카카오톡</div>
                  <div style={{ fontSize: '11px', color: textSecondary }}>{user.email || 'minji@kakao.com'}</div>
                </div>
              </div>
              <span style={{ fontSize: '12px', color: '#34C759', fontWeight: '700' }}>연동 완료</span>
            </div>

            {/* Apple */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: isDarkMode ? '#FFFFFF' : '#000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isDarkMode ? '#000000' : '#FFFFFF'
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.64 1.35-.57.65-1.07 1.72-.94 2.74 1.01.08 2.04-.49 2.66-1.24z"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>Apple ID</div>
                  <div style={{ fontSize: '11px', color: textSecondary }}>계정 연동하기</div>
                </div>
              </div>
              <button
                onClick={() => {
                  sound.init();
                  showToast?.('Apple ID가 성공적으로 연동되었습니다.');
                }}
                style={{
                  padding: '5px 12px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: '#007AFF',
                  fontSize: '11px',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  fontWeight: '700'
                }}
              >
                연동
              </button>
            </div>
          </div>
        </div>

        {/* Payment Methods Management Entry */}
        <div 
          onClick={onManagePayment}
          style={{
            backgroundColor: cardBg,
            borderRadius: '20px',
            padding: '16px 18px',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px',
            cursor: 'pointer'
          }}
          className="hover:scale-[1.01] active:scale-[0.99]"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
              <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>결제수단 관리 / 카드 설정</div>
              <div style={{ fontSize: '11px', color: textSecondary }}>신한카드 (4521) 외 1개 등록됨</div>
            </div>
          </div>
          <ChevronRight size={16} color={textSecondary} />
        </div>

        {/* Account Deletion / Terms */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '10px' }}>
          <button
            onClick={() => showToast?.('개인정보 처리방침 최신 버전이 적용 중입니다.')}
            style={{ background: 'none', border: 'none', color: textSecondary, fontSize: '11px', textDecoration: 'underline', cursor: 'pointer' }}
          >
            개인정보 처리방침
          </button>
          <span style={{ color: textSecondary, fontSize: '11px' }}>·</span>
          <button
            onClick={() => {
              if (confirm('정말로 회원 탈퇴를 진행하시겠습니까? 잔여 포인트(2,450P)가 모두 소멸됩니다.')) {
                showToast?.('회원 탈퇴 요청이 접수되었습니다.');
              }
            }}
            style={{ background: 'none', border: 'none', color: '#FF3B30', fontSize: '11px', textDecoration: 'underline', cursor: 'pointer' }}
          >
            회원 탈퇴 신청
          </button>
        </div>
      </div>
    </div>
  );
};
