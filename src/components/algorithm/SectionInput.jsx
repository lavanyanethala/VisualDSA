// =========================================================================
// VisualDSA Immersive - SectionInput.jsx
// SECTION C – INPUT CONFIGURATION
// Presets: Random, Sorted, Reverse, Duplicates + Custom Input with Validation
// Compact HUD styling
// =========================================================================
import React, { useState } from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function SectionInput({ onApplyData, currentData = [], accent = '#00f2fe' }) {
  const [customText, setCustomText] = useState(currentData.join(', '));
  const [errorMessage, setErrorMessage] = useState('');

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    const rawTokens = customText.split(',');
    const parsed = [];

    for (const tok of rawTokens) {
      const trimmed = tok.trim();
      if (!trimmed) continue;
      const num = Number(trimmed);
      if (!Number.isInteger(num) || num < 1 || num > 999) {
        setErrorMessage('Please enter integers between 1 and 999.');
        return;
      }
      parsed.push(num);
    }

    if (parsed.length < 3 || parsed.length > 20) {
      setErrorMessage('Array must contain between 3 and 20 numbers.');
      return;
    }

    SoundEngine.instance.playClick();
    onApplyData(parsed);
  };

  const handlePreset = (type) => {
    setErrorMessage('');
    SoundEngine.instance.playClick();

    let newArr = [];
    if (type === 'random') {
      newArr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 12);
    } else if (type === 'sorted') {
      newArr = [12, 24, 35, 48, 59, 70, 83, 96];
    } else if (type === 'reversed') {
      newArr = [96, 83, 70, 59, 48, 35, 24, 12];
    } else if (type === 'duplicates') {
      newArr = [25, 42, 25, 68, 42, 85, 25, 68];
    }

    setCustomText(newArr.join(', '));
    onApplyData(newArr);
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '12px 18px',
        marginBottom: '14px'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '10px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10.5px',
          fontWeight: 800,
          color: accent,
          letterSpacing: '0.8px'
        }}>
          <span>SECTION C // INPUT CONFIGURATION</span>
        </div>

        {/* Preset Selector Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => handlePreset('random')}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '6px',
              padding: '4px 10px',
              color: '#f8fafc',
              fontSize: '10.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Random
          </button>
          <button
            type="button"
            onClick={() => handlePreset('sorted')}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '6px',
              padding: '4px 10px',
              color: '#f8fafc',
              fontSize: '10.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Already Sorted
          </button>
          <button
            type="button"
            onClick={() => handlePreset('reversed')}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '6px',
              padding: '4px 10px',
              color: '#f8fafc',
              fontSize: '10.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Reverse Sorted
          </button>
          <button
            type="button"
            onClick={() => handlePreset('duplicates')}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '6px',
              padding: '4px 10px',
              color: '#f8fafc',
              fontSize: '10.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Duplicates
          </button>
        </div>
      </div>

      {/* Custom Input Form */}
      <form
        onSubmit={handleCustomSubmit}
        style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ flex: '1', minWidth: '220px' }}>
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="e.g. 45, 12, 85, 32, 89, 39, 69, 22"
            style={{
              width: '100%',
              background: 'rgba(3, 7, 18, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '7px',
              padding: '5px 12px',
              color: '#f8fafc',
              fontSize: '11.5px',
              fontFamily: "'JetBrains Mono', monospace",
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            background: `linear-gradient(135deg, ${accent}, #00b4d8)`,
            border: 'none',
            borderRadius: '7px',
            padding: '6px 14px',
            color: '#030712',
            fontSize: '11px',
            fontWeight: 800,
            cursor: 'pointer',
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}
        >
          Apply Custom Array
        </button>
      </form>

      {errorMessage && (
        <div style={{
          marginTop: '6px',
          color: '#f43f5e',
          fontSize: '10.5px',
          fontFamily: "'JetBrains Mono', monospace"
        }}>
          ⚠ {errorMessage}
        </div>
      )}
    </div>
  );
}
