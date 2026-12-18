import React, { useState, useEffect } from 'react';
import { ScooterIllustration } from '../components/ScooterIllustration';
import { Camera, Scan, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, Eye } from 'lucide-react';
import { sound } from '../utils/soundEffects';

/* =========================================================================
 * [DEMO SIMULATION NOTICE]
 * 본 컴포넌트는 학교 전시 및 시연 목적의 AI 주차 상태 분석 시뮬레이션입니다.
 * 실제 온디바이스 컴퓨터 비전 모델 추론이 아닌 목업 데이터와 인터랙티브 애니메이션으로
 * 사용자 경험(UX) 및 AI 비전 피드백 프로세스를 정밀하게 시연합니다.
 * ========================================================================= */

export const Screen5AIParking = ({ 
  onAnalysisComplete, 
  forceFailMode = false, 
  onToggleDemoMode 
}) => {
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('카메라 뷰파인더 정렬 중...');
  const [stepIndex, setStepIndex] = useState(1);
  const [isScanning, setIsScanning] = useState(true);

  // Simulation timeline sequence
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      setProgress(Math.min(100, current));

      if (current === 20) {
        setStatusMessage('기기 실루엣 및 거치 각도(82°) 스캔 중...');
        setStepIndex(1);
        sound.playScanBlip();
      } else if (current === 50) {
        setStatusMessage('보행자 통행 유효 폭 및 점자블록 침범 여부 감지 중...');
        setStepIndex(2);
        sound.playScanBlip();
      } else if (current === 80) {
        setStatusMessage('캠퍼스 전용 P존 경계선 정합성 분석 중...');
        setStepIndex(3);
        sound.playScanBlip();
      } else if (current >= 100) {
        clearInterval(interval);
        setIsScanning(false);
        setStatusMessage('AI 분석 완료! 결과 생성 중...');
        
        // Wait 700ms before navigating to result screen
        setTimeout(() => {
          if (forceFailMode) {
            sound.playWarning();
            onAnalysisComplete(false); // Fail -> Screen 6
          } else {
            sound.playSuccess();
            onAnalysisComplete(true); // Success -> Screen 7
          }
        }, 800);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [forceFailMode]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100%',
      backgroundColor: '#090808',
      color: '#FFFFFF',
      padding: '16px 20px 24px 20px',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Top Header & Simulation Notice Badge */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#FE6807',
              animation: 'radarPulse 1.5s infinite'
            }} />
            <span style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '1px', color: '#FE6807' }}>
              AI PARKING VISION
            </span>
          </div>

          {/* Exhibition Simulation Notice Pill */}
          <div style={{
            fontSize: '10px',
            fontWeight: '600',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: '3px 8px',
            borderRadius: '10px',
            color: '#D1D1D6'
          }}>
            시연 시뮬레이션
          </div>
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-0.3px', marginBottom: '4px' }}>
          AI 주차 상태 분석
        </h2>
        <p style={{ fontSize: '12px', color: '#AEAEB2' }}>
          지정 거치 구역 준수 및 보행자 안전 통로를 실시간 검증합니다.
        </p>
      </div>

      {/* Main Viewfinder Simulation with Laser Scan Line & Bounding Boxes */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '350px',
        backgroundColor: '#161618',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '14px 0'
      }}>
        {/* Camera Viewfinder 4 Corner Brackets */}
        <div style={{ position: 'absolute', top: '16px', left: '16px', width: '20px', height: '20px', borderTop: '2px solid #FE6807', borderLeft: '2px solid #FE6807' }} />
        <div style={{ position: 'absolute', top: '16px', right: '16px', width: '20px', height: '20px', borderTop: '2px solid #FE6807', borderRight: '2px solid #FE6807' }} />
        <div style={{ position: 'absolute', bottom: '16px', left: '16px', width: '20px', height: '20px', borderBottom: '2px solid #FE6807', borderLeft: '2px solid #FE6807' }} />
        <div style={{ position: 'absolute', bottom: '16px', right: '16px', width: '20px', height: '20px', borderBottom: '2px solid #FE6807', borderRight: '2px solid #FE6807' }} />

        {/* Viewfinder Center Crosshair */}
        <div style={{ position: 'absolute', width: '12px', height: '2px', backgroundColor: 'rgba(255,255,255,0.3)' }} />
        <div style={{ position: 'absolute', height: '12px', width: '2px', backgroundColor: 'rgba(255,255,255,0.3)' }} />

        {/* Camera Grid lines */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '33.3% 33.3%',
          pointerEvents: 'none'
        }} />

        {/* Scooter Subject Silhouette */}
        <div style={{
          width: '210px',
          opacity: 0.9,
          filter: forceFailMode ? 'drop-shadow(0 0 16px rgba(255, 59, 48, 0.4))' : 'drop-shadow(0 0 16px rgba(254, 104, 7, 0.3))'
        }}>
          <ScooterIllustration />
        </div>

        {/* Orange Laser Scan Line (moves up and down smoothly) */}
        {isScanning && (
          <>
            <div className="ai-scan-line" />
            <div className="ai-scan-glow" />
          </>
        )}

        {/* AI Real-time Detection Bounding Boxes */}
        {progress > 25 && (
          <div style={{
            position: 'absolute',
            top: '28%',
            left: '20%',
            width: '60%',
            height: '52%',
            border: `1.5px dashed ${forceFailMode ? '#FF3B30' : '#FE6807'}`,
            borderRadius: '12px',
            backgroundColor: forceFailMode ? 'rgba(255, 59, 48, 0.08)' : 'rgba(254, 104, 7, 0.08)',
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '6px'
          }}>
            <span style={{
              alignSelf: 'flex-start',
              backgroundColor: forceFailMode ? '#FF3B30' : '#FE6807',
              color: '#FFFFFF',
              fontSize: '10px',
              fontWeight: '700',
              padding: '2px 6px',
              borderRadius: '4px'
            }}>
              {forceFailMode ? '⚠️ 기울기 이상 (24°)' : '✓ 킥보드 인식 (99.2%)'}
            </span>

            <span style={{
              alignSelf: 'flex-end',
              backgroundColor: 'rgba(9, 8, 8, 0.75)',
              color: '#FFFFFF',
              fontSize: '9px',
              fontWeight: '600',
              padding: '2px 5px',
              borderRadius: '4px',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              {forceFailMode ? '보행로 침범 의심' : 'P존 라인 일치'}
            </span>
          </div>
        )}

        {/* Live FPS / Model Metadata overlay */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '16px',
          fontSize: '9px',
          fontFamily: 'monospace',
          color: '#8E8E93',
          lineHeight: 1.4
        }}>
          MODEL: VisionNet-Mobility-v4<br />
          CONFIDENCE: {(88 + (progress * 0.11)).toFixed(1)}% | 60 FPS
        </div>
      </div>

      {/* Progress Bar & Status Text matching Figma requirements */}
      <div style={{
        backgroundColor: '#1C1C1E',
        borderRadius: '20px',
        padding: '16px',
        marginBottom: '14px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Scan size={15} color="#FE6807" />
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#FFFFFF' }}>
              실시간 분석 진행률
            </span>
          </div>
          <span style={{ fontSize: '14px', fontWeight: '800', color: '#FE6807', fontVariantNumeric: 'tabular-nums' }}>
            {progress}%
          </span>
        </div>

        {/* Smooth Animated Progress Bar */}
        <div style={{
          width: '100%',
          height: '8px',
          backgroundColor: '#2C2C2E',
          borderRadius: '4px',
          overflow: 'hidden',
          marginBottom: '10px'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            backgroundColor: forceFailMode ? '#FF3B30' : '#FE6807',
            borderRadius: '4px',
            transition: 'width 0.1s linear',
            boxShadow: `0 0 10px ${forceFailMode ? '#FF3B30' : '#FE6807'}`
          }} />
        </div>

        {/* Dynamic status feedback message */}
        <div style={{
          fontSize: '12px',
          color: '#D1D1D6',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <span style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#FE6807'
          }} />
          <span>{statusMessage}</span>
        </div>
      </div>

      {/* Presentation Switcher: Test both Success and Failure screens for exhibition */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#161618',
        borderRadius: '16px',
        padding: '10px 14px',
        border: '1px solid #2C2C2E'
      }}>
        <div style={{ fontSize: '11px', color: '#AEAEB2' }}>
          <strong>시연 시나리오 선택:</strong> {forceFailMode ? '❌ 반납 실패 케이스' : '✅ 반납 성공 케이스'}
        </div>

        <button
          onClick={onToggleDemoMode}
          style={{
            fontSize: '11px',
            fontWeight: '600',
            backgroundColor: forceFailMode ? '#FF3B30' : '#2C2C2E',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '12px',
            padding: '5px 10px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <RefreshCw size={11} />
          <span>{forceFailMode ? '성공 모드로 전환' : '실패 모드로 테스트'}</span>
        </button>
      </div>
    </div>
  );
};

