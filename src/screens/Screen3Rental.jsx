import React, { useState } from 'react';
import { CreditCard, Wallet, ShieldCheck, CheckCircle2, ArrowRight, ArrowLeft, Zap, Smartphone, Check } from 'lucide-react';
import { ScooterIllustration } from '../components/ScooterIllustration';
import { SegmentedBattery } from '../components/SegmentedBattery';
import { sound } from '../utils/soundEffects';

export const Screen3Rental = ({ scooter, onBack, onStartRide }) => {
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'simple'
  const [agreeHelmet, setAgreeHelmet] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [unlockStep, setUnlockStep] = useState(1);

  const handleStartUnlock = () => {
    setIsUnlocking(true);
    sound.init();

    // Step 1: Connecting
    setTimeout(() => {
      setUnlockStep(2);
      sound.playScanBlip();
    }, 900);

    // Step 2: Unlocking sound and chime
    setTimeout(() => {
      setUnlockStep(3);
      sound.playUnlock();
    }, 1900);

    // Step 3: Proceed to Ride screen
    setTimeout(() => {
      onStartRide();
    }, 2800);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100%',
      backgroundColor: '#fefef8',
      padding: '16px 20px 28px 20px',
      justifyContent: 'space-between',
      position: 'relative'
    }}>
      <div>
        {/* Top Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <button
            onClick={onBack}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: '#F6F6F4',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <ArrowLeft size={18} color="#090808" />
          </button>
          <span style={{ fontSize: '15px', fontWeight: '700', color: '#090808' }}>
            대여 및 결제 확인
          </span>
          <div style={{ width: '36px' }} />
        </div>

        {/* Selected Vehicle Card */}
        <div style={{
          backgroundColor: '#F6F6F4',
          borderRadius: '20px',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px'
        }}>
          <div>
            <span style={{ fontSize: '11px', color: '#8E8E93', fontWeight: '600', textTransform: 'uppercase' }}>
              SELECTED VEHICLE
            </span>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#090808', margin: '2px 0 6px 0' }}>
              {scooter?.name || '킥보드 #A302'}
            </h3>
            <SegmentedBattery percentage={scooter?.battery || 78} size="sm" />
          </div>
          <div style={{ width: '70px', height: '56px' }}>
            <ScooterIllustration />
          </div>
        </div>

        {/* Section: Payment Method - Styled exactly like Figma "03 / INTERACTIVE COMPONENTS" */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '12px', fontWeight: '700', color: '#8E8E93', letterSpacing: '0.5px', display: 'block', marginBottom: '10px' }}>
            결제 수단 선택
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {/* Card Payment (Active Orange State matching Figma) */}
            <div
              onClick={() => setPaymentMethod('card')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                borderRadius: '16px',
                border: paymentMethod === 'card' ? '2px solid #FE6807' : '1px solid #E5E5EA',
                backgroundColor: paymentMethod === 'card' ? '#FFF6F0' : '#FFFFFF',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: paymentMethod === 'card' ? '#FE6807' : '#F2F2F7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: paymentMethod === 'card' ? '#FFFFFF' : '#090808'
                }}>
                  <CreditCard size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#090808' }}>
                    카드 결제 (신한 4281-****)
                  </div>
                  <div style={{ fontSize: '11px', color: '#8E8E93' }}>
                    기본 결제 카드 등록됨
                  </div>
                </div>
              </div>
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: paymentMethod === 'card' ? '#FE6807' : 'transparent',
                border: paymentMethod === 'card' ? 'none' : '1.5px solid #C7C7CC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                {paymentMethod === 'card' && <Check size={12} strokeWidth={3} />}
              </div>
            </div>

            {/* Simple Payment Option */}
            <div
              onClick={() => setPaymentMethod('simple')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                borderRadius: '16px',
                border: paymentMethod === 'simple' ? '2px solid #FE6807' : '1px solid #E5E5EA',
                backgroundColor: paymentMethod === 'simple' ? '#FFF6F0' : '#FFFFFF',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: paymentMethod === 'simple' ? '#FE6807' : '#F2F2F7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: paymentMethod === 'simple' ? '#FFFFFF' : '#090808'
                }}>
                  <Wallet size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#090808' }}>
                    간편 결제 (Apple Pay / 카카오페이)
                  </div>
                  <div style={{ fontSize: '11px', color: '#8E8E93' }}>
                    터치 한 번으로 빠른 결제
                  </div>
                </div>
              </div>
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: paymentMethod === 'simple' ? '#FE6807' : 'transparent',
                border: paymentMethod === 'simple' ? 'none' : '1.5px solid #C7C7CC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                {paymentMethod === 'simple' && <Check size={12} strokeWidth={3} />}
              </div>
            </div>
          </div>
        </div>

        {/* Section: Safety Check & Toggles matching Figma */}
        <div style={{
          backgroundColor: '#FBFBFA',
          border: '1px solid #E5E5EA',
          borderRadius: '18px',
          padding: '16px',
          marginBottom: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={18} color="#FE6807" />
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#090808' }}>
                  안전 헬멧 착용 확인
                </div>
                <div style={{ fontSize: '11px', color: '#8E8E93' }}>
                  도로교통법 안전 수칙 및 헬멧 착용 준수
                </div>
              </div>
            </div>

            {/* Figma Toggle Switch */}
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={agreeHelmet} 
                onChange={(e) => setAgreeHelmet(e.target.checked)} 
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div style={{ height: '1px', backgroundColor: '#E5E5EA' }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={18} color="#FE6807" />
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#090808' }}>
                  자동 결제 및 AI 주차 동의
                </div>
                <div style={{ fontSize: '11px', color: '#8E8E93' }}>
                  반납 시 AI 사진 분석 후 자동 정산
                </div>
              </div>
            </div>

            {/* Figma Toggle Switch */}
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={agreeTerms} 
                onChange={(e) => setAgreeTerms(e.target.checked)} 
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        {/* Fare Summary Breakdown */}
        <div style={{
          padding: '0 4px',
          marginBottom: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          fontSize: '12px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8E8E93' }}>
            <span>잠금 해제 요금</span>
            <span style={{ color: '#34C759', fontWeight: '600' }}>무료 (신규 회원 프로모션)</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8E8E93' }}>
            <span>주행 요금</span>
            <span style={{ color: '#090808', fontWeight: '600' }}>150원 / 1분</span>
          </div>
        </div>
      </div>

      {/* Primary Action Button */}
      <div>
        <button
          onClick={handleStartUnlock}
          disabled={!agreeHelmet || !agreeTerms}
          className="btn-primary-orange"
          style={{
            opacity: agreeHelmet && agreeTerms ? 1 : 0.5,
            cursor: agreeHelmet && agreeTerms ? 'pointer' : 'not-allowed'
          }}
        >
          <span>잠금 해제 및 대여 시작</span>
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Simulated Unlocking Overlay Modal */}
      {isUnlocking && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(9, 8, 8, 0.88)',
          backdropFilter: 'blur(8px)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          color: '#FFFFFF'
        }}>
          <div style={{
            position: 'relative',
            width: '120px',
            height: '120px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px'
          }}>
            {/* Pulsing ring */}
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              border: '3px solid #FE6807',
              animation: 'radarPulse 1.8s infinite'
            }} />
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: '#FE6807',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(254, 104, 7, 0.7)'
            }}>
              <Zap size={36} color="#FFFFFF" />
            </div>
          </div>

          <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>
            {unlockStep === 1 && '블루투스 페어링 중...'}
            {unlockStep === 2 && '스마트 락 해제 신호 전송...'}
            {unlockStep === 3 && '잠금 해제 완료! 주행 시작'}
          </h3>

          <p style={{ fontSize: '13px', color: '#AEAEB2', textAlign: 'center', maxWidth: '240px' }}>
            {unlockStep < 3 ? '기기 근처에서 잠시만 기다려주세요.' : '출발 준비가 완료되었습니다. 안전 운전하세요!'}
          </p>
        </div>
      )}
    </div>
  );
};

