import React from 'react';

export const SegmentedBattery = ({ percentage = 78, showLabel = true, size = "md" }) => {
  const totalBars = 10;
  const activeBars = Math.round((percentage / 100) * totalBars);

  // Determine color theme based on battery level
  let activeColor = '#34C759'; // Green default (> 50%)
  let segmentClass = 'active-green';

  if (percentage <= 20) {
    activeColor = '#FF3B30'; // Red (< 20%)
    segmentClass = 'active-red';
  } else if (percentage <= 50) {
    activeColor = '#FE6807'; // Blaze Orange (20% ~ 50%)
    segmentClass = 'active-orange';
  }

  const barHeight = size === "sm" ? "10px" : size === "lg" ? "18px" : "14px";
  const barWidth = size === "sm" ? "5px" : size === "lg" ? "10px" : "7px";
  const gap = size === "sm" ? "2px" : "3px";

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
      {showLabel && (
        <span 
          style={{ 
            fontSize: size === 'sm' ? '12px' : '13px', 
            fontWeight: '700', 
            color: activeColor,
            fontVariantNumeric: 'tabular-nums' 
          }}
        >
          {percentage}%
        </span>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: gap }}>
        {Array.from({ length: totalBars }).map((_, idx) => {
          const isActive = idx < activeBars;
          return (
            <div
              key={idx}
              style={{
                width: barWidth,
                height: barHeight,
                borderRadius: '2px',
                backgroundColor: isActive ? activeColor : '#E5E5EA',
                transition: 'background-color 0.25s ease',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

