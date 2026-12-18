import React, { useState } from 'react';
import { ArrowLeft, Cpu, Camera, Compass, CheckCircle2, AlertTriangle, Sliders, RefreshCw, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen18AIDemoLab = ({ onBack, isDarkMode = false }) => {
  const [selectedPreset, setSelectedPreset] = useState('pass'); // 'pass' | 'tilt' | 'walkway' | 'braille'
  const [tiltAngle, setTiltAngle] = useState(84); // 10 ~ 90

  const presets = [
    { id: 'pass', name: '정상 주차 (PASS)', tilt: 84, status: 'PASS', label: '주차 가능', desc: '평평한 바닥 거치 및 보행로 유효폭 1.8m 확보', color: '#34C759' },
    { id: 'tilt', name: '기울어짐 (FAIL)', tilt: 22, status: 'FAIL', label: '주차 불가', desc: '기기 전도 위험 각도 (22°) 감지됨', color: '#FF3B30' },
    { id: 'walkway', name: '보행로 침범 (FAIL)', tilt: 80, status: 'FAIL', label: '주차 불가', desc: '보행자 통행 유효 폭 협소 (0.7m 기준 미달)', color: '#FF3B30' },
    { id: 'braille', name: '점자블록 침범 (FAIL)', tilt: 85, status: 'FAIL', label: '주차 불가', desc: '시각장애인 노란색 점자블록 침범 감지', color: '#FF3B30' },
  ];

  const handleSelectPreset = (p) => {
    sound.init();
    sound.playScanBlip();
    setSelectedPreset(p.id);
    setTiltAngle(p.tilt);
  };

  const currentPreset = presets.find(p => p.id === selectedPreset);
  const isPass = selectedPreset === 'pass' && tiltAngle >= 75;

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
      padding: '20px 20px 32px 20px',
      overflowY: 'auto',
      transition: 'background-color 0.3s ease'
    }}>
      <div>
        {/* Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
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
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '15px', fontWeight: '800', color: textPrimary }}>
              AI 주차 분석 실험실
            </span>
            <div style={{ fontSize: '10px', color: '#FE6507', fontWeight: '700' }}>
              DEMO / TEST LAB
            </div>
          </div>
          <div style={{ width: '36px' }} />
        </div>

        {/* Viewfinder Test Camera Screen */}
        <div style={{
          position: 'relative',
          width: '100%',
          height: '210px',
          backgroundColor: '#090808',
          borderRadius: '24px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: isPass ? '2px solid #34C759' : '2px solid #FF3B30',
          boxShadow: isPass ? '0 12px 28px rgba(52, 199, 89, 0.25)' : '0 12px 28px rgba(255, 59, 48, 0.25)',
          marginBottom: '16px',
          transition: 'all 0.3s ease'
        }}>
          {/* Laser scan lines */}
          <div className="ai-scan-line" />

          {/* Real Parking Photo with dynamic tilt and zoomed scale to prevent edge cutoffs */}
          <div style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <img 
              src="./assets/ai-lab-parking.jpg" 
              alt="Parking Camera Feed" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(1.45) rotate(${90 - tiltAngle}deg)`,
                transformOrigin: '50% 70%',
                transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                filter: isPass ? 'brightness(1.02)' : 'brightness(0.9) contrast(1.1)'
              }}
              onError={(e) => {
                e.currentTarget.src = '/assets/ai-lab-parking.jpg';
              }}
            />
          </div>

          {/* HUD Target Overlay */}
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            backgroundColor: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(6px)',
            padding: '4px 8px',
            borderRadius: '8px',
            fontSize: '11px',
            fontFamily: 'monospace',
            color: '#FFFFFF'
          }}>
            ANGLE: <strong>{tiltAngle}°</strong> ({tiltAngle >= 75 ? '정상' : '위험'})
          </div>

          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            backgroundColor: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(6px)',
            padding: '4px 8px',
            borderRadius: '8px',
            fontSize: '11px',
            fontFamily: 'monospace',
            color: '#FE6507'
          }}>
            CONFIDENCE: 98.6%
          </div>

          {/* Result Badge */}
          <div style={{
            position: 'absolute',
            bottom: '12px',
            padding: '6px 14px',
            borderRadius: '20px',
            backgroundColor: isPass ? '#34C759' : '#FF3B30',
            color: '#FFFFFF',
            fontSize: '12px',
            fontWeight: '800',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            animation: 'slideDownFade 0.2s ease'
          }}>
            {isPass ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
            <span>{isPass ? '주차 가능 (PASS)' : '주차 불가능 (FAIL)'}</span>
          </div>
        </div>

        {/* Diagnosis Explanation Banner */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '16px',
          padding: '12px 16px',
          border: 'none',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <div style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: isPass ? '#34C759' : '#FF3B30',
            flexShrink: 0
          }} />
          <span style={{ fontSize: '12px', fontWeight: '600', color: textPrimary, lineHeight: '1.4' }}>
            {isPass ? '정상 거치 상태입니다. 반납 승인이 즉시 처리됩니다.' : currentPreset.desc}
          </span>
        </div>

        {/* Interactive Tilt Slider */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '18px',
          padding: '14px 16px',
          border: 'none',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: textPrimary, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Compass size={14} color="#FE6507" />
              <span>실시간 자이로 각도 조절 시뮬레이터</span>
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', color: isPass ? '#34C759' : '#FF3B30' }}>
              {tiltAngle}°
            </span>
          </div>

          <input
            type="range"
            min="15"
            max="90"
            value={tiltAngle}
            onChange={(e) => setTiltAngle(parseInt(e.target.value))}
            style={{
              width: '100%',
              accentColor: isPass ? '#34C759' : '#FF3B30',
              cursor: 'pointer'
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: textSecondary, marginTop: '4px' }}>
            <span>쓰러짐 (15°)</span>
            <span style={{ color: '#34C759', fontWeight: '700' }}>정상 거치 기준 (75° 이상)</span>
            <span>수직 (90°)</span>
          </div>
        </div>

        {/* Preset Selector Grid */}
        <div>
          <div style={{ fontSize: '12px', fontWeight: '700', color: textSecondary, marginBottom: '8px', letterSpacing: '0.4px' }}>
            테스트 시나리오 프리셋 선택
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {presets.map((p) => {
              const isSelected = selectedPreset === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectPreset(p)}
                  style={{
                    padding: '12px 10px',
                    borderRadius: '14px',
                    backgroundColor: isSelected 
                      ? (p.status === 'PASS' ? 'rgba(52, 199, 89, 0.15)' : 'rgba(255, 59, 48, 0.15)') 
                      : cardBg,
                    border: isSelected 
                      ? `2px solid ${p.color}` 
                      : 'none',
                    color: textPrimary,
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: p.color }} />
                    <span style={{ color: p.color }}>{p.status}</span>
                  </div>
                  <div>{p.name.split(' ')[0]}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lab Notice */}
      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <p style={{ fontSize: '11px', color: textSecondary }}>
          연구 및 학술 시연 전용 모듈입니다. 메인 앱 플로우와 분리되어 독립 실행됩니다.
        </p>
      </div>
    </div>
  );
};

