// =========================================================================
// VisualDSA Immersive - AlgorithmCollection.jsx
// Dedicated Collection Page: Clean, Bold, Minimal Algorithm Cards
// Shows the Algorithm Name prominently with zero distracting difficulty tags
// Applied uniformly across all 10 DSA curriculum categories
// =========================================================================
import React, { useState } from 'react';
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
        height: '140px',
        marginBottom: '12px',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        background: '#030712'
      }}
    >
      <ConceptIllustration topicId={algo.id} category={category.id} accent={category.accentColor} />

      {/* Pill over the illustration explicitly displaying the Algorithm Name */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        left: '12px',
        right: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 5
      }}>
        <span style={{
          background: 'rgba(3, 7, 18, 0.92)',
          border: `1px solid ${category.accentColor}66`,
          borderRadius: '6px',
          padding: '4px 10px',
          color: '#ffffff',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '12.5px',
          fontWeight: 800,
          textShadow: '0 2px 8px rgba(0,0,0,0.9)'
        }}>
          ✦ {algo.name}
        </span>

        <span style={{
          background: category.accentColor,
          color: '#030712',
          borderRadius: '6px',
          padding: '3px 8px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '9.5px',
          fontWeight: 900
        }}>
          LAB ➔
        </span>
      </div>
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
    SoundEngine.instance.playSuccessChime();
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
      {/* Category Header Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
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
            color: category.accentColor,
            letterSpacing: '1px',
            marginBottom: '4px'
          }}>
            <span>CURRICULUM // {category.number}</span>
            <span style={{ color: '#64748b' }}>•</span>
            <span>{algorithms.length} ALGORITHMS IN THIS SESSION</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(28px, 3.8vw, 38px)',
            fontWeight: 900,
            margin: '0 0 4px 0',
            color: '#f8fafc',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            letterSpacing: '-0.5px'
          }}>
            {category.title}
          </h2>

          <p style={{
            margin: 0,
            fontSize: '13px',
            color: '#94a3b8',
            maxWidth: '680px',
            lineHeight: '1.45',
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}>
            Choose an algorithm below to start step-by-step visualization and code execution.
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
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '10px',
            padding: '8px 18px',
            color: '#cbd5e1',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            transition: 'all 0.15s ease'
          }}
        >
          <span>← Back to Categories</span>
        </button>
      </div>

      {/* Clean Grid of Algorithm Cards with Clear Names */}
      <div
        className="custom-scrollbar"
        style={{
          flex: '1',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '16px',
          overflowY: 'auto',
          paddingRight: '6px'
        }}
      >
        {algorithms.map((algo) => {
          return (
            <div
              key={algo.id}
              onClick={() => handleLaunch(algo)}
              style={{
                position: 'relative',
                background: 'rgba(11, 19, 38, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '16px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = category.accentColor;
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = `0 16px 36px rgba(0,0,0,0.8), 0 0 24px ${category.accentColor}33`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.4)';
              }}
            >
              <div>
                {/* 1. Big, Clear, High-Contrast Algorithm Name Header */}
                <h3
                  style={{
                    fontSize: '22px',
                    fontWeight: 900,
                    margin: '0 0 10px 0',
                    color: '#ffffff',
                    fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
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
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '12px',
                  color: '#94a3b8',
                  lineHeight: '1.45',
                  margin: '0 0 14px 0'
                }}>
                  {algo.summary}
                </p>
              </div>

              {/* 4. Card Footer: Big Prominent Action Button with Algorithm Name */}
              <div style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '10px'
              }}>
                <button
                  type="button"
                  style={{
                    width: '100%',
                    background: `linear-gradient(135deg, ${category.accentColor}, #0284c7)`,
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 14px',
                    color: '#030712',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 900,
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    boxShadow: `0 4px 14px ${category.accentColor}33`
                  }}
                >
                  <span>Open {algo.name} Lab</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
