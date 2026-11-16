// =========================================================================
// VisualDSA Immersive - SectionCode.jsx
// SECTION F – PYTHON CODE
// Complete Python Implementation with Active-Line Highlight Synchronization
// Compact Panel designed to sit beside the 3D Interactive Visualization
// =========================================================================
import React, { useEffect, useRef } from 'react';

export function SectionCode({ code = '', activeLine = 1, accent = '#00f2fe' }) {
  const containerRef = useRef(null);
  const lines = code.split('\n');

  useEffect(() => {
    if (containerRef.current && activeLine > 0) {
      const el = containerRef.current.querySelector(`[data-line="${activeLine}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }, [activeLine]);

  // Syntax highlighting helper for Python
  const formatSyntax = (lineStr) => {
    if (!lineStr) return ' ';

    if (lineStr.trim().startsWith('#')) {
      return <span style={{ color: '#64748b', fontStyle: 'italic' }}>{lineStr}</span>;
    }

    const tokens = lineStr.split(/(\bdef\b|\bclass\b|\breturn\b|\bif\b|\belif\b|\belse\b|\bwhile\b|\bfor\b|\bin\b|\brange\b|\blen\b|\bTrue\b|\bFalse\b|\bNone\b|\bbreak\b|\bcontinue\b|\bimport\b|\bfrom\b|[0-9]+|"[^"]*"|'[^']*'|[+\-*/%=<>!&|]+|[(),:\[\]{}])/g);

    return tokens.map((tok, idx) => {
      if (!tok) return null;
      if (['def', 'class', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'break', 'continue'].includes(tok)) {
        return <span key={idx} style={{ color: '#f43f5e', fontWeight: 700 }}>{tok}</span>;
      }
      if (['range', 'len', 'True', 'False', 'None'].includes(tok)) {
        return <span key={idx} style={{ color: '#38bdf8', fontWeight: 600 }}>{tok}</span>;
      }
      if (/^\d+$/.test(tok)) {
        return <span key={idx} style={{ color: '#fbbf24' }}>{tok}</span>;
      }
      if ((tok.startsWith('"') && tok.endsWith('"')) || (tok.startsWith("'") && tok.endsWith("'"))) {
        return <span key={idx} style={{ color: '#34d399' }}>{tok}</span>;
      }
      if (/^[+\-*/%=<>!&|]+$/.test(tok)) {
        return <span key={idx} style={{ color: '#c084fc' }}>{tok}</span>;
      }
      return <span key={idx} style={{ color: '#e2e8f0' }}>{tok}</span>;
    });
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '0',
        margin: '0',
        height: '100%',
        minHeight: '280px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      {/* Code Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 14px',
          background: 'rgba(255, 255, 255, 0.03)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
          <span style={{
            marginLeft: '6px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            fontWeight: 800,
            color: accent
          }}>
            SECTION F // PYTHON CODE
          </span>
        </div>

        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10.5px',
          color: accent,
          fontWeight: 800
        }}>
          LINE: {activeLine}
        </span>
      </div>

      {/* Code Lines Body */}
      <div
        ref={containerRef}
        className="custom-scrollbar"
        style={{
          padding: '8px 0',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13.5px',
          lineHeight: '23px',
          flex: '1',
          overflowY: 'auto'
        }}
      >
        {lines.map((line, idx) => {
          const lineNum = idx + 1;
          const isActive = lineNum === activeLine;

          return (
            <div
              key={lineNum}
              data-line={lineNum}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '2px 14px',
                background: isActive ? `${accent}1f` : 'transparent',
                borderLeft: isActive ? `3.5px solid ${accent}` : '3.5px solid transparent',
                transition: 'background 0.1s ease',
                position: 'relative'
              }}
            >
              <span
                style={{
                  width: '28px',
                  textAlign: 'right',
                  marginRight: '12px',
                  color: isActive ? accent : '#64748b',
                  fontWeight: isActive ? 800 : 500,
                  userSelect: 'none',
                  flexShrink: 0,
                  fontSize: '11px'
                }}
              >
                {lineNum}
              </span>

              <pre style={{ margin: 0, whiteSpace: 'pre', flex: '1', overflowX: 'hidden' }}>
                {formatSyntax(line)}
              </pre>

              {isActive && (
                <span
                  style={{
                    position: 'absolute',
                    right: '12px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '9px',
                    fontWeight: 900,
                    color: accent,
                    background: `${accent}25`,
                    border: `1px solid ${accent}66`,
                    padding: '1px 6px',
                    borderRadius: '4px'
                  }}
                >
                  EXEC
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
