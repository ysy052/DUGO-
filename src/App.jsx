import React, { useState, useEffect, useRef } from 'react';
import { 
  Wifi, 
  Sparkles, 
  Smartphone, 
  Monitor, 
  Moon, 
  Sun,
  Home,
  CheckCircle2,
  Bell
} from 'lucide-react';

// Screen imports
import { Screen0HomeScreen } from './screens/Screen0HomeScreen';
import { Screen01Intro } from './screens/Screen01Intro';
import { Screen02Login } from './screens/Screen02Login';
import { Screen03HomeMap } from './screens/Screen03HomeMap';
import { Screen04ScooterDetail } from './screens/Screen04ScooterDetail';
import { Screen05RouteToScooter } from './screens/Screen05RouteToScooter';
import { Screen05QrScanner } from './screens/Screen05QrScanner';
import { Screen06FareInsurance } from './screens/Screen06FareInsurance';
import { Screen08BluetoothConnect } from './screens/Screen08BluetoothConnect';
import { Screen09DestinationSetting } from './screens/Screen09DestinationSetting';
import { Screen10DestinationResult } from './screens/Screen10DestinationResult';
import { Screen10Riding } from './screens/Screen10Riding';
import { Screen11ReturnAIAnalysis } from './screens/Screen11ReturnAIAnalysis';
import { Screen12ReturnFailure } from './screens/Screen12ReturnFailure';
import { Screen13ReturnSuccess } from './screens/Screen13ReturnSuccess';
import { Screen14MyPage } from './screens/Screen14MyPage';
import { Screen17PersonalInfo } from './screens/Screen17PersonalInfo';
import { Screen16Settings } from './screens/Screen16Settings';
import { Screen07PaymentMethod } from './screens/Screen07PaymentMethod';
import { Screen15RideHistory } from './screens/Screen15RideHistory';
import { Screen21RideHistoryDetail } from './screens/Screen21RideHistoryDetail';
import { ScreenSafetyGuide } from './screens/ScreenSafetyGuide';

import { sound } from './utils/soundEffects';

const SCOOTERS_DATA = [
  {
    id: 'A302',
    name: '킥보드 #A302',
    battery: 85,
    rangeKm: 31,
    distanceM: 45,
    walkMin: 1,
    locationName: '제1공학관 앞 지정 P존',
    returnPhoto: '/assets/return-photo-1.jpg',
    returnTime: '오늘 09:24 반납 완료 (18분 전)',
    x: 35,
    y: 42,
  },
  {
    id: 'B108',
    name: '킥보드 #B108',
    battery: 94,
    rangeKm: 35,
    distanceM: 160,
    walkMin: 3,
    locationName: '명진당(도서관) 정문 P존',
    returnPhoto: '/assets/return-photo-2.png',
    returnTime: '오늘 08:50 반납 완료 (52분 전)',
    x: 65,
    y: 28,
  },
  {
    id: 'C204',
    name: '킥보드 #C204',
    battery: 68,
    rangeKm: 24,
    distanceM: 80,
    walkMin: 2,
    locationName: '학생회관 측면 P존',
    returnPhoto: '/assets/return-photo-3.jpg',
    returnTime: '오늘 07:45 반납 완료 (2시간 전)',
    x: 20,
    y: 62,
  }
];

export default function App() {
  // Navigation State
  // 0: Springboard, 1: Intro, 2: Login, 3: Home/Map, 4: ScooterDetail, 5: RouteToScooter,
  // 6: QR Scan, 7: Insurance, 8: Bluetooth, 9: DestinationSetting, 10: DestinationResult,
  // 11: Riding, 12: Return Dialog (optional), 13: Return AI Analysis, 14: Return Failure,
  // 15: Return Success, 16: MyPage, 17: PersonalInfo, 18: Settings, 19: PaymentManagement,
  // 20: RideHistory, 21: RideHistoryDetail, 22: AIDemoLab
  const [currentScreen, setCurrentScreen] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [forceFailMode, setForceFailMode] = useState(false);

  // App-wide Toast Notification State
  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimeoutRef = useRef(null);

  const showToast = (message) => {
    sound.init();
    try {
      sound.playScanBlip();
    } catch (e) {}
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToast({ visible: true, message });
    toastTimeoutRef.current = setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 2500);
  };

  // Return navigation memory for payment management
  const [paymentReturnScreen, setPaymentReturnScreen] = useState(16);

  // User State
  const [user, setUser] = useState({
    name: '이서민',
    phone: '010-0000-0000',
    email: 'seomin@kakao.com',
    points: 2450,
    gender: 'female', // 'female' | 'male' — 주행 화면 라이더 캐릭터
  });

  // Selected vehicle & rental state
  const [selectedScooter, setSelectedScooter] = useState(SCOOTERS_DATA[0]);
  const [selectedInsurance, setSelectedInsurance] = useState('standard');
  const [destinationInfo, setDestinationInfo] = useState({
    destination: '명진당(도서관)',
    station: 'P1',
    distanceKm: '1.42',
    estMinutes: 6,
    hasDestination: false,
  });
  const [rideSummary, setRideSummary] = useState({
    formattedTime: '06:14',
    durationSeconds: 374,
    distanceKm: '1.42',
    fareWon: 900,
    scooterName: '킥보드 #A302',
  });
  const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);

  // Live status bar time
  const [timeStr, setTimeStr] = useState('09:41');
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      const h = String(d.getHours()).padStart(2, '0');
      const m = String(d.getMinutes()).padStart(2, '0');
      setTimeStr(`${h}:${m}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // 21 App Screens Controller chips
  const demoScreens = [
    { id: 0, label: '00. 아이폰 홈' },
    { id: 1, label: '01. 인트로' },
    { id: 2, label: '02. 간편 로그인' },
    { id: 3, label: '03. 홈/지도' },
    { id: 4, label: '04. 킥보드 상세' },
    { id: 5, label: '05. 킥보드 길찾기' },
    { id: 6, label: '06. QR 스캔' },
    { id: 7, label: '07. 보험 선택' },
    { id: 8, label: '08. 블루투스 연결' },
    { id: 9, label: '09. 목적지 설정' },
    { id: 10, label: '10. 목적지 결과' },
    { id: 11, label: '11. 주행중 화면' },
    { id: 13, label: '13. AI 분석 중' },
    { id: 14, label: '14. 반납 실패' },
    { id: 15, label: '15. 반납 성공' },
    { id: 16, label: '16. 마이페이지' },
    { id: 17, label: '17. 개인정보' },
    { id: 18, label: '18. 설정' },
    { id: 19, label: '19. 결제수단 관리' },
    { id: 20, label: '20. 이용 내역' },
    { id: 21, label: '21. 이용 내역 상세' },
    { id: 23, label: '23. 올바른 주차 가이드' },
  ];

  const handleScreenChange = (screenId) => {
    sound.init();
    setCurrentScreen(screenId);
  };

  // Screens that naturally have dark backgrounds regardless of global theme
  const naturallyDarkScreen = currentScreen === 6 || currentScreen === 11;
  const isDarkStatusBar = isDarkMode || naturallyDarkScreen;

  // Determine dynamic top spacer background color matching each screen seamlessly
  const getStatusBarBg = () => {
    if (isDarkMode) return '#0E0E11';
    if (currentScreen === 6) return '#000000'; // QR Scan viewfinder
    return '#fefef8'; // Standard canvas warm white
  };

  // Keep iOS PWA meta theme-color and root canvas background synced with the active screen
  useEffect(() => {
    const bg = getStatusBarBg();
    try {
      document.documentElement.style.backgroundColor = bg;
      document.body.style.backgroundColor = bg;
      const metaTheme = document.querySelectorAll('meta[name="theme-color"]');
      metaTheme.forEach(m => m.setAttribute('content', bg));
    } catch (e) {}
  }, [currentScreen, isDarkMode]);

  return (
    <div className={`app-viewport-wrapper ${isDarkMode ? 'dark-theme' : ''} ${isFullscreen ? 'fullscreen-active' : ''}`}>
      {/* Toast Notification Banner */}
      {toast.visible && (
        <div className={`app-toast-banner ${isDarkMode ? '' : 'light'}`}>
          <CheckCircle2 size={16} color="#34C759" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Floating Exit Button for Fullscreen Mode */}
      {isFullscreen && (
        <button
          onClick={() => setIsFullscreen(false)}
          style={{
            position: 'fixed',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: isDarkMode ? 'rgba(28,28,30,0.85)' : 'rgba(255,255,255,0.85)',
            color: isDarkMode ? '#FFFFFF' : '#090808',
            backdropFilter: 'blur(16px)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            zIndex: 10000,
            cursor: 'pointer'
          }}
          title="프레임 모드로 복귀"
        >
          <Smartphone size={16} />
        </button>
      )}

      {/* Top Demo Exhibition Controller Bar - Hidden in Fullscreen */}
      {!isFullscreen && (
        <div className="demo-controller-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginRight: '4px' }}>
            <Sparkles size={13} color="#FE6507" />
            <span style={{ fontSize: '11px', fontWeight: '800', color: '#FFFFFF' }}>DUGO 모바일 네비게이터:</span>
          </div>

          {demoScreens.map((s) => (
            <button
              key={s.id}
              onClick={() => handleScreenChange(s.id)}
              className={`demo-chip ${currentScreen === s.id ? 'active' : ''}`}
            >
              {s.label}
            </button>
          ))}

          {/* Dark Mode Quick Switch */}
          <button
            onClick={() => {
              sound.init();
              setIsDarkMode(!isDarkMode);
              showToast(!isDarkMode ? '다크 모드가 적용되었습니다.' : '라이트 모드가 적용되었습니다.');
            }}
            className="demo-chip"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '5px', 
              background: isDarkMode ? '#FE6507' : 'rgba(255,255,255,0.18)',
              color: '#FFFFFF'
            }}
            title="다크 모드 토글"
          >
            {isDarkMode ? <Sun size={12} /> : <Moon size={12} />}
            <span>{isDarkMode ? '라이트 모드' : '다크 모드'}</span>
          </button>

          {/* Frame Toggle */}
          <button
            onClick={() => {
              setIsFullscreen(!isFullscreen);
              showToast(!isFullscreen ? '전체화면 모드로 전환되었습니다.' : 'iPhone 18 Pro 프레임 모드로 복귀했습니다.');
            }}
            className="demo-chip"
            style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(254, 101, 7, 0.25)' }}
            title="모바일 프레임 토글"
          >
            {isFullscreen ? <Smartphone size={12} /> : <Monitor size={12} />}
            <span>{isFullscreen ? 'iPhone 18 Pro 프레임' : '전체화면'}</span>
          </button>
        </div>
      )}

      {/* iPhone Frame Container */}
      <div 
        className={`iphone-frame ${isFullscreen ? 'fullscreen-mode' : ''} ${isDarkMode ? 'dark-theme' : ''}`}
        style={{
          backgroundColor: getStatusBarBg()
        }}
      >
        {/* Screen Content Render Area (Full height with smart safe area padding) */}
        <div 
          className="screen-content"
          style={{
            backgroundColor: getStatusBarBg(),
            paddingTop: (!isFullscreen && ![0, 1, 3, 5, 6, 10, 11].includes(currentScreen)) ? '44px' : '0'
          }}
        >
          {/* Screen 00: iPhone Home SpringBoard */}
          {currentScreen === 0 && (
            <Screen0HomeScreen 
              onLaunchApp={() => setCurrentScreen(1)} 
            />
          )}

          {/* Screen 01: Intro / Splash Screen (using reference image) */}
          {currentScreen === 1 && (
            <Screen01Intro 
              onNext={() => setCurrentScreen(2)} 
            />
          )}

          {/* Screen 02: Simple Login Screen */}
          {currentScreen === 2 && (
            <Screen02Login 
              onLoginSuccess={(userData) => {
                setUser({ ...user, ...userData });
                showToast(`${userData.name || '이서민'}님 환영합니다!`);
                setCurrentScreen(3);
              }}
              onBack={() => setCurrentScreen(1)}
              isDarkMode={isDarkMode}
              showToast={showToast}
            />
          )}

          {/* Screen 03: Home / Map Screen */}
          {currentScreen === 3 && (
            <Screen03HomeMap 
              scooters={SCOOTERS_DATA}
              selectedScooter={selectedScooter}
              onSelectScooter={(scooter) => setSelectedScooter(scooter)}
              onOpenQr={() => {
                setDestinationInfo({ ...destinationInfo, hasDestination: false });
                setCurrentScreen(6);
              }}
              onOpenDestination={() => setCurrentScreen(9)}
              onOpenMyPage={() => setCurrentScreen(16)}
              onOpenDetail={() => setCurrentScreen(4)}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 04: Scooter Detail Screen */}
          {currentScreen === 4 && (
            <Screen04ScooterDetail 
              scooter={selectedScooter}
              onBack={() => setCurrentScreen(3)}
              onFindRoute={() => setCurrentScreen(5)}
              onRentClick={() => {
                setDestinationInfo({ ...destinationInfo, hasDestination: false });
                setCurrentScreen(6);
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 05: Route To Scooter (킥보드까지 길찾기) */}
          {currentScreen === 5 && (
            <Screen05RouteToScooter 
              scooter={selectedScooter}
              onBack={() => setCurrentScreen(4)}
              onStartRental={() => {
                setDestinationInfo({ ...destinationInfo, hasDestination: false });
                setCurrentScreen(6);
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 06: QR Code Scanner Screen */}
          {currentScreen === 6 && (
            <Screen05QrScanner 
              scooter={selectedScooter}
              onBack={() => setCurrentScreen(3)}
              onScanSuccess={() => setCurrentScreen(7)}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 07: Fare / Insurance Screen (Simplified rental flow: proceeds directly to Bluetooth!) */}
          {currentScreen === 7 && (
            <Screen06FareInsurance 
              scooter={selectedScooter}
              onBack={() => setCurrentScreen(6)}
              onContinue={(planData) => {
                setSelectedInsurance(planData.plan);
                // Directly proceed to Bluetooth pairing & unlock with auto-payment!
                setCurrentScreen(8);
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 08: Bluetooth Connection Screen */}
          {currentScreen === 8 && (
            <Screen08BluetoothConnect 
              scooter={selectedScooter}
              onConnected={() => setCurrentScreen(11)} // Proceeds directly to Riding screen!
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 09: Destination Setting Screen */}
          {currentScreen === 9 && (
            <Screen09DestinationSetting 
              onBack={() => setCurrentScreen(3)}
              onConfirmDestination={(destData) => {
                setDestinationInfo({ ...destData, hasDestination: true });
                setCurrentScreen(10);
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 10: Destination Result (추천 킥보드 / 추천 주차 스테이션 결과) */}
          {currentScreen === 10 && (
            <Screen10DestinationResult 
              destinationInfo={destinationInfo}
              recommendedScooter={selectedScooter}
              onBack={() => setCurrentScreen(9)}
              onSelectScooterAndRent={(scooter) => {
                setSelectedScooter(scooter);
                setDestinationInfo({ ...destinationInfo, hasDestination: true });
                setCurrentScreen(6); // QR Scan -> Insurance -> Bluetooth -> Riding with destination!
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 11: Riding Screen (주행중 화면) */}
          {currentScreen === 11 && (
            <Screen10Riding 
              scooter={selectedScooter}
              destinationInfo={destinationInfo}
              gender={user.gender}
              onFinishRide={(summary) => {
                setRideSummary(summary);
                setCurrentScreen(13); // Proceed to AI Analysis!
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 13: Return / AI Analysis Screen (AI 분석 중) */}
          {currentScreen === 13 && (
            <Screen11ReturnAIAnalysis 
              forceFailMode={forceFailMode}
              onToggleDemoMode={() => setForceFailMode(!forceFailMode)}
              onAnalysisComplete={(isSuccess) => {
                if (isSuccess) {
                  setCurrentScreen(15);
                } else {
                  setCurrentScreen(14);
                }
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 14: Return Failure Screen (반납 실패) */}
          {currentScreen === 14 && (
            <Screen12ReturnFailure 
              onRetake={() => {
                setForceFailMode(false);
                setCurrentScreen(13);
              }}
              onResolve={() => setCurrentScreen(15)}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 15: Return Success Screen (반납 성공 / 반납 완료) */}
          {currentScreen === 15 && (
            <Screen13ReturnSuccess 
              rideSummary={rideSummary}
              onBackToHome={() => {
                setForceFailMode(false);
                setDestinationInfo({ ...destinationInfo, hasDestination: false });
                setCurrentScreen(3);
              }}
              onViewHistory={() => setCurrentScreen(21)}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 16: My Page Screen (마이페이지) */}
          {currentScreen === 16 && (
            <Screen14MyPage 
              user={user}
              onBack={() => setCurrentScreen(3)}
              onOpenHistory={() => setCurrentScreen(20)}
              onOpenPayment={() => {
                setPaymentReturnScreen(16);
                setCurrentScreen(19);
              }}
              onOpenSettings={() => setCurrentScreen(18)}
              onOpenPersonalInfo={() => setCurrentScreen(17)}
              isDarkMode={isDarkMode}
              showToast={showToast}
            />
          )}

          {/* Screen 17: Personal Information Screen (개인정보) */}
          {currentScreen === 17 && (
            <Screen17PersonalInfo 
              user={user}
              onUpdateUser={(patch) => setUser((u) => ({ ...u, ...patch }))}
              onBack={() => setCurrentScreen(16)}
              onManagePayment={() => {
                setPaymentReturnScreen(17);
                setCurrentScreen(19);
              }}
              isDarkMode={isDarkMode}
              showToast={showToast}
            />
          )}

          {/* Screen 18: Settings Screen (설정) */}
          {currentScreen === 18 && (
            <Screen16Settings 
              onBack={() => setCurrentScreen(16)}
              isDarkMode={isDarkMode}
              onToggleDarkMode={() => {
                const nextMode = !isDarkMode;
                setIsDarkMode(nextMode);
                showToast(nextMode ? '다크 모드가 적용되었습니다.' : '라이트 모드가 적용되었습니다.');
              }}
              showToast={showToast}
            />
          )}

          {/* Screen 19: Payment Methods & Card Settings (결제수단 관리 / 카드 설정) */}
          {currentScreen === 19 && (
            <Screen07PaymentMethod 
              onBack={() => setCurrentScreen(paymentReturnScreen)}
              isDarkMode={isDarkMode}
              showToast={showToast}
            />
          )}

          {/* Screen 20: Ride History Screen (이용 내역) */}
          {currentScreen === 20 && (
            <Screen15RideHistory 
              onBack={() => setCurrentScreen(16)}
              onOpenDetail={(item) => {
                setSelectedHistoryItem(item);
                setCurrentScreen(21);
              }}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 21: Ride History Detail Screen (이용 내역 상세) */}
          {currentScreen === 21 && (
            <Screen21RideHistoryDetail 
              record={selectedHistoryItem}
              onBack={() => setCurrentScreen(20)}
              isDarkMode={isDarkMode}
            />
          )}

          {/* Screen 23: Parking Safety Guide (올바른 주차 가이드) */}
          {currentScreen === 23 && (
            <ScreenSafetyGuide 
              onBack={() => setCurrentScreen(3)}
              onRetryReturn={() => setCurrentScreen(13)}
              isDarkMode={isDarkMode}
            />
          )}
        </div>

        {/* iPhone Bottom Home Indicator Bar (Tap to return to iPhone Home Screen 0) */}
        <div 
          onClick={() => {
            sound.init();
            setCurrentScreen(0);
          }}
          className={`home-indicator ${isDarkStatusBar ? 'white' : ''}`}
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
          title="아이폰 홈 화면으로 이동"
        />
      </div>
    </div>
  );
}
