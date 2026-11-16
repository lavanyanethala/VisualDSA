// =========================================================================
// VisualDSA Immersive - SectionControls.jsx
// SECTION D – ANIMATION CONTROLS
// Play, Pause, Resume, Reset, Next Step, Previous Step, Speed, Generate New Input
// Compact HUD Bar
// =========================================================================
import React from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function SectionControls({
  isPlaying,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onReset,
  onNextStep,
  onPrevStep,
  onChangeSpeed,
  onGenerateNewInput,
  onSeekStep,
  accent = '#00f2fe'
}) {
  const progressPercent = totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '6px 14px',
        margin: '0',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        flexShrink: 0
      }}
    >
      {/* Top Controls Label */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10.5px'
      }}>
        <span style={{ color: accent, fontWeight: 800 }}>
          SECTION D // ANIMATION CONTROLS
        </span>

        <span style={{ color: '#94a3b8' }}>
          STEP <strong style={{ color: '#f8fafc' }}>{currentStep + 1}</strong> / <strong style={{ color: '#f8fafc' }}>{totalSteps}</strong> ({Math.round(progressPercent)}%)
        </span>
      </div>

      {/* Scrubber Progress Bar */}
      <div
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const ratio = Math.max(0, Math.min(1, clickX / rect.width));
          const target = Math.round(ratio * (totalSteps - 1));
          SoundEngine.instance.playClick();
          onSeekStep(target);
        }}
        style={{
          position: 'relative',
          width: '100%',
          height: '5px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '999px',
          cursor: 'pointer',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: `${progressPercent}%`,
            background: `linear-gradient(90deg, ${accent}, #10b981)`,
            borderRadius: '999px',
            transition: 'width 0.12s linear'
          }}
        />
      </div>

      {/* Main Buttons Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        {/* Playback Button Group */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {/* Reset */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              onReset();
            }}
            title="Reset (Key: R)"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '7px',
              padding: '6px 10px',
              color: '#cbd5e1',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span>↺</span>
            <span>Reset</span>
          </button>

          {/* Previous Step */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              onPrevStep();
            }}
            title="Previous Step (Key: Left Arrow)"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '7px',
              padding: '6px 10px',
              color: '#cbd5e1',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            ◀ Prev
          </button>

          {/* Play / Pause Primary Action */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              if (isPlaying) {
                onPause();
              } else {
                onPlay();
              }
            }}
            title="Play / Pause (Key: Spacebar)"
            style={{
              background: isPlaying
                ? 'linear-gradient(135deg, #f59e0b, #d97706)'
                : `linear-gradient(135deg, ${accent}, #00b4d8)`,
              border: 'none',
              borderRadius: '7px',
              padding: '6px 16px',
              color: '#030712',
              fontSize: '11px',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: isPlaying ? '0 0 16px rgba(245, 158, 11, 0.5)' : `0 0 16px ${accent}66`
            }}
          >
            <span>{isPlaying ? '⏸' : '▶'}</span>
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          {/* Next Step */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              onNextStep();
            }}
            title="Next Step (Key: Right Arrow)"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '7px',
              padding: '6px 10px',
              color: '#cbd5e1',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Next ▶
          </button>
        </div>

        {/* Speed Controls & Randomize Group */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {/* Adjustable Speed Slider & Presets (0.1x to 2.0x) */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '7px',
            padding: '2px 8px'
          }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: '#94a3b8',
              fontWeight: 800
            }}>
              SPEED:
            </span>

            {/* Current Speed Indicator Badge */}
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              color: accent,
              fontWeight: 900,
              minWidth: '32px'
            }}>
              {(Math.round((500 / speed) * 10) / 10).toFixed(1)}x
            </span>

            {/* Adjustable Range Slider from 0.1 to 2.0 */}
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.1"
              value={Math.max(0.1, Math.min(2.0, Math.round((500 / speed) * 10) / 10))}
              onChange={(e) => {
                const mult = parseFloat(e.target.value);
                const delayMs = Math.round(500 / mult);
                onChangeSpeed(delayMs);
              }}
              style={{
                width: '74px',
                accentColor: accent,
                cursor: 'pointer'
              }}
              title="Adjust speed smoothly between 0.1x and 2.0x"
            />

            {/* Quick Presets (0.25x, 0.5x, 1x, 1.5x, 2x) */}
            {[
              { label: '0.25x', mult: 0.25, ms: 2000 },
              { label: '0.5x', mult: 0.5, ms: 1000 },
              { label: '1x', mult: 1.0, ms: 500 },
              { label: '1.5x', mult: 1.5, ms: 333 },
              { label: '2x', mult: 2.0, ms: 250 }
            ].map((s) => {
              const currentMult = Math.round((500 / speed) * 10) / 10;
              const active = Math.abs(currentMult - s.mult) < 0.15;
              return (
                <button
                  key={s.label}
                  onClick={() => {
                    SoundEngine.instance.playClick();
                    onChangeSpeed(s.ms);
                  }}
                  style={{
                    background: active ? accent : 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '2px 5px',
                    color: active ? '#030712' : '#cbd5e1',
                    fontSize: '10px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    fontFamily: "'JetBrains Mono', monospace"
                  }}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Randomize Input Quick Button */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              onGenerateNewInput();
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: `1px solid ${accent}55`,
              borderRadius: '7px',
              padding: '5px 12px',
              color: accent,
              fontSize: '11px',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <span>✦</span>
            <span>New Array</span>
          </button>
        </div>
      </div>
    </div>
  );
}
