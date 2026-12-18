import React from 'react';
import { MapPin, Navigation, Zap, Sparkles } from 'lucide-react';

export const CampusMap = ({ 
  selectedScooterId, 
  onSelectScooter, 
  showRoute = false,
  routeType = 'riding', // 'riding' | 'walking'
  scooters = [],
  showParkingStations = true,
  selectedStationId = null,
  onSelectStation,
  destination = null,
  isDarkMode = false,
  userLocation = { x: 30, y: 70 },
  targetLocation = null,
  isRiding = false
}) => {
  // Designated Recommended Parking Stations on Campus
  const parkingStations = [
    { id: 'P1', name: '명진당(도서관) P존', x: 64, y: 22, reward: '+150P', capacity: '5대 여유' },
    { id: 'P2', name: '제1공학관 정문 P존', x: 35, y: 38, reward: '+150P', capacity: '3대 여유' },
    { id: 'P3', name: '학생회관 앞 P존', x: 18, y: 58, reward: '+150P', capacity: '8대 여유' },
    { id: 'P4', name: '창조예술관 P존', x: 78, y: 64, reward: '+150P', capacity: '4대 여유' },
  ];

  // Palette configs
  const bg = isDarkMode ? '#111215' : '#E8ECE6';
  const gridLine = isDarkMode ? '#1E2026' : '#DEE2DA';
  const grass = isDarkMode ? '#19241C' : '#D5E5D0';
  const grassLight = isDarkMode ? '#1D2A20' : '#DFECDC';
  const roadBorder = isDarkMode ? '#242730' : '#D1D5CD';
  const roadSurface = isDarkMode ? '#1E2026' : '#FFFFFF';
  const laneDivider = isDarkMode ? '#333742' : '#F0F2EE';
  const sidewalk = isDarkMode ? '#181A20' : '#EFF1EC';
  const bldgBg = isDarkMode ? '#262933' : '#FFFFFF';
  const bldgBorder = isDarkMode ? '#393E4D' : '#CFD4CA';
  const bldgRoof = isDarkMode ? '#2D313D' : '#F5F7F3';
  const textColor = isDarkMode ? '#E5E5EA' : '#2D312E';

  return (
    <div style={{ 
      position: 'relative', 
      width: '100%', 
      height: '100%', 
      overflow: 'hidden', 
      backgroundColor: bg,
      transition: 'background-color 0.3s ease'
    }}>
      <svg 
        viewBox="0 0 400 520" 
        style={{ width: '100%', height: '100%', display: 'block' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="city-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={gridLine} strokeWidth="0.6" />
          </pattern>

          {/* Crosswalk Pattern */}
          <pattern id="crosswalk-h" width="8" height="16" patternUnits="userSpaceOnUse">
            <rect x="1" y="2" width="6" height="12" fill="#FFFFFF" opacity="0.9" rx="1" />
          </pattern>

          {/* Linear Gradients for 3D depth */}
          <linearGradient id="bldgShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(0,0,0,0.02)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.12)" />
          </linearGradient>

          {/* User Location Radar Pulse */}
          <radialGradient id="userGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 122, 255, 0.4)" />
            <stop offset="100%" stopColor="rgba(0, 122, 255, 0)" />
          </radialGradient>
        </defs>

        {/* 1. Base Ground */}
        <rect width="400" height="520" fill={bg} />
        <rect width="400" height="520" fill="url(#city-grid)" />

        {/* 2. Landscaped Hills & Parks with Trees */}
        {/* West Park */}
        <path d="M 0 50 Q 70 20 140 45 L 130 180 Q 40 190 0 140 Z" fill={grass} />
        <path d="M 10 70 Q 60 45 110 65 L 100 160 Q 35 170 10 130 Z" fill={grassLight} opacity="0.8" />
        {/* East Park */}
        <path d="M 270 180 Q 380 150 400 240 L 350 380 Q 250 350 260 220 Z" fill={grass} />
        <path d="M 290 200 Q 370 175 390 245 L 340 355 Q 265 330 280 230 Z" fill={grassLight} opacity="0.8" />
        {/* Central Fountain Lawn */}
        <circle cx="190" cy="250" r="48" fill={grass} />
        <circle cx="190" cy="250" r="38" fill={grassLight} />
        <circle cx="190" cy="250" r="16" fill={isDarkMode ? '#1B2C38' : '#CBE2EF'} stroke="#A8CEE5" strokeWidth="2" />
        <circle cx="190" cy="250" r="6" fill="#FFFFFF" />

        {/* Campus Trees (Clusters of green circles) */}
        <g opacity="0.85">
          <circle cx="50" cy="80" r="8" fill="#588B52" />
          <circle cx="62" cy="74" r="6" fill="#67A360" />
          <circle cx="55" cy="92" r="7" fill="#4B7746" />
          <circle cx="100" cy="110" r="7" fill="#588B52" />
          <circle cx="112" cy="118" r="8" fill="#67A360" />
          
          <circle cx="310" cy="210" r="9" fill="#588B52" />
          <circle cx="325" cy="218" r="7" fill="#67A360" />
          <circle cx="340" cy="280" r="8" fill="#4B7746" />
          <circle cx="352" cy="290" r="9" fill="#588B52" />
        </g>

        {/* 3. Sidewalks & Pedestrian Paths */}
        <path fill="none" 
          d="M 50 520 L 60 380 L 130 260 L 200 210 L 320 180 L 400 170" 
          stroke={sidewalk} 
          strokeWidth="38" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path fill="none" 
          d="M 0 330 L 170 330 L 270 440 L 400 450" 
          stroke={sidewalk} 
          strokeWidth="28" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />

        {/* 4. Main Paved Roads with Border & Surface */}
        {/* Main Campus Boulevard (명지대로) */}
        <path fill="none" 
          d="M 50 520 L 60 380 L 130 260 L 200 210 L 320 180 L 400 170" 
          stroke={roadBorder} 
          strokeWidth="30" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path fill="none" 
          d="M 50 520 L 60 380 L 130 260 L 200 210 L 320 180 L 400 170" 
          stroke={roadSurface} 
          strokeWidth="24" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* Yellow Dashed Centerline */}
        <path 
          d="M 50 520 L 60 380 L 130 260 L 200 210 L 320 180 L 400 170" 
          stroke="#F2C94C" 
          strokeWidth="1.5" 
          strokeDasharray="6 6" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          fill="none" 
        />

        {/* Secondary Cross Road */}
        <path fill="none" 
          d="M 0 330 L 170 330 L 270 440 L 400 450" 
          stroke={roadBorder} 
          strokeWidth="20" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path fill="none" 
          d="M 0 330 L 170 330 L 270 440 L 400 450" 
          stroke={roadSurface} 
          strokeWidth="16" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* White Dashed Lane Divider */}
        <path 
          d="M 0 330 L 170 330 L 270 440 L 400 450" 
          stroke={laneDivider} 
          strokeWidth="1.5" 
          strokeDasharray="5 5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          fill="none" 
        />

        {/* Library North Access Road */}
        <path fill="none" 
          d="M 130 260 L 140 70 L 290 70" 
          stroke={roadSurface} 
          strokeWidth="14" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />

        {/* Crosswalks at Intersections */}
        <rect x="52" y="360" width="22" height="12" fill="url(#crosswalk-h)" transform="rotate(-15 52 360)" />
        <rect x="122" y="248" width="18" height="14" fill="url(#crosswalk-h)" transform="rotate(25 122 248)" />
        <rect x="195" y="198" width="18" height="12" fill="url(#crosswalk-h)" transform="rotate(-18 195 198)" />

        {/* Dedicated Green Mobility / Scooter Bike Lane */}
        <path 
          d="M 64 520 L 74 380 L 142 260 L 210 210 L 330 180" 
          stroke="#FE6507" 
          strokeWidth="2.5" 
          strokeDasharray="5 4" 
          fill="none" 
          opacity="0.8"
        />

        {/* 5. Campus Buildings with 3D Depth */}
        {/* 명진당 (중앙도서관) */}
        <g>
          {/* Shadow */}
          <rect x="214" y="80" width="86" height="60" rx="8" fill="rgba(0,0,0,0.08)" />
          {/* Base */}
          <rect x="210" y="75" width="86" height="60" rx="8" fill={bldgBg} stroke={bldgBorder} strokeWidth="1.5" />
          <rect x="222" y="83" width="62" height="44" rx="4" fill={bldgRoof} />
          {/* Solar / architectural lines */}
          <line x1="230" y1="95" x2="276" y2="95" stroke={bldgBorder} strokeWidth="0.8" />
          <line x1="230" y1="105" x2="276" y2="105" stroke={bldgBorder} strokeWidth="0.8" />
          <line x1="230" y1="115" x2="276" y2="115" stroke={bldgBorder} strokeWidth="0.8" />
          <text x="253" y="123" textAnchor="middle" fontSize="10" fontWeight="800" fill={textColor}>명진당(도서관)</text>
        </g>

        {/* 제1공학관 */}
        <g>
          <rect x="68" y="110" width="64" height="50" rx="6" fill="rgba(0,0,0,0.08)" />
          <rect x="65" y="105" width="64" height="50" rx="6" fill={bldgBg} stroke={bldgBorder} strokeWidth="1.5" />
          <rect x="73" y="112" width="48" height="36" rx="3" fill={bldgRoof} />
          <text x="97" y="133" textAnchor="middle" fontSize="10" fontWeight="800" fill={textColor}>제1공학관</text>
        </g>

        {/* 학생회관 */}
        <g>
          <rect x="21" y="240" width="60" height="62" rx="6" fill="rgba(0,0,0,0.08)" />
          <rect x="18" y="235" width="60" height="62" rx="6" fill={bldgBg} stroke={bldgBorder} strokeWidth="1.5" />
          <rect x="26" y="243" width="44" height="46" rx="3" fill={bldgRoof} />
          <text x="48" y="270" textAnchor="middle" fontSize="10" fontWeight="800" fill={textColor}>학생회관</text>
        </g>

        {/* 창조예술관 */}
        <g>
          <rect x="309" y="260" width="76" height="58" rx="6" fill="rgba(0,0,0,0.08)" />
          <rect x="305" y="255" width="76" height="58" rx="6" fill={bldgBg} stroke={bldgBorder} strokeWidth="1.5" />
          <rect x="315" y="263" width="56" height="42" rx="3" fill={bldgRoof} />
          <text x="343" y="288" textAnchor="middle" fontSize="10" fontWeight="800" fill={textColor}>창조예술관</text>
        </g>

        {/* Plaza Central text */}
        <text x="190" y="254" textAnchor="middle" fontSize="11" fontWeight="700" fill={isDarkMode ? '#9DA3B4' : '#6A7D63'} letterSpacing="0.5">
          중앙광장 분수대
        </text>

        {/* 6. Active Routes Rendering */}
        {showRoute && (
          <g>
            {routeType === 'walking' ? (
              /* Walking path from user location to scooter (Blue dashed line with dots) */
              <>
                <path 
                  d="M 120 360 L 126 310 L 140 220" 
                  stroke="#007AFF" 
                  strokeWidth="4" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeDasharray="4 6"
                  fill="none" 
                />
                <circle cx="140" cy="220" r="7" fill="#007AFF" />
                <circle cx="140" cy="220" r="3.5" fill="#FFFFFF" />
              </>
            ) : (
              /* Riding route from start to destination (Vivid Orange Line with arrows) */
              <>
                <path 
                  d="M 120 360 L 135 255 L 205 205 L 235 150" 
                  stroke="#FE6507" 
                  strokeWidth="5.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeDasharray="7 5"
                  fill="none" 
                />
                {/* Destination Pin Flag */}
                <circle cx="235" cy="150" r="10" fill="#FE6507" />
                <circle cx="235" cy="150" r="4.5" fill="#FFFFFF" />
                <text x="235" y="138" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FE6507">목적지</text>
              </>
            )}
          </g>
        )}

        {/* 7. Realistic User Current Location Marker */}
        <g transform={`translate(${userLocation.x * 4}, ${userLocation.y * 5.2})`}>
          {/* Radar ripple */}
          <circle cx="0" cy="0" r="22" fill="url(#userGlow)" className="radar-ping" />
          {/* Heading directional cone */}
          <path d="M 0 0 L -10 -22 A 24 24 0 0 1 10 -22 Z" fill="rgba(0, 122, 255, 0.28)" />
          {/* Center Blue Dot */}
          <circle cx="0" cy="0" r="8" fill="#007AFF" stroke="#FFFFFF" strokeWidth="2.5" />
          {!isRiding && (
            <text x="0" y="20" textAnchor="middle" fontSize="10" fontWeight="800" fill="#007AFF">내 위치</text>
          )}
        </g>
      </svg>

      {/* Recommended Parking Stations (HTML Badges) */}
      {showParkingStations && parkingStations.map((station) => {
        const isSelected = selectedStationId === station.id;
        return (
          <div
            key={station.id}
            onClick={() => onSelectStation && onSelectStation(station)}
            style={{
              position: 'absolute',
              left: `${station.x}%`,
              top: `${station.y}%`,
              transform: 'translate(-50%, -50%)',
              cursor: 'pointer',
              zIndex: isSelected ? 35 : 22,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transition: 'transform 0.2s ease',
            }}
            className="hover:scale-105 active:scale-95"
          >
            {/* Reward Pill */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
              padding: '2.5px 7px',
              backgroundColor: '#34C759',
              color: '#FFFFFF',
              borderRadius: '10px',
              fontSize: '10px',
              fontWeight: '800',
              boxShadow: '0 2px 8px rgba(52, 199, 89, 0.45)',
              whiteSpace: 'nowrap',
              marginBottom: '3px',
            }}>
              <Sparkles size={9} />
              <span>{station.reward}</span>
            </div>

            {/* Station Icon Badge */}
            <div style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              backgroundColor: isSelected ? '#1B873F' : '#34C759',
              border: isSelected ? '3px solid #FE6507' : '2px solid #FFFFFF',
              boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: '800',
              fontSize: '12px',
            }}>
              P
            </div>

            {/* Station Label */}
            <div style={{
              fontSize: '9.5px',
              fontWeight: '700',
              color: isDarkMode ? '#FFFFFF' : '#090808',
              backgroundColor: isDarkMode ? 'rgba(28,28,30,0.92)' : 'rgba(255,255,255,0.95)',
              padding: '1px 6px',
              borderRadius: '6px',
              marginTop: '2px',
              whiteSpace: 'nowrap',
              boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            }}>
              {station.name}
            </div>
          </div>
        );
      })}

      {/* Visible Nearby Scooters with Small Silhouette Model Icons */}
      {scooters.map((scooter) => {
        const isSelected = selectedScooterId === scooter.id;
        const isLow = scooter.battery <= 20;
        const isMid = scooter.battery > 20 && scooter.battery <= 50;
        const batteryColor = isLow ? '#FF3B30' : isMid ? '#FE6507' : '#34C759';

        return (
          <div
            key={scooter.id}
            onClick={() => onSelectScooter && onSelectScooter(scooter)}
            style={{
              position: 'absolute',
              left: `${scooter.x}%`,
              top: `${scooter.y}%`,
              transform: 'translate(-50%, -100%)',
              cursor: 'pointer',
              zIndex: isSelected ? 40 : 25,
              transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="hover:scale-110 active:scale-95"
          >
            {/* Scooter Badge Pill with Small Scooter Model Icon */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                padding: '4px 8px 4px 6px',
                backgroundColor: isSelected ? '#FE6507' : (isDarkMode ? '#222328' : '#fefef8'),
                color: isSelected ? '#FFFFFF' : (isDarkMode ? '#FFFFFF' : '#090808'),
                borderRadius: '20px',
                boxShadow: isSelected 
                  ? '0 8px 20px rgba(254, 101, 7, 0.5)' 
                  : '0 4px 14px rgba(0, 0, 0, 0.18)',
                border: isSelected 
                  ? '2px solid #FFFFFF' 
                  : `1.5px solid ${isDarkMode ? '#333742' : '#E5E5EA'}`,
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
              }}
            >
              {/* Clean Vector Scooter Silhouette Icon (Not App Icon) */}
              <div style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                backgroundColor: isSelected ? 'rgba(255,255,255,0.25)' : (isDarkMode ? '#333742' : '#F2F2F7'),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={isSelected ? '#FFFFFF' : '#FE6507'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  {/* Rear Wheel */}
                  <circle cx="5" cy="19" r="2.5" fill={isSelected ? '#FFFFFF' : '#FE6507'} />
                  {/* Front Wheel */}
                  <circle cx="19" cy="19" r="2.5" fill={isSelected ? '#FFFFFF' : '#FE6507'} />
                  {/* Deck */}
                  <line x1="5" y1="19" x2="19" y2="19" />
                  {/* Stem */}
                  <line x1="17" y1="19" x2="14" y2="5" />
                  {/* Handlebar */}
                  <line x1="10" y1="5" x2="17" y2="5" />
                </svg>
              </div>

              {/* Battery % with colored dot */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: isSelected ? '#FFFFFF' : batteryColor }} />
                <span style={{ fontSize: '11px', fontWeight: '800', letterSpacing: '-0.2px' }}>
                  {scooter.battery}%
                </span>
              </div>
            </div>

            {/* Pointer arrow pin */}
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: '5px solid transparent',
                borderRight: '5px solid transparent',
                borderTop: `6px solid ${isSelected ? '#FE6507' : (isDarkMode ? '#222328' : '#FFFFFF')}`,
                margin: '0 auto',
              }}
            />

            {/* Ripple Pulse when selected */}
            {isSelected && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translate(-50%, -2px)',
                  width: '26px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(254, 101, 7, 0.4)',
                  filter: 'blur(1px)'
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
