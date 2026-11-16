// =========================================================================
// VisualDSA Immersive - CategoryShowroom.jsx
// 10 Foundational DSA Categories Exploration Showroom
// Displays full lists of algorithm names on every category card
// =========================================================================
import React, { useState } from 'react';
import { DSA_CATEGORIES } from '../../data/categories.js';
import { ALGORITHM_CATALOG } from '../../data/algorithms.js';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function CategoryShowroom({ onSelectCategory }) {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const activeCategory = DSA_CATEGORIES[hoveredIndex] || DSA_CATEGORIES[0];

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
        padding: '80px 4vw 24px 4vw',
        boxSizing: 'border-box',
        overflow: 'hidden',
        zIndex: 10
      }}
    >
      {/* Background Volumetric Glow Matching Active Category */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${activeCategory.accentColor}18 0%, transparent 70%)`,
          filter: 'blur(80px)',
          transition: 'background 0.5s ease',
          pointerEvents: 'none'
        }}
      />

      {/* Exploration Header */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: '16px',
        flexShrink: 0
      }}>
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            fontWeight: 800,
            color: activeCategory.accentColor,
            letterSpacing: '1.2px',
            marginBottom: '4px'
          }}>
            <span>✦ STAGE 02 // CURRICULUM EXPLORATION</span>
            <span style={{ color: '#64748b' }}>•</span>
            <span>10 TOPIC SESSIONS</span>
          </div>

          <h2 style={{
            fontSize: '32px',
            fontWeight: 900,
            margin: 0,
            letterSpacing: '-0.8px',
            color: '#f8fafc',
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}>
            Select a DSA Category
          </h2>
        </div>

        {/* Selected Category Micro Preview HUD */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '8px 16px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px'
        }}>
          <span style={{ color: '#94a3b8' }}>ACTIVE SESSION:</span>
          <strong style={{ color: activeCategory.accentColor }}>{activeCategory.title.toUpperCase()}</strong>
        </div>
      </div>

      {/* 10-Category Showroom Grid */}
      <div
        className="custom-scrollbar"
        style={{
          flex: '1',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '14px',
          overflowY: 'auto',
          paddingRight: '6px'
        }}
      >
        {DSA_CATEGORIES.map((cat, idx) => {
          const isFocused = hoveredIndex === idx;
          const algos = ALGORITHM_CATALOG[cat.id] || [];

          return (
            <div
              key={cat.id}
              onClick={() => handleCardClick(cat)}
              onMouseEnter={() => handleCardHover(idx)}
              style={{
                position: 'relative',
                background: isFocused ? 'rgba(15, 25, 52, 0.95)' : 'rgba(11, 19, 38, 0.82)',
                border: isFocused ? `1px solid ${cat.accentColor}99` : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                boxShadow: isFocused ? `0 16px 36px rgba(0,0,0,0.8), 0 0 24px ${cat.accentColor}25` : '0 6px 18px rgba(0,0,0,0.4)',
                transform: isFocused ? 'translateY(-3px)' : 'none',
                transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                overflow: 'hidden'
              }}
            >
              {/* Top Row: Index Badge & Total Algorithms */}
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '10px'
                }}>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px',
                    fontWeight: 800,
                    color: cat.accentColor,
                    background: `${cat.accentColor}18`,
                    border: `1px solid ${cat.accentColor}44`,
                    padding: '2px 8px',
                    borderRadius: '6px'
                  }}>
                    {cat.number}
                  </span>

                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '10px',
                    color: cat.accentColor,
                    fontWeight: 800
                  }}>
                    {algos.length} ALGORITHMS
                  </span>
                </div>

                {/* Category Title */}
                <h3 style={{
                  fontSize: '22px',
                  fontWeight: 900,
                  margin: '0 0 6px 0',
                  color: isFocused ? '#ffffff' : '#f1f5f9',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  letterSpacing: '-0.4px'
                }}>
                  {cat.title}
                </h3>

                {/* ALGORITHMS LIST: Shows exact names of all algorithms in this category */}
                <div style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  padding: '8px 10px',
                  margin: '8px 0 12px 0'
                }}>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '9.5px',
                    color: cat.accentColor,
                    fontWeight: 800,
                    marginBottom: '4px'
                  }}>
                    ALGORITHMS:
                  </div>
                  <div style={{
                    fontSize: '11.5px',
                    color: '#e2e8f0',
                    lineHeight: '1.5',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 600
                  }}>
                    {algos.map(a => a.name).join(' • ')}
                  </div>
                </div>

                {/* Short Description */}
                <p style={{
                  fontSize: '12px',
                  color: '#94a3b8',
                  lineHeight: '1.45',
                  margin: '0 0 12px 0',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  {cat.shortDescription}
                </p>
              </div>

              {/* Bottom Row: Click Action */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '10px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)'
              }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10.5px',
                  color: '#94a3b8'
                }}>
                  Click to Explore
                </span>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '11.5px',
                  fontWeight: 800,
                  color: isFocused ? cat.accentColor : '#cbd5e1'
                }}>
                  <span>Open {cat.title}</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
