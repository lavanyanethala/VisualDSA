// =========================================================================
// VisualDSA - ConceptIllustration.jsx
// Orlenne-Themed Vector Diagrams for Topic Algorithm Cards
// =========================================================================
import React from 'react';

export function ConceptIllustration({ topicId = '', category = 'sorting', accent = '#5B3FD6' }) {
  const cat = category.toLowerCase();
  const top = topicId.toLowerCase();

  // 1. TREE & BST VISUALS
  if (cat === 'trees' || top.startsWith('tree-') || top.startsWith('bst-') || top.includes('tree')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #EFEAF8 0%, #F6F4F1 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="120" viewBox="0 0 260 120" fill="none">
          <line x1="130" y1="24" x2="75" y2="62" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="130" y1="24" x2="185" y2="62" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="75" y1="62" x2="45" y2="98" stroke="#E2DDE8" strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="75" y1="62" x2="105" y2="98" stroke="#E2DDE8" strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="185" y1="62" x2="155" y2="98" stroke="#E2DDE8" strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="185" y1="62" x2="215" y2="98" stroke="#E2DDE8" strokeWidth="1.4" strokeDasharray="3 3" />

          <circle cx="130" cy="24" r="13" fill="#22A06B" stroke="#187E53" strokeWidth="2" />
          <text x="130" y="28" fill="#FFFFFF" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">50</text>
          <text x="130" y="8" fill="#187E53" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ROOT</text>

          <circle cx="75" cy="62" r="11" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.5" />
          <text x="75" y="66" fill="#1B1630" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">25</text>

          <circle cx="185" cy="62" r="11" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.5" />
          <text x="185" y="66" fill="#1B1630" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">75</text>

          <circle cx="45" cy="98" r="9.5" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.4" />
          <text x="45" y="101" fill="#1B1630" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">12</text>
          <circle cx="105" cy="98" r="9.5" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.4" />
          <text x="105" y="101" fill="#1B1630" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">37</text>
          <circle cx="155" cy="98" r="9.5" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.4" />
          <text x="155" y="101" fill="#1B1630" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">62</text>
          <circle cx="215" cy="98" r="9.5" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.4" />
          <text x="215" y="101" fill="#1B1630" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">88</text>
        </svg>
      </div>
    );
  }

  // 2. LINKED LIST VISUALS
  if (cat === 'linked-lists' || top.includes('linked-list')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #FFF1C4 0%, #F6F4F1 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="90" viewBox="0 0 260 90" fill="none">
          <rect x="14" y="30" width="34" height="32" rx="6" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.6" />
          <text x="27" y="50" fill="#1B1630" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">10</text>
          <rect x="40" y="30" width="12" height="32" rx="3" fill="#EFEAF8" stroke="#5B3FD6" strokeWidth="1" />
          <circle cx="46" cy="46" r="2.5" fill="#5B3FD6" />
          <text x="31" y="21" fill="#5B3FD6" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">HEAD</text>

          <line x1="52" y1="46" x2="86" y2="46" stroke="#1B1630" strokeWidth="1.8" markerEnd="url(#arrowInk)" />

          <rect x="92" y="30" width="34" height="32" rx="6" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.6" />
          <text x="105" y="50" fill="#1B1630" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">25</text>
          <rect x="118" y="30" width="12" height="32" rx="3" fill="#EFEAF8" stroke="#5B3FD6" strokeWidth="1" />
          <circle cx="124" cy="46" r="2.5" fill="#5B3FD6" />

          <line x1="130" y1="46" x2="164" y2="46" stroke="#1B1630" strokeWidth="1.8" markerEnd="url(#arrowInk)" />

          <rect x="170" y="30" width="34" height="32" rx="6" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.6" />
          <text x="183" y="50" fill="#1B1630" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">40</text>
          <rect x="196" y="30" width="12" height="32" rx="3" fill="#EFEAF8" stroke="#5B3FD6" strokeWidth="1" />
          <circle cx="202" cy="46" r="2.5" fill="#5B3FD6" />
          <text x="187" y="21" fill="#5B3FD6" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">TAIL</text>

          <line x1="208" y1="46" x2="228" y2="46" stroke="#8A829F" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="233" y="49" fill="#5C566E" fontSize="7.5" fontWeight="bold" fontFamily="monospace">NULL</text>

          <defs>
            <marker id="arrowInk" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#1B1630" />
            </marker>
          </defs>
        </svg>
      </div>
    );
  }

  // 3. STACK VISUALS (LIFO)
  if (top.includes('stack') || top.includes('parentheses')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #FFE1D0 0%, #F6F4F1 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="110" viewBox="0 0 260 110" fill="none">
          <path d="M 85 15 L 85 96 L 175 96 L 175 15" stroke="#1B1630" strokeWidth="2" strokeDasharray="4 2" />
          <line x1="78" y1="96" x2="182" y2="96" stroke="#1B1630" strokeWidth="3" />

          <rect x="94" y="72" width="72" height="18" rx="4" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.2" />
          <text x="130" y="85" fill="#1B1630" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">15</text>

          <rect x="94" y="49" width="72" height="18" rx="4" fill="#EFEAF8" stroke="#B8A9FF" strokeWidth="1.2" />
          <text x="130" y="62" fill="#1B1630" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">30</text>

          <rect x="94" y="26" width="72" height="18" rx="4" fill="#1B1630" stroke="#1B1630" strokeWidth="1.5" />
          <text x="130" y="39" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">45</text>
          <text x="192" y="38" fill="#9A3324" fontSize="7.5" fontWeight="bold" fontFamily="monospace">◄ TOP</text>

          <path d="M 55 20 L 55 36 L 78 36" stroke="#5B3FD6" strokeWidth="1.5" fill="none" />
          <text x="48" y="15" fill="#5B3FD6" fontSize="7.5" fontWeight="bold" fontFamily="sans-serif">PUSH →</text>
        </svg>
      </div>
    );
  }

  // 4. QUEUE VISUALS (FIFO)
  if (top.includes('queue')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #FFE1D0 0%, #F6F4F1 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="95" viewBox="0 0 260 95" fill="none">
          <line x1="30" y1="30" x2="230" y2="30" stroke="#C9C3D6" strokeWidth="1.8" strokeDasharray="3 3" />
          <line x1="30" y1="70" x2="230" y2="70" stroke="#C9C3D6" strokeWidth="1.8" strokeDasharray="3 3" />

          <rect x="45" y="36" width="34" height="28" rx="6" fill="#9A3324" stroke="#9A3324" strokeWidth="1.4" />
          <text x="62" y="53" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">#1</text>
          <text x="62" y="22" fill="#9A3324" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">FRONT</text>

          <rect x="90" y="36" width="34" height="28" rx="6" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.2" />
          <text x="107" y="53" fill="#1B1630" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">#2</text>

          <rect x="135" y="36" width="34" height="28" rx="6" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.2" />
          <text x="152" y="53" fill="#1B1630" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">#3</text>

          <rect x="180" y="36" width="34" height="28" rx="6" fill="#22A06B" stroke="#187E53" strokeWidth="1.4" />
          <text x="197" y="53" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">#4</text>
          <text x="197" y="22" fill="#22A06B" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">REAR</text>
        </svg>
      </div>
    );
  }

  // 5. GRAPH VISUALS
  if (cat === 'graphs' || top.includes('graph') || top.includes('topological') || top === 'dijkstra') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #ECE6FF 0%, #F6F4F1 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="110" viewBox="0 0 260 110" fill="none">
          <line x1="60" y1="35" x2="130" y2="22" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="130" y1="22" x2="200" y2="42" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="60" y1="35" x2="90" y2="85" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="130" y1="22" x2="150" y2="80" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="90" y1="85" x2="150" y2="80" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="150" y1="80" x2="200" y2="42" stroke="#C9C3D6" strokeWidth="1.6" />

          <circle cx="60" cy="35" r="14" fill="#5B3FD6" stroke="#462BB8" strokeWidth="2" />
          <text x="60" y="39" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">A</text>

          <circle cx="130" cy="22" r="14" fill="#22A06B" stroke="#187E53" strokeWidth="2" />
          <text x="130" y="26" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">B</text>

          <circle cx="200" cy="42" r="14" fill="#FFFFFF" stroke="#1B1630" strokeWidth="1.8" />
          <text x="200" y="46" fill="#1B1630" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">C</text>

          <circle cx="90" cy="85" r="14" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.8" />
          <text x="90" y="89" fill="#1B1630" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">D</text>

          <circle cx="150" cy="80" r="14" fill="#FFFFFF" stroke="#9A3324" strokeWidth="1.8" />
          <text x="150" y="84" fill="#1B1630" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">E</text>
        </svg>
      </div>
    );
  }

  // 6. SEARCHING VISUALS
  if (cat === 'searching' || top.includes('search')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #FFE1D0 0%, #EFEAF8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="95" viewBox="0 0 260 95" fill="none">
          <line x1="20" y1="54" x2="240" y2="54" stroke="#C9C3D6" strokeWidth="2" />
          {[12, 24, 38, 45, 59, 72, 85, 96].map((val, idx) => {
            const x = 30 + idx * 26;
            const isMid = idx === 3;
            const isLow = idx === 0;
            const isHigh = idx === 7;
            return (
              <g key={idx}>
                <rect x={x - 10} y="39" width="20" height="30" rx="4" fill={isMid ? '#5B3FD6' : '#FFFFFF'} stroke={isMid ? '#5B3FD6' : '#C9C3D6'} strokeWidth={isMid ? 2 : 1.2} />
                <text x={x} y="58" fill={isMid ? '#FFFFFF' : '#1B1630'} fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{val}</text>
                {isLow && <text x={x} y="29" fill="#4A4460" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">LOW</text>}
                {isMid && <text x={x} y="25" fill="#5B3FD6" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">MID</text>}
                {isHigh && <text x={x} y="29" fill="#4A4460" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">HIGH</text>}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // 7. HEAPS
  if (cat === 'heaps' || top.includes('heap')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #FFF1C4 0%, #FFE1D0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="110" viewBox="0 0 260 110" fill="none">
          <line x1="130" y1="26" x2="80" y2="60" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="130" y1="26" x2="180" y2="60" stroke="#C9C3D6" strokeWidth="1.6" />
          <line x1="80" y1="60" x2="55" y2="92" stroke="#E2DDE8" strokeWidth="1.4" />
          <line x1="80" y1="60" x2="105" y2="92" stroke="#E2DDE8" strokeWidth="1.4" />

          <circle cx="130" cy="26" r="14" fill="#1B1630" stroke="#1B1630" strokeWidth="2" />
          <text x="130" y="30" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">99</text>
          <text x="130" y="8" fill="#1B1630" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">MAX</text>

          <circle cx="80" cy="60" r="11" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.6" />
          <text x="80" y="64" fill="#1B1630" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">72</text>

          <circle cx="180" cy="60" r="11" fill="#FFFFFF" stroke="#5B3FD6" strokeWidth="1.6" />
          <text x="180" y="64" fill="#1B1630" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">65</text>

          <circle cx="55" cy="92" r="9.5" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.4" />
          <text x="55" y="95" fill="#1B1630" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">40</text>

          <circle cx="105" cy="92" r="9.5" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1.4" />
          <text x="105" y="95" fill="#1B1630" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">55</text>
        </svg>
      </div>
    );
  }

  // 8. DYNAMIC PROGRAMMING
  if (cat === 'dynamic-programming' || top.includes('dp-') || top.includes('knapsack') || top.includes('fibonacci')) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #EFEAF8 0%, #FFE1D0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="260" height="96" viewBox="0 0 260 96" fill="none">
          {[0, 1, 2, 3].map(row => (
            [0, 1, 2, 3, 4, 5].map(col => {
              const x = 40 + col * 30;
              const y = 14 + row * 18;
              const isTarget = row === 3 && col === 5;
              const isResolved = row <= 2 || (row === 3 && col <= 4);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="26"
                  height="15"
                  rx="4"
                  fill={isTarget ? '#1B1630' : isResolved ? '#FFFFFF' : '#F6F4F1'}
                  stroke={isTarget ? '#1B1630' : isResolved ? '#5B3FD6' : '#E2DDE8'}
                  strokeWidth={isTarget ? 1.5 : 1}
                />
              );
            })
          ))}
        </svg>
      </div>
    );
  }

  // 9. DEFAULT: SORTING BARS
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '130px', background: 'linear-gradient(135deg, #EFEAF8 0%, #FFE1D0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="260" height="105" viewBox="0 0 260 105" fill="none">
        <line x1="20" y1="92" x2="240" y2="92" stroke="#C9C3D6" strokeWidth="1.5" />
        <rect x="25" y="59" width="20" height="33" rx="4" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1" />
        <text x="35" y="79" fill="#1B1630" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">20</text>

        <rect x="56" y="21" width="20" height="71" rx="4" fill="#9A3324" stroke="#9A3324" strokeWidth="1.4" />
        <text x="66" y="59" fill="#FFFFFF" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">85</text>
        <text x="66" y="16" fill="#9A3324" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">j</text>

        <path d="M 66 18 Q 82 2 97 18" stroke="#B45309" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
        <text x="82" y="8" fill="#B45309" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">SWAP</text>

        <rect x="87" y="45" width="20" height="47" rx="4" fill="#D97706" stroke="#B45309" strokeWidth="1.4" />
        <text x="97" y="72" fill="#FFFFFF" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">35</text>
        <text x="97" y="39" fill="#B45309" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">j+1</text>

        <rect x="118" y="35" width="20" height="57" rx="4" fill="#5B3FD6" stroke="#5B3FD6" strokeWidth="1.2" />
        <text x="128" y="67" fill="#FFFFFF" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">50</text>

        <rect x="149" y="11" width="20" height="81" rx="4" fill="#22A06B" stroke="#187E53" strokeWidth="1.4" />
        <text x="159" y="55" fill="#FFFFFF" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">95</text>
        <text x="159" y="7" fill="#187E53" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SORTED</text>

        <rect x="180" y="63" width="20" height="29" rx="4" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1" />
        <text x="190" y="81" fill="#1B1630" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">15</text>

        <rect x="211" y="25" width="20" height="67" rx="4" fill="#FFFFFF" stroke="#C9C3D6" strokeWidth="1" />
        <text x="221" y="62" fill="#1B1630" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">70</text>
      </svg>
    </div>
  );
}
