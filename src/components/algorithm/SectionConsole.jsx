// =========================================================================
// VisualDSA Immersive - SectionConsole.jsx
// Real-Time Execution Output Console & Variable State Inspector
// Synchronized Line-by-Line with Python Interpreter Execution
// =========================================================================
import React, { useEffect, useRef } from 'react';

export function SectionConsole({ step, accent = '#00f2fe' }) {
  const terminalRef = useRef(null);
  const logs = step?.consoleOutput || (step?.outputLine ? [step.outputLine] : ['> Initializing runtime interpreter...']);
  const variables = step?.variables || {};
  const varEntries = Object.entries(variables);

  // Auto-scroll terminal to bottom whenever new output arrives
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs.length, step?.activeLine]);

  return (
    <div
      className="glass-panel"
      style={{
        width: '100%',
        height: '110px',
        display: 'flex',
        flexDirection: 'column',
        padding: '8px 12px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        background: 'rgba(3, 7, 18, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '10px'
      }}
    >
      {/* Console Header Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '5px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            display: 'inline-block',
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: accent,
            boxShadow: `0 0 8px ${accent}`
          }} />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            fontWeight: 800,
            color: '#cbd5e1',
            letterSpacing: '0.6px'
          }}>
            EXECUTION CONSOLE // LINE-BY-LINE OUTPUT
          </span>
        </div>

        {/* Active Line Indicator */}
        {step?.activeLine && (
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: accent,
            background: 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${accent}55`,
            borderRadius: '4px',
            padding: '1px 7px',
            fontWeight: 800
          }}>
            ● EXECUTING LINE {step.activeLine}
          </span>
        )}
      </div>

      {/* Main Body: Split between Variables Strip and Terminal Stream */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflow: 'hidden',
        paddingTop: '4px'
      }}>
        {/* Variables Inspector Strip */}
        {varEntries.length > 0 && (
          <div
            className="custom-scrollbar"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              overflowX: 'auto',
              paddingBottom: '3px',
              flexShrink: 0
            }}
          >
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: '#94a3b8',
              fontWeight: 800,
              whiteSpace: 'nowrap'
            }}>
              VARS:
            </span>
            {varEntries.map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '4px',
                  padding: '2px 7px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  whiteSpace: 'nowrap'
                }}
              >
                <span style={{ color: '#94a3b8' }}>{k}=</span>
                <strong style={{ color: '#f8fafc' }}>{String(v)}</strong>
              </div>
            ))}
          </div>
        )}

        {/* Terminal Log Output Stream */}
        <div
          ref={terminalRef}
          className="custom-scrollbar"
          style={{
            flex: 1,
            overflowY: 'auto',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11.5px',
            lineHeight: '1.5',
            color: '#e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            gap: '3px',
            paddingRight: '4px'
          }}
        >
          {logs.map((line, idx) => {
            const isLast = idx === logs.length - 1;
            const isFlipped = line.includes('[FLIPPED') || line.includes('REVERSED');
            const isSwap = line.includes('Swapped');
            const isFound = line.includes('Found target') || line.includes('TRUE (MATCH)') || line.includes('MATCH');

            let textColor = isLast ? '#ffffff' : '#94a3b8';
            if (isFlipped || isSwap) textColor = '#f43f5e';
            if (isFound) textColor = '#10b981';

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '5px',
                  color: textColor,
                  fontWeight: isLast ? 700 : 500
                }}
              >
                <span style={{ color: accent, userSelect: 'none', fontSize: '11px' }}>❯</span>
                <span style={{ wordBreak: 'break-word' }}>{line.replace(/^>\s*/, '')}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
