import React, { useState } from 'react';
import { ArrowLeft, Info, CheckCircle2, XCircle, RefreshCw, Sparkles, Check, X } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const ScreenSafetyGuide = ({ 
  onBack, 
  onRetryReturn, 
  isDarkMode = false 
}) => {
  // 'all' | 'good' | 'bad'
  const [activeTab, setActiveTab] = useState('all');

  const bg = isDarkMode ? '#0E0E11' : '#fefef8';
  const cardBg = isDarkMode ? '#1C1C1E' : '#FFFFFF';
  const textPrimary = isDarkMode ? '#FFFFFF' : '#090808';
  const textSecondary = isDarkMode ? '#8E8E93' : '#636366';

  const handleBack = () => {
    try { sound.playScanBlip(); } catch (e) {}
    if (onBack) onBack();
  };

  const handleRetry = () => {
    try { sound.playScanBlip(); } catch (e) {}
    if (onRetryReturn) {
      onRetryReturn();
    } else if (onBack) {
      onBack();
    }
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      backgroundColor: bg,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      color: textPrimary
    }}>
      {/* Header Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'max(16px, calc(12px + env(safe-area-inset-top, 0px))) 20px 16px 20px',
        backgroundColor: bg,
        zIndex: 10
      }}>
        <button
          onClick={handleBack}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: isDarkMode ? '#242426' : '#F2F2F7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer',
            color: textPrimary
          }}
          aria-label="뒤로가기"
        >
          <ArrowLeft size={20} />
        </button>

        <h1 style={{
          fontSize: '17px',
          fontWeight: '800',
          letterSpacing: '-0.3px',
          color: textPrimary,
          margin: 0
        }}>
          올바른 주차 가이드
        </h1>

        <div style={{ width: '36px' }} />
      </div>

      {/* Main Scrollable Content */}
      <div 
        className="hide-scrollbar"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '0 20px 24px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {/* AI Diagnostics Criteria Notice Box (Reference Image Exact Match) */}
        <div style={{
          backgroundColor: isDarkMode ? 'rgba(254, 101, 7, 0.14)' : '#FFF4ED',
          borderRadius: '16px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: 'rgba(254, 101, 7, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '1px'
          }}>
            <Info size={13} color="#FE6507" />
          </div>
          <p style={{
            fontSize: '12px',
            lineHeight: '1.5',
            color: isDarkMode ? '#fefef8' : '#3A2E28',
            margin: 0
          }}>
            <strong style={{ fontWeight: '800', color: '#FE6507' }}>AI 자동 진단 기준:</strong> 킥스탠드 80° 이상 직립 거치 및 보행로 유효 통행 폭(1.8m) 확보 시 즉시 통과됩니다.
          </p>
        </div>

        {/* Filter Tabs (전체 비교 / 올바른 주차 / 잘못된 주차) */}
        <div style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center'
        }}>
          <button
            onClick={() => setActiveTab('all')}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: 'none',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              backgroundColor: activeTab === 'all' ? (isDarkMode ? '#fefef8' : '#090808') : (isDarkMode ? '#242426' : '#F2F2F7'),
              color: activeTab === 'all' ? (isDarkMode ? '#090808' : '#fefef8') : textSecondary,
              transition: 'all 0.2s ease'
            }}
          >
            전체 비교 (2)
          </button>

          <button
            onClick={() => setActiveTab('good')}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: 'none',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              backgroundColor: activeTab === 'good' ? '#34C759' : (isDarkMode ? '#242426' : '#EAF7EE'),
              color: activeTab === 'good' ? '#FFFFFF' : '#28A745',
              transition: 'all 0.2s ease'
            }}
          >
            올바른 주차 (GOOD)
          </button>

          <button
            onClick={() => setActiveTab('bad')}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: 'none',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              backgroundColor: activeTab === 'bad' ? '#FF3B30' : (isDarkMode ? '#242426' : '#FDECEC'),
              color: activeTab === 'bad' ? '#FFFFFF' : '#FF3B30',
              transition: 'all 0.2s ease'
            }}
          >
            잘못된 주차 (BAD)
          </button>
        </div>

        {/* 1. GOOD CARD */}
        {(activeTab === 'all' || activeTab === 'good') && (
          <div style={{
            backgroundColor: cardBg,
            borderRadius: '22px',
            padding: '18px 16px',
            border: isDarkMode ? '1.5px solid rgba(52, 199, 89, 0.4)' : '1.5px solid #34C759',
            boxShadow: '0 4px 16px rgba(52, 199, 89, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#34C759',
                color: '#FFFFFF',
                padding: '4px 12px',
                borderRadius: '14px',
                fontSize: '12px',
                fontWeight: '800'
              }}>
                <Check size={13} strokeWidth={3} />
                <span>GOOD</span>
                <span style={{ fontWeight: '700', opacity: 0.95 }}>올바른 주차 상태</span>
              </div>

              <span style={{
                fontSize: '12px',
                fontWeight: '800',
                color: '#34C759'
              }}>
                +150P 리워드 적립
              </span>
            </div>

            {/* Illustration Canvas (GOOD) */}
            <div style={{
              width: '100%',
              height: '150px',
              backgroundColor: isDarkMode ? '#151C17' : '#F4F9F5',
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg viewBox="0 0 320 150" style={{ width: '100%', height: '100%' }}>
                {/* Floor / Sidewalk background */}
                <rect x="0" y="105" width="320" height="45" fill={isDarkMode ? '#222B24' : '#E8EFEA'} />

                {/* Designated P-Zone outline (green dashed) */}
                <path 
                  d="M 30 115 L 60 70 L 175 70 L 195 115 Z" 
                  fill={isDarkMode ? 'rgba(52, 199, 89, 0.15)' : 'rgba(52, 199, 89, 0.12)'} 
                  stroke="#34C759" 
                  strokeWidth="2" 
                  strokeDasharray="4 3" 
                />
                {/* P-Zone Label */}
                <text x="68" y="100" fill="#34C759" fontSize="22" fontWeight="900" fontFamily="sans-serif">P</text>

                {/* Upright Standing Scooter (Orange & Modern) */}
                {/* Wheels */}
                <circle cx="95" cy="104" r="11" fill="#1C1C1E" stroke="#5E5E62" strokeWidth="2" />
                <circle cx="140" cy="104" r="11" fill="#1C1C1E" stroke="#5E5E62" strokeWidth="2" />
                {/* Deck */}
                <rect x="95" y="97" width="45" height="7" rx="3" fill="#FE6507" />
                {/* Kickstand (Firm 85°) */}
                <line x1="120" y1="102" x2="114" y2="113" stroke="#2C2C2E" strokeWidth="3" strokeLinecap="round" />
                {/* Kickstand highlight green dashes */}
                <path d="M 110 115 Q 114 118 118 115" stroke="#34C759" strokeWidth="2" strokeDasharray="2 2" fill="none" />
                {/* Stem & Handlebar */}
                <line x1="135" y1="99" x2="128" y2="60" stroke="#FE6507" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="118" y1="60" x2="136" y2="60" stroke="#1C1C1E" strokeWidth="4" strokeLinecap="round" />

                {/* Pedestrian Walking Silhouette (Safe distance) */}
                <g fill={isDarkMode ? '#AEAEB2' : '#48484A'}>
                  {/* Head */}
                  <circle cx="230" cy="65" r="7" />
                  {/* Body & Walking legs */}
                  <path d="M 230 73 L 228 92 L 221 114 M 228 92 L 238 114" stroke={isDarkMode ? '#AEAEB2' : '#48484A'} strokeWidth="4" strokeLinecap="round" />
                  {/* Arms */}
                  <path d="M 230 78 L 222 92 M 230 78 L 238 90" stroke={isDarkMode ? '#AEAEB2' : '#48484A'} strokeWidth="3.5" strokeLinecap="round" />
                </g>

                {/* 1.8m+ Walkway Distance Indicator (Green double arrow) */}
                <line x1="175" y1="106" x2="215" y2="106" stroke="#34C759" strokeWidth="2.5" />
                <polygon points="175,106 182,102 182,110" fill="#34C759" />
                <polygon points="215,106 208,102 208,110" fill="#34C759" />
                <text x="195" y="122" fill="#34C759" fontSize="13" fontWeight="900" textAnchor="middle">1.8m+</text>

                {/* Top Right Big Green Checkmark Badge */}
                <circle cx="288" cy="30" r="14" fill="#34C759" />
                <path d="M 282 30 L 286 34 L 294 26" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Checklist items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <CheckCircle2 size={16} color="#34C759" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '12px', color: textPrimary, fontWeight: '600', lineHeight: '1.4' }}>
                  전용 P존 거치구역 내 주차 (추천 스테이션 주차 시 150P 적립)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <CheckCircle2 size={16} color="#34C759" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '12px', color: textPrimary, fontWeight: '600', lineHeight: '1.4' }}>
                  킥스탠드를 완전히 내려 직립(85°)으로 안정되게 거치
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <CheckCircle2 size={16} color="#34C759" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '12px', color: textPrimary, fontWeight: '600', lineHeight: '1.4' }}>
                  보행 통행 폭 1.8m 이상 확보하여 보행자와 휠체어 통행 보호
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 2. BAD CARD */}
        {(activeTab === 'all' || activeTab === 'bad') && (
          <div style={{
            backgroundColor: cardBg,
            borderRadius: '22px',
            padding: '18px 16px',
            border: isDarkMode ? '1.5px solid rgba(255, 59, 48, 0.4)' : '1.5px solid #FF3B30',
            boxShadow: '0 4px 16px rgba(255, 59, 48, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#FF3B30',
                color: '#FFFFFF',
                padding: '4px 12px',
                borderRadius: '14px',
                fontSize: '12px',
                fontWeight: '800'
              }}>
                <X size={13} strokeWidth={3} />
                <span>BAD</span>
                <span style={{ fontWeight: '700', opacity: 0.95 }}>잘못된 주차 상태</span>
              </div>

              <span style={{
                fontSize: '12px',
                fontWeight: '800',
                color: '#FF3B30'
              }}>
                반납 불가 (AI 감지)
              </span>
            </div>

            {/* Illustration Canvas (BAD) */}
            <div style={{
              width: '100%',
              height: '150px',
              backgroundColor: isDarkMode ? '#1E1515' : '#FCF4F4',
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg viewBox="0 0 320 150" style={{ width: '100%', height: '100%' }}>
                {/* Sidewalk base */}
                <rect x="0" y="105" width="320" height="45" fill={isDarkMode ? '#282020' : '#EFE8E8'} />

                {/* Tactile Paving (Braille Block) - Yellow striped pattern */}
                <g>
                  <polygon points="35,120 70,85 105,85 70,120" fill="#FFCC00" />
                  <polygon points="65,120 100,85 135,85 100,120" fill="#FFD633" />
                  <line x1="42" y1="113" x2="72" y2="88" stroke="#E6B800" strokeWidth="2" />
                  <line x1="52" y1="113" x2="82" y2="88" stroke="#E6B800" strokeWidth="2" />
                  <line x1="72" y1="113" x2="102" y2="88" stroke="#E6B800" strokeWidth="2" />
                  <line x1="82" y1="113" x2="112" y2="88" stroke="#E6B800" strokeWidth="2" />
                </g>

                {/* Fallen / Tilted Scooter on tactile paving */}
                {/* Wheels */}
                <circle cx="85" cy="115" r="10" fill="#1C1C1E" stroke="#5E5E62" strokeWidth="2" />
                <circle cx="150" cy="110" r="10" fill="#1C1C1E" stroke="#5E5E62" strokeWidth="2" />
                {/* Fallen Deck */}
                <line x1="88" y1="115" x2="148" y2="110" stroke="#FE6507" strokeWidth="6" strokeLinecap="round" />
                {/* Slanted Stem */}
                <line x1="145" y1="110" x2="158" y2="92" stroke="#FE6507" strokeWidth="4" strokeLinecap="round" />
                <line x1="152" y1="91" x2="164" y2="103" stroke="#1C1C1E" strokeWidth="4" strokeLinecap="round" />

                {/* Impact / Alert marks over fallen scooter */}
                <line x1="95" y1="98" x2="92" y2="90" stroke="#FF3B30" strokeWidth="2" strokeLinecap="round" />
                <line x1="105" y1="96" x2="105" y2="87" stroke="#FF3B30" strokeWidth="2" strokeLinecap="round" />
                <line x1="115" y1="99" x2="118" y2="91" stroke="#FF3B30" strokeWidth="2" strokeLinecap="round" />

                {/* Pedestrian silhouette - Blocked & Startled */}
                <g fill={isDarkMode ? '#AEAEB2' : '#48484A'}>
                  {/* Head */}
                  <circle cx="230" cy="65" r="7" />
                  {/* Startled red exclamation lines near head */}
                  <line x1="218" y1="64" x2="212" y2="60" stroke="#FF3B30" strokeWidth="2" strokeLinecap="round" />
                  <line x1="219" y1="71" x2="213" y2="74" stroke="#FF3B30" strokeWidth="2" strokeLinecap="round" />
                  {/* Body & Stopped legs */}
                  <path d="M 230 73 L 230 95 L 224 116 M 230 95 L 236 116" stroke={isDarkMode ? '#AEAEB2' : '#48484A'} strokeWidth="4" strokeLinecap="round" />
                  {/* Defensive / stopped arms */}
                  <path d="M 230 80 L 222 88 M 230 80 L 238 88" stroke={isDarkMode ? '#AEAEB2' : '#48484A'} strokeWidth="3.5" strokeLinecap="round" />
                </g>

                {/* 0.8m Dangerous narrow walkway indicator (Red double arrow) */}
                <line x1="162" y1="106" x2="210" y2="106" stroke="#FF3B30" strokeWidth="2.5" />
                <polygon points="162,106 169,102 169,110" fill="#FF3B30" />
                <polygon points="210,106 203,102 203,110" fill="#FF3B30" />
                <text x="186" y="98" fill="#FF3B30" fontSize="13" fontWeight="900" textAnchor="middle">0.8m</text>

                {/* Top Right Big Red X Badge */}
                <circle cx="288" cy="30" r="14" fill="#FF3B30" />
                <path d="M 283 25 L 293 35 M 293 25 L 283 35" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* Warning checklist items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <XCircle size={16} color="#FF3B30" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '12px', color: textPrimary, fontWeight: '600', lineHeight: '1.4' }}>
                  점자블록 및 횡단보도 침범 (시각장애인 안전을 위해 엄격 제한)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <XCircle size={16} color="#FF3B30" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '12px', color: textPrimary, fontWeight: '600', lineHeight: '1.4' }}>
                  킥스탠드 미체결로 킥보드 전도/기울어짐 (기준 80° 미달)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <XCircle size={16} color="#FF3B30" style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '12px', color: textPrimary, fontWeight: '600', lineHeight: '1.4' }}>
                  보행로 중앙 무단 방치 (건물 출입문, 소화전 앞 금지)
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Floating Action Button */}
      <div style={{
        padding: '12px 20px max(24px, calc(16px + env(safe-area-inset-bottom, 0px))) 20px',
        backgroundColor: bg,
        borderTop: 'none',
        zIndex: 10
      }}>
        <button
          onClick={handleRetry}
          className="btn-primary-orange"
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 6px 20px rgba(254, 101, 7, 0.35)'
          }}
        >
          <RefreshCw size={17} />
          <span>확인하고 다시 반납 시도</span>
        </button>
      </div>
    </div>
  );
};
