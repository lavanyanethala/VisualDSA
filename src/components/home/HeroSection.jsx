// =========================================================================
// VisualDSA Immersive - HeroSection.jsx
// Full-Screen Immersive Landing Experience with 3D Core & Storytelling
// =========================================================================
import React, { useState, useEffect } from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function HeroSection({ onExploreDSA, onSelectCategory }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x: normX, y: normY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleStart = () => {
    SoundEngine.instance.playClick();
    SoundEngine.instance.playSuccessChime();
    onExploreDSA();
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 24px',
        overflow: 'hidden',
        zIndex: 10
      }}
    >
      {/* Background Volumetric Glow Orbiting Mouse */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '680px',
          height: '680px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.16) 0%, rgba(56, 189, 248, 0.05) 45%, transparent 70%)',
          filter: 'blur(70px)',
          transform: `translate(-50%, -50%) translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)`,
          transition: 'transform 0.15s ease-out',
          pointerEvents: 'none'
        }}
      />

      {/* Central Interactive 3D Algorithmic Core Element */}
      <div
        style={{
          position: 'relative',
          width: '260px',
          height: '260px',
          marginBottom: '28px',
          perspective: '1000px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Outer Rotating Wireframe Halo Ring */}
        <div
          style={{
            position: 'absolute',
            width: '240px',
            height: '240px',
            borderRadius: '50%',
            border: '1.5px dashed rgba(0, 242, 254, 0.45)',
            transform: `rotateX(65deg) rotateZ(${mousePos.x * 35}deg)`,
            transition: 'transform 0.2s ease-out',
            boxShadow: '0 0 30px rgba(0, 242, 254, 0.25)'
          }}
        />

        {/* Second Elliptical Orbit Ring */}
        <div
          style={{
            position: 'absolute',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            border: '1.5px solid rgba(192, 132, 252, 0.35)',
            transform: `rotateY(60deg) rotateZ(${mousePos.y * -35}deg)`,
            transition: 'transform 0.2s ease-out',
            boxShadow: '0 0 25px rgba(192, 132, 252, 0.2)'
          }}
        />

        {/* Central Luminous Node Crystal */}
        <div
          style={{
            width: '74px',
            height: '74px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.3) 0%, rgba(11, 19, 38, 0.95) 100%)',
            border: '1px solid rgba(0, 242, 254, 0.8)',
            boxShadow: '0 0 50px rgba(0, 242, 254, 0.5), inset 0 0 20px rgba(0, 242, 254, 0.4)',
            transform: `rotateX(${mousePos.y * -25}deg) rotateY(${mousePos.x * 25}deg)`,
            transition: 'transform 0.15s ease-out',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '28px',
            fontWeight: 900,
            color: '#00f2fe',
            textShadow: '0 0 15px #00f2fe'
          }}>
            ✦
          </span>
        </div>
      </div>

      {/* Chapter Stamp */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '4px 14px',
        borderRadius: '999px',
        background: 'rgba(0, 242, 254, 0.08)',
        border: '1px solid rgba(0, 242, 254, 0.3)',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11px',
        letterSpacing: '1.2px',
        color: '#00f2fe',
        fontWeight: 800,
        marginBottom: '18px'
      }}>
        <span>IMMERSIVE DIGITAL SHOWROOM</span>
        <span style={{ color: '#64748b' }}>•</span>
        <span>FOUNDATIONAL CURRICULUM</span>
      </div>

      {/* Main Impact Title */}
      <h1
        style={{
          fontSize: 'clamp(38px, 6vw, 76px)',
          fontWeight: 900,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          letterSpacing: '-1.5px',
          lineHeight: '1.05',
          margin: '0 0 16px 0',
          color: '#f8fafc',
          maxWidth: '960px'
        }}
      >
        Experience Algorithms in <span style={{
          background: 'linear-gradient(135deg, #00f2fe 0%, #38bdf8 50%, #c084fc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>Physical Motion</span>
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontSize: 'clamp(14px, 1.8vw, 18px)',
          color: '#94a3b8',
          maxWidth: '640px',
          lineHeight: '1.6',
          margin: '0 0 36px 0',
          fontFamily: "'Plus Jakarta Sans', sans-serif"
        }}
      >
        Step inside an interactive architectural space where data structures and algorithms unfold through true execution steps, synchronized Python logic, and physical spatial motion.
      </p>

      {/* Primary Gateway Button */}
      <button
        onClick={handleStart}
        onMouseEnter={() => SoundEngine.instance.playCategoryHover(0)}
        style={{
          position: 'relative',
          padding: '16px 42px',
          borderRadius: '999px',
          border: '1px solid rgba(0, 242, 254, 0.6)',
          background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.9) 0%, rgba(56, 189, 248, 0.95) 100%)',
          color: '#030712',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '14px',
          fontWeight: 900,
          letterSpacing: '0.6px',
          cursor: 'pointer',
          boxShadow: '0 10px 40px rgba(0, 242, 254, 0.4), 0 0 20px rgba(0, 242, 254, 0.25)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <span>EXPLORE DSA</span>
        <span style={{ fontSize: '18px' }}>→</span>
      </button>

      {/* Direct Quick Launch Pills */}
      <div style={{
        marginTop: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: '620px',
        zIndex: 10
      }}>
        <span style={{ fontSize: '10.5px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
          DIRECT LAUNCH:
        </span>
        {[
          { id: 'trees', label: '🌲 Trees' },
          { id: 'linked-lists', label: '🔗 Linked Lists' },
          { id: 'graphs', label: '🕸️ Graphs' },
          { id: 'sorting', label: '📊 Sorting' },
          { id: 'stack-and-queue', label: '🥞 Stack & Queue' },
          { id: 'searching', label: '🔍 Searching' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              SoundEngine.instance.playClick();
              if (onSelectCategory) onSelectCategory(item.id);
              else onExploreDSA();
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '999px',
              padding: '4px 12px',
              fontSize: '11px',
              color: '#cbd5e1',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Bottom Scroll / Interaction Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11px',
        color: '#64748b',
        letterSpacing: '0.8px'
      }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00f2fe' }} />
        <span>10 CURRICULUM DIMENSIONS READY</span>
      </div>
    </div>
  );
}
