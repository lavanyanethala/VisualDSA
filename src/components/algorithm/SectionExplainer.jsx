// =========================================================================
// VisualDSA Immersive - SectionExplainer.jsx
// SECTION E – STEP-BY-STEP EXPLANATION
// Detailed Real-Time Commentary & Live Metrics HUD (Compact Layout)
// =========================================================================
import React from 'react';

export function SectionExplainer({ step, accent = '#00f2fe' }) {
  if (!step) return null;

  const { description = '', subDescription = '', metrics = {} } = step;
  const comparisons = metrics.comparisons ?? 0;
  const swaps = metrics.swaps ?? 0;
  const sortedPercent = metrics.sortedPercent ?? 0;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '12px 18px',
        marginBottom: '14px'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        {/* Main Commentary */}
        <div style={{ flex: '1', minWidth: '240px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            fontWeight: 800,
            color: accent,
            letterSpacing: '0.8px',
            marginBottom: '4px'
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: accent }} />
            <span>SECTION E // STEP-BY-STEP EXPLANATION</span>
          </div>

          <h3 style={{
            margin: '0 0 3px 0',
            fontSize: '15px',
            fontWeight: 800,
            color: '#f8fafc',
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}>
            {description}
          </h3>

          <p style={{
            margin: 0,
            fontSize: '12px',
            color: '#94a3b8',
            lineHeight: '1.45',
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}>
            {subDescription}
          </p>
        </div>

        {/* Real-Time Metrics HUD Counters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Comparisons */}
          <div style={{
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            borderRadius: '8px',
            padding: '4px 10px',
            textAlign: 'center',
            minWidth: '60px'
          }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8.5px', color: '#f59e0b', fontWeight: 800 }}>
              COMPARES
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', color: '#f8fafc', fontWeight: 900 }}>
              {comparisons}
            </div>
          </div>

          {/* Swaps */}
          <div style={{
            background: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.25)',
            borderRadius: '8px',
            padding: '4px 10px',
            textAlign: 'center',
            minWidth: '60px'
          }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8.5px', color: '#f43f5e', fontWeight: 800 }}>
              SWAPS
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', color: '#f8fafc', fontWeight: 900 }}>
              {swaps}
            </div>
          </div>

          {/* Sorted % */}
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: '8px',
            padding: '4px 10px',
            textAlign: 'center',
            minWidth: '60px'
          }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8.5px', color: '#10b981', fontWeight: 800 }}>
              SORTED
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', color: '#f8fafc', fontWeight: 900 }}>
              {sortedPercent}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
