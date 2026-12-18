import React from 'react';
import { RIDER_VIEWBOX, RIDER_BODY, SPEED_LINES } from './riderArt';

// 성별(female | male)에 따라 라이더 일러스트를 보여주는 주행 화면용 씬
export const RiderScene = ({ gender = 'female', color = '#FE6507', style }) => {
  const body = RIDER_BODY[gender] || RIDER_BODY.female;
  return (
    <svg viewBox={RIDER_VIEWBOX} style={{ width: '100%', height: 'auto', overflow: 'visible', ...style }} role="img"
      aria-label={gender === 'male' ? '킥보드를 타는 남자 라이더' : '킥보드를 타는 여자 라이더'}>
      <style>{`
        @keyframes rsBob { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-9px) rotate(-0.6deg); } }
        @keyframes rsGround { to { stroke-dashoffset: -102; } }
        @keyframes rsSpeed { 0% { opacity: 0; transform: translateX(34px); } 30% { opacity: 1; } 100% { opacity: 0; transform: translateX(-46px); } }
        .rs-body { transform-box: fill-box; transform-origin: 50% 100%; animation: rsBob 1.1s ease-in-out infinite; }
        .rs-ground { animation: rsGround 0.7s linear infinite; }
        .rs-speed { animation: rsSpeed 0.9s ease-out infinite; }
      `}</style>
      {SPEED_LINES.map((s, i) => (
        <rect key={i} className="rs-speed" x={s.x} y={s.y} width={s.w} height={28} rx={14} fill={color}
          style={{ animationDelay: `${i * 0.22}s` }} />
      ))}
      <path className="rs-body" d={body} fill={color} fillRule="evenodd" />
      <line className="rs-ground" x1={20} y1={1182} x2={1080} y2={1182} stroke={color} strokeWidth={12} strokeDasharray="56 46" />
    </svg>
  );
};
