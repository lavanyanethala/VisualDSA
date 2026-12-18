// =========================================================================
// VisualDSA - HeroSection.jsx
// Ramos-Inspired Multi-Section Scrolling Flow for VisualDSA
// =========================================================================
import React, { useEffect, useState } from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function HeroSection({ onExploreDSA, onSelectCategory }) {
  const [dsaCount, setDsaCount] = useState(3);

  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({ duration: 550, delay: 0, offset: 40, easing: 'ease-out-cubic', once: true });
      window.AOS.refresh();
    }
  }, []);

  useEffect(() => {
    const seq = [0, 1, 2, 3, 3, 3, 2, 1];
    let step = 3;
    const timer = setInterval(() => {
      step = (step + 1) % seq.length;
      setDsaCount(seq[step]);
    }, 340);
    return () => clearInterval(timer);
  }, []);

  const handleExplore = () => {
    SoundEngine.instance.playClick();
    if (onExploreDSA) onExploreDSA();
  };

  const handleCategory = (catId) => {
    SoundEngine.instance.playClick();
    const aliasMap = {
      arrays: 'searching',
      'stacks-queues': 'stack-and-queue',
      greedy: 'graphs',
      dp: 'dynamic-programming'
    };
    const resolved = aliasMap[catId] || catId;
    if (onSelectCategory) onSelectCategory(resolved);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        overflowX: 'hidden',
        backgroundColor: '#E8D8C9',
        backgroundImage: `
          repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.22) 0px, rgba(255, 255, 255, 0.22) 1px, transparent 1px, transparent 36px),
          radial-gradient(ellipse at 85% 85%, rgba(130, 175, 240, 0.42) 0%, rgba(180, 210, 250, 0.18) 38%, transparent 72%)
        `,
        color: '#111111',
        fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        zIndex: 10
      }}
    >
      {/* 1. HERO SECTION (Ramos-Style Bold Typography + Inline Icon Pills) */}
      <section style={{ maxWidth: '1140px', margin: '0 auto', padding: '96px 36px 72px 36px', position: 'relative' }}>
        <div style={{ display: 'inline-block', padding: '18px 24px', borderRadius: '24px', background: 'radial-gradient(ellipse at center, rgba(232, 216, 201, 0.85) 45%, rgba(232, 216, 201, 0) 100%)' }}>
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
            <span style={{ width: '54px', height: '54px', borderRadius: '50%', backgroundColor: '#F4F4F5', color: '#A44842', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
              <i className="fa-solid fa-bolt" />
            </span>
            <span style={{ width: '54px', height: '54px', borderRadius: '50%', backgroundColor: '#A44842', color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
              <i className="fa-solid fa-code-branch" />
            </span>
          </span>
          Practical logic
          <br />
          that{' '}
          <span
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#FFFFFF',
              WebkitTextStroke: '10px #A44842',
              paintOrder: 'stroke fill',
              display: 'inline-block',
              transform: 'rotate(-2deg)',
              padding: '0 6px',
              filter: 'drop-shadow(0 4px 10px rgba(164, 72, 66, 0.24))'
            }}
          >
            makes
          </span>{' '}
          complexity
          <br />
          <span style={{ width: '54px', height: '54px', borderRadius: '50%', backgroundColor: '#FACC15', color: '#111111', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', verticalAlign: 'middle', margin: '0 10px 0 0' }}>
            <i className="fa-solid fa-chart-simple" />
          </span>
          disappear
        </h1>

        <div style={{ marginTop: '36px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <style>{`
            .browse-water-btn {
              position: relative;
              overflow: hidden;
              background-color: #A44842;
              color: #FFFFFF;
              border: none;
              border-radius: 999px;
              padding: 16px 38px;
              font-size: 16.5px;
              font-weight: 700;
              cursor: pointer;
              z-index: 1;
              transition: transform 0.25s ease, box-shadow 0.25s ease;
              box-shadow: 0 10px 24px rgba(164, 72, 66, 0.28);
            }
            .browse-water-btn::before {
              content: '';
              position: absolute;
              left: -25%;
              top: 105%;
              width: 150%;
              height: 220%;
              background: rgba(17, 17, 17, 0.92);
              border-radius: 42%;
              z-index: -1;
              transition: top 0.65s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.65s ease;
              transform: rotate(0deg);
            }
            .browse-water-btn:hover {
              transform: translateY(-2px);
              box-shadow: 0 14px 30px rgba(17, 17, 17, 0.25);
            }
            .browse-water-btn:hover::before {
              top: -35%;
              transform: rotate(180deg);
            }
            .browse-water-btn.outline-water {
              background-color: transparent !important;
              color: #111111 !important;
              border: 1.5px solid #111111 !important;
              box-shadow: none !important;
            }
            .browse-water-btn.outline-water:hover {
              color: #FFFFFF !important;
            }
          `}</style>
          <button
            onClick={handleExplore}
            className="browse-water-btn"
          >
            Browse Topics
          </button>
        </div>
        </div>
      </section>

      {/* 3. GIANT TERRACOTTA BRAND WORDMARK WITH SMOOTH TYPE/DELETE "DSA" */}
      <section data-aos="fade-up" style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 36px 24px 36px', textAlign: 'center', overflow: 'hidden' }}>
        <div
          style={{
            fontFamily: "'Fira Sans', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(64px, 15vw, 190px)',
            lineHeight: 0.9,
            letterSpacing: '-0.05em',
            color: '#FFFFFF',
            WebkitTextStroke: '2.5px #111111',
            textShadow: '0 8px 24px rgba(17, 17, 17, 0.22)',
            userSelect: 'none',
            display: 'inline-flex',
            alignItems: 'baseline'
          }}
        >
          <span>Visual</span>
          <span style={{ color: '#A44842', WebkitTextStroke: '0px', textShadow: 'none' }}>{'DSA'.slice(0, dsaCount)}</span>
          <span
            style={{
              display: 'inline-block',
              width: '0.025em',
              height: '0.72em',
              backgroundColor: '#111111',
              marginLeft: '0.04em'
            }}
          />
        </div>
      </section>

      {/* 3B. DSA LEARNING ROADMAP SECTION */}
      <section data-aos="fade-up" style={{ width: '100%', backgroundColor: 'transparent', padding: '108px 0 36px 0' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 36px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
          <h2 style={{ fontWeight: 800, fontSize: 'clamp(40px, 4.8vw, 60px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: '#111111', margin: 0 }}>
            ROADMAP
          </h2>
          <p style={{ fontSize: '14.5px', color: '#52525B', lineHeight: 1.5, margin: 0, maxWidth: '460px' }}>
            A step-by-step path for learning Python &amp; Java data structures and algorithms.
          </p>
        </div>

        <div style={{ position: 'relative', width: '100%', height: '340px', marginTop: '44px' }}>
          <div style={{ position: 'absolute', top: '52%', left: '2%', right: '2%', height: '1.5px', background: 'linear-gradient(90deg, transparent 0%, #111111 12%, #111111 88%, transparent 100%)' }} />
          {[
            { phase: 'PHASE 01', id: 'arrays', title: 'ARRAYS & LISTS', desc: 'Indexing, two pointers & sliding window.', left: '5%', above: true, dim: false },
            { phase: 'PHASE 02', id: 'linked-lists', title: 'LINKED LISTS', desc: 'Singly, doubly & pointer reversal.', left: '18.5%', above: false, dim: false },
            { phase: 'PHASE 03', id: 'stacks-queues', title: 'STACKS & QUEUES', desc: 'LIFO stacks, FIFO queues & deques.', left: '32%', above: true, dim: false },
            { phase: 'PHASE 04', id: 'trees', title: 'TREES & BST', desc: 'Traversals, height & balanced search.', left: '45.5%', above: false, dim: false },
            { phase: 'PHASE 05', id: 'graphs', title: 'GRAPHS', desc: 'BFS, DFS, Dijkstra & topological sort.', left: '59%', above: true, dim: false },
            { phase: 'PHASE 06', id: 'greedy', title: 'GREEDY ALGORITHMS', desc: 'Local optimal choices, intervals & MST.', left: '72.5%', above: false, dim: false },
            { phase: 'PHASE 07', id: 'dp', title: 'DYNAMIC PROG.', desc: 'Memoization & optimal substructure.', left: '86%', above: true, dim: true }
          ].map((item) => (
            <React.Fragment key={item.phase}>
              <div style={{ position: 'absolute', top: '52%', left: item.left, transform: 'translate(-50%, -50%)', width: '9px', height: '9px', backgroundColor: '#A44842' }} />
              <div
                onClick={() => handleCategory(item.id)}
                style={{ position: 'absolute', left: item.left, top: item.above ? '8%' : '62%', transform: 'translateX(-15%)', cursor: 'pointer', maxWidth: '165px' }}
              >
                <span style={{ display: 'inline-block', backgroundColor: 'transparent', border: `1px solid ${item.dim ? '#71717A' : '#111111'}`, color: item.dim ? '#71717A' : '#111111', fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', padding: '3px 8px', marginBottom: '8px' }}>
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

      {/* 2. STRATEGIC INSIGHTS SPLIT SECTION */}
      <section data-aos="fade-up" style={{ background: 'transparent', padding: '72px 36px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', fontWeight: 500, letterSpacing: '-0.03em', color: '#111111', margin: 0, maxWidth: '520px', lineHeight: 1.1 }}>
            Your key to learning algorithms visually
          </h2>
          <p style={{ fontSize: '14px', color: '#52525B', maxWidth: '280px', margin: 0, lineHeight: 1.5 }}>
            Step-by-step Python &amp; Java execution in real time.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {/* Left Light Card */}
          <div
            onClick={handleExplore}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '30px 10px 30px 10px',
              padding: '24px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '185px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
              transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px) scale(1.015)';
              e.currentTarget.style.boxShadow = '0 20px 44px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.05)';
            }}
          >
            <span style={{ alignSelf: 'flex-start', backgroundColor: '#FACC15', color: '#111111', fontSize: '11.5px', fontWeight: 700, padding: '5px 12px', borderRadius: '999px' }}>
              Algorithms &middot; Python &amp; Java DSA
            </span>
            <div style={{ marginTop: '16px' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, letterSpacing: '-0.02em', color: '#111111', marginBottom: '6px', lineHeight: 1.2 }}>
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
              borderRadius: '10px 30px 10px 30px',
              padding: '24px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '185px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.14)',
              transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px) scale(1.015)';
              e.currentTarget.style.boxShadow = '0 22px 48px rgba(0, 0, 0, 0.24)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.14)';
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: '#A1A1AA' }}>Live Code Sync</span>
              <span style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.1)', color: '#FFFFFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                <i className="fa-solid fa-sliders" />
              </span>
            </div>
            <div style={{ marginTop: '16px' }}>
              <div style={{ fontSize: '24px', fontWeight: 700, letterSpacing: '-0.02em', color: '#FFFFFF', marginBottom: '6px', lineHeight: 1.2 }}>
                Interactive controls
              </div>
              <div style={{ fontSize: '13.5px', color: '#A1A1AA', lineHeight: 1.5 }}>
                Play, pause, step forward/backward, and watch Python &amp; Java lines highlight in sync.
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
              VisualDSA helps you trace Python &amp; Java data structures, inspect memory states, and understand how algorithms work.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
              <button
                onClick={handleExplore}
                className="browse-water-btn outline-water"
              >
                Get started &rarr;
              </button>
            </div>
          </div>

          <div style={{ position: 'relative', minHeight: '310px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: '100%',
                maxWidth: '380px',
                backgroundColor: '#FFFFFF',
                borderRadius: '18px',
                padding: '20px',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                transform: 'rotate(-2deg)',
                cursor: 'default'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#111111' }}>Algorithms</span>
                <span style={{ fontSize: '11px', color: '#6B7280' }}>Sort by Optimal</span>
              </div>
              <div
                style={{ backgroundColor: '#FEF08A', borderRadius: '10px', padding: '10px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#111111' }}>Binary Search</div>
                  <div style={{ fontSize: '11px', color: '#525252' }}>O(log N) &middot; Two Pointers</div>
                </div>
                <i className="fa-solid fa-star" style={{ fontSize: '12px', color: '#111111' }} />
              </div>
              <div style={{ padding: '8px 12px', marginBottom: '4px' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#111111' }}>Quick Sort</div>
                <div style={{ fontSize: '11px', color: '#6B7280' }}>O(N log N) &middot; Divide &amp; Conquer</div>
              </div>
              <div style={{ padding: '8px 12px' }}>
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
                <span style={{ fontSize: '10.5px', color: '#A44842', fontWeight: 600 }}>+10 topics</span>
              </div>
              <div style={{ fontSize: '19px', fontWeight: 700, color: '#111111', marginBottom: '10px' }}>Algorithms</div>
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

      {/* 4. GET STARTED CTA + DARK FOOTER */}
      <section data-aos="fade-up" style={{ textAlign: 'center', padding: '20px 24px 64px 24px' }}>
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '14px',
            backgroundColor: '#A44842',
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
          Step through Python &amp; Java data structures and watch each algorithm run. Start exploring VisualDSA today.
        </p>
        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
          <button
            onClick={handleExplore}
            className="browse-water-btn"
          >
            Browse Topics
          </button>
        </div>
      </section>

      <footer style={{ backgroundColor: '#111111', color: '#FFFFFF', padding: '40px 36px' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ fontFamily: "'Poiret One', sans-serif", fontSize: '34px', fontWeight: 400, letterSpacing: '0.02em', color: '#FFFFFF' }}>
            VisualDSA
          </div>
          <div style={{ fontFamily: "'Poiret One', sans-serif", display: 'flex', gap: '24px', fontSize: '15px', color: '#A1A1AA', alignItems: 'center', flexWrap: 'wrap' }}>
            <span onClick={handleExplore} style={{ cursor: 'pointer' }}>Topics</span>
            <span onClick={() => handleCategory('sorting')} style={{ cursor: 'pointer' }}>Sorting</span>
            <span onClick={() => handleCategory('trees')} style={{ cursor: 'pointer' }}>Trees</span>
            <span onClick={() => handleCategory('graphs')} style={{ cursor: 'pointer' }}>Graphs</span>
            <span
              className="lavanya-credit"
              style={{ marginLeft: '16px', paddingLeft: '16px', borderLeft: '1px solid rgba(255,255,255,0.16)', fontSize: '13px', color: '#A1A1AA', display: 'inline-flex', alignItems: 'baseline' }}
            >
              &copy; 2026 &mdash; Developed by{' '}
              <span className="lavanya-name" style={{ fontFamily: "'Meddon', cursive", fontSize: '18px', fontWeight: 400, color: '#FFFFFF', letterSpacing: '0.01em', marginLeft: '7px' }}>
                Nandini &amp; Lavanya
              </span>
              <style>{`
                .browse-water-btn.outline-water {
              background-color: transparent !important;
              color: #111111 !important;
              border: 1.5px solid #111111 !important;
              box-shadow: none !important;
            }
            .browse-water-btn.outline-water:hover {
              color: #FFFFFF !important;
            }
          `}</style>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
