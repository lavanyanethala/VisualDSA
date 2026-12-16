// =========================================================================
// VisualDSA Immersive - SectionConsole.jsx
// Real-Time Execution Output Console & Variable State Inspector
// Synchronized Line-by-Line with Python Interpreter Execution
// =========================================================================
import React, { useEffect, useRef } from 'react';

export function SectionConsole({ step, accent = '#5B3FD6' }) {
  const terminalRef = useRef(null);
  const logs = step?.consoleOutput || (step?.outputLine ? [step.outputLine] : ['Ready. Press Play or Next to trace steps.']);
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
        height: '102px',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        padding: '8px 14px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        background: '#FFFFFF',
        border: '1px solid #E2DDE8',
        borderRadius: '18px'
      }}
    >
      {/* Console Header Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '5px',
        borderBottom: '1px solid #F6F4F1',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            display: 'inline-block',
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: '#5B3FD6'
          }} />
          <span style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: '12.5px',
            fontWeight: 700,
            color: '#1B1630'
          }}>
            Step Trace & Variables
          </span>
        </div>

        {/* Active Line Indicator */}
        {step?.activeLine && (
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#5B3FD6',
            background: '#EFEAF8',
            border: '1px solid #E2DDE8',
            borderRadius: '999px',
            padding: '1px 9px',
            fontWeight: 700
          }}>
            Line {step.activeLine}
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
              color: '#8A829F',
              fontWeight: 700,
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
                  background: '#F6F4F1',
                  border: '1px solid #E2DDE8',
                  borderRadius: '999px',
                  padding: '2px 8px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  whiteSpace: 'nowrap'
                }}
              >
                <span style={{ color: '#5C566E' }}>{k}=</span>
                <strong style={{ color: '#1B1630' }}>{String(v)}</strong>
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
            color: '#4A4460',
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

            let textColor = isLast ? '#1B1630' : '#5C566E';
            if (isFlipped || isSwap) textColor = '#9A3324';
            if (isFound) textColor = '#22A06B';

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
                <span style={{ color: '#5B3FD6', userSelect: 'none', fontSize: '11px' }}>❯</span>
                <span style={{ wordBreak: 'break-word' }}>{line.replace(/^>\s*/, '')}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
