// =========================================================================
// VisualDSA Immersive - SectionCode.jsx
// SECTION F – PYTHON CODE
// Complete Python Implementation with Active-Line Highlight Synchronization
// Compact Panel designed to sit beside the 3D Interactive Visualization
// =========================================================================
import React, { useEffect, useRef } from 'react';

export function SectionCode({
  code = '',
  javaCode = '',
  javaLineMap = null,
  activeLine = 1,
  accent = '#5B3FD6',
  darkMode = false,
  filename = 'Python Code',
  javaFilename = 'Solution.java',
  language = 'python',
  onChangeLanguage,
  variables = null
}) {
  const containerRef = useRef(null);
  const isJava = language === 'java' && Boolean(javaCode);
  const displayedCode = isJava ? javaCode : code;
  const lines = displayedCode.split('\n');
  const mappedLine = isJava
    ? (javaLineMap?.[activeLine] ?? Math.min(Math.max(1, activeLine), lines.length))
    : activeLine;

  useEffect(() => {
    if (containerRef.current && mappedLine > 0) {
      const el = containerRef.current.querySelector(`[data-line="${mappedLine}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }, [mappedLine, isJava]);

  // Syntax highlighting helper for Python & Java
  const formatSyntax = (lineStr) => {
    if (!lineStr) return ' ';

    const trimmed = lineStr.trim();
    if ((!isJava && trimmed.startsWith('#')) || (isJava && (trimmed.startsWith('//') || trimmed.startsWith('/*')))) {
      return <span style={{ color: darkMode ? '#64748B' : '#8A829F', fontStyle: 'italic' }}>{lineStr}</span>;
    }

    const tokens = isJava
      ? lineStr.split(/(\bpublic\b|\bprivate\b|\bstatic\b|\bvoid\b|\bint\b|\bboolean\b|\bchar\b|\bdouble\b|\bclass\b|\breturn\b|\bif\b|\belse\b|\bwhile\b|\bfor\b|\bnew\b|\bthrow\b|\bcontinue\b|\bbreak\b|\btrue\b|\bfalse\b|\bnull\b|\bArrays\b|\bMath\b|\bCollections\b|\bList\b|\bArrayList\b|\bLinkedList\b|\bMap\b|\bHashMap\b|\bSet\b|\bHashSet\b|\bQueue\b|\bDeque\b|\bArrayDeque\b|\bPriorityQueue\b|\bInteger\b|\bString\b|[0-9]+|"[^"]*"|'[^']*'|[+\-*/%=<>!&|]+|[(),:;\[\]{}])/g)
      : lineStr.split(/(\bdef\b|\bclass\b|\breturn\b|\bif\b|\belif\b|\belse\b|\bwhile\b|\bfor\b|\bin\b|\brange\b|\blen\b|\bTrue\b|\bFalse\b|\bNone\b|\bbreak\b|\bcontinue\b|\bimport\b|\bfrom\b|[0-9]+|"[^"]*"|'[^']*'|[+\-*/%=<>!&|]+|[(),:\[\]{}])/g);

    const kwSet = isJava
      ? ['public', 'private', 'static', 'void', 'int', 'boolean', 'char', 'double', 'class', 'return', 'if', 'else', 'while', 'for', 'new', 'throw', 'continue', 'break']
      : ['def', 'class', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'break', 'continue', 'import', 'from'];
    const builtinSet = isJava
      ? ['true', 'false', 'null', 'Arrays', 'Math', 'Collections', 'List', 'ArrayList', 'LinkedList', 'Map', 'HashMap', 'Set', 'HashSet', 'Queue', 'Deque', 'ArrayDeque', 'PriorityQueue', 'Integer', 'String']
      : ['range', 'len', 'True', 'False', 'None'];

    return tokens.map((tok, idx) => {
      if (!tok) return null;
      if (kwSet.includes(tok)) {
        return <span key={idx} style={{ color: darkMode ? '#C084FC' : '#9A3324', fontWeight: 700 }}>{tok}</span>;
      }
      if (builtinSet.includes(tok)) {
        return <span key={idx} style={{ color: darkMode ? '#38BDF8' : '#5B3FD6', fontWeight: 600 }}>{tok}</span>;
      }
      if (/^\d+$/.test(tok)) {
        return <span key={idx} style={{ color: darkMode ? '#FB923C' : '#B45309' }}>{tok}</span>;
      }
      if ((tok.startsWith('"') && tok.endsWith('"')) || (tok.startsWith("'") && tok.endsWith("'"))) {
        return <span key={idx} style={{ color: darkMode ? '#34D399' : '#22A06B' }}>{tok}</span>;
      }
      if (/^[+\-*/%=<>!&|]+$/.test(tok)) {
        return <span key={idx} style={{ color: darkMode ? '#94A3B8' : '#5B3FD6' }}>{tok}</span>;
      }
      return <span key={idx} style={{ color: darkMode ? '#E2E8F0' : '#1B1630' }}>{tok}</span>;
    });
  };

  const badgeVars = variables
    ? Object.entries(variables).filter(([k]) => ['i', 'j', 'min_idx', 'pivot', 'low', 'high', 'exp'].includes(k)).slice(0, 3)
    : [];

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
        background: darkMode ? '#0F1420' : '#FFFFFF',
        border: darkMode ? '1px solid #1E293B' : '1px solid #E2DDE8',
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
          flexWrap: 'wrap',
          padding: '10px 16px',
          background: darkMode ? '#131926' : '#F6F4F1',
          borderBottom: darkMode ? '1px solid #1E293B' : '1px solid #E2DDE8',
          flexShrink: 0,
          gap: '8px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {darkMode && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FF5F56' }} />
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FFBD2E' }} />
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27C93F' }} />
            </div>
          )}
          <span style={{
            fontFamily: darkMode ? "'JetBrains Mono', monospace" : "'Bricolage Grotesque', sans-serif",
            fontSize: '12px',
            fontWeight: 700,
            color: darkMode ? '#94A3B8' : '#1B1630'
          }}>
            {isJava ? javaFilename : filename}
          </span>

          {/* Python | Java Language Switcher */}
          {javaCode && onChangeLanguage && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: darkMode ? '#0B0E17' : '#E9E5EE',
              border: darkMode ? '1px solid #1E293B' : '1px solid #D8D2E2',
              borderRadius: '999px',
              padding: '2px',
              gap: '2px'
            }}>
              {['python', 'java'].map((lang) => {
                const active = language === lang;
                return (
                  <button
                    key={lang}
                    onClick={() => onChangeLanguage(lang)}
                    style={{
                      border: 'none',
                      borderRadius: '999px',
                      padding: '2px 9px',
                      fontSize: '10.5px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: active ? (darkMode ? '#2563EB' : '#5B3FD6') : 'transparent',
                      color: active ? '#FFFFFF' : (darkMode ? '#94A3B8' : '#5C566E'),
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {lang === 'python' ? 'Python' : 'Java'}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {darkMode && badgeVars.map(([k, v]) => (
            <span
              key={k}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10.5px',
                color: '#60A5FA',
                background: '#172554',
                border: '1px solid #1E3A8A',
                padding: '2px 8px',
                borderRadius: '6px',
                fontWeight: 700,
                whiteSpace: 'nowrap'
              }}
            >
              {k} = {String(v)}
            </span>
          ))}
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10.5px',
            color: darkMode ? '#FACC15' : '#5B3FD6',
            background: darkMode ? 'rgba(250, 204, 21, 0.12)' : '#EFEAF8',
            border: darkMode ? '1px solid rgba(250, 204, 21, 0.3)' : 'none',
            padding: '2px 9px',
            borderRadius: '999px',
            fontWeight: 700,
            whiteSpace: 'nowrap'
          }}>
            Line {mappedLine}
          </span>
        </div>
      </div>

      {/* Code Lines Body */}
      <div
        ref={containerRef}
        className="custom-scrollbar"
        style={{
          padding: '10px 0',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12.5px',
          lineHeight: '23px',
          flex: '1',
          overflowY: 'auto',
          overflowX: 'auto'
        }}
      >
        {lines.map((line, idx) => {
          const lineNum = idx + 1;
          const isActive = lineNum === mappedLine;

          return (
            <div
              key={lineNum}
              data-line={lineNum}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '2px 14px',
                minWidth: 'max-content',
                background: isActive
                  ? (darkMode ? 'rgba(234, 179, 8, 0.15)' : '#EFEAF8')
                  : 'transparent',
                borderLeft: isActive
                  ? (darkMode ? '3.5px solid #FACC15' : '3.5px solid #5B3FD6')
                  : '3.5px solid transparent',
                transition: 'background 0.12s ease'
              }}
            >
              <span
                style={{
                  width: '28px',
                  textAlign: 'right',
                  marginRight: '12px',
                  color: isActive
                    ? (darkMode ? '#FACC15' : '#5B3FD6')
                    : (darkMode ? '#475569' : '#8A829F'),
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
