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
  accent = '#5B3FD6'
}) {
  const progressPercent = totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '8px 14px',
        margin: '0',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        background: '#FFFFFF',
        border: '1px solid #E2DDE8',
        borderRadius: '18px',
        flexShrink: 0
      }}
    >
      {/* Top Controls Label */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '12px'
      }}>
        <span style={{ color: '#1B1630', fontWeight: 700, fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          Controls
        </span>

        <span style={{ color: '#5C566E', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px' }}>
          Step <strong style={{ color: '#1B1630' }}>{currentStep + 1}</strong> / <strong style={{ color: '#1B1630' }}>{totalSteps}</strong> ({Math.round(progressPercent)}%)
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
          background: '#EFEAF8',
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
            background: 'linear-gradient(90deg, #5B3FD6, #22A06B)',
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          {/* Reset */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              onReset();
            }}
            title="Reset (Key: R)"
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2DDE8',
              borderRadius: '999px',
              padding: '5px 10px',
              color: '#1B1630',
              fontSize: '11px',
              fontWeight: 600,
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
              background: '#FFFFFF',
              border: '1px solid #E2DDE8',
              borderRadius: '999px',
              padding: '5px 10px',
              color: '#1B1630',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            ◀ Prev
          </button>

          {/* Play / Pause Primary Orlenne Pill Action */}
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
              background: isPlaying ? '#9A3324' : '#1B1630',
              border: 'none',
              borderRadius: '999px',
              padding: '5px 15px',
              color: '#FFFFFF',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 12px rgba(27, 22, 48, 0.16)'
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
              background: '#FFFFFF',
              border: '1px solid #E2DDE8',
              borderRadius: '999px',
              padding: '5px 10px',
              color: '#1B1630',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Next ▶
          </button>
        </div>

        {/* Speed Controls & Randomize Group */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          {/* Adjustable Speed Slider & Presets (0.1x to 2.0x) */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            background: '#F6F4F1',
            border: '1px solid #E2DDE8',
            borderRadius: '999px',
            padding: '2px 8px'
          }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: '#5C566E',
              fontWeight: 700
            }}>
              SPEED:
            </span>

            {/* Current Speed Indicator Badge */}
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              color: '#5B3FD6',
              fontWeight: 800,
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
                width: '70px',
                accentColor: '#5B3FD6',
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
                    background: active ? '#1B1630' : 'transparent',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '2px 6px',
                    color: active ? '#FFFFFF' : '#4A4460',
                    fontSize: '10px',
                    fontWeight: 700,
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
              background: '#EFEAF8',
              border: '1px solid #E2DDE8',
              borderRadius: '999px',
              padding: '5px 11px',
              color: '#1B1630',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <span>New Array</span>
          </button>
        </div>
      </div>
    </div>
  );
}
