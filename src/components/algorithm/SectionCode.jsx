// =========================================================================
// VisualDSA Immersive - SectionCode.jsx
// SECTION F – PYTHON CODE
// Complete Python Implementation with Active-Line Highlight Synchronization
// Compact Panel designed to sit beside the 3D Interactive Visualization
// =========================================================================
import React, { useEffect, useRef, useState } from 'react';

function buildPracticeStarter(algorithm, language, dataArray, customTarget) {
  const fnName = (algorithm?.id || 'solve').replace(/-/g, '_');
  const className = (algorithm?.id || 'Solution')
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
  const targetArg = customTarget !== null && customTarget !== undefined;

  if (language === 'java') {
    return `// Write your own ${algorithm?.name || 'algorithm'} approach\nimport java.util.*;\n\npublic class ${className} {\n    public static int[] solve(int[] arr${targetArg ? ', int target' : ''}) {\n        // Your implementation here\n        \n        return arr;\n    }\n}`;
  }
  return `# Write your own ${algorithm?.name || 'algorithm'} approach\ndef ${fnName}(arr${targetArg ? ', target' : ''}):\n    # Your implementation here\n    \n    return arr\n`;
}

function evaluatePracticeLocal({ code, language, algorithm, dataArray, customTarget }) {
  const trimmed = (code || '').trim();
  const lines = trimmed.split('\n').filter(l => l.trim() && !l.trim().startsWith('#') && !l.trim().startsWith('//'));
  const hasFunc = language === 'java'
    ? /\b(public|private|static)\b[\s\S]*?\(/.test(trimmed)
    : /\bdef\s+\w+\s*\(/.test(trimmed);
  const hasLoop = /\b(for|while)\b/.test(trimmed);
  const hasReturn = /\breturn\b/.test(trimmed);
  const hasIf = /\bif\b/.test(trimmed);

  const notes = [];
  if (!hasFunc) notes.push(`• Add a function/method (${language === 'java' ? 'public static ...' : 'def ...'}).`);
  if (lines.length <= 2) notes.push('• Add your logic inside the function body.');
  if (!hasLoop && !hasIf) notes.push('• Consider adding a loop or conditional/recursive base case.');
  if (!hasReturn) notes.push('• Add a `return` statement if your approach returns a value.');

  return {
    ok: notes.length === 0,
    title: notes.length === 0
      ? `Structure looks good for ${algorithm?.name || 'your approach'}!`
      : `Quick Check · ${algorithm?.name || 'Practice'}`,
    body: [
      `Test Input: arr = ${JSON.stringify(dataArray || [])}${customTarget !== null && customTarget !== undefined ? `, target = ${customTarget}` : ''}`,
      `Lines written: ${lines.length} (${language.toUpperCase()})`,
      notes.length ? `Suggestions:\n${notes.join('\n')}` : '• Valid function, control flow, and return detected. Any valid approach (iterative, recursive, two-pointer, etc.) works!'
    ].join('\n')
  };
}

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
  variables = null,
  dataArray = null,
  customTarget = null,
  algorithm = null
}) {
  const containerRef = useRef(null);
  const textareaRef = useRef(null);
  const isJava = language === 'java' && Boolean(javaCode);
  const displayedCode = isJava ? javaCode : code;
  const lines = displayedCode.split('\n');
  const mappedLine = isJava
    ? (javaLineMap?.[activeLine] ?? Math.min(Math.max(1, activeLine), lines.length))
    : activeLine;

  const [isPractice, setIsPractice] = useState(false);
  const storageKey = `vdsa_practice_${algorithm?.id || 'algo'}_${language}`;
  const [practiceCode, setPracticeCode] = useState(() => {
    try {
      return localStorage.getItem(storageKey) || buildPracticeStarter(algorithm, language, dataArray, customTarget);
    } catch {
      return buildPracticeStarter(algorithm, language, dataArray, customTarget);
    }
  });
  const [checkResult, setCheckResult] = useState(null);
  const [isCheckingAI, setIsCheckingAI] = useState(false);
  const [showKeyBox, setShowKeyBox] = useState(false);
  const [aiKey, setAiKey] = useState(() => {
    try { return localStorage.getItem('vdsa_ai_key') || ''; } catch { return ''; }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setPracticeCode(saved || buildPracticeStarter(algorithm, language, dataArray, customTarget));
    } catch {
      setPracticeCode(buildPracticeStarter(algorithm, language, dataArray, customTarget));
    }
    setCheckResult(null);
  }, [storageKey]);

  const updatePracticeCode = (val) => {
    setPracticeCode(val);
    try { localStorage.setItem(storageKey, val); } catch {}
  };

  const handlePracticeKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.target;
      const s = el.selectionStart;
      const end = el.selectionEnd;
      const next = practiceCode.substring(0, s) + '    ' + practiceCode.substring(end);
      updatePracticeCode(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = s + 4;
        }
      });
    }
  };

  const handleCheckPractice = async () => {
    if (!aiKey.trim()) {
      setCheckResult(evaluatePracticeLocal({ code: practiceCode, language, algorithm, dataArray, customTarget }));
      return;
    }
    setIsCheckingAI(true);
    try {
      const prompt = `Review this ${language} solution for ${algorithm?.name || 'DSA problem'}. Note that any valid approach is welcome. Test input: ${JSON.stringify(dataArray)}${customTarget !== null && customTarget !== undefined ? `, target=${customTarget}` : ''}. Point out correctness, bugs, and time/space complexity concisely.\n\n\`\`\`${language}\n${practiceCode}\n\`\`\``;
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(aiKey.trim())}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.3, maxOutputTokens: 400 } })
        }
      );
      if (!res.ok) throw new Error(`API ${res.status}`);
      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No feedback returned.';
      setCheckResult({ ok: true, title: `AI Review · ${algorithm?.name || 'Practice'}`, body: text });
    } catch (err) {
      const local = evaluatePracticeLocal({ code: practiceCode, language, algorithm, dataArray, customTarget });
      setCheckResult({ ...local, body: `AI fallback (${err.message}):\n${local.body}` });
    } finally {
      setIsCheckingAI(false);
    }
  };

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
          {/* Practice Mode Toggle Button */}
          <button
            onClick={() => setIsPractice(p => !p)}
            style={{
              border: isPractice ? 'none' : '1px solid #D8D2E2',
              borderRadius: '999px',
              padding: '4px 12px',
              fontSize: '10.5px',
              fontWeight: 800,
              cursor: 'pointer',
              background: isPractice ? accent : '#FFFFFF',
              color: isPractice ? '#FFFFFF' : '#1B1630',
              transition: 'all 0.15s ease'
            }}
          >
            {isPractice ? '← View Code' : 'Practice'}
          </button>

          {!isPractice && (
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
          )}
        </div>
      </div>

      {/* Code Lines Body OR Practice Editor */}
      {isPractice ? (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
          {showKeyBox && (
            <div style={{
              padding: '8px 14px',
              background: '#FAF8F5',
              borderBottom: '1px solid #E2DDE8',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexShrink: 0
            }}>
              <input
                type="password"
                value={aiKey}
                onChange={(e) => {
                  setAiKey(e.target.value);
                  try { localStorage.setItem('vdsa_ai_key', e.target.value); } catch {}
                }}
                placeholder="Optional Gemini API key for AI review..."
                style={{
                  flex: 1,
                  padding: '5px 10px',
                  borderRadius: '8px',
                  border: '1px solid #D8D2E2',
                  fontSize: '11px',
                  color: '#1B1630'
                }}
              />
            </div>
          )}

          <textarea
            ref={textareaRef}
            value={practiceCode}
            onChange={(e) => updatePracticeCode(e.target.value)}
            onKeyDown={handlePracticeKeyDown}
            spellCheck={false}
            style={{
              flex: 1,
              width: '100%',
              minHeight: '140px',
              resize: 'none',
              border: 'none',
              outline: 'none',
              padding: '14px 16px',
              background: '#FFFFFF',
              color: '#1B1630',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '12.5px',
              lineHeight: '22px',
              boxSizing: 'border-box'
            }}
          />

          <div style={{
            padding: '8px 14px',
            background: '#F6F4F1',
            borderTop: '1px solid #E2DDE8',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            flexShrink: 0
          }}>
            <button
              onClick={handleCheckPractice}
              disabled={isCheckingAI}
              style={{
                background: accent,
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {isCheckingAI ? 'Checking...' : '▶ Check Code'}
            </button>
            <button
              onClick={() => {
                updatePracticeCode(buildPracticeStarter(algorithm, language, dataArray, customTarget));
                setCheckResult(null);
              }}
              style={{
                background: '#FFFFFF',
                color: '#1B1630',
                border: '1px solid #D8D2E2',
                borderRadius: '8px',
                padding: '6px 10px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              ↺ Starter
            </button>
            <button
              onClick={() => {
                updatePracticeCode('');
                setCheckResult(null);
              }}
              style={{
                background: '#FFFFFF',
                color: '#5C566E',
                border: '1px solid #D8D2E2',
                borderRadius: '8px',
                padding: '6px 10px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Clear
            </button>
            <button
              onClick={() => setShowKeyBox(v => !v)}
              style={{
                marginLeft: 'auto',
                background: aiKey.trim() ? '#ECFDF5' : '#FFFFFF',
                color: aiKey.trim() ? '#059669' : '#5C566E',
                border: '1px solid #D8D2E2',
                borderRadius: '8px',
                padding: '6px 10px',
                fontSize: '10.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {aiKey.trim() ? 'AI Key ✓' : 'AI Key'}
            </button>
          </div>

          {checkResult && (
            <div style={{
              maxHeight: '150px',
              overflowY: 'auto',
              padding: '10px 14px',
              background: '#FAF8F5',
              borderTop: '1px solid #E2DDE8',
              flexShrink: 0
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontSize: '11px', fontWeight: 800, color: checkResult.ok ? '#059669' : '#D97706' }}>
                  {checkResult.title}
                </span>
                <button
                  onClick={() => setCheckResult(null)}
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '11px', color: '#5C566E', fontWeight: 700 }}
                >
                  ✕
                </button>
              </div>
              <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', lineHeight: 1.45, color: '#1B1630' }}>
                {checkResult.body}
              </pre>
            </div>
          )}
        </div>
      ) : (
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
      )}

      {/* Live Input Strip */}
      {Array.isArray(dataArray) && dataArray.length > 0 && (
        <div
          style={{
            padding: '7px 14px',
            background: darkMode ? '#131926' : '#F6F4F1',
            borderTop: darkMode ? '1px solid #1E293B' : '1px solid #E2DDE8',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            color: darkMode ? '#94A3B8' : '#5C566E',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            flexShrink: 0
          }}
        >
          <span style={{ color: darkMode ? '#38BDF8' : accent, fontWeight: 700 }}>
            {isJava ? '// Input:' : '# Input:'}
          </span>
          <span style={{ color: darkMode ? '#E2E8F0' : '#1B1630' }}>
            {isJava ? `int[] arr = {${dataArray.join(', ')}};` : `arr = [${dataArray.join(', ')}]`}
          </span>
          {customTarget !== null && customTarget !== undefined && (
            <span style={{ color: darkMode ? '#FACC15' : '#9A3324', fontWeight: 700 }}>
              {isJava ? `int target = ${customTarget};` : `target = ${customTarget}`}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
