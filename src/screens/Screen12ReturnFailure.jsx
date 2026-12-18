import React, { useState } from 'react';
import { AlertTriangle, RefreshCw, BookOpen, CheckCircle, X, ShieldAlert, ArrowRight, Camera } from 'lucide-react';
import { sound } from '../utils/soundEffects';
import { ScreenSafetyGuide } from './ScreenSafetyGuide';

export const Screen12ReturnFailure = ({ 
  onRetake, 
  onResolve, 
  isDarkMode = false 
}) => {
  const [showGuideModal, setShowGuideModal] = useState(false);

  const handleRetake = () => {
    sound.init();
    sound.playScanBlip();
    onRetake();
  };

  if (showGuideModal) {
    return (
      <ScreenSafetyGuide 
        onBack={() => setShowGuideModal(false)}
        onRetryReturn={() => {
          setShowGuideModal(false);
          handleRetake();
        }}
        isDarkMode={isDarkMode}
      />
    );
  }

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
        {/* Warning Icon & Title Header with light fade-in motion */}
        <div className="motion-fade-in" style={{ textAlign: 'center', marginTop: '10px', marginBottom: '24px' }}>
          <div style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 59, 48, 0.12)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            border: '2px solid rgba(255, 59, 48, 0.3)',
            animation: 'radarPulse 2s infinite'
          }}>
            <AlertTriangle size={36} color="#FF3B30" strokeWidth={2.5} />
          </div>

          <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#FF3B30', letterSpacing: '-0.3px' }}>
            반납할 수 없어요.
          </h2>

          {/* Friendly AI-generated explanatory message */}
          <p style={{
            fontSize: '14px',
            color: textPrimary,
            fontWeight: '600',
            lineHeight: '1.5',
            marginTop: '8px',
            padding: '0 10px'
          }}>
            킥보드가 한쪽으로 기울어져 있어요.<br />
            평평한 곳에 킥보드를 바로 세운 뒤 다시 확인해 주세요.
          </p>
        </div>

        {/* AI Diagnostics Breakdown Card */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '20px',
          padding: '18px',
          border: 'none',
          marginBottom: '20px'
        }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: '#FF3B30', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldAlert size={14} />
            <span>AI 비전 센서 & 카메라 정밀 진단 결과</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {/* Issue 1: Tilt Sensor */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              backgroundColor: isDarkMode ? '#242426' : '#fefef8',
              borderRadius: '12px',
              border: 'none'
            }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: textPrimary }}>
                자이로 센서 거치 각도
              </span>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#FF3B30' }}>
                18° 기울어짐 (기준: 80°~90°)
              </span>
            </div>

            {/* Issue 2: Walkway */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              backgroundColor: isDarkMode ? '#242426' : '#fefef8',
              borderRadius: '12px',
              border: 'none'
            }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: textPrimary }}>
                보행로 침범 여부
              </span>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#FE6507' }}>
                통행 유효 폭 협소 (0.8m)
              </span>
            </div>

            {/* Issue 3: Camera AI Recognition */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              backgroundColor: isDarkMode ? '#242426' : '#fefef8',
              borderRadius: '12px',
              border: 'none'
            }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: textPrimary, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Camera size={14} color="#FF3B30" />
                <span>AI 카메라 촬영 판독</span>
              </span>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#FF3B30' }}>
                점자블록 침범 인식
              </span>
            </div>
          </div>
        </div>

        {/* Friendly Action Tip */}
        <div style={{
          backgroundColor: isDarkMode ? '#242426' : '#F6F6F4',
          borderRadius: '16px',
          padding: '14px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span style={{ fontSize: '20px' }}>💡</span>
          <span style={{ fontSize: '12px', color: textSecondary, lineHeight: '1.4' }}>
            킥보드 거치대(킥스탠드)를 끝까지 펴서 평평한 지면에 단단히 세워주시면 즉시 통과됩니다.
          </span>
        </div>
      </div>

      {/* Dual Bottom Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* 다시 확인하기 Button (Orange) */}
        <button
          onClick={handleRetake}
          className="btn-primary-orange"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
            gap: '8px'
          }}
        >
          <RefreshCw size={17} />
          <span>다시 확인하기</span>
        </button>

        {/* 주차 가이드 보기 Button (White/Secondary) */}
        <button
          onClick={() => {
            sound.init();
            setShowGuideModal(true);
          }}
          className="btn-secondary-white"
          style={{
            padding: '14px',
            borderRadius: '28px',
            fontSize: '14px',
            fontWeight: '600',
            backgroundColor: cardBg,
            color: textPrimary,
            border: 'none',
            gap: '6px'
          }}
        >
          <BookOpen size={16} />
          <span>올바른 주차 가이드 보기</span>
        </button>
      </div>

      {/* Parking Guide Modal */}
      {showGuideModal && (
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
          justifyContent: 'flex-end',
        }}>
          <div style={{
            backgroundColor: cardBg,
            borderTopLeftRadius: '28px',
            borderTopRightRadius: '28px',
            padding: '24px 20px 32px 20px',
            borderTop: 'none',
            boxShadow: '0 -10px 40px rgba(0,0,0,0.3)',
            animation: 'slideDownFade 0.25s ease'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '17px', fontWeight: '800', color: textPrimary }}>
                DUGO 올바른 주차 가이드
              </h3>
              <button 
                onClick={() => setShowGuideModal(false)}
                style={{ background: 'none', border: 'none', color: textSecondary, cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: '#34C759', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '800', flexShrink: 0 }}>✓</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>추천 P존 거치 구역 이용</div>
                  <div style={{ fontSize: '11px', color: textSecondary }}>캠퍼스 내 녹색 P존에 주차 시 150P 리워드가 즉시 지급됩니다.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: '#34C759', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '800', flexShrink: 0 }}>✓</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>평평한 바닥에 똑바로 세우기</div>
                  <div style={{ fontSize: '11px', color: textSecondary }}>킥스탠드를 완전히 내려 80° 이상 각도로 안정적으로 세워주세요.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: '#FF3B30', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '800', flexShrink: 0 }}>✕</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>점자블록 및 횡단보도 금지</div>
                  <div style={{ fontSize: '11px', color: textSecondary }}>시각장애인 점자블록 및 건물 출입문 앞은 반납이 불가합니다.</div>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setShowGuideModal(false);
                handleRetake();
              }}
              className="btn-primary-orange"
              style={{ width: '100%', padding: '14px', borderRadius: '24px' }}
            >
              이해했어요 (다시 반납하기)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

