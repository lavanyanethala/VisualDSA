// =========================================================================
// VisualDSA Immersive - SectionCode.jsx
// SECTION F – PYTHON CODE
// Complete Python Implementation with Active-Line Highlight Synchronization
// Compact Panel designed to sit beside the 3D Interactive Visualization
// =========================================================================
import React, { useEffect, useRef } from 'react';

export function SectionCode({ code = '', activeLine = 1, accent = '#5B3FD6' }) {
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

  // Syntax highlighting helper for Python (Orlenne Ink & Violet Theme)
  const formatSyntax = (lineStr) => {
    if (!lineStr) return ' ';

    if (lineStr.trim().startsWith('#')) {
      return <span style={{ color: '#8A829F', fontStyle: 'italic' }}>{lineStr}</span>;
    }

    const tokens = lineStr.split(/(\bdef\b|\bclass\b|\breturn\b|\bif\b|\belif\b|\belse\b|\bwhile\b|\bfor\b|\bin\b|\brange\b|\blen\b|\bTrue\b|\bFalse\b|\bNone\b|\bbreak\b|\bcontinue\b|\bimport\b|\bfrom\b|[0-9]+|"[^"]*"|'[^']*'|[+\-*/%=<>!&|]+|[(),:\[\]{}])/g);

    return tokens.map((tok, idx) => {
      if (!tok) return null;
      if (['def', 'class', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'break', 'continue'].includes(tok)) {
        return <span key={idx} style={{ color: '#9A3324', fontWeight: 700 }}>{tok}</span>;
      }
      if (['range', 'len', 'True', 'False', 'None'].includes(tok)) {
        return <span key={idx} style={{ color: '#5B3FD6', fontWeight: 600 }}>{tok}</span>;
      }
      if (/^\d+$/.test(tok)) {
        return <span key={idx} style={{ color: '#B45309' }}>{tok}</span>;
      }
      if ((tok.startsWith('"') && tok.endsWith('"')) || (tok.startsWith("'") && tok.endsWith("'"))) {
        return <span key={idx} style={{ color: '#22A06B' }}>{tok}</span>;
      }
      if (/^[+\-*/%=<>!&|]+$/.test(tok)) {
        return <span key={idx} style={{ color: '#5B3FD6' }}>{tok}</span>;
      }
      return <span key={idx} style={{ color: '#1B1630' }}>{tok}</span>;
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
        background: '#FFFFFF',
        border: '1px solid #E2DDE8',
        borderRadius: '18px',
        boxSizing: 'border-box'
      }}
    >
      {/* Code Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '9px 16px',
          background: '#F6F4F1',
          borderBottom: '1px solid #E2DDE8',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: '12.5px',
            fontWeight: 700,
            color: '#1B1630'
          }}>
            Python Code
          </span>
        </div>

        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10.5px',
          color: '#5B3FD6',
          background: '#EFEAF8',
          padding: '2px 9px',
          borderRadius: '999px',
          fontWeight: 700
        }}>
          Line {activeLine}
        </span>
      </div>

      {/* Code Lines Body */}
      <div
        ref={containerRef}
        className="custom-scrollbar"
        style={{
          padding: '8px 0',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12.5px',
          lineHeight: '22px',
          flex: '1',
          overflowY: 'auto',
          overflowX: 'auto'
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
                minWidth: 'max-content',
                background: isActive ? '#EFEAF8' : 'transparent',
                borderLeft: isActive ? '3.5px solid #5B3FD6' : '3.5px solid transparent',
                transition: 'background 0.1s ease'
              }}
            >
              <span
                style={{
                  width: '28px',
                  textAlign: 'right',
                  marginRight: '12px',
                  color: isActive ? '#5B3FD6' : '#8A829F',
                  fontWeight: isActive ? 800 : 500,
                  userSelect: 'none',
                  flexShrink: 0,
                  fontSize: '11px'
                }}
              >
                {lineNum}
              </span>

              <pre style={{ margin: 0, whiteSpace: 'pre' }}>
                {formatSyntax(line)}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
