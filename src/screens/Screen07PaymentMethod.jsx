import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Plus, Trash2, Check, ShieldCheck, ChevronRight, X, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEffects';

export const Screen07PaymentMethod = ({ 
  onBack, 
  isDarkMode = false,
  showToast 
}) => {
  const [cards, setCards] = useState([
    { id: 'c1', name: '신한카드 Deep Dream', number: '•••• 4521', type: '신용카드', isDefault: true, bg: 'linear-gradient(135deg, #1A3B70 0%, #0E2140 100%)' },
    { id: 'c2', name: '현대카드 ZERO', number: '•••• 8019', type: '체크카드', isDefault: false, bg: 'linear-gradient(135deg, #2D2D31 0%, #151517 100%)' },
  ]);
  const [selectedCardId, setSelectedCardId] = useState('c1');
  const [autoPayEnabled, setAutoPayEnabled] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // New card form states
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardExpiry, setNewCardExpiry] = useState('');
  const [newCardName, setNewCardName] = useState('국민카드');

  const handleDeleteCard = (cardId, e) => {
    e.stopPropagation();
    if (cards.length <= 1) {
      showToast?.('최소 1개의 결제 수단이 등록되어 있어야 합니다.');
      return;
    }
    sound.init();
    const deletedCard = cards.find(c => c.id === cardId);
    const updated = cards.filter(c => c.id !== cardId);
    setCards(updated);
    if (selectedCardId === cardId) {
      setSelectedCardId(updated[0].id);
    }
    showToast?.(`${deletedCard?.name || '카드'}가 삭제되었습니다.`);
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    sound.init();
    const cardTitle = newCardName || '신규 등록 카드';
    const newCard = {
      id: `c_${Date.now()}`,
      name: cardTitle,
      number: `•••• ${newCardNumber.slice(-4) || '9999'}`,
      type: '신용/체크',
      isDefault: false,
      bg: 'linear-gradient(135deg, #FE6507 0%, #C44500 100%)'
    };
    setCards([...cards, newCard]);
    setSelectedCardId(newCard.id);
    setShowAddModal(false);
    setNewCardNumber('');
    setNewCardExpiry('');
    showToast?.(`'${cardTitle}'가 성공적으로 등록되었습니다.`);
  };

  const handleSaveAndBack = () => {
    sound.init();
    showToast?.('결제수단 설정이 완료되었습니다.');
    onBack();
  };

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
            결제수단 관리 / 카드 설정
          </span>
          <div style={{ width: '36px' }} />
        </div>

        {/* Visual Selected Card Showcase */}
        {cards.find(c => c.id === selectedCardId) && (
          <div style={{
            background: cards.find(c => c.id === selectedCardId).bg,
            borderRadius: '20px',
            padding: '20px',
            color: '#FFFFFF',
            boxShadow: '0 10px 24px rgba(0, 0, 0, 0.25)',
            marginBottom: '20px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
              <span style={{ fontSize: '14px', fontWeight: '700', letterSpacing: '0.5px' }}>
                {cards.find(c => c.id === selectedCardId).name}
              </span>
              <CreditCard size={22} color="#FFFFFF" opacity={0.8} />
            </div>

            <div style={{ fontSize: '18px', fontWeight: '600', letterSpacing: '3px', marginBottom: '14px' }}>
              {cards.find(c => c.id === selectedCardId).number}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div style={{ fontSize: '9px', opacity: 0.6 }}>CARD HOLDER</div>
                <div style={{ fontSize: '12px', fontWeight: '600' }}>KIM MIN JI</div>
              </div>
              <div style={{
                fontSize: '11px',
                fontWeight: '700',
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: '3px 8px',
                borderRadius: '8px'
              }}>
                대표 결제 카드
              </div>
            </div>
          </div>
        )}

        {/* Registered Card List Section */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
              등록된 결제 카드 목록
            </span>
            <button
              onClick={() => setShowAddModal(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                background: 'none',
                border: 'none',
                color: '#FE6507',
                fontSize: '13px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              <Plus size={15} />
              <span>새 카드 등록</span>
            </button>
          </div>

          {/* Cards List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {cards.map((card) => {
              const isSelected = selectedCardId === card.id;
              return (
                <div
                  key={card.id}
                  onClick={() => {
                    setSelectedCardId(card.id);
                    sound.init();
                    showToast?.(`${card.name}이(가) 대표 결제 카드로 설정되었습니다.`);
                  }}
                  style={{
                    backgroundColor: cardBg,
                    borderRadius: '16px',
                    padding: '13px 16px',
                    border: isSelected ? '2px solid #FE6507' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      border: isSelected ? '5px solid #FE6507' : `2px solid ${isDarkMode ? '#3A3A3C' : '#D1D1D6'}`, 
                      backgroundColor: '#fefef8'
                    }} />
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
                        {card.name}
                      </div>
                      <div style={{ fontSize: '11px', color: textSecondary }}>
                        {card.number} · {card.type}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleDeleteCard(card.id, e)}
                    title="카드 삭제"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: textSecondary,
                      cursor: 'pointer',
                      padding: '6px'
                    }}
                    className="hover:text-red-500"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Auto Payment Setting in Payment Methods Screen */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          backgroundColor: cardBg,
          borderRadius: '18px',
          border: 'none',
          marginBottom: '20px'
        }}>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: textPrimary }}>
              원클릭 자동 결제 사용
            </div>
            <div style={{ fontSize: '11px', color: textSecondary, marginTop: '2px' }}>
              킥보드 반납 시 선택한 카드로 요금이 자동 결제됩니다.
            </div>
          </div>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={autoPayEnabled} 
              onChange={(e) => {
                const nextVal = e.target.checked;
                setAutoPayEnabled(nextVal);
                showToast?.(nextVal ? '원클릭 자동결제가 켜졌습니다.' : '원클릭 자동결제가 꺼졌습니다.');
              }} 
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      {/* Bottom Save / Back Button (Stays inside settings, NEVER goes to bluetooth!) */}
      <div>
        <button
          onClick={handleSaveAndBack}
          className="btn-primary-black"
          style={{
            padding: '16px',
            borderRadius: '28px',
            fontSize: '15px',
            fontWeight: '700',
          }}
        >
          <span>설정 완료</span>
        </button>
      </div>

      {/* Add Card Modal */}
      {showAddModal && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(8px)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: cardBg,
            borderRadius: '24px',
            padding: '24px',
            border: 'none',
            boxShadow: '0 20px 40px rgba(0,0,0,0.18)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '17px', fontWeight: '700', color: textPrimary }}>새 결제 카드 등록</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                style={{ background: 'none', border: 'none', color: textSecondary, cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddCard} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: textSecondary }}>카드사/별칭</label>
                <input
                  type="text"
                  value={newCardName}
                  onChange={(e) => setNewCardName(e.target.value)}
                  placeholder="예: KB국민 노리2"
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                    border: 'none',
                    color: textPrimary,
                    fontSize: '14px',
                    marginTop: '4px',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: textSecondary }}>카드 번호</label>
                <input
                  type="text"
                  value={newCardNumber}
                  onChange={(e) => setNewCardNumber(e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '12px',
                    backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                    border: 'none',
                    color: textPrimary,
                    fontSize: '14px',
                    marginTop: '4px',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: '700', color: textSecondary }}>유효기간 (MM/YY)</label>
                  <input
                    type="text"
                    value={newCardExpiry}
                    onChange={(e) => setNewCardExpiry(e.target.value)}
                    placeholder="12/28"
                    maxLength={5}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '12px',
                      backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                      border: 'none',
                      color: textPrimary,
                      fontSize: '14px',
                      marginTop: '4px',
                      outline: 'none'
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: '700', color: textSecondary }}>CVC (3자리)</label>
                  <input
                    type="password"
                    placeholder="•••"
                    maxLength={3}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '12px',
                      backgroundColor: isDarkMode ? '#2C2C2E' : '#fefef8',
                      border: 'none',
                      color: textPrimary,
                      fontSize: '14px',
                      marginTop: '4px',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary-orange"
                style={{ padding: '14px', borderRadius: '20px', marginTop: '10px' }}
              >
                카드 등록 완료
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
