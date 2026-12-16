// =========================================================================
// VisualDSA Immersive - App.jsx
// Root Application Router Coordinating the 4-Tier Immersive User Journey
// Home -> Category Exploration -> Algorithm Collection -> Algorithm Experience
// =========================================================================
import React, { useState, useEffect, useRef } from 'react';
import { DSA_CATEGORIES } from './data/categories.js';
import { ALGORITHM_CATALOG } from './data/algorithms.js';

import { NavigationHeader } from './components/common/NavigationHeader.jsx';
import { Background3D } from './components/common/Background3D.jsx';
import { HeroSection } from './components/home/HeroSection.jsx';
import { CategoryShowroom } from './components/exploration/CategoryShowroom.jsx';
import { AlgorithmCollection } from './components/collection/AlgorithmCollection.jsx';
import { AlgorithmPage } from './components/algorithm/AlgorithmPage.jsx';

export function App() {
  const [viewMode, setViewMode] = useState('home'); // 'home' | 'exploration' | 'collection' | 'algorithm'
  const [selectedCategoryId, setSelectedCategoryId] = useState('sorting');
  const [selectedAlgorithmId, setSelectedAlgorithmId] = useState('bubble-sort');

  // VisualDSA Algorithmic Diamond Cursor Reticle Physics
  const cursorRingRef = useRef(null);
  const mousePos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const ringPos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2, vx: 0, vy: 0 });

  const currentCategory = DSA_CATEGORIES.find(c => c.id === selectedCategoryId) || DSA_CATEGORIES[0];
  const currentAlgorithm = (ALGORITHM_CATALOG[selectedCategoryId] || []).find(a => a.id === selectedAlgorithmId) || ALGORITHM_CATALOG['sorting'][0];

  useEffect(() => {
    let animId;
    const handleMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (cursorRingRef.current) {
        cursorRingRef.current.classList.add('visible');
        const isInteractive = Boolean(
          e.target && e.target.closest && e.target.closest('button, a, [role="button"], select, summary, [style*="cursor: pointer"], [style*="cursor:pointer"]')
        );
        cursorRingRef.current.classList.toggle('active', isInteractive);
      }
    };

    const handleMouseLeave = () => {
      if (cursorRingRef.current) {
        cursorRingRef.current.classList.remove('visible', 'active');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const updateCursor = () => {
      const ring = ringPos.current;
      const target = mousePos.current;
      const dx = target.x - ring.x;
      const dy = target.y - ring.y;
      const speed = Math.sqrt(dx * dx + dy * dy);

      ring.vx += dx * 0.16;
      ring.vy += dy * 0.16;
      ring.vx *= 0.72;
      ring.vy *= 0.72;
      ring.x += ring.vx;
      ring.y += ring.vy;

      if (cursorRingRef.current) {
        const tiltDeg = Math.max(-18, Math.min(18, dx * 0.18));
        const stretch = Math.min(0.18, speed * 0.003);
        const scale = 1 + stretch;

        cursorRingRef.current.style.left = `${ring.x}px`;
        cursorRingRef.current.style.top = `${ring.y}px`;
        cursorRingRef.current.style.transform = `translate(-50%, -50%) rotate(${45 + tiltDeg}deg) scale(${scale})`;
      }

      animId = requestAnimationFrame(updateCursor);
    };

    animId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: viewMode === 'home' ? '#FFFFFF' : '#F6F4F1',
        color: '#1B1630',
        fontFamily: "'DM Sans', sans-serif"
      }}
    >
      {/* VisualDSA Algorithmic Diamond Cursor Reticle */}
      <div
        ref={cursorRingRef}
        className="dsa-cursor-ring"
        style={{ borderColor: `${currentCategory.accentColor}55` }}
      />

      {/* Interactive 3D Background */}
      <Background3D activeColor={currentCategory.accentColor} />

      {/* Global Minimalist Navigation Header */}
      <NavigationHeader
        viewMode={viewMode}
        currentCategory={currentCategory}
        currentAlgorithm={currentAlgorithm}
        onNavigateHome={() => setViewMode('home')}
        onNavigateExploration={() => setViewMode('exploration')}
        onNavigateCollection={(catId) => {
          setSelectedCategoryId(catId);
          setViewMode('collection');
        }}
      />

      {/* THE 4-TIER USER JOURNEY PAGES */}
      {viewMode === 'home' && (
        <HeroSection
          onExploreDSA={() => setViewMode('exploration')}
          onSelectCategory={(catId) => {
            setSelectedCategoryId(catId);
            setViewMode('collection');
          }}
          onSelectAlgorithm={(catId, algoId) => {
            setSelectedCategoryId(catId);
            setSelectedAlgorithmId(algoId);
            setViewMode('algorithm');
          }}
        />
      )}

      {viewMode === 'exploration' && (
        <CategoryShowroom
          onSelectCategory={(catId) => {
            setSelectedCategoryId(catId);
            setViewMode('collection');
          }}
        />
      )}

      {viewMode === 'collection' && (
        <AlgorithmCollection
          categoryId={selectedCategoryId}
          onSelectAlgorithm={(algoId) => {
            setSelectedAlgorithmId(algoId);
            setViewMode('algorithm');
          }}
          onBackToCategories={() => setViewMode('exploration')}
        />
      )}

      {viewMode === 'algorithm' && (
        <AlgorithmPage
          categoryId={selectedCategoryId}
          algorithmId={selectedAlgorithmId}
          onBackToCollection={() => setViewMode('collection')}
          onSelectAlgorithm={(algoId) => setSelectedAlgorithmId(algoId)}
        />
      )}
    </div>
  );
}
