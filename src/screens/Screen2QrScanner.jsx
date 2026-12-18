import React, { useState, useEffect } from 'react';
import { ArrowLeft, Flashlight, QrCode, CheckCircle2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen2QrScanner = ({ scooter, onBack, onScanSuccess }) => {
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [isScanning, setIsScanning] = useState(true);
  const [scanned, setScanned] = useState(false);

  // Auto-scan simulation after 1.8 seconds for smooth exhibition demo
  useEffect(() => {
    sound.init();
    const timer = setTimeout(() => {
      triggerScanSuccess();
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  const triggerScanSuccess = () => {
    if (scanned) return;
    setScanned(true);
    setIsScanning(false);
    sound.playScanBlip();

    setTimeout(() => {
      onScanSuccess();
    }, 700);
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
      padding: '16px 20px 28px 20px',
      overflow: 'hidden',
    }}>
      {/* Top Header */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <button
            onClick={onBack}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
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

          <button
            onClick={() => setFlashlightOn(!flashlightOn)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: flashlightOn ? '#FE6807' : 'rgba(255, 255, 255, 0.12)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#FFFFFF',
              transition: 'background-color 0.2s ease'
            }}
            title="손전등 켜기/끄기"
          >
            <Flashlight size={18} />
          </button>
        </div>

        {/* Instruction Message */}
        <div style={{ textAlign: 'center', marginTop: '6px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '4px' }}>
            {scanned ? 'QR 코드 인식 완료!' : '핸들 중앙의 QR 코드를 비춰주세요'}
          </h2>
          <p style={{ fontSize: '12px', color: '#AEAEB2' }}>
            기기 번호: <strong style={{ color: '#FE6807' }}>{scooter?.name || '킥보드 #A302'}</strong>
          </p>
        </div>
      </div>

      {/* Center Camera Viewfinder with QR Matrix and Laser Scanning Line */}
      <div 
        onClick={triggerScanSuccess}
        style={{
          position: 'relative',
          width: '260px',
          height: '260px',
          margin: '0 auto',
          borderRadius: '32px',
          backgroundColor: '#161619',
          border: scanned ? '2px solid #34C759' : '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          cursor: 'pointer',
          boxShadow: scanned ? '0 0 30px rgba(52, 199, 89, 0.4)' : '0 10px 40px rgba(0, 0, 0, 0.6)',
          transition: 'all 0.3s ease',
        }}
      >
        {/* Flashlight beam simulation */}
        {flashlightOn && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
        )}

        {/* Viewfinder 4 Corner Brackets (Orange or Green when scanned) */}
        <div style={{ position: 'absolute', top: '14px', left: '14px', width: '22px', height: '22px', borderTop: `3px solid ${scanned ? '#34C759' : '#FE6807'}`, borderLeft: `3px solid ${scanned ? '#34C759' : '#FE6807'}`, borderTopLeftRadius: '8px' }} />
        <div style={{ position: 'absolute', top: '14px', right: '14px', width: '22px', height: '22px', borderTop: `3px solid ${scanned ? '#34C759' : '#FE6807'}`, borderRight: `3px solid ${scanned ? '#34C759' : '#FE6807'}`, borderTopRightRadius: '8px' }} />
        <div style={{ position: 'absolute', bottom: '14px', left: '14px', width: '22px', height: '22px', borderBottom: `3px solid ${scanned ? '#34C759' : '#FE6807'}`, borderLeft: `3px solid ${scanned ? '#34C759' : '#FE6807'}`, borderBottomLeftRadius: '8px' }} />
        <div style={{ position: 'absolute', bottom: '14px', right: '14px', width: '22px', height: '22px', borderBottom: `3px solid ${scanned ? '#34C759' : '#FE6807'}`, borderRight: `3px solid ${scanned ? '#34C759' : '#FE6807'}`, borderBottomRightRadius: '8px' }} />

        {/* QR Code Sticker Graphic inside viewfinder */}
        <div style={{
          width: '160px',
          height: '160px',
          backgroundColor: '#fefef8',
          borderRadius: '16px',
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
        }}>
          {/* Simulated QR Code matrix */}
          <svg viewBox="0 0 100 100" width="100" height="100" fill="#090808">
            {/* Top-left corner box */}
            <rect x="5" y="5" width="30" height="30" rx="4" />
            <rect x="10" y="10" width="20" height="20" rx="2" fill="#FFFFFF" />
            <rect x="15" y="15" width="10" height="10" rx="1" />
            {/* Top-right corner box */}
            <rect x="65" y="5" width="30" height="30" rx="4" />
            <rect x="70" y="10" width="20" height="20" rx="2" fill="#FFFFFF" />
            <rect x="75" y="15" width="10" height="10" rx="1" />
            {/* Bottom-left corner box */}
            <rect x="5" y="65" width="30" height="30" rx="4" />
            <rect x="10" y="70" width="20" height="20" rx="2" fill="#FFFFFF" />
            <rect x="15" y="75" width="10" height="10" rx="1" />
            {/* Pattern data dots */}
            <rect x="42" y="10" width="16" height="6" />
            <rect x="42" y="24" width="8" height="12" />
            <rect x="54" y="20" width="6" height="16" />
            <rect x="10" y="42" width="25" height="6" />
            <rect x="42" y="42" width="16" height="16" fill="#FE6807" rx="3" />
            <rect x="65" y="42" width="10" height="10" />
            <rect x="80" y="42" width="15" height="10" />
            <rect x="42" y="65" width="12" height="15" />
            <rect x="60" y="60" width="8" height="12" />
            <rect x="72" y="60" width="23" height="6" />
            <rect x="60" y="78" width="15" height="15" />
            <rect x="80" y="72" width="15" height="20" />
          </svg>

          <span style={{ fontSize: '10px', fontWeight: '800', color: '#090808', marginTop: '6px', letterSpacing: '0.5px' }}>
            {scooter?.id ? `#${scooter.id}` : '#A302'}
          </span>
        </div>

        {/* Laser Sweep Scan Line Animation */}
        {isScanning && !scanned && (
          <>
            <div className="ai-scan-line" />
            <div className="ai-scan-glow" />
          </>
        )}

        {/* Scanned Success Green Overlay */}
        {scanned && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(52, 199, 89, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(2px)',
          }}>
            <div style={{
              backgroundColor: '#34C759',
              borderRadius: '50%',
              width: '56px',
              height: '56px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              boxShadow: '0 4px 20px rgba(52, 199, 89, 0.6)',
            }}>
              <CheckCircle2 size={36} />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Manual Input & Demo Action */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Exhibition Fast Action */}
        <button
          onClick={triggerScanSuccess}
          className="btn-primary-orange"
        >
          <span>{scanned ? '블루투스 페어링으로 연결 중...' : 'QR 스캔 완료 (다음 단계) →'}</span>
        </button>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '6px',
          color: '#8E8E93',
          fontSize: '11px',
          marginTop: '4px',
        }}>
          <ShieldCheck size={13} color="#34C759" />
          <span>보안 암호화 QR 코드 인증 적용</span>
        </div>
      </div>
    </div>
  );
};

