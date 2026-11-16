// =========================================================================
// VisualDSA Immersive - NavigationHeader.jsx
// Minimalist Glass Header with Breadcrumbs, Pleasant Acoustics & Navigation
// =========================================================================
import React, { useState } from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function NavigationHeader({
  viewMode = 'home',
  currentCategory = null,
  currentAlgorithm = null,
  onNavigateHome,
  onNavigateExploration,
  onNavigateCollection
}) {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleToggleMusic = () => {
    SoundEngine.instance.playClick();
    const playing = SoundEngine.instance.toggleMusic();
    setIsMusicPlaying(playing);
  };

  const handleToggleFullscreen = () => {
    SoundEngine.instance.playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '64px',
        padding: '0 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 100,
        background: 'linear-gradient(180deg, rgba(3, 7, 18, 0.95) 0%, rgba(3, 7, 18, 0.7) 70%, transparent 100%)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
      }}
    >
      {/* Brand & Dynamic Breadcrumbs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Brand Icon */}
        <div
          onClick={() => {
            SoundEngine.instance.playClick();
            onNavigateHome();
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer'
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'radial-gradient(circle at center, rgba(0, 242, 254, 0.25) 0%, rgba(3, 7, 18, 0.9) 100%)',
              border: '1px solid rgba(0, 242, 254, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#00f2fe',
              fontWeight: 900,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '15px',
              boxShadow: '0 0 15px rgba(0, 242, 254, 0.35)'
            }}
          >
            V
          </div>

          <span
            style={{
              fontSize: '17px',
              fontWeight: 900,
              letterSpacing: '-0.3px',
              color: '#f8fafc',
              fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}
          >
            Visual<span style={{ color: '#00f2fe' }}>DSA</span>
          </span>
        </div>

        {/* Quick Explore DSA Button */}
        <button
          onClick={() => {
            SoundEngine.instance.playClick();
            onNavigateExploration();
          }}
          style={{
            background: viewMode === 'exploration' ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255, 255, 255, 0.04)',
            border: viewMode === 'exploration' ? '1px solid rgba(0, 242, 254, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '6px',
            color: viewMode === 'exploration' ? '#00f2fe' : '#cbd5e1',
            padding: '4px 10px',
            fontSize: '11px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          ✦ Explore DSA
        </button>

        {/* Dynamic Breadcrumb Path */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          color: '#64748b'
        }}>
          <span>/</span>

          {viewMode === 'home' && (
            <span style={{ color: '#94a3b8' }}>showroom</span>
          )}

          {viewMode !== 'home' && (
            <button
              onClick={() => {
                SoundEngine.instance.playClick();
                onNavigateExploration();
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: viewMode === 'exploration' ? '#00f2fe' : '#94a3b8',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: 'inherit',
                fontWeight: viewMode === 'exploration' ? 700 : 500,
                padding: '2px 4px'
              }}
            >
              explore
            </button>
          )}

          {currentCategory && viewMode !== 'home' && viewMode !== 'exploration' && (
            <>
              <span>/</span>
              <button
                onClick={() => {
                  SoundEngine.instance.playClick();
                  onNavigateCollection(currentCategory.id);
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: viewMode === 'collection' ? currentCategory.accentColor : '#94a3b8',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  fontWeight: viewMode === 'collection' ? 700 : 500,
                  padding: '2px 4px'
                }}
              >
                {currentCategory.title.toLowerCase()}
              </button>
            </>
          )}

          {currentAlgorithm && viewMode === 'algorithm' && (
            <>
              <span>/</span>
              <span style={{ color: '#f8fafc', fontWeight: 700 }}>
                {currentAlgorithm.name.toLowerCase()}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Pleasant Ambient Music Toggle */}
        <button
          onClick={handleToggleMusic}
          title={isMusicPlaying ? 'Pause Ambient Acoustic Music' : 'Play Pleasant Ambient Acoustic Music'}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: isMusicPlaying ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.04)',
            border: isMusicPlaying ? '1px solid #10b981' : '1px solid rgba(255, 255, 255, 0.1)',
            color: isMusicPlaying ? '#10b981' : '#94a3b8',
            padding: '5px 12px',
            borderRadius: '8px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          <span>{isMusicPlaying ? '🎵 Music Active' : '🎵 Ambient Music'}</span>
        </button>

        {/* Fullscreen Button */}
        <button
          onClick={handleToggleFullscreen}
          title="Toggle 100% Fullscreen View"
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#94a3b8',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          ⛶
        </button>
      </div>
    </header>
  );
}
