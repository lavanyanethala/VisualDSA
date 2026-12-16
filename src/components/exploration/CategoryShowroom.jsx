// =========================================================================
// VisualDSA - CategoryShowroom.jsx
// Interactive Spotlight Icon Showcase for All 10 DSA Topics
// =========================================================================
import React, { useState } from 'react';
import { DSA_CATEGORIES } from '../../data/categories.js';
import { ALGORITHM_CATALOG } from '../../data/algorithms.js';
import { SoundEngine } from '../../engine/SoundEngine.js';
import { ConceptIllustration } from '../common/ConceptIllustration.jsx';

function TopicIcon({ categoryId, accentColor }) {
  const stroke = accentColor || '#5B3FD6';
  switch (categoryId) {
    case 'sorting':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect x="5" y="20" width="5" height="10" rx="2" fill="#C9C3D6" />
          <rect x="12" y="13" width="5" height="17" rx="2" fill={stroke} />
          <rect x="19" y="16" width="5" height="14" rx="2" fill="#1B1630" />
          <rect x="26" y="7" width="5" height="23" rx="2" fill="#22A06B" />
        </svg>
      );
    case 'searching':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="16" cy="16" r="8" stroke={stroke} strokeWidth="2.6" fill="#FFFFFF" />
          <line x1="22" y1="22" x2="29" y2="29" stroke="#1B1630" strokeWidth="3" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.5" fill="#22A06B" />
        </svg>
      );
    case 'linked-lists':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="8" cy="18" r="4.5" fill="#FFFFFF" stroke={stroke} strokeWidth="2.2" />
          <circle cx="18" cy="18" r="4.5" fill={stroke} stroke={stroke} strokeWidth="2.2" />
          <circle cx="28" cy="18" r="4.5" fill="#FFFFFF" stroke="#1B1630" strokeWidth="2.2" />
          <line x1="12.5" y1="18" x2="13.5" y2="18" stroke="#1B1630" strokeWidth="2" />
          <line x1="22.5" y1="18" x2="23.5" y2="18" stroke="#1B1630" strokeWidth="2" />
        </svg>
      );
    case 'stack-and-queue':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect x="8" y="23" width="20" height="5.5" rx="2.5" fill="#C9C3D6" />
          <rect x="8" y="15.5" width="20" height="5.5" rx="2.5" fill={stroke} />
          <rect x="8" y="8" width="20" height="5.5" rx="2.5" fill="#1B1630" />
        </svg>
      );
    case 'trees':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <line x1="18" y1="9" x2="10" y2="19" stroke="#C9C3D6" strokeWidth="2" />
          <line x1="18" y1="9" x2="26" y2="19" stroke="#C9C3D6" strokeWidth="2" />
          <line x1="10" y1="19" x2="7" y2="27" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="10" y1="19" x2="14" y2="27" stroke="#C9C3D6" strokeWidth="1.6" />
          <circle cx="18" cy="9" r="4" fill="#22A06B" />
          <circle cx="10" cy="19" r="3.5" fill={stroke} />
          <circle cx="26" cy="19" r="3.5" fill={stroke} />
          <circle cx="7" cy="27" r="2.8" fill="#1B1630" />
          <circle cx="14" cy="27" r="2.8" fill="#1B1630" />
        </svg>
      );
    case 'heaps':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <line x1="18" y1="9" x2="10" y2="25" stroke="#C9C3D6" strokeWidth="2" />
          <line x1="18" y1="9" x2="26" y2="25" stroke="#C9C3D6" strokeWidth="2" />
          <line x1="10" y1="25" x2="26" y2="25" stroke="#C9C3D6" strokeWidth="2" />
          <circle cx="18" cy="9" r="4.5" fill="#1B1630" />
          <circle cx="10" cy="25" r="4" fill={stroke} />
          <circle cx="26" cy="25" r="4" fill={stroke} />
        </svg>
      );
    case 'graphs':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <line x1="9" y1="11" x2="26" y2="10" stroke="#C9C3D6" strokeWidth="1.8" />
          <line x1="9" y1="11" x2="13" y2="26" stroke="#C9C3D6" strokeWidth="1.8" />
          <line x1="26" y1="10" x2="25" y2="25" stroke="#C9C3D6" strokeWidth="1.8" />
          <line x1="13" y1="26" x2="25" y2="25" stroke="#C9C3D6" strokeWidth="1.8" />
          <line x1="9" y1="11" x2="25" y2="25" stroke="#C9C3D6" strokeWidth="1.8" />
          <circle cx="9" cy="11" r="3.8" fill={stroke} />
          <circle cx="26" cy="10" r="3.8" fill="#22A06B" />
          <circle cx="13" cy="26" r="3.8" fill="#1B1630" />
          <circle cx="25" cy="25" r="3.8" fill="#FFFFFF" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'hashing':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <line x1="13" y1="7" x2="11" y2="29" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="24" y1="7" x2="22" y2="29" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="7" y1="14" x2="29" y2="14" stroke="#1B1630" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="6" y1="22" x2="28" y2="22" stroke="#1B1630" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'recursion-and-backtracking':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M25 13A9 9 0 1 0 26.5 21" stroke={stroke} strokeWidth="2.6" strokeLinecap="round" />
          <polyline points="21,13 26,13 26,8" stroke="#1B1630" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="18" r="3" fill="#22A06B" />
        </svg>
      );
    case 'dynamic-programming':
    default:
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect x="7" y="7" width="9" height="9" rx="2.5" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.6" />
          <rect x="20" y="7" width="9" height="9" rx="2.5" fill="#EFEAF8" stroke={stroke} strokeWidth="1.6" />
          <rect x="7" y="20" width="9" height="9" rx="2.5" fill="#EFEAF8" stroke={stroke} strokeWidth="1.6" />
          <rect x="20" y="20" width="9" height="9" rx="2.5" fill="#1B1630" stroke="#1B1630" strokeWidth="1.6" />
        </svg>
      );
  }
}

export function CategoryShowroom({ onSelectCategory }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const isAnyHovered = hoveredIndex !== null;

  const handleCardClick = (cat) => {
    SoundEngine.instance.playClick();
    SoundEngine.instance.playSuccessChime();
    onSelectCategory(cat.id);
  };

  const handleCardHover = (idx) => {
    setHoveredIndex(idx);
    SoundEngine.instance.playCategoryHover(idx);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 4vw 32px 4vw',
        boxSizing: 'border-box',
        overflowY: 'auto',
        overflowX: 'hidden',
        zIndex: 10
      }}
    >
      {/* Top Heading (gently blurs when spotlighting an item, like the reference video) */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '36px',
          flexShrink: 0,
          filter: isAnyHovered ? 'blur(3px)' : 'none',
          opacity: isAnyHovered ? 0.35 : 1,
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none'
        }}
      >
        <h2 style={{
          fontSize: 'clamp(28px, 3.6vw, 38px)',
          fontWeight: 700,
          margin: '0 0 6px 0',
          letterSpacing: '-0.8px',
          color: '#1B1630',
          fontFamily: "'Bricolage Grotesque', sans-serif"
        }}>
          DSA Topics
        </h2>
        <p style={{
          margin: 0,
          fontSize: '14px',
          color: '#5C566E',
          fontFamily: "'DM Sans', sans-serif"
        }}>
          Select a topic to view and visualize its algorithms.
        </p>
      </div>

      {/* Centered Spotlight Icon Grid (5 x 2 on desktop) */}
      <div
        onMouseLeave={() => setHoveredIndex(null)}
        style={{
          width: '100%',
          maxWidth: '1020px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 184px))',
          justifyContent: 'center',
          rowGap: '40px',
          columnGap: '22px',
          position: 'relative'
        }}
      >
        {DSA_CATEGORIES.map((cat, idx) => {
          const isFocused = hoveredIndex === idx;
          const isBlurred = isAnyHovered && !isFocused;
          const algos = ALGORITHM_CATALOG[cat.id] || [];
          const iconBg = cat.pastelBg || (idx % 3 === 0 ? '#EFEAF8' : idx % 3 === 1 ? '#FFE1D0' : '#FFF1C4');
          const colIdx = idx % 5;
          const horizontalShift = colIdx === 0 ? '18px' : colIdx === 4 ? '-18px' : '0px';

          return (
            <div
              key={cat.id}
              onClick={() => handleCardClick(cat)}
              onMouseEnter={() => handleCardHover(idx)}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                cursor: 'pointer',
                zIndex: isFocused ? 40 : 5,
                filter: isBlurred ? 'blur(5px)' : 'none',
                opacity: isBlurred ? 0.3 : 1,
                transform: isFocused
                  ? 'scale(1.06)'
                  : isBlurred
                  ? 'scale(0.93)'
                  : 'scale(1)',
                transition: 'all 0.32s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* FANNED PREVIEW CARDS ABOVE ICON ON HOVER */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '100%',
                  left: '50%',
                  transform: isFocused
                    ? `translateX(calc(-50% + ${horizontalShift})) translateY(-10px) scale(1)`
                    : `translateX(calc(-50% + ${horizontalShift})) translateY(16px) scale(0.75)`,
                  opacity: isFocused ? 1 : 0,
                  pointerEvents: 'none',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  width: '280px',
                  height: '126px',
                  transition: 'all 0.34s cubic-bezier(0.16, 1, 0.3, 1)',
                  zIndex: 20
                }}
              >
                {/* Left Tilted Diagram Card */}
                <div
                  style={{
                    width: '148px',
                    height: '104px',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    background: '#FFFFFF',
                    border: '1px solid #E2DDE8',
                    boxShadow: '0 16px 34px rgba(27, 22, 48, 0.14)',
                    transform: 'rotate(-8deg) translateX(16px)',
                    flexShrink: 0
                  }}
                >
                  <ConceptIllustration
                    topicId={cat.highlightAlgo || (algos[0]?.id ?? '')}
                    category={cat.id}
                    accent={cat.accentColor}
                  />
                </div>

                {/* Right Tilted Algorithms Preview Card */}
                <div
                  style={{
                    width: '154px',
                    height: '112px',
                    borderRadius: '16px',
                    background: '#FFFFFF',
                    border: '1px solid #E2DDE8',
                    boxShadow: '0 18px 38px rgba(27, 22, 48, 0.16)',
                    padding: '10px 11px',
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transform: 'rotate(7deg) translateX(-14px)',
                    flexShrink: 0
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '9px'
                  }}>
                    <span style={{
                      background: iconBg,
                      color: '#1B1630',
                      fontWeight: 700,
                      padding: '1px 6px',
                      borderRadius: '999px'
                    }}>
                      {cat.number}
                    </span>
                    <span style={{ color: '#5B3FD6', fontWeight: 700 }}>
                      {algos.length} algorithms
                    </span>
                  </div>

                  <div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '8px',
                      color: '#8A829F',
                      fontWeight: 700,
                      marginBottom: '2px'
                    }}>
                      INCLUDES:
                    </div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '9.5px',
                      lineHeight: '1.35',
                      color: '#1B1630',
                      fontWeight: 500,
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {algos.map(a => a.name).join(' • ')}
                    </div>
                  </div>
                </div>
              </div>

              {/* MAIN TOPIC SQUIRCLE ICON */}
              <div
                style={{
                  position: 'relative',
                  width: '82px',
                  height: '82px',
                  borderRadius: '24px',
                  background: isFocused ? iconBg : '#FFFFFF',
                  border: isFocused ? '1.5px solid #1B1630' : '1px solid #E2DDE8',
                  boxShadow: isFocused
                    ? '0 18px 36px rgba(27, 22, 48, 0.14)'
                    : '0 8px 20px rgba(27, 22, 48, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px',
                  transform: isFocused ? 'translateY(-4px)' : 'none',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <TopicIcon categoryId={cat.id} accentColor={cat.accentColor} />

                {/* Subtle Topic Number Dot */}
                <span
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    background: isFocused ? '#1B1630' : iconBg,
                    color: isFocused ? '#FFFFFF' : '#1B1630',
                    border: '1px solid #E2DDE8',
                    borderRadius: '999px',
                    padding: '1px 6px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '9px',
                    fontWeight: 700
                  }}
                >
                  {cat.number}
                </span>
              </div>

              {/* TOPIC TITLE */}
              <h3
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: isFocused ? '18px' : '15px',
                  fontWeight: 700,
                  margin: 0,
                  color: '#1B1630',
                  letterSpacing: '-0.3px',
                  lineHeight: '1.2',
                  transition: 'font-size 0.2s ease'
                }}
              >
                {cat.title}
              </h3>

              {/* FLOATING DESCRIPTION & CTA PILL BELOW TITLE ON HOVER */}
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: isFocused
                    ? `translateX(calc(-50% + ${horizontalShift})) translateY(8px)`
                    : `translateX(calc(-50% + ${horizontalShift})) translateY(0px)`,
                  width: '250px',
                  background: '#FFFFFF',
                  border: '1px solid #E2DDE8',
                  borderRadius: '18px',
                  padding: '11px 14px',
                  boxShadow: '0 16px 36px rgba(27, 22, 48, 0.12)',
                  opacity: isFocused ? 1 : 0,
                  pointerEvents: isFocused ? 'auto' : 'none',
                  transition: 'all 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                  zIndex: 30
                }}
              >
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '12px',
                    lineHeight: '1.45',
                    color: '#5C566E',
                    margin: '0 0 10px 0'
                  }}
                >
                  {cat.shortDescription}
                </p>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    background: '#1B1630',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    padding: '5px 8px 5px 12px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11.5px',
                    fontWeight: 600
                  }}
                >
                  <span>View Algorithms</span>
                  <span
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      color: '#1B1630',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: 700
                    }}
                  >
                    →
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
