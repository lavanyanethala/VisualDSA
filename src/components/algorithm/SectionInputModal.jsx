// =========================================================================
// VisualDSA Immersive - SectionInputModal.jsx
// Interactive Input & Target Configuration Modal
// Supports Custom Arrays, Presets, and Custom Search / Insert Targets
// =========================================================================
import React, { useState } from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function SectionInputModal({
  isOpen,
  onClose,
  onApply,
  currentArray = [],
  currentTarget = null,
  categoryId = '',
  algorithmId = '',
  accent = '#5B3FD6'
}) {
  const isSearching = categoryId === 'searching' || algorithmId.includes('search');
  const isInserting = algorithmId.includes('insert') || algorithmId.includes('push');

  const [arrayText, setArrayText] = useState(currentArray.join(', '));
  const [targetVal, setTargetVal] = useState(
    currentTarget !== null && currentTarget !== undefined
      ? String(currentTarget)
      : String(currentArray[Math.floor(currentArray.length / 2)] || 39)
  );
  const [error, setError] = useState('');

  // Synchronize state when input props change
  React.useEffect(() => {
    if (isOpen) {
      setArrayText(currentArray.join(', '));
      if (currentTarget !== null && currentTarget !== undefined) {
        setTargetVal(String(currentTarget));
      } else {
        setTargetVal(String(currentArray[Math.floor(currentArray.length / 2)] || 39));
      }
      setError('');
    }
  }, [isOpen, currentArray, currentTarget]);

  if (!isOpen) return null;

  const parseArray = (text) => {
    const rawTokens = text.split(',');
    const parsed = [];
    for (const tok of rawTokens) {
      const trimmed = tok.trim();
      if (!trimmed) continue;
      const num = Number(trimmed);
      if (!Number.isInteger(num) || num < 1 || num > 999) {
        throw new Error('Please enter valid integers between 1 and 999.');
      }
      parsed.push(num);
    }
    if (parsed.length < 3 || parsed.length > 20) {
      throw new Error('Array must contain between 3 and 20 integers.');
    }
    return parsed;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    try {
      const parsedArr = parseArray(arrayText);
      let parsedTarget = null;
      if (isSearching || isInserting) {
        const tNum = Number(targetVal.trim());
        if (isNaN(tNum) || !Number.isInteger(tNum)) {
          throw new Error('Please enter a valid integer for the Target / Value.');
        }
        parsedTarget = tNum;
      }

      SoundEngine.instance.playClick();
      onApply(parsedArr, parsedTarget);
      onClose();
    } catch (err) {
      setError(err.message || 'Invalid input values.');
    }
  };

  const applyPreset = (type) => {
    setError('');
    SoundEngine.instance.playClick();

    let newArr = [];
    if (type === 'default') {
      newArr = [45, 12, 85, 32, 89, 39, 69, 22];
    } else if (type === 'random') {
      newArr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 12);
    } else if (type === 'sorted') {
      newArr = [12, 24, 35, 48, 59, 70, 83, 96];
    } else if (type === 'reverse') {
      newArr = [96, 83, 70, 59, 48, 35, 24, 12];
    } else if (type === 'duplicates') {
      newArr = [25, 42, 25, 68, 42, 85, 25, 68];
    }

    setArrayText(newArr.join(', '));
    if (isSearching) {
      setTargetVal(String(newArr[Math.floor(newArr.length / 2)]));
    }
  };

  const setTargetPreset = (choice) => {
    SoundEngine.instance.playClick();
    try {
      const current = parseArray(arrayText);
      if (choice === 'first') setTargetVal(String(current[0]));
      else if (choice === 'mid') setTargetVal(String(current[Math.floor(current.length / 2)]));
      else if (choice === 'last') setTargetVal(String(current[current.length - 1]));
      else if (choice === 'absent') setTargetVal('99');
    } catch {
      if (choice === 'absent') setTargetVal('99');
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(27, 22, 48, 0.35)',
        backdropFilter: 'blur(8px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.2s ease'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '540px',
          background: '#FFFFFF',
          border: '1px solid #E2DDE8',
          borderRadius: '24px',
          boxShadow: '0 24px 50px rgba(27, 22, 48, 0.18)',
          padding: '24px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#5B3FD6'
            }} />
            <h3 style={{
              margin: 0,
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: '16px',
              fontWeight: 700,
              color: '#1B1630'
            }}>
              Custom Input
            </h3>
          </div>

          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              onClose();
            }}
            style={{
              background: '#F6F4F1',
              border: '1px solid #E2DDE8',
              borderRadius: '50%',
              width: '28px',
              height: '28px',
              color: '#5C566E',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ✕
          </button>
        </div>

        {/* Array Elements Field */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '12px',
            color: '#4A4460',
            fontWeight: 600
          }}>
            Array elements (3 to 20 integers, comma-separated):
          </label>
          <input
            type="text"
            value={arrayText}
            onChange={(e) => setArrayText(e.target.value)}
            placeholder="e.g. 45, 12, 85, 32, 89, 39, 69, 22"
            style={{
              width: '100%',
              background: '#F6F4F1',
              border: '1px solid #E2DDE8',
              borderRadius: '14px',
              padding: '10px 14px',
              color: '#1B1630',
              fontSize: '13px',
              fontFamily: "'JetBrains Mono', monospace",
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />

          {/* Quick Array Presets */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '4px' }}>
            {[
              { label: 'Default', key: 'default' },
              { label: 'Random', key: 'random' },
              { label: 'Sorted', key: 'sorted' },
              { label: 'Reverse', key: 'reverse' },
              { label: 'Duplicates', key: 'duplicates' }
            ].map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => applyPreset(p.key)}
                style={{
                  background: '#EFEAF8',
                  border: '1px solid #E2DDE8',
                  borderRadius: '999px',
                  padding: '4px 10px',
                  color: '#1B1630',
                  fontSize: '11px',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Target Field (For Searching or Inserting) */}
        {(isSearching || isInserting) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '12px',
              color: '#5B3FD6',
              fontWeight: 700
            }}>
              {isSearching ? 'Search target:' : 'Value to insert:'}
            </label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                type="number"
                value={targetVal}
                onChange={(e) => setTargetVal(e.target.value)}
                placeholder="Enter value"
                style={{
                  width: '130px',
                  background: '#F6F4F1',
                  border: '1.5px solid #5B3FD6',
                  borderRadius: '14px',
                  padding: '8px 12px',
                  color: '#1B1630',
                  fontSize: '15px',
                  fontWeight: 800,
                  fontFamily: "'JetBrains Mono', monospace",
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />

              {/* Quick Target Presets */}
              {isSearching && (
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => setTargetPreset('first')}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #E2DDE8',
                      borderRadius: '999px',
                      padding: '4px 9px',
                      color: '#4A4460',
                      fontSize: '10.5px',
                      fontFamily: "'DM Sans', sans-serif",
                      cursor: 'pointer'
                    }}
                  >
                    First Element
                  </button>
                  <button
                    type="button"
                    onClick={() => setTargetPreset('mid')}
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #E2DDE8',
                      borderRadius: '999px',
                      padding: '4px 9px',
                      color: '#4A4460',
                      fontSize: '10.5px',
                      fontFamily: "'DM Sans', sans-serif",
                      cursor: 'pointer'
                    }}
                  >
                    Middle Element
                  </button>
                  <button
                    type="button"
                    onClick={() => setTargetPreset('absent')}
                    style={{
                      background: '#FBE9E6',
                      border: '1px solid #F4C7C0',
                      borderRadius: '999px',
                      padding: '4px 9px',
                      color: '#9A3324',
                      fontSize: '10.5px',
                      fontFamily: "'DM Sans', sans-serif",
                      cursor: 'pointer'
                    }}
                  >
                    Not in Array (99)
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div style={{
            background: '#FBE9E6',
            border: '1px solid #9A3324',
            borderRadius: '10px',
            padding: '8px 12px',
            color: '#9A3324',
            fontSize: '11.5px',
            fontFamily: "'DM Sans', sans-serif"
          }}>
            ⚠ {error}
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2DDE8',
              borderRadius: '999px',
              padding: '8px 18px',
              color: '#1B1630',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            style={{
              background: '#1B1630',
              border: 'none',
              borderRadius: '999px',
              padding: '8px 22px',
              color: '#FFFFFF',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
