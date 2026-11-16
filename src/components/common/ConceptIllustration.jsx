// =========================================================================
// VisualDSA Immersive - ConceptIllustration.jsx
// Conceptually Accurate, Crisp, Relatable Visual Vector Diagrams
// Covers Trees (Root/Internal/Leaf), Lists (Links), Stacks (LIFO), Queues (FIFO),
// Graphs (Nodes & Edges), Searching (Bisectors), Heaps, DP, and Sorting
// =========================================================================
import React from 'react';

export function ConceptIllustration({ topicId = '', category = 'sorting', accent = '#00f2fe' }) {
  const cat = category.toLowerCase();
  const top = topicId.toLowerCase();

  // 1. TREE & BST VISUALS (Root Node, Internal Nodes, Leaf Nodes)
  if (cat === 'trees' || top.startsWith('tree-') || top.startsWith('bst-') || top.includes('tree')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 20%, rgba(16, 185, 129, 0.18) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="125" viewBox="0 0 260 125" fill="none">
          <line x1="130" y1="22" x2="75" y2="60" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          <line x1="130" y1="22" x2="185" y2="60" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          <line x1="75" y1="60" x2="45" y2="98" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="75" y1="60" x2="105" y2="98" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="185" y1="60" x2="155" y2="98" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="185" y1="60" x2="215" y2="98" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Root Node (Top) */}
          <circle cx="130" cy="22" r="13" fill="#064e3b" stroke="#10b981" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 8px #10b981)' }} />
          <text x="130" y="26" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">50</text>
          <text x="130" y="8" fill="#10b981" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ROOT APEX</text>

          {/* Internal Nodes (Middle) */}
          <circle cx="75" cy="60" r="11" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="75" y="64" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">25</text>

          <circle cx="185" cy="60" r="11" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="185" y="64" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">75</text>
          <text x="228" y="63" fill="#38bdf8" fontSize="7" fontWeight="bold" textAnchor="start" fontFamily="sans-serif">INTERNAL</text>

          {/* Leaf Nodes (Bottom) */}
          <circle cx="45" cy="98" r="9" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <text x="45" y="101" fill="#ffffff" fontSize="7.5" textAnchor="middle" fontFamily="monospace">12</text>
          <circle cx="105" cy="98" r="9" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <text x="105" y="101" fill="#ffffff" fontSize="7.5" textAnchor="middle" fontFamily="monospace">37</text>
          <circle cx="155" cy="98" r="9" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <text x="155" y="101" fill="#ffffff" fontSize="7.5" textAnchor="middle" fontFamily="monospace">62</text>
          <circle cx="215" cy="98" r="9" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <text x="215" y="101" fill="#ffffff" fontSize="7.5" textAnchor="middle" fontFamily="monospace">88</text>
          <text x="130" y="118" fill="#94a3b8" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">LEAF NODES (TERMINAL)</text>
        </svg>
      </div>
    );
  }

  // 2. LINKED LIST VISUALS (Chain Links: Data | Next)
  if (cat === 'linked-lists' || top.includes('linked-list')) {
    const isDoubly = top.includes('doubly');
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 50%, rgba(192, 132, 252, 0.15) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="105" viewBox="0 0 260 105" fill="none">
          <rect x="14" y="28" width="34" height="32" rx="5" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.5" />
          <text x="31" y="48" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">10</text>
          <rect x="40" y="28" width="12" height="32" rx="2" fill="rgba(192, 132, 252, 0.2)" stroke="#c084fc" strokeWidth="1" />
          <circle cx="46" cy="44" r="2.5" fill="#c084fc" />
          <text x="31" y="20" fill="#c084fc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">HEAD</text>

          <line x1="52" y1="44" x2="86" y2="44" stroke="#00f2fe" strokeWidth="2" markerEnd="url(#arrowCyan)" />

          <rect x="92" y="28" width="34" height="32" rx="5" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.5" />
          <text x="109" y="48" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">25</text>
          <rect x="118" y="28" width="12" height="32" rx="2" fill="rgba(192, 132, 252, 0.2)" stroke="#c084fc" strokeWidth="1" />
          <circle cx="124" cy="44" r="2.5" fill="#c084fc" />

          <line x1="130" y1="44" x2="164" y2="44" stroke="#00f2fe" strokeWidth="2" markerEnd="url(#arrowCyan)" />

          <rect x="170" y="28" width="34" height="32" rx="5" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.5" />
          <text x="187" y="48" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">40</text>
          <rect x="196" y="28" width="12" height="32" rx="2" fill="rgba(192, 132, 252, 0.2)" stroke="#c084fc" strokeWidth="1" />
          <circle cx="202" cy="44" r="2.5" fill="#c084fc" />
          <text x="187" y="20" fill="#c084fc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">TAIL</text>

          <line x1="208" y1="44" x2="232" y2="44" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="240" y="47" fill="#94a3b8" fontSize="7.5" fontWeight="bold" fontFamily="monospace">NULL</text>

          <text x="130" y="88" fill="#94a3b8" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">
            {isDoubly ? 'BIDIRECTIONAL POINTER CONDUITS (PREV ◄──► NEXT)' : 'DISPERSED NODE CHAIN: [ DATA | NEXT POINTER ]'}
          </text>

          <defs>
            <marker id="arrowCyan" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#00f2fe" />
            </marker>
          </defs>
        </svg>
      </div>
    );
  }

  // 3. STACK VISUALS (LIFO Chamber)
  if (top.includes('stack') || top.includes('parentheses')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 50%, rgba(244, 63, 94, 0.15) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="115" viewBox="0 0 260 115" fill="none">
          <path d="M 85 15 L 85 98 L 175 98 L 175 15" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 2" />
          <line x1="78" y1="98" x2="182" y2="98" stroke="#f43f5e" strokeWidth="3" />

          <rect x="94" y="74" width="72" height="18" rx="3" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <text x="130" y="87" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">15 (BASE)</text>

          <rect x="94" y="50" width="72" height="18" rx="3" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="130" y="63" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">30 (MID)</text>

          <rect x="94" y="26" width="72" height="18" rx="3" fill="#31102b" stroke="#f43f5e" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 0 8px #f43f5e)' }} />
          <text x="130" y="39" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">45 (TOP)</text>
          <text x="200" y="36" fill="#f43f5e" fontSize="7.5" fontWeight="bold" fontFamily="monospace">◄ TOP (PEEK)</text>

          <path d="M 55 20 L 55 40 L 78 40" stroke="#00f2fe" strokeWidth="1.5" fill="none" />
          <text x="50" y="15" fill="#00f2fe" fontSize="7.5" fontWeight="bold" fontFamily="sans-serif">PUSH ➔</text>
        </svg>
      </div>
    );
  }

  // 4. QUEUE VISUALS (FIFO Pipeline)
  if (top.includes('queue')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.15) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="105" viewBox="0 0 260 105" fill="none">
          <line x1="30" y1="32" x2="230" y2="32" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="30" y1="72" x2="230" y2="72" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" />

          <rect x="45" y="38" width="34" height="28" rx="4" fill="#1e1b4b" stroke="#f43f5e" strokeWidth="1.5" />
          <text x="62" y="55" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">#1</text>
          <text x="62" y="24" fill="#f43f5e" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">HEAD (POP)</text>

          <rect x="90" y="38" width="34" height="28" rx="4" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="107" y="55" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">#2</text>

          <rect x="135" y="38" width="34" height="28" rx="4" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="152" y="55" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">#3</text>

          <rect x="180" y="38" width="34" height="28" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
          <text x="197" y="55" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">#4</text>
          <text x="197" y="24" fill="#10b981" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">TAIL (PUSH)</text>

          <text x="130" y="92" fill="#94a3b8" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">
            FIFO PIPELINE: ENQUEUE REAR ➔ DEQUEUE FRONT
          </text>
        </svg>
      </div>
    );
  }

  // 5. GRAPH VISUALS (Vertices & Weighted Edges)
  if (cat === 'graphs' || top.includes('graph') || top.includes('topological')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.15) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="115" viewBox="0 0 260 115" fill="none">
          <line x1="60" y1="35" x2="130" y2="20" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <line x1="130" y1="20" x2="200" y2="40" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <line x1="60" y1="35" x2="90" y2="85" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <line x1="130" y1="20" x2="150" y2="80" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <line x1="90" y1="85" x2="150" y2="80" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          <line x1="150" y1="80" x2="200" y2="40" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

          <circle cx="60" cy="35" r="14" fill="#0f2942" stroke="#38bdf8" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 8px #38bdf8)' }} />
          <text x="60" y="39" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">A</text>

          <circle cx="130" cy="20" r="14" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
          <text x="130" y="24" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">B</text>

          <circle cx="200" cy="40" r="14" fill="#1e1b4b" stroke="#c084fc" strokeWidth="2" />
          <text x="200" y="44" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">C</text>

          <circle cx="90" cy="85" r="14" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="90" y="89" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">D</text>

          <circle cx="150" cy="80" r="14" fill="#31102b" stroke="#f43f5e" strokeWidth="2" />
          <text x="150" y="84" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">E</text>

          <text x="130" y="108" fill="#94a3b8" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">
            GRAPH TOPOLOGY: VERTICES & ADJACENCY EDGES
          </text>
        </svg>
      </div>
    );
  }

  // 6. SEARCHING VISUALS (Interval Bisection & Target)
  if (cat === 'searching' || top.includes('search')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.15) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="110" viewBox="0 0 260 110" fill="none">
          <line x1="20" y1="55" x2="240" y2="55" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

          {/* Sorted Array Slots */}
          {[12, 24, 38, 45, 59, 72, 85, 96].map((val, idx) => {
            const x = 30 + idx * 26;
            const isMid = idx === 3;
            const isLow = idx === 0;
            const isHigh = idx === 7;
            return (
              <g key={idx}>
                <rect x={x - 10} y="40" width="20" height="30" rx="3" fill={isMid ? '#064e3b' : '#0f2942'} stroke={isMid ? '#10b981' : '#38bdf8'} strokeWidth={isMid ? 2 : 1} style={isMid ? { filter: 'drop-shadow(0 0 8px #10b981)' } : {}} />
                <text x={x} y="59" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{val}</text>
                {isLow && <text x={x} y="30" fill="#38bdf8" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">LOW</text>}
                {isMid && <text x={x} y="26" fill="#10b981" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">MID (TARGET)</text>}
                {isHigh && <text x={x} y="30" fill="#38bdf8" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">HIGH</text>}
              </g>
            );
          })}

          <text x="130" y="94" fill="#94a3b8" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">
            LOGARITHMIC BISECTION: LOW ◄── MID ──► HIGH
          </text>
        </svg>
      </div>
    );
  }

  // 7. HEAPS (Binary Tree Priority Pyramid)
  if (cat === 'heaps' || top.includes('heap')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 50%, rgba(245, 158, 11, 0.15) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="115" viewBox="0 0 260 115" fill="none">
          <line x1="130" y1="24" x2="80" y2="58" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          <line x1="130" y1="24" x2="180" y2="58" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          <line x1="80" y1="58" x2="55" y2="92" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
          <line x1="80" y1="58" x2="105" y2="92" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />

          {/* Root Peak */}
          <circle cx="130" cy="24" r="14" fill="#78350f" stroke="#f59e0b" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 8px #f59e0b)' }} />
          <text x="130" y="28" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">99</text>
          <text x="130" y="8" fill="#f59e0b" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">MAX HEAP PEAK</text>

          <circle cx="80" cy="58" r="11" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="80" y="62" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">72</text>

          <circle cx="180" cy="58" r="11" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="180" y="62" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">65</text>

          <circle cx="55" cy="92" r="9" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <text x="55" y="95" fill="#ffffff" fontSize="7.5" textAnchor="middle" fontFamily="monospace">40</text>

          <circle cx="105" cy="92" r="9" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
          <text x="105" y="95" fill="#ffffff" fontSize="7.5" textAnchor="middle" fontFamily="monospace">55</text>

          <text x="130" y="110" fill="#94a3b8" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">
            HEAP INVARIANT: PARENT ≥ CHILDREN EVERYWHERE
          </text>
        </svg>
      </div>
    );
  }

  // 8. DYNAMIC PROGRAMMING (Subproblem Matrix)
  if (cat === 'dynamic-programming' || top.includes('dp-') || top.includes('knapsack') || top.includes('fibonacci')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.15) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="110" viewBox="0 0 260 110" fill="none">
          {[0, 1, 2, 3].map(row => (
            [0, 1, 2, 3, 4, 5].map(col => {
              const x = 40 + col * 30;
              const y = 20 + row * 18;
              const isTarget = row === 3 && col === 5;
              const isResolved = row <= 2 || (row === 3 && col <= 4);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="26"
                  height="15"
                  rx="2"
                  fill={isTarget ? '#881337' : isResolved ? '#1e1b4b' : '#030712'}
                  stroke={isTarget ? '#f43f5e' : isResolved ? '#c084fc' : 'rgba(255,255,255,0.1)'}
                  strokeWidth={isTarget ? 1.5 : 1}
                  style={isTarget ? { filter: 'drop-shadow(0 0 8px #f43f5e)' } : {}}
                />
              );
            })
          ))}
          <text x="130" y="102" fill="#94a3b8" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">
            DP MEMOIZATION TABLE: OPTIMAL SUBSTRUCTURE CACHE
          </text>
        </svg>
      </div>
    );
  }

  // 9. DEFAULT: SORTING PHYSICAL BARS WITH SWAP ARCS
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '135px', background: 'radial-gradient(circle at 50% 50%, rgba(0, 242, 254, 0.15) 0%, rgba(3, 7, 18, 0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="260" height="115" viewBox="0 0 260 115" fill="none">
        <line x1="20" y1="95" x2="240" y2="95" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <rect x="25" y="62" width="20" height="33" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
        <text x="35" y="82" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">20</text>

        {/* Swap Bar 1 */}
        <rect x="56" y="24" width="20" height="71" rx="3" fill="#881337" stroke="#f43f5e" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 0 8px #f43f5e)' }} />
        <text x="66" y="62" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">85</text>
        <text x="66" y="18" fill="#f43f5e" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">j</text>

        {/* Swap Arc */}
        <path d="M 66 20 Q 82 2 97 20" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
        <text x="82" y="8" fill="#f59e0b" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">SWAP</text>

        {/* Swap Bar 2 */}
        <rect x="87" y="48" width="20" height="47" rx="3" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 0 8px #f59e0b)' }} />
        <text x="97" y="75" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">35</text>
        <text x="97" y="42" fill="#f59e0b" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">j+1</text>

        <rect x="118" y="38" width="20" height="57" rx="3" fill="#0f2942" stroke="#38bdf8" strokeWidth="1" />
        <text x="128" y="70" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">50</text>

        {/* Pivot / Sunk */}
        <rect x="149" y="14" width="20" height="81" rx="3" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" style={{ filter: 'drop-shadow(0 0 8px #10b981)' }} />
        <text x="159" y="58" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">95</text>
        <text x="159" y="8" fill="#10b981" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">PIVOT</text>

        <rect x="180" y="66" width="20" height="29" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
        <text x="190" y="84" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">15</text>

        <rect x="211" y="28" width="20" height="67" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
        <text x="221" y="65" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">70</text>

        <text x="130" y="108" fill="#94a3b8" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="sans-serif">
          ARRAY BARS: HEIGHT PROPORTIONAL TO VALUE // COMPARISONS & SWAPS
        </text>
      </svg>
    </div>
  );
}
