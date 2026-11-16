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

  // Elastic Cursor Physics
  const cursorDotRef = useRef(null);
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
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${e.clientX}px`;
        cursorDotRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const updateCursor = () => {
      const ring = ringPos.current;
      const target = mousePos.current;
      const dx = target.x - ring.x;
      const dy = target.y - ring.y;
      const speed = Math.sqrt(dx * dx + dy * dy);

      ring.vx += dx * 0.14;
      ring.vy += dy * 0.14;
      ring.vx *= 0.72;
      ring.vy *= 0.72;
      ring.x += ring.vx;
      ring.y += ring.vy;

      if (cursorRingRef.current) {
        const angle = Math.atan2(dy, dx);
        const stretch = Math.min(0.35, speed * 0.005);
        const scaleX = 1 + stretch;
        const scaleY = 1 - stretch * 0.4;

        cursorRingRef.current.style.left = `${ring.x}px`;
        cursorRingRef.current.style.top = `${ring.y}px`;
        cursorRingRef.current.style.transform = `translate(-50%, -50%) rotate(${angle}rad) scale(${scaleX}, ${scaleY})`;
      }

      animId = requestAnimationFrame(updateCursor);
    };

    animId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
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
        background: '#030712',
        color: '#f8fafc',
        fontFamily: "'Plus Jakarta Sans', sans-serif"
      }}
    >
      {/* Elastic Cursor Elements */}
      <div
        ref={cursorRingRef}
        className="dsa-cursor-ring"
        style={{ borderColor: currentCategory.accentColor }}
      />
      <div
        ref={cursorDotRef}
        className="dsa-cursor-dot"
        style={{ backgroundColor: currentCategory.accentColor }}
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
