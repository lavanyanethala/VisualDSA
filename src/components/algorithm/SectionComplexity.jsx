// =========================================================================
// VisualDSA Immersive - SectionComplexity.jsx
// SECTION G – COMPLEXITY ANALYSIS
// Best, Average, Worst Time & Space Complexities with Invariants (Compact)
// =========================================================================
import React from 'react';

export function SectionComplexity({ complexity = {}, properties = {}, accent = '#00f2fe' }) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: '14px 18px',
        marginBottom: '20px'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10.5px',
        fontWeight: 800,
        color: accent,
        letterSpacing: '0.8px',
        marginBottom: '12px'
      }}>
        <span>SECTION G // ASYMPTOTIC COMPLEXITY ANALYSIS</span>
      </div>

      {/* 4 Cards: Best, Avg, Worst, Space with Explanations */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
        gap: '10px',
        marginBottom: '12px'
      }}>
        {/* Best Case */}
        <div style={{
          background: 'rgba(56, 189, 248, 0.05)',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          borderRadius: '10px',
          padding: '10px 12px'
        }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#38bdf8', fontWeight: 800 }}>
            BEST-CASE TIME
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', color: '#f8fafc', fontWeight: 900, margin: '2px 0 4px 0' }}>
            {complexity.best || 'O(N)'}
          </div>
          <p style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: '1.4', margin: 0 }}>
            {complexity.bestReason}
          </p>
        </div>

        {/* Average Case */}
        <div style={{
          background: 'rgba(245, 158, 11, 0.05)',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          borderRadius: '10px',
          padding: '10px 12px'
        }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#f59e0b', fontWeight: 800 }}>
            AVERAGE-CASE TIME
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', color: '#f8fafc', fontWeight: 900, margin: '2px 0 4px 0' }}>
            {complexity.average || 'O(N²)'}
          </div>
          <p style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: '1.4', margin: 0 }}>
            {complexity.avgReason}
          </p>
        </div>

        {/* Worst Case */}
        <div style={{
          background: 'rgba(244, 63, 94, 0.05)',
          border: '1px solid rgba(244, 63, 94, 0.2)',
          borderRadius: '10px',
          padding: '10px 12px'
        }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#f43f5e', fontWeight: 800 }}>
            WORST-CASE TIME
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', color: '#f8fafc', fontWeight: 900, margin: '2px 0 4px 0' }}>
            {complexity.worst || 'O(N²)'}
          </div>
          <p style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: '1.4', margin: 0 }}>
            {complexity.worstReason}
          </p>
        </div>

        {/* Space Complexity */}
        <div style={{
          background: 'rgba(192, 132, 252, 0.05)',
          border: '1px solid rgba(192, 132, 252, 0.2)',
          borderRadius: '10px',
          padding: '10px 12px'
        }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#c084fc', fontWeight: 800 }}>
            AUXILIARY SPACE
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '20px', color: '#f8fafc', fontWeight: 900, margin: '2px 0 4px 0' }}>
            {complexity.space || 'O(1)'}
          </div>
          <p style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: '1.4', margin: 0 }}>
            {complexity.spaceReason}
          </p>
        </div>
      </div>

      {/* Algorithmic Invariants Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
        paddingTop: '10px',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        fontSize: '11px',
        fontFamily: "'JetBrains Mono', monospace"
      }}>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <span>
            Stability: <strong style={{ color: properties.stable ? '#10b981' : '#f43f5e' }}>{properties.stable ? '✓ Stable' : '✕ Unstable'}</strong> ({properties.stableReason})
          </span>
        </div>

        <div>
          <span>
            Memory: <strong style={{ color: properties.inPlace ? '#10b981' : '#38bdf8' }}>{properties.inPlace ? '✓ In-Place' : 'Auxiliary'}</strong> ({properties.inPlaceReason})
          </span>
        </div>
      </div>
    </div>
  );
}
