import React from 'react';
import { AlertTriangle, ArrowRight, Camera, XCircle, CheckCircle, Info, RefreshCw } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen6ParkingFailed = ({ onRetake, onResolve }) => {
  const handleRetakeClick = () => {
    sound.init();
    sound.playScanBlip();
    onRetake();
  };

  const handleResolveClick = () => {
    sound.init();
    sound.playSuccess();
    onResolve();
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100%',
      backgroundColor: '#fefef8',
      padding: '20px 20px 28px 20px',
      justifyContent: 'space-between',
      position: 'relative'
    }}>
      <div>
        {/* Warning Badge & Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: '#FFF2F2',
          border: '1px solid #FFD8D8',
          padding: '8px 12px',
          borderRadius: '16px',
          width: 'fit-content',
          marginBottom: '16px'
        }}>
          <AlertTriangle size={16} color="#FF3B30" />
          <span style={{ fontSize: '12px', fontWeight: '700', color: '#FF3B30' }}>
            AI 주차 부적합 감지
          </span>
        </div>

        <h1 style={{
          fontSize: '24px',
          fontWeight: '800',
          color: '#090808',
          letterSpacing: '-0.5px',
          lineHeight: 1.3,
          marginBottom: '8px'
        }}>
          주차 위치를<br />다시 확인해주세요
        </h1>

        <p style={{ fontSize: '13px', color: '#8E8E93', lineHeight: 1.5, marginBottom: '20px' }}>
          모두가 안전한 캠퍼스 보행로 조성을 위해 주차 가이드라인을 확인해 주세요.
        </p>

        {/* Detailed AI Detection Failure Reasons */}
        <div style={{
          backgroundColor: '#F6F6F4',
          borderRadius: '20px',
          padding: '16px',
          marginBottom: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              backgroundColor: '#FFE5E5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginTop: '1px'
            }}>
              <XCircle size={15} color="#FF3B30" />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#090808' }}>
                보행 통로 유효 폭 부족 (1.1m 감지)
              </div>
              <div style={{ fontSize: '11px', color: '#636366', marginTop: '2px' }}>
                최소 1.5m 이상의 안전 통행 폭이 확보되어야 합니다.
              </div>
            </div>
          </div>

          <div style={{ height: '1px', backgroundColor: '#E5E5EA' }} />

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              backgroundColor: '#FFE5E5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginTop: '1px'
            }}>
              <XCircle size={15} color="#FF3B30" />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#090808' }}>
                점자블록 유도로 인근 방치
              </div>
              <div style={{ fontSize: '11px', color: '#636366', marginTop: '2px' }}>
                시각장애인 안전을 위해 노란 점자블록 위 또는 50cm 이내 주차는 제한됩니다.
              </div>
            </div>
          </div>
        </div>

        {/* Visual Guide: Bad vs Good Parking Illustrated */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: '#8E8E93', marginBottom: '8px', letterSpacing: '0.5px' }}>
            올바른 반납 가이드
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {/* Incorrect */}
            <div style={{
              backgroundColor: '#fefef8',
              border: '1.5px solid #FFD8D8',
              borderRadius: '16px',
              padding: '12px',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '11px',
                fontWeight: '700',
                color: '#FF3B30',
                marginBottom: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}>
                <XCircle size={12} />
                <span>잘못된 주차</span>
              </div>
              {/* Graphic snippet */}
              <div style={{
                height: '60px',
                backgroundColor: '#FFF5F5',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                position: 'relative'
              }}>
                <span>🚶‍♂️</span>
                <span style={{ transform: 'rotate(25deg)', fontSize: '24px' }}>🛴</span>
                <div style={{
                  position: 'absolute',
                  bottom: '4px',
                  fontSize: '9px',
                  color: '#FF3B30',
                  fontWeight: '600'
                }}>
                  통행 방해
                </div>
              </div>
              <p style={{ fontSize: '10px', color: '#8E8E93', marginTop: '6px' }}>
                보도 중앙 또는 출입구 앞
              </p>
            </div>

            {/* Correct */}
            <div style={{
              backgroundColor: '#fefef8',
              border: '1.5px solid #D5F2DE',
              borderRadius: '16px',
              padding: '12px',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '11px',
                fontWeight: '700',
                color: '#34C759',
                marginBottom: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}>
                <CheckCircle size={12} />
                <span>올바른 주차</span>
              </div>
              {/* Graphic snippet */}
              <div style={{
                height: '60px',
                backgroundColor: '#F0FBF3',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                position: 'relative'
              }}>
                <span style={{ fontSize: '22px' }}>🛴</span>
                <div style={{
                  border: '1px dashed #34C759',
                  borderRadius: '4px',
                  padding: '2px 4px',
                  fontSize: '9px',
                  color: '#34C759',
                  fontWeight: '700',
                  marginLeft: '6px'
                }}>
                  [P존 거치]
                </div>
              </div>
              <p style={{ fontSize: '10px', color: '#8E8E93', marginTop: '6px' }}>
                지정 P존 또는 거치대 라인
              </p>
            </div>
          </div>
        </div>

        {/* Actionable tip banner */}
        <div style={{
          backgroundColor: '#FFF0E6',
          borderRadius: '14px',
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          color: '#FE6807',
          fontWeight: '600'
        }}>
          <Info size={16} flexShrink={0} />
          <span>기기를 오른쪽 P존 거치대로 1m 이동 후 다시 촬영해주세요.</span>
        </div>
      </div>

      {/* Buttons matching Figma "03 / INTERACTIVE COMPONENTS" */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Orange Button: 위치 수정 완료 -> triggers success */}
        <button
          onClick={handleResolveClick}
          className="btn-primary-orange"
        >
          <span>위치 이동 완료 (재분석 및 승인)</span>
          <ArrowRight size={18} />
        </button>

        {/* White Border Button: 다시 촬영하기 (matching Figma "다시 확인 →") */}
        <button
          onClick={handleRetakeClick}
          className="btn-secondary-white"
        >
          <Camera size={16} />
          <span>다시 촬영하기</span>
        </button>
      </div>
    </div>
  );
};

