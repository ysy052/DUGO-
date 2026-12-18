import React from 'react';
import { ArrowLeft, FileText, CheckCircle2, ShieldCheck, Download, Sparkles, MapPin, CreditCard } from 'lucide-react';
import { sound } from '../utils/soundEffects';

const DEFAULT_RECORD = {
    id: 'DUGO-20261112-0941',
    date: '2026. 11. 12 (목) 09:41 ~ 09:47',
    scooterName: 'DUGO One #A302',
    from: '제1공학관 정문 P존',
    to: '명진당(중앙도서관) 전용 P존',
    distance: '1.42 km',
    duration: '6분 14초',
    baseFare: 0,
    timeFare: 900,
    insuranceFare: 300,
    discountPromo: -300,
    totalFare: 900,
    rewardPoints: 150,
    paymentCard: '신한카드 Deep Dream (4521)',
    approvalNo: '30089124',
    isStationReturn: true
};

// 이용내역 목록(fare)·반납 요약 등 다른 모양의 데이터도 영수증 형식으로 변환
const normalizeRecord = (r) => {
  if (!r) return DEFAULT_RECORD;
  const total = r.totalFare ?? r.fare ?? DEFAULT_RECORD.totalFare;
  const isStation = r.isStationReturn ?? true;
  return {
    ...DEFAULT_RECORD,
    ...r,
    scooterName: r.scooterName ? r.scooterName.replace('킥보드', 'DUGO One') : DEFAULT_RECORD.scooterName,
    totalFare: total,
    timeFare: r.timeFare ?? total,
    baseFare: r.baseFare ?? 0,
    insuranceFare: r.insuranceFare ?? 0,
    discountPromo: r.discountPromo ?? 0,
    rewardPoints: r.rewardPoints ?? (isStation ? 150 : 0),
    from: r.from ?? DEFAULT_RECORD.from,
    to: r.to ?? DEFAULT_RECORD.to,
    distance: r.distance ?? (r.distanceKm ? `${r.distanceKm} km` : DEFAULT_RECORD.distance),
    duration: r.duration ?? r.formattedTime ?? DEFAULT_RECORD.duration,
    paymentCard: r.paymentCard ?? DEFAULT_RECORD.paymentCard,
    isStationReturn: isStation,
  };
};

export const Screen21RideHistoryDetail = ({ 
  record: rawRecord, 
  onBack, 
  isDarkMode = false 
}) => {
  const record = normalizeRecord(rawRecord);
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
            이용 내역 상세 (전자 영수증)
          </span>
          <div style={{ width: '36px' }} />
        </div>

        {/* Receipt Header Card */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '22px',
          padding: '20px',
          border: 'none',
          marginBottom: '16px',
          textAlign: 'center'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            backgroundColor: 'rgba(52, 199, 89, 0.12)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '10px'
          }}>
            <CheckCircle2 size={28} color="#34C759" />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: '800', color: textPrimary }}>
            결제 완료
          </h2>
          <div style={{ fontSize: '26px', fontWeight: '800', color: '#FE6507', marginTop: '6px' }}>
            {record.totalFare.toLocaleString()}원
          </div>
          <div style={{ fontSize: '12px', color: textSecondary, marginTop: '4px' }}>
            {record.paymentCard} · 일시불 승인
          </div>
        </div>

        {/* Route Details Box */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '20px',
          padding: '16px 18px',
          border: 'none',
          marginBottom: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: '#FE6507', letterSpacing: '0.4px' }}>
            주행 경로 정보
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '3px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#007AFF' }} />
              <div style={{ width: '1.5px', height: '22px', backgroundColor: border }} />
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#34C759' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div>
                <div style={{ fontSize: '11px', color: textSecondary }}>출발</div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>{record.from}</div>
              </div>
              <div style={{ marginTop: '8px' }}>
                <div style={{ fontSize: '11px', color: textSecondary }}>도착 (추천 P존 반납)</div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#34C759' }}>{record.to}</div>
              </div>
            </div>
          </div>

          <div style={{ height: '1px', backgroundColor: isDarkMode ? '#2C2C2E' : '#F0F0F0' }} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '12px' }}>
            <div>
              <span style={{ color: textSecondary }}>이용 시간: </span>
              <strong style={{ color: textPrimary }}>{record.duration}</strong>
            </div>
            <div>
              <span style={{ color: textSecondary }}>이동 거리: </span>
              <strong style={{ color: textPrimary }}>{record.distance}</strong>
            </div>
          </div>
        </div>

        {/* Fare Breakdown Box */}
        <div style={{
          backgroundColor: cardBg,
          borderRadius: '20px',
          padding: '16px 18px',
          border: 'none',
          marginBottom: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          fontSize: '13px'
        }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: textSecondary, marginBottom: '2px', letterSpacing: '0.4px' }}>
            요금 상세 내역
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: textSecondary }}>기본 요금 (잠금 해제)</span>
            <span style={{ color: textPrimary }}>0원 (무료 프로모션)</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: textSecondary }}>주행 요금 (150원 × 6분)</span>
            <span style={{ color: textPrimary }}>900원</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: textSecondary }}>라이더 안심 보험 (Standard)</span>
            <span style={{ color: textPrimary }}>300원</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#34C759' }}>보험 프로모션 할인</span>
            <span style={{ color: '#34C759', fontWeight: '700' }}>-300원</span>
          </div>

          <div style={{ height: '1px', backgroundColor: isDarkMode ? '#2C2C2E' : '#F0F0F0', margin: '4px 0' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Sparkles size={14} color="#34C759" />
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#1B873F' }}>스테이션 반납 리워드 적립</span>
            </div>
            <span style={{ fontSize: '13px', fontWeight: '800', color: '#34C759' }}>+150P 적립 완료</span>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={() => {
            sound.init();
            alert('전자 영수증이 기기에 이미지로 저장되었습니다.');
          }}
          className="btn-secondary-white"
          style={{
            flex: 1,
            padding: '14px',
            borderRadius: '24px',
            backgroundColor: cardBg,
            color: textPrimary,
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <Download size={16} />
          <span>영수증 저장</span>
        </button>

        <button
          onClick={onBack}
          className="btn-primary-orange"
          style={{
            flex: 1.5,
            padding: '14px',
            borderRadius: '24px',
            fontSize: '14px',
            fontWeight: '700'
          }}
        >
          <span>확인 (목록으로)</span>
        </button>
      </div>
    </div>
  );
};

