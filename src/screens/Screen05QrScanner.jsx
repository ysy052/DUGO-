import React, { useState, useEffect } from 'react';
import { ArrowLeft, Flashlight, QrCode, CheckCircle2, Sparkles, X } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen05QrScanner = ({ scooter, onBack, onScanSuccess, isDarkMode = false }) => {
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [isScanning, setIsScanning] = useState(true);
  const [scanned, setScanned] = useState(false);
  const [showManualInput, setShowManualInput] = useState(false);
  const [manualCode, setManualCode] = useState(scooter?.id || 'A302');

  const triggerScanSuccess = () => {
    if (scanned) return;
    setScanned(true);
    setIsScanning(false);
    sound.init();
    sound.playScanBlip();

    setTimeout(() => {
      onScanSuccess();
    }, 600);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    setShowManualInput(false);
    triggerScanSuccess();
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      backgroundColor: '#090808',
      color: '#FFFFFF',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      paddingTop: 'max(52px, calc(16px + env(safe-area-inset-top, 0px)))',
      paddingBottom: 'max(32px, calc(16px + env(safe-area-inset-bottom, 0px)))',
      paddingLeft: 'max(24px, env(safe-area-inset-left, 24px))',
      paddingRight: 'max(24px, env(safe-area-inset-right, 24px))',
      overflow: 'hidden',
      boxSizing: 'border-box',
    }}>
      {/* Viewfinder Camera Background Simulation */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 50% 45%, #1C1C22 0%, #0A0A0E 100%)',
        zIndex: 1,
      }}>
        {/* Subtle camera lens noise/mesh texture */}
        <div style={{
          width: '100%',
          height: '100%',
          opacity: flashlightOn ? 0.45 : 0.15,
          backgroundImage: 'radial-gradient(#FFFFFF 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          transition: 'opacity 0.3s ease',
        }} />
        {/* Flashlight beam simulation */}
        {flashlightOn && (
          <div style={{
            position: 'absolute',
            top: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 230, 0.4) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
        )}
      </div>

      {/* Top Header */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <button
            onClick={onBack}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#FFFFFF'
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <span style={{ fontSize: '15px', fontWeight: '700', letterSpacing: '-0.2px' }}>
            QR 코드 스캔
          </span>
          {/* Flashlight button */}
          <button
            onClick={() => {
              setFlashlightOn(!flashlightOn);
              sound.init();
            }}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: flashlightOn ? '#FE6507' : 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#FFFFFF',
              boxShadow: flashlightOn ? '0 0 16px rgba(254, 101, 7, 0.8)' : 'none',
              transition: 'all 0.2s ease',
            }}
            title="손전등 켜기/끄기"
          >
            <Flashlight size={18} />
          </button>
        </div>

        {/* Instructions banner */}
        <div style={{ textAlign: 'center', marginTop: '8px' }}>
          <p style={{ fontSize: '14px', fontWeight: '600', color: '#FFFFFF', letterSpacing: '-0.2px' }}>
            킥보드 핸들바 중앙의 QR 코드를 스캔하세요
          </p>
          <p style={{ fontSize: '12px', color: '#AEAEB2', marginTop: '4px' }}>
            사각형 프레임 안에 QR 코드를 맞춰주시면 자동으로 인식됩니다.
          </p>
        </div>
      </div>

      {/* Center Camera Scanner Viewfinder Frame */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div 
          onClick={triggerScanSuccess}
          style={{
            position: 'relative',
            width: '230px',
            height: '230px',
            borderRadius: '28px',
            border: scanned ? '2px solid #34C759' : '2px dashed rgba(255, 255, 255, 0.35)',
            boxShadow: scanned ? '0 0 30px rgba(52, 199, 89, 0.5)' : '0 0 30px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            overflow: 'hidden',
            backgroundColor: 'rgba(0, 0, 0, 0.25)',
            transition: 'all 0.3s ease',
          }}
        >
          {/* Viewfinder 4 Corner Brackets */}
          <div style={{ position: 'absolute', top: '10px', left: '10px', width: '22px', height: '22px', borderTop: '4px solid #FE6507', borderLeft: '4px solid #FE6507', borderRadius: '4px 0 0 0' }} />
          <div style={{ position: 'absolute', top: '10px', right: '10px', width: '22px', height: '22px', borderTop: '4px solid #FE6507', borderRight: '4px solid #FE6507', borderRadius: '0 4px 0 0' }} />
          <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '22px', height: '22px', borderBottom: '4px solid #FE6507', borderLeft: '4px solid #FE6507', borderRadius: '0 0 0 4px' }} />
          <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '22px', height: '22px', borderBottom: '4px solid #FE6507', borderRight: '4px solid #FE6507', borderRadius: '0 0 4px 0' }} />

          {/* Laser Scanning Line Animation */}
          {isScanning && (
            <>
              <div className="ai-scan-line" />
              <div className="ai-scan-glow" />
            </>
          )}

          {/* Central QR Mock Icon */}
          {!scanned ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.85 }}>
              <QrCode size={56} color="#FE6507" strokeWidth={1.5} />
              <span style={{ fontSize: '11px', color: '#FFFFFF', marginTop: '10px', fontWeight: '600' }}>
                화면을 터치해 스캔 완료
              </span>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', animation: 'slideDownFade 0.3s ease' }}>
              <CheckCircle2 size={54} color="#34C759" />
              <span style={{ fontSize: '14px', fontWeight: '700', color: '#34C759' }}>
                기기 인식 완료!
              </span>
              <span style={{ fontSize: '12px', color: '#E5E5EA' }}>
                {scooter?.name || '킥보드 #A302'}
              </span>
            </div>
          )}
        </div>

        {/* Selected target scooter chip */}
        <div style={{
          marginTop: '18px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 14px',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px',
          fontSize: '12px',
          color: '#E5E5EA',
        }}>
          <Sparkles size={12} color="#FE6507" />
          <span>감지된 기기: <strong>{scooter?.name || '킥보드 #A302'}</strong> ({scooter?.battery || 78}%)</span>
        </div>
      </div>

      {/* Bottom Actions: Manual input & Instant Scan Button */}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Manual code input toggle */}
        <button
          onClick={() => setShowManualInput(true)}
          style={{
            background: 'none',
            border: 'none',
            color: '#AEAEB2',
            fontSize: '13px',
            textDecoration: 'underline',
            cursor: 'pointer',
            padding: '6px',
            textAlign: 'center'
          }}
        >
          기기 일련번호 직접 입력하기
        </button>

        {/* Test Scan / Proceed Button */}
        <button
          onClick={triggerScanSuccess}
          className="btn-primary-orange"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
          }}
        >
          <span>QR 스캔 확인 및 대여 진행</span>
        </button>
      </div>

      {/* Manual Input Modal */}
      {showManualInput && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(10px)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div style={{
            backgroundColor: '#1C1C1E',
            borderRadius: '24px',
            padding: '24px',
            border: '1px solid #2C2C2E'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#FFFFFF' }}>기기 번호 직접 입력</h3>
              <button 
                onClick={() => setShowManualInput(false)}
                style={{ background: 'none', border: 'none', color: '#8E8E93', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            <p style={{ fontSize: '12px', color: '#8E8E93', marginBottom: '14px' }}>
              킥보드 핸들바 우측에 적힌 4자리 영문/숫자를 입력해 주세요.
            </p>
            <form onSubmit={handleManualSubmit}>
              <input
                type="text"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                placeholder="예: A302"
                maxLength={6}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '14px',
                  backgroundColor: '#2C2C2E',
                  border: '1px solid #3A3A3C',
                  color: '#FFFFFF',
                  fontSize: '18px',
                  fontWeight: '700',
                  textAlign: 'center',
                  letterSpacing: '2px',
                  marginBottom: '16px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                className="btn-primary-orange"
                style={{ padding: '14px', borderRadius: '20px', width: '100%' }}
              >
                확인 및 연결
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
