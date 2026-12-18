import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Moon, 
  Sun, 
  Bell, 
  MapPin, 
  Camera, 
  Bluetooth, 
  ShieldCheck, 
  Info
} from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen16Settings = ({ 
  onBack, 
  isDarkMode = false, 
  onToggleDarkMode,
  showToast 
}) => {
  const [rideNotif, setRideNotif] = useState(true);
  const [rewardNotif, setRewardNotif] = useState(true);
  const [marketingNotif, setMarketingNotif] = useState(false);
  const [permLocation, setPermLocation] = useState(true);
  const [permCamera, setPermCamera] = useState(true);
  const [permBluetooth, setPermBluetooth] = useState(true);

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
            서비스 설정
          </span>
          <div style={{ width: '36px' }} />
        </div>

        {/* Section 1: Display & Theme */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: '#FE6507', marginBottom: '8px', letterSpacing: '0.4px' }}>
            화면 테마 설정
          </div>

          <div style={{
            backgroundColor: cardBg,
            borderRadius: '18px',
            padding: '14px 16px',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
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
                color: isDarkMode ? '#FE6507' : '#090808'
              }}>
                {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: textPrimary }}>
                  다크 모드 (Dark Mode)
                </div>
                <div style={{ fontSize: '11px', color: textSecondary }}>
                  {isDarkMode ? '어두운 테마 사용 중' : '밝은 화이트 테마 사용 중'}
                </div>
              </div>
            </div>

            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={isDarkMode} 
                onChange={() => {
                  sound.init();
                  onToggleDarkMode();
                }} 
              />
              <span className="toggle-slider" />
            </label>
          </div>
        </div>

        {/* Section 2: Notification Settings */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: textSecondary, marginBottom: '8px', letterSpacing: '0.4px' }}>
            푸시 알림 설정
          </div>

          <div style={{
            backgroundColor: cardBg,
            borderRadius: '18px',
            padding: '4px 16px',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${isDarkMode ? '#2C2C2E' : '#F0F0F0'}` }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: textPrimary }}>주행 상태 알림</div>
                <div style={{ fontSize: '11px', color: textSecondary }}>주행 시작, 임시 잠금, 반납 완료 알림</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={rideNotif} onChange={(e) => {
                  setRideNotif(e.target.checked);
                  showToast?.(e.target.checked ? '주행 상태 알림이 켜졌습니다.' : '주행 상태 알림이 꺼졌습니다.');
                }} />
                <span className="toggle-slider" />
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${isDarkMode ? '#2C2C2E' : '#F0F0F0'}` }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: textPrimary }}>주차 리워드 적립 알림</div>
                <div style={{ fontSize: '11px', color: textSecondary }}>추천 P존 반납 시 150P 적립 알림</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={rewardNotif} onChange={(e) => {
                  setRewardNotif(e.target.checked);
                  showToast?.(e.target.checked ? '리워드 적립 알림이 켜졌습니다.' : '리워드 적립 알림이 꺼졌습니다.');
                }} />
                <span className="toggle-slider" />
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: textPrimary }}>혜택 및 이벤트 알림</div>
                <div style={{ fontSize: '11px', color: textSecondary }}>할인 쿠폰 및 캠퍼스 이벤트 소식</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={marketingNotif} onChange={(e) => {
                  setMarketingNotif(e.target.checked);
                  showToast?.(e.target.checked ? '혜택 및 이벤트 알림이 켜졌습니다.' : '혜택 및 이벤트 알림이 꺼졌습니다.');
                }} />
                <span className="toggle-slider" />
              </label>
            </div>
          </div>
        </div>

        {/* Section 3: App Permissions */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: textSecondary, marginBottom: '8px', letterSpacing: '0.4px' }}>
            스마트폰 권한 관리
          </div>

          <div style={{
            backgroundColor: cardBg,
            borderRadius: '18px',
            padding: '4px 16px',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${isDarkMode ? '#2C2C2E' : '#F0F0F0'}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={16} color="#007AFF" />
                <span style={{ fontSize: '13px', fontWeight: '600', color: textPrimary }}>위치 권한 (GPS)</span>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={permLocation} onChange={(e) => {
                  setPermLocation(e.target.checked);
                  showToast?.(e.target.checked ? '위치 권한이 허용되었습니다.' : '위치 권한이 비활성화되었습니다.');
                }} />
                <span className="toggle-slider" />
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${isDarkMode ? '#2C2C2E' : '#F0F0F0'}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Camera size={16} color="#34C759" />
                <span style={{ fontSize: '13px', fontWeight: '600', color: textPrimary }}>카메라 권한 (QR 스캔)</span>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={permCamera} onChange={(e) => {
                  setPermCamera(e.target.checked);
                  showToast?.(e.target.checked ? '카메라 권한이 허용되었습니다.' : '카메라 권한이 비활성화되었습니다.');
                }} />
                <span className="toggle-slider" />
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bluetooth size={16} color="#FE6507" />
                <span style={{ fontSize: '13px', fontWeight: '600', color: textPrimary }}>블루투스 권한 (BLE)</span>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={permBluetooth} onChange={(e) => {
                  setPermBluetooth(e.target.checked);
                  showToast?.(e.target.checked ? '블루투스 권한이 허용되었습니다.' : '블루투스 권한이 비활성화되었습니다.');
                }} />
                <span className="toggle-slider" />
              </label>
            </div>
          </div>
        </div>

        {/* Section 4: App Version Info */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '16px',
          padding: '14px 16px',
          border: 'none',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>현재 앱 버전</div>
            <div style={{ fontSize: '11px', color: '#34C759', fontWeight: '600' }}>최신 버전을 사용 중입니다</div>
          </div>
          <span style={{ fontSize: '12px', fontWeight: '700', color: textSecondary }}>
            v2.4.0 (18 Pro)
          </span>
        </div>
      </div>
    </div>
  );
};
