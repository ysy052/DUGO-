import React, { useState, useEffect } from 'react';
import { RiderIllustration } from '../components/RiderIllustration';
import { SegmentedBattery } from '../components/SegmentedBattery';
import { ArrowRight, Navigation, Bell, Lightbulb, ShieldAlert, MapPin, Gauge } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen4Ride = ({ scooter, onFinishRide }) => {
  const [seconds, setSeconds] = useState(254); // Starts at ~4m 14s for realistic demo presentation
  const [speed, setSpeed] = useState(17.4);
  const [headlightOn, setHeadlightOn] = useState(true);
  const [bellRinging, setBellRinging] = useState(false);

  // Live timer tick
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1);
      // Realistic subtle speed variation between 16.2 and 18.6 km/h
      const fluctuation = (Math.random() * 1.6 - 0.8);
      setSpeed(prev => Math.min(19.8, Math.max(15.2, +(prev + fluctuation).toFixed(1))));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const calculatedDistance = (seconds * 0.0048).toFixed(2); // in km
  const calculatedFare = Math.max(1000, 1000 + Math.floor(seconds / 60) * 150);

  const handleRingBell = () => {
    setBellRinging(true);
    sound.playBell();
    setTimeout(() => setBellRinging(false), 400);
  };

  const handleEndRide = () => {
    sound.init();
    onFinishRide({
      durationSeconds: seconds,
      distanceKm: calculatedDistance,
      fareWon: calculatedFare,
    });
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100%',
      backgroundColor: '#F6F6F4',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Top Turn-by-Turn Guidance Bar */}
      <div style={{
        backgroundColor: '#090808',
        color: '#FFFFFF',
        padding: '16px 20px',
        borderBottomLeftRadius: '24px',
        borderBottomRightRadius: '24px',
        boxShadow: '0 8px 24px rgba(9, 8, 8, 0.15)',
        zIndex: 20
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#34C759',
              boxShadow: '0 0 8px #34C759'
            }} />
            <span style={{ fontSize: '11px', fontWeight: '700', color: '#AEAEB2', letterSpacing: '0.8px' }}>
              LIVE NAVIGATION
            </span>
          </div>

          <div style={{
            backgroundColor: '#1E1E22',
            padding: '3px 8px',
            borderRadius: '12px',
            fontSize: '10px',
            fontWeight: '600',
            color: '#FE6807',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <ShieldAlert size={12} />
            <span>최고속도 20km/h 제한</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            backgroundColor: '#FE6807',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Navigation size={22} color="#FFFFFF" style={{ transform: 'rotate(45deg)' }} />
          </div>
          <div>
            <div style={{ fontSize: '16px', fontWeight: '700', letterSpacing: '-0.2px' }}>
              명진당(도서관) 방면 140m
            </div>
            <div style={{ fontSize: '12px', color: '#AEAEB2' }}>
              도착지 전용 P존까지 약 2분 소요
            </div>
          </div>
        </div>
      </div>

      {/* Center Section: Live Dashboard & Rider Card matching Figma */}
      <div style={{ padding: '16px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center' }}>
        
        {/* Figma "RIDE IN PROGRESS" Card */}
        <div style={{
          backgroundColor: '#fefef8',
          borderRadius: '24px',
          padding: '20px',
          boxShadow: '0 8px 24px rgba(9, 8, 8, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative'
        }}>
          {/* Header Row */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                color: '#8E8E93',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '4px'
              }}>
                RIDE IN PROGRESS
              </span>
              <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#090808' }}>
                주행 중
              </h2>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '11px', color: '#8E8E93', display: 'block', marginBottom: '2px' }}>
                이용 시간
              </span>
              <span style={{
                fontSize: '18px',
                fontWeight: '800',
                color: '#FE6807',
                fontVariantNumeric: 'tabular-nums'
              }}>
                {formatTime(seconds)}
              </span>
            </div>
          </div>

          {/* Minimal Rider Silhouette Graphic */}
          <div style={{ width: '130px', height: '130px', margin: '4px 0' }}>
            <RiderIllustration />
          </div>

          {/* Real-time Speedometer & Battery */}
          <div style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            backgroundColor: '#F6F6F4',
            borderRadius: '16px',
            padding: '12px 16px',
          }}>
            <div>
              <div style={{ fontSize: '11px', color: '#8E8E93', marginBottom: '2px' }}>현재 속도</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{ fontSize: '24px', fontWeight: '800', color: '#090808', fontVariantNumeric: 'tabular-nums' }}>
                  {speed}
                </span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#636366' }}>km/h</span>
              </div>
            </div>

            <div style={{ borderLeft: '1px solid #E5E5EA', paddingLeft: '12px' }}>
              <div style={{ fontSize: '11px', color: '#8E8E93', marginBottom: '4px' }}>배터리 잔여</div>
              <SegmentedBattery percentage={77} size="sm" />
              <div style={{ fontSize: '10px', color: '#636366', marginTop: '3px' }}>약 27 km 주행가능</div>
            </div>
          </div>

          {/* Ride Metrics Grid */}
          <div style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: '1px solid #F2F2F7',
            fontSize: '12px'
          }}>
            <div>
              <span style={{ color: '#8E8E93' }}>주행 거리: </span>
              <strong style={{ color: '#090808' }}>{calculatedDistance} km</strong>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ color: '#8E8E93' }}>예상 요금: </span>
              <strong style={{ color: '#FE6807' }}>{calculatedFare.toLocaleString()}원</strong>
            </div>
          </div>
        </div>

        {/* Interactive Scooter Controls (Horn, Headlight) */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleRingBell}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px',
              borderRadius: '16px',
              backgroundColor: bellRinging ? '#FE6807' : '#FFFFFF',
              color: bellRinging ? '#FFFFFF' : '#090808',
              border: '1px solid #E5E5EA',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
            }}
          >
            <Bell size={16} />
            <span>경적 울리기</span>
          </button>

          <button
            onClick={() => setHeadlightOn(!headlightOn)}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '12px',
              borderRadius: '16px',
              backgroundColor: headlightOn ? '#FFF0E6' : '#FFFFFF',
              color: headlightOn ? '#FE6807' : '#090808',
              border: headlightOn ? '1.5px solid #FE6807' : '1px solid #E5E5EA',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
            }}
          >
            <Lightbulb size={16} />
            <span>헤드라이트 {headlightOn ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Bottom Finish Action matching Figma */}
      <div style={{
        padding: '16px 20px 28px 20px',
        backgroundColor: '#fefef8',
        borderTopLeftRadius: '24px',
        borderTopRightRadius: '24px',
        boxShadow: '0 -6px 20px rgba(9, 8, 8, 0.05)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          justifyContent: 'center',
          marginBottom: '12px',
          fontSize: '12px',
          color: '#636366'
        }}>
          <MapPin size={13} color="#FE6807" />
          <span>도착지 P존 부근에 정차하셨나요?</span>
        </div>

        <button
          onClick={handleEndRide}
          className="btn-primary-orange"
        >
          <span>주행 종료 및 AI 주차 확인</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

