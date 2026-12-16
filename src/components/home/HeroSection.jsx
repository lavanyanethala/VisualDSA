// =========================================================================
// VisualDSA - HeroSection.jsx
// Ramos-Inspired Multi-Section Scrolling Flow for VisualDSA
// =========================================================================
import React, { useEffect, useState } from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function HeroSection({ onExploreDSA, onSelectCategory }) {

  const handleExplore = () => {
    SoundEngine.instance.playClick();
    if (onExploreDSA) onExploreDSA();
  };

  const handleCategory = (catId) => {
    SoundEngine.instance.playClick();
    if (onSelectCategory) onSelectCategory(catId);
  };

  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        overflowX: 'hidden',
        backgroundColor: '#FFFFFF',
        color: '#111111',
        fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        zIndex: 10
      }}
    >
      {/* 1. HERO SECTION (Ramos-Style Bold Typography + Inline Icon Pills) */}
      <section data-aos="fade-up" style={{ maxWidth: '1140px', margin: '0 auto', padding: '96px 36px 72px 36px' }}>
        <h1
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            fontSize: 'clamp(44px, 6.5vw, 84px)',
            lineHeight: 1.06,
            letterSpacing: '-0.04em',
            color: '#111111',
            margin: 0
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', verticalAlign: 'middle', marginRight: '16px' }}>
            <span style={{ width: '54px', height: '54px', borderRadius: '50%', backgroundColor: '#F4F4F5', color: '#2563EB', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
              <i className="fa-solid fa-bolt" />
            </span>
            <span style={{ width: '54px', height: '54px', borderRadius: '50%', backgroundColor: '#2563EB', color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
              <i className="fa-solid fa-code-branch" />
            </span>
          </span>
          Visual logic
          <br />
          that <span style={{ color: '#A1A1AA' }}>makes</span> complexity
          <br />
          <span style={{ width: '54px', height: '54px', borderRadius: '50%', backgroundColor: '#FACC15', color: '#111111', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', verticalAlign: 'middle', margin: '0 10px 0 0' }}>
            <i className="fa-solid fa-chart-simple" />
          </span>
          disappear
        </h1>

        <div data-aos="fade-up" data-aos-delay="150" style={{ marginTop: '36px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={handleExplore}
            style={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '10px',
              padding: '13px 26px',
              fontSize: '14.5px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Browse Topics
          </button>
          <button
            onClick={() => handleCategory('arrays')}
            style={{
              backgroundColor: '#F4F4F5',
              color: '#111111',
              border: 'none',
              borderRadius: '10px',
              padding: '13px 26px',
              fontSize: '14.5px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Open Playground
          </button>
        </div>
      </section>

      {/* 2. STRATEGIC INSIGHTS SPLIT SECTION */}
      <section data-aos="fade-up" style={{ backgroundColor: '#F8F7F4', padding: '72px 36px', borderRadius: '28px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', fontWeight: 500, letterSpacing: '-0.03em', color: '#111111', margin: 0, maxWidth: '520px', lineHeight: 1.1 }}>
            Your key to algorithmic mastery through visuals
          </h2>
          <p style={{ fontSize: '14px', color: '#52525B', maxWidth: '280px', margin: 0, lineHeight: 1.5 }}>
            Ready for instant, step-by-step Python execution in real time?
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {/* Left Light Card */}
          <div
            onClick={handleExplore}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '28px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '220px'
            }}
          >
            <span style={{ alignSelf: 'flex-start', backgroundColor: '#FACC15', color: '#111111', fontSize: '11.5px', fontWeight: 700, padding: '5px 12px', borderRadius: '999px' }}>
              45+ Algorithms
            </span>
            <div style={{ marginTop: '24px' }}>
              <div style={{ fontSize: '22px', fontWeight: 600, color: '#111111', marginBottom: '6px' }}>
                Fast and easy access to DSA
              </div>
              <div style={{ fontSize: '13.5px', color: '#6B7280', lineHeight: 1.5 }}>
                Explore arrays, trees, graphs, sorting, and dynamic programming in one unified workspace.
              </div>
            </div>
          </div>

          {/* Right Dark Card */}
          <div
            onClick={() => handleCategory('sorting')}
            style={{
              backgroundColor: '#111111',
              color: '#FFFFFF',
              borderRadius: '20px',
              padding: '28px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '220px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: '#A1A1AA' }}>Live Code Sync</span>
              <span style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.1)', color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                <i className="fa-solid fa-sliders" />
              </span>
            </div>
            <div style={{ marginTop: '24px' }}>
              <div style={{ fontSize: '22px', fontWeight: 600, color: '#FFFFFF', marginBottom: '6px' }}>
                Interactive controls
              </div>
              <div style={{ fontSize: '13.5px', color: '#A1A1AA', lineHeight: 1.5 }}>
                Play, pause, step forward/backward, and watch Python lines highlight in sync.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. OVERLAPPING TILTED CARDS + WORKSPACE PEEK SECTION */}
      <section data-aos="fade-up" style={{ maxWidth: '1140px', margin: '0 auto', padding: '72px 36px 24px 36px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.03em', color: '#111111', margin: 0 }}>
              Visualize
              <br />
              algorithms for
              <br />
              modern learners
            </h2>
            <p style={{ marginTop: '16px', fontSize: '14.5px', color: '#6B7280', lineHeight: 1.6, maxWidth: '380px' }}>
              VisualDSA helps you trace Python data structures, inspect memory states, and build lasting algorithmic intuition.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
              <button
                onClick={handleExplore}
                style={{ backgroundColor: '#111111', color: '#FFFFFF', border: 'none', borderRadius: '9999px', padding: '10px 20px', fontSize: '13.5px', fontWeight: 600, cursor: 'pointer' }}
              >
                Get started &rarr;
              </button>
              <button
                onClick={() => handleCategory('arrays')}
                style={{ backgroundColor: 'transparent', color: '#111111', border: '1px solid #D4D4D0', borderRadius: '9999px', padding: '10px 20px', fontSize: '13.5px', fontWeight: 500, cursor: 'pointer' }}
              >
                Open Playground
              </button>
            </div>
          </div>

          <div style={{ position: 'relative', minHeight: '310px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              onClick={handleExplore}
              style={{
                width: '100%',
                maxWidth: '380px',
                backgroundColor: '#FFFFFF',
                borderRadius: '18px',
                padding: '20px',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                transform: 'rotate(-2deg)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#111111' }}>Algorithms</span>
                <span style={{ fontSize: '11px', color: '#6B7280' }}>Sort by Optimal</span>
              </div>
              <div
                onClick={(e) => { e.stopPropagation(); handleCategory('searching'); }}
                style={{ backgroundColor: '#FEF08A', borderRadius: '10px', padding: '10px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#111111' }}>Binary Search</div>
                  <div style={{ fontSize: '11px', color: '#525252' }}>O(log N) &middot; Two Pointers</div>
                </div>
                <i className="fa-solid fa-star" style={{ fontSize: '12px', color: '#111111' }} />
              </div>
              <div onClick={(e) => { e.stopPropagation(); handleCategory('sorting'); }} style={{ padding: '8px 12px', marginBottom: '4px' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#111111' }}>Quick Sort</div>
                <div style={{ fontSize: '11px', color: '#6B7280' }}>O(N log N) &middot; Divide &amp; Conquer</div>
              </div>
              <div onClick={(e) => { e.stopPropagation(); handleCategory('graphs'); }} style={{ padding: '8px 12px' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#111111' }}>Dijkstra&apos;s Path</div>
                <div style={{ fontSize: '11px', color: '#6B7280' }}>O((V+E) log V) &middot; Graphs</div>
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                right: '-4px',
                bottom: '-14px',
                width: '215px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '14px',
                boxShadow: '0 20px 45px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                transform: 'rotate(2deg)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontSize: '10.5px', color: '#6B7280' }}>Visualized</span>
                <span style={{ fontSize: '10.5px', color: '#2563EB', fontWeight: 600 }}>+10 topics</span>
              </div>
              <div style={{ fontSize: '19px', fontWeight: 700, color: '#111111', marginBottom: '10px' }}>45+ Algos</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '50px', gap: '7px' }}>
                {[28, 46, 38, 52, 34, 48, 30].map((h, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'center' }}>
                    <div style={{ width: '100%', height: `${h * 0.35}px`, backgroundColor: '#7DD3FC', borderRadius: '3px' }} />
                    <div style={{ width: '100%', height: `${h * 0.35}px`, backgroundColor: '#FDA4AF', borderRadius: '3px' }} />
                    <div style={{ width: '100%', height: `${h * 0.3}px`, backgroundColor: '#FACC15', borderRadius: '3px' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GIANT CORAL-ORANGE BRAND WORDMARK */}
      <section data-aos="zoom-in" style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 36px 24px 36px', textAlign: 'center', overflow: 'hidden' }}>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(64px, 15vw, 190px)',
            lineHeight: 0.9,
            letterSpacing: '-0.05em',
            color: '#2563EB',
            userSelect: 'none'
          }}
        >
          VisualDSA
        </div>
      </section>

      {/* 3B. DSA LEARNING ROADMAP SECTION */}
      <section style={{ width: '100%', backgroundColor: '#FFFFFF', padding: '72px 0 88px 0', borderTop: '1px solid #ECEAE4' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 36px', display: 'flex', alignItems: 'flex-end', gap: '28px', flexWrap: 'wrap' }}>
          <h2 style={{ fontWeight: 800, fontSize: 'clamp(40px, 4.8vw, 60px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: '#111111', margin: 0 }}>
            ROADMAP<span style={{ color: '#2563EB' }}>.</span>
          </h2>
          <p style={{ fontSize: '13.5px', color: '#52525B', lineHeight: 1.45, margin: '0 0 6px 0', maxWidth: '300px' }}>
            A structured timeline defining your trajectory towards mastering Python &amp; DSA.
          </p>
        </div>

        <div style={{ position: 'relative', width: '100%', height: '340px', marginTop: '44px' }}>
          <div style={{ position: 'absolute', top: '52%', left: 0, right: 0, height: '1.5px', backgroundColor: '#111111' }} />
          {[
            { phase: 'PHASE 01', id: 'arrays', title: 'ARRAYS & LISTS', desc: 'Indexing, two pointers & sliding window.', left: '6%', above: true, dim: false },
            { phase: 'PHASE 02', id: 'linked-lists', title: 'LINKED LISTS', desc: 'Singly, doubly & pointer reversal.', left: '22%', above: false, dim: false },
            { phase: 'PHASE 03', id: 'stacks-queues', title: 'STACKS & QUEUES', desc: 'LIFO stacks, FIFO queues & deques.', left: '38%', above: true, dim: false },
            { phase: 'PHASE 04', id: 'trees', title: 'TREES & BST', desc: 'Traversals, height & balanced search.', left: '54%', above: false, dim: false },
            { phase: 'PHASE 05', id: 'graphs', title: 'GRAPHS', desc: 'BFS, DFS, Dijkstra & topological sort.', left: '70%', above: true, dim: false },
            { phase: 'PHASE 06', id: 'dp', title: 'DYNAMIC PROG.', desc: 'Memoization & optimal substructure.', left: '86%', above: false, dim: true }
          ].map((item) => (
            <React.Fragment key={item.phase}>
              <div style={{ position: 'absolute', top: '52%', left: item.left, transform: 'translate(-50%, -50%)', width: '9px', height: '9px', backgroundColor: '#2563EB' }} />
              <div
                onClick={() => handleCategory(item.id)}
                style={{ position: 'absolute', left: item.left, top: item.above ? '8%' : '62%', transform: 'translateX(-15%)', cursor: 'pointer', maxWidth: '165px' }}
              >
                <span style={{ display: 'inline-block', backgroundColor: item.dim ? '#71717A' : '#111111', color: '#FFFFFF', fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', padding: '3px 8px', marginBottom: '8px' }}>
                  {item.phase}
                </span>
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: item.dim ? '#71717A' : '#111111', letterSpacing: '-0.02em', marginBottom: '4px', whiteSpace: 'nowrap' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '12px', color: item.dim ? '#A1A1AA' : '#52525B', lineHeight: 1.35 }}>
                  {item.desc}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 4. GET STARTED CTA + DARK FOOTER */}
      <section data-aos="fade-up" style={{ textAlign: 'center', padding: '56px 24px 72px 24px' }}>
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '14px',
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            marginBottom: '20px',
            boxShadow: '0 12px 28px rgba(255, 87, 34, 0.28)'
          }}
        >
          <i className="fa-solid fa-link" />
        </div>
        <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 600, letterSpacing: '-0.03em', color: '#111111', margin: 0 }}>
          GET STARTED
        </h2>
        <p style={{ fontSize: '15px', color: '#6B7280', marginTop: '12px', maxWidth: '400px', marginLeft: 'auto', marginRight: 'auto' }}>
          Turn algorithmic concepts into visual intuition. Start exploring VisualDSA today.
        </p>
        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
          <button
            onClick={handleExplore}
            style={{ backgroundColor: '#2563EB', color: '#FFFFFF', border: 'none', borderRadius: '10px', padding: '12px 26px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}
          >
            Browse Topics
          </button>
        </div>
      </section>

      <footer style={{ backgroundColor: '#111111', color: '#FFFFFF', padding: '40px 36px' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.03em' }}>
            VisualDSA&reg;
          </div>
          <div style={{ display: 'flex', gap: '24px', fontSize: '13.5px', color: '#A1A1AA', alignItems: 'center', flexWrap: 'wrap' }}>
            <span onClick={handleExplore} style={{ cursor: 'pointer' }}>Topics</span>
            <span onClick={() => handleCategory('sorting')} style={{ cursor: 'pointer' }}>Sorting</span>
            <span onClick={() => handleCategory('trees')} style={{ cursor: 'pointer' }}>Trees</span>
            <span onClick={() => handleCategory('graphs')} style={{ cursor: 'pointer' }}>Graphs</span>
            <span style={{ marginLeft: '16px', paddingLeft: '16px', borderLeft: '1px solid rgba(255,255,255,0.16)', fontSize: '13px', color: '#A1A1AA' }}>
              Developed by{' '}
              <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '20px', color: '#FFFFFF', letterSpacing: '0.02em', marginLeft: '4px' }}>
                Lavanya
              </span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
