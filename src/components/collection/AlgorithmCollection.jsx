// =========================================================================
// VisualDSA - AlgorithmCollection.jsx
// Clean Topic Algorithm Grid with Complexity & Visualization Launch
// =========================================================================
import React from 'react';
import { DSA_CATEGORIES } from '../../data/categories.js';
import { ALGORITHM_CATALOG } from '../../data/algorithms.js';
import { SoundEngine } from '../../engine/SoundEngine.js';
import { ConceptIllustration } from '../common/ConceptIllustration.jsx';

function AlgorithmCardVisual({ algo, category }) {
  return (
    <div
      className="card-media-wrapper"
      style={{
        position: 'relative',
        height: '130px',
        marginBottom: '12px',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid #E2DDE8',
        background: '#F6F4F1'
      }}
    >
      <ConceptIllustration topicId={algo.id} category={category.id} accent={category.accentColor} />
    </div>
  );
}

export function AlgorithmCollection({
  categoryId = 'sorting',
  onSelectAlgorithm,
  onBackToCategories
}) {
  const category = DSA_CATEGORIES.find(c => c.id === categoryId) || DSA_CATEGORIES[0];
  const algorithms = ALGORITHM_CATALOG[categoryId] || [];

  const handleLaunch = (algo) => {
    SoundEngine.instance.playClick();
    onSelectAlgorithm(algo.id);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '76px 5vw 24px 5vw',
        boxSizing: 'border-box',
        overflow: 'hidden',
        zIndex: 10
      }}
    >
      {/* Category Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '18px',
        flexShrink: 0
      }}>
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '4px'
          }}>
            <h2 style={{
              fontSize: 'clamp(26px, 3.5vw, 34px)',
              fontWeight: 700,
              margin: 0,
              color: '#1B1630',
              fontFamily: "'Bricolage Grotesque', sans-serif",
              letterSpacing: '-0.6px'
            }}>
              {category.title}
            </h2>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '12px',
              fontWeight: 600,
              color: '#5B3FD6',
              background: '#EFEAF8',
              border: '1px solid #E2DDE8',
              padding: '3px 10px',
              borderRadius: '999px'
            }}>
              {algorithms.length} algorithms
            </span>
          </div>

          <p style={{
            margin: 0,
            fontSize: '13.5px',
            color: '#5C566E',
            maxWidth: '680px',
            lineHeight: '1.5',
            fontFamily: "'DM Sans', sans-serif"
          }}>
            {category.shortDescription}
          </p>
        </div>

        {/* Back Button */}
        <button
          onClick={() => {
            SoundEngine.instance.playClick();
            onBackToCategories();
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#FFFFFF',
            border: '1px solid #E2DDE8',
            borderRadius: '999px',
            padding: '8px 18px',
            color: '#1B1630',
            fontSize: '12.5px',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: '0 2px 8px rgba(27, 22, 48, 0.04)',
            transition: 'all 0.15s ease'
          }}
        >
          <span>← All Topics</span>
        </button>
      </div>

      {/* Horizontal Scrollable Deck of Algorithm Cards */}
      <div
        className="custom-scrollbar"
        style={{
          flex: '1',
          minHeight: 0,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'stretch',
          gap: '20px',
          overflowX: 'auto',
          overflowY: 'hidden',
          scrollSnapType: 'x mandatory',
          scrollBehavior: 'smooth',
          padding: '8px 8px 20px 4px'
        }}
      >
        {algorithms.map((algo, idx) => {
          return (
            <div
              key={algo.id}
              onClick={() => handleLaunch(algo)}
              style={{
                position: 'relative',
                flex: '0 0 280px',
                scrollSnapAlign: 'start',
                background: '#FFFFFF',
                border: '1.5px solid #E2DDE8',
                borderRadius: '14px',
                clipPath: 'polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px))',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(27, 22, 48, 0.05)',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#5B3FD6';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 14px 32px rgba(91, 63, 214, 0.14)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E2DDE8';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(27, 22, 48, 0.04)';
              }}
            >
              {/* Index Badge */}
              <span style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                fontWeight: 700,
                color: '#5B3FD6',
                background: '#EFEAF8',
                padding: '3px 9px',
                borderRadius: '999px'
              }}>
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div>
                {/* 1. Algorithm Name Header */}
                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    margin: '0 0 10px 0',
                    color: '#1B1630',
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    letterSpacing: '-0.3px',
                    lineHeight: '1.2'
                  }}
                >
                  {algo.name}
                </h3>

                {/* 2. Visual Artwork Banner */}
                <AlgorithmCardVisual algo={algo} category={category} />

                {/* 3. Simple 1-Line Description */}
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  color: '#5C566E',
                  lineHeight: '1.5',
                  margin: '0 0 12px 0'
                }}>
                  {algo.summary}
                </p>

                {/* Complexity Badges */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '14px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10.5px',
                  color: '#5C566E'
                }}>
                  <span style={{
                    background: '#F6F4F1',
                    border: '1px solid #E2DDE8',
                    borderRadius: '999px',
                    padding: '3px 10px'
                  }}>
                    Time: <strong style={{ color: '#1B1630' }}>{algo.worstTime || algo.avgTime}</strong>
                  </span>
                  <span style={{
                    background: '#F6F4F1',
                    border: '1px solid #E2DDE8',
                    borderRadius: '999px',
                    padding: '3px 10px'
                  }}>
                    Space: <strong style={{ color: '#1B1630' }}>{algo.space}</strong>
                  </span>
                </div>
              </div>

              {/* 4. Card Footer: Orlenne Primary Dark Pill Button */}
              <div style={{
                borderTop: '1px solid #F6F4F1',
                paddingTop: '12px'
              }}>
                <button
                  type="button"
                  style={{
                    width: '100%',
                    background: '#1B1630',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '6px 6px 6px 16px',
                    color: '#FFFFFF',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>Visualize</span>
                  <span style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    color: '#1B1630',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 700
                  }}>
                    →
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
