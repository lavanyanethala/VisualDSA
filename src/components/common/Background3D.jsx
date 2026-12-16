// =========================================================================
// VisualDSA - Background3D.jsx
// Orlenne Soft Pastel Ambient Glow Backdrop (Lilac, Peach & Butter Mesh)
// =========================================================================
import React from 'react';

export function Background3D({ activeColor = '#5B3FD6' }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden'
      }}
    >
      {/* Soft Lilac Mesh Blob */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-6%',
          width: '620px',
          height: '620px',
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(184, 169, 255, 0.22) 0%, ${activeColor}0a 45%, transparent 72%)`,
          filter: 'blur(40px)'
        }}
      />
      {/* Soft Peach Warm Glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '-14%',
          left: '-8%',
          width: '560px',
          height: '560px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 225, 208, 0.35) 0%, rgba(255, 241, 196, 0.2) 45%, transparent 72%)',
          filter: 'blur(44px)'
        }}
      />
    </div>
  );
}
