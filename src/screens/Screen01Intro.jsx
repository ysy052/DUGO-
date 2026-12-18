import React, { useEffect } from 'react';
import { sound } from '../utils/soundEffects';
import { LOGO_KO, LOGO_LETTERS } from '../components/dugoLogo';

// 두고 DUGO 인트로 — 오렌지 곡선이 흐르고, 로고가 한 글자씩 튀어 오르는 모션
export const Screen01Intro = ({ onNext }) => {
  useEffect(() => {
    sound.init();
    const timer = setTimeout(() => onNext(), 3200);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div onClick={onNext} style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#fefef8', overflow: 'hidden', cursor: 'pointer' }}>
      <style>{`
        @keyframes dgArcB { from { opacity: 0; transform: translate(160px, 70px); } to { opacity: 1; transform: translate(0,0); } }
        @keyframes dgArcT { from { opacity: 0; transform: translate(-160px, -70px); } to { opacity: 1; transform: translate(0,0); } }
        @keyframes dgDriftB { from { transform: translate(0,0); } to { transform: translate(-26px, 16px); } }
        @keyframes dgDriftT { from { transform: translate(0,0); } to { transform: translate(24px, -14px); } }
        @keyframes dgLetter { 0% { opacity: 0; transform: translateY(90px) scale(.8); } 60% { opacity: 1; } 100% { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes dgKo { from { opacity: 0; transform: translateY(-22px); } to { opacity: 1; transform: translateY(0); } }
        .dg-arc-b { animation: dgArcB 1.3s cubic-bezier(.2,.8,.2,1) both, dgDriftB 6s ease-in-out 1.3s infinite alternate; }
        .dg-arc-t { animation: dgArcT 1.3s cubic-bezier(.2,.8,.2,1) both, dgDriftT 7s ease-in-out 1.3s infinite alternate; }
        .dg-letter { transform-box: fill-box; transform-origin: 50% 100%; animation: dgLetter .85s cubic-bezier(.2,1.25,.4,1) both; }
        .dg-ko { animation: dgKo .6s ease-out 1.35s both; }
      `}</style>
      <svg viewBox="0 0 852 1846" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }}>
        <defs>
          <linearGradient id="dgGB" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="852" y2="0">
            <stop offset="0" stopColor="#FA9A5E" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FA9A5E" stopOpacity="0.22" />
            <stop offset="1" stopColor="#F98C4A" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="dgGT" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="470" y2="0">
            <stop offset="0" stopColor="#FCD5BC" stopOpacity="0.8" />
            <stop offset="1" stopColor="#FCD5BC" stopOpacity="0" />
          </linearGradient>
          <filter id="dgBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <g className="dg-arc-t"><path d="M -80 820 C 30 650 230 515 470 450" fill="none" stroke="url(#dgGT)" strokeWidth="170" filter="url(#dgBlur)" /></g>
        <g className="dg-arc-b"><path d="M -80 1500 C 280 1510 650 1410 930 1150" fill="none" stroke="url(#dgGB)" strokeWidth="200" filter="url(#dgBlur)" /></g>
        <g fill="#FE6507">
          <g className="dg-ko">{LOGO_KO.map((d, i) => <path key={i} d={d} fillRule="evenodd" />)}</g>
          {LOGO_LETTERS.map((l, i) => (
            <path key={l.ch} className="dg-letter" d={l.d} fillRule="evenodd" style={{ animationDelay: `${0.35 + i * 0.16}s` }} />
          ))}
        </g>
      </svg>
    </div>
  );
};
