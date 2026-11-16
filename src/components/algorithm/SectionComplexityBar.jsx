// =========================================================================
// VisualDSA Immersive - SectionComplexityBar.jsx
// Compact Bottom Complexity Analysis Bar (Positioned Directly Below Visualization)
// Displays Time & Space Complexity Without Requiring Any Page Scrolling
// Lights up dynamically upon algorithm execution completion
// =========================================================================
import React, { useState } from 'react';

export function SectionComplexityBar({ complexity, properties, accent = '#00f2fe', isCompleted = false, totalSteps = 0 }) {
  const [expandedReason, setExpandedReason] = useState(null); // 'best' | 'average' | 'worst' | 'space' | null

  if (!complexity) return null;

  return (
    <div
      className="glass-panel"
      style={{
        width: '100%',
        minHeight: '85px',
        padding: '8px 12px',
        boxSizing: 'border-box',
        borderRadius: '10px',
        background: isCompleted ? 'rgba(6, 78, 59, 0.25)' : 'rgba(3, 7, 18, 0.92)',
        border: isCompleted ? '1.5px solid #10b981' : '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: isCompleted ? '0 0 24px rgba(16, 185, 129, 0.25)' : 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
        position: 'relative',
        transition: 'all 0.3s ease'
      }}
    >
      {/* Top Header Strip */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '6px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        paddingBottom: '4px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            display: 'inline-block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: isCompleted ? '#10b981' : accent,
            boxShadow: `0 0 8px ${isCompleted ? '#10b981' : accent}`
          }} />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '9.5px',
            fontWeight: 800,
            color: isCompleted ? '#6ee7b7' : '#cbd5e1',
            letterSpacing: '0.6px'
          }}>
            {isCompleted ? '✓ ASYMPTOTIC COMPLEXITY // BOUNDS VERIFIED' : 'ASYMPTOTIC COMPLEXITY ANALYSIS'}
          </span>
        </div>

        {/* Stable / In-place tags */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {properties?.stable !== undefined && (
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '8px',
              padding: '1px 5px',
              borderRadius: '3px',
              background: properties.stable ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              color: properties.stable ? '#6ee7b7' : '#fca5a5',
              border: `1px solid ${properties.stable ? '#10b981' : '#ef4444'}44`
            }}>
              {properties.stable ? 'STABLE' : 'UNSTABLE'}
            </span>
          )}
          {properties?.inPlace !== undefined && (
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '8px',
              padding: '1px 5px',
              borderRadius: '3px',
              background: properties.inPlace ? 'rgba(56, 189, 248, 0.15)' : 'rgba(168, 85, 247, 0.15)',
              color: properties.inPlace ? '#7dd3fc' : '#d8b4fe',
              border: `1px solid ${properties.inPlace ? '#38bdf8' : '#a855f7'}44`
            }}>
              {properties.inPlace ? 'IN-PLACE' : 'OUT-OF-PLACE'}
            </span>
          )}
        </div>
      </div>

      {/* Main Complexity Cells (Best, Average, Worst, Space) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '6px',
        paddingTop: '4px'
      }}>
        {/* BEST TIME */}
        <div
          onClick={() => setExpandedReason(expandedReason === 'best' ? null : 'best')}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '6px',
            padding: '3px 8px',
            cursor: 'pointer',
            textAlign: 'center',
            transition: 'all 0.15s ease'
          }}
          title="Click to view explanation"
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#94a3b8' }}>BEST TIME</div>
          <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#10b981' }}>
            {complexity.best}
          </strong>
        </div>

        {/* AVERAGE TIME */}
        <div
          onClick={() => setExpandedReason(expandedReason === 'average' ? null : 'average')}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '6px',
            padding: '3px 8px',
            cursor: 'pointer',
            textAlign: 'center',
            transition: 'all 0.15s ease'
          }}
          title="Click to view explanation"
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#94a3b8' }}>AVERAGE TIME</div>
          <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#f59e0b' }}>
            {complexity.average}
          </strong>
        </div>

        {/* WORST TIME */}
        <div
          onClick={() => setExpandedReason(expandedReason === 'worst' ? null : 'worst')}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '6px',
            padding: '3px 8px',
            cursor: 'pointer',
            textAlign: 'center',
            transition: 'all 0.15s ease'
          }}
          title="Click to view explanation"
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#94a3b8' }}>WORST TIME</div>
          <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#f43f5e' }}>
            {complexity.worst}
          </strong>
        </div>

        {/* SPACE COMPLEXITY */}
        <div
          onClick={() => setExpandedReason(expandedReason === 'space' ? null : 'space')}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '6px',
            padding: '3px 8px',
            cursor: 'pointer',
            textAlign: 'center',
            transition: 'all 0.15s ease'
          }}
          title="Click to view explanation"
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#94a3b8' }}>AUX SPACE</div>
          <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#38bdf8' }}>
            {complexity.space}
          </strong>
        </div>
      </div>

      {/* Popover / Reason Drawer if clicked */}
      {expandedReason && (
        <div style={{
          marginTop: '6px',
          padding: '6px 10px',
          background: 'rgba(15, 23, 42, 0.95)',
          border: `1px solid ${accent}55`,
          borderRadius: '6px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '11px',
          color: '#cbd5e1',
          lineHeight: '1.4',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          animation: 'fadeIn 0.2s ease'
        }}>
          <span>
            <strong style={{ color: accent, textTransform: 'uppercase' }}>{expandedReason}: </strong>
            {expandedReason === 'best' ? complexity.bestReason : expandedReason === 'average' ? complexity.avgReason : expandedReason === 'worst' ? complexity.worstReason : complexity.spaceReason}
          </span>
          <button
            onClick={() => setExpandedReason(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              fontSize: '12px',
              padding: '0 4px'
            }}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
