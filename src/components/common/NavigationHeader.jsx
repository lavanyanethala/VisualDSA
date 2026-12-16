// =========================================================================
// VisualDSA - NavigationHeader.jsx
// Clean Navigation Header with Breadcrumbs & Fullscreen Toggle
// =========================================================================
import React from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function NavigationHeader({
  viewMode = 'home',
  currentCategory = null,
  currentAlgorithm = null,
  onNavigateHome,
  onNavigateExploration,
  onNavigateCollection
}) {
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
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid #E2DDE8'
      }}
    >
      {/* Brand & Dynamic Breadcrumbs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* DSA Node-Graph V Icon + Syne Brand Wordmark */}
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
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #1B1630 0%, #2D2256 100%)',
              border: '1px solid #3E3173',
              boxShadow: '0 4px 12px rgba(27, 22, 48, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {/* Connected Graph/Tree Edges forming a V */}
              <path
                d="M6.5 7.5L12 17L17.5 7.5"
                stroke="#B8A9FF"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.5 7.5H17.5"
                stroke="rgba(255, 255, 255, 0.25)"
                strokeWidth="1.2"
                strokeDasharray="2 2"
              />
              {/* Algorithmic Nodes */}
              <circle cx="6.5" cy="7.5" r="2.7" fill="#FFE1D0" />
              <circle cx="17.5" cy="7.5" r="2.7" fill="#22A06B" />
              <circle cx="12" cy="17" r="3" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.3" />
            </svg>
          </div>

          <span
            style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '-0.6px',
              lineHeight: 1,
              color: '#1B1630',
              fontFamily: "'Space Grotesk', sans-serif"
            }}
          >
            Visual<span style={{ color: '#5B3FD6' }}>DSA</span>
          </span>
        </div>

        {/* Dynamic Breadcrumb Path */}
        {viewMode !== 'home' && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '12.5px',
            color: '#8A829F'
          }}>
            <span>/</span>

            <button
              onClick={() => {
                SoundEngine.instance.playClick();
                onNavigateExploration();
              }}
              style={{
                background: 'transparent',
                border: 'none',
                color: viewMode === 'exploration' ? '#5B3FD6' : '#5C566E',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: 'inherit',
                fontWeight: viewMode === 'exploration' ? 600 : 500,
                padding: '2px 4px'
              }}
            >
              topics
            </button>

            {currentCategory && viewMode !== 'exploration' && (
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
                    color: viewMode === 'collection' ? '#5B3FD6' : '#5C566E',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontSize: 'inherit',
                    fontWeight: viewMode === 'collection' ? 600 : 500,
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
                <span style={{ color: '#1B1630', fontWeight: 600 }}>
                  {currentAlgorithm.name.toLowerCase()}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          onClick={handleToggleFullscreen}
          title="Toggle Fullscreen"
          style={{
            background: '#FFFFFF',
            border: '1px solid #E2DDE8',
            color: '#1B1630',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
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
