// =========================================================================
// VisualDSA Immersive - SectionComplexityBar.jsx
// Compact Bottom Complexity Analysis Bar (Positioned Directly Below Visualization)
// Displays Time & Space Complexity Without Requiring Any Page Scrolling
// Lights up dynamically upon algorithm execution completion
// =========================================================================
import React, { useState } from 'react';

export function SectionComplexityBar({ complexity, properties, accent = '#5B3FD6', isCompleted = false, totalSteps = 0 }) {
  const [expandedReason, setExpandedReason] = useState(null); // 'best' | 'average' | 'worst' | 'space' | null

  if (!complexity) return null;

  return (
    <div
      className="glass-panel"
      style={{
        width: '100%',
        minHeight: '85px',
        padding: '8px 14px',
        boxSizing: 'border-box',
        borderRadius: '18px',
        background: isCompleted ? '#E9F7F0' : '#FFFFFF',
        border: isCompleted ? '1.5px solid #22A06B' : '1px solid #E2DDE8',
        boxShadow: isCompleted ? '0 6px 20px rgba(34, 160, 107, 0.14)' : '0 4px 16px rgba(27, 22, 48, 0.04)',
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
        borderBottom: '1px solid #F6F4F1',
        paddingBottom: '4px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            display: 'inline-block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: isCompleted ? '#22A06B' : '#5B3FD6'
          }} />
          <span style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: '12px',
            fontWeight: 700,
            color: isCompleted ? '#187E53' : '#1B1630'
          }}>
            {isCompleted ? '✓ Time & Space Complexity (Complete)' : 'Time & Space Complexity'}
          </span>
        </div>

        {/* Stable / In-place tags */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {properties?.stable !== undefined && (
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '8.5px',
              fontWeight: 700,
              padding: '2px 7px',
              borderRadius: '999px',
              background: properties.stable ? '#E9F7F0' : '#FBE9E6',
              color: properties.stable ? '#187E53' : '#9A3324',
              border: `1px solid ${properties.stable ? '#A7E3C4' : '#F4C7C0'}`
            }}>
              {properties.stable ? 'STABLE' : 'UNSTABLE'}
            </span>
          )}
          {properties?.inPlace !== undefined && (
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '8.5px',
              fontWeight: 700,
              padding: '2px 7px',
              borderRadius: '999px',
              background: properties.inPlace ? '#EFEAF8' : '#FFE1D0',
              color: properties.inPlace ? '#5B3FD6' : '#9A3324',
              border: '1px solid #E2DDE8'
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
            background: '#F6F4F1',
            border: '1px solid #E2DDE8',
            borderRadius: '10px',
            padding: '4px 8px',
            cursor: 'pointer',
            textAlign: 'center',
            transition: 'all 0.15s ease'
          }}
          title="Click to view explanation"
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#5C566E', fontWeight: 700 }}>BEST TIME</div>
          <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#22A06B' }}>
            {complexity.best}
          </strong>
        </div>

        {/* AVERAGE TIME */}
        <div
          onClick={() => setExpandedReason(expandedReason === 'average' ? null : 'average')}
          style={{
            background: '#F6F4F1',
            border: '1px solid #E2DDE8',
            borderRadius: '10px',
            padding: '4px 8px',
            cursor: 'pointer',
            textAlign: 'center',
            transition: 'all 0.15s ease'
          }}
          title="Click to view explanation"
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#5C566E', fontWeight: 700 }}>AVERAGE TIME</div>
          <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#B45309' }}>
            {complexity.average}
          </strong>
        </div>

        {/* WORST TIME */}
        <div
          onClick={() => setExpandedReason(expandedReason === 'worst' ? null : 'worst')}
          style={{
            background: '#F6F4F1',
            border: '1px solid #E2DDE8',
            borderRadius: '10px',
            padding: '4px 8px',
            cursor: 'pointer',
            textAlign: 'center',
            transition: 'all 0.15s ease'
          }}
          title="Click to view explanation"
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#5C566E', fontWeight: 700 }}>WORST TIME</div>
          <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#9A3324' }}>
            {complexity.worst}
          </strong>
        </div>

        {/* SPACE COMPLEXITY */}
        <div
          onClick={() => setExpandedReason(expandedReason === 'space' ? null : 'space')}
          style={{
            background: '#F6F4F1',
            border: '1px solid #E2DDE8',
            borderRadius: '10px',
            padding: '4px 8px',
            cursor: 'pointer',
            textAlign: 'center',
            transition: 'all 0.15s ease'
          }}
          title="Click to view explanation"
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#5C566E', fontWeight: 700 }}>AUX SPACE</div>
          <strong style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#5B3FD6' }}>
            {complexity.space}
          </strong>
        </div>
      </div>

      {/* Popover / Reason Drawer if clicked */}
      {expandedReason && (
        <div style={{
          marginTop: '6px',
          padding: '6px 10px',
          background: '#EFEAF8',
          border: '1px solid #C9C3D6',
          borderRadius: '10px',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '11.5px',
          color: '#1B1630',
          lineHeight: '1.45',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          animation: 'fadeIn 0.2s ease'
        }}>
          <span>
            <strong style={{ color: '#5B3FD6', textTransform: 'uppercase' }}>{expandedReason}: </strong>
            {expandedReason === 'best' ? complexity.bestReason : expandedReason === 'average' ? complexity.avgReason : expandedReason === 'worst' ? complexity.worstReason : complexity.spaceReason}
          </span>
          <button
            onClick={() => setExpandedReason(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#5C566E',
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
