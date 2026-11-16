// =========================================================================
// VisualDSA Immersive - SectionVisualizer.jsx
// SECTION B – INTERACTIVE VISUALIZATION
// Specialized Data Structure Rendering Engines:
// 1. Linked Lists (Circular Nodes with Arrow Links & Head/Tail Pointers)
// 2. Trees (Hierarchical Binary Tree with Apex Root, Branches & Circular Nodes)
// 3. Graphs (2D Network Topology of Circular Vertices & Illuminated Edges)
// 4. Stacks & Queues (Vertical LIFO Chamber & Horizontal FIFO Pipeline)
// 5. Searching (Interval Bisection with LOW, MID, HIGH & Elimination Shading)
// 6. Sorting (3D Physical Array Pillars with Comparison & Swap Arcs)
// =========================================================================
import React from 'react';

// ---------------------------------------------------------------------------
// 1. LINKED LIST VISUALIZER (Real Link Reversal, Flipping Arrows & Pointer Badges)
// ---------------------------------------------------------------------------
function LinkedListVisualizer({ step, algorithmId, accent }) {
  const items = step.state || [];
  const pointers = step.pointers || {};
  const highlights = step.highlights || {};
  const links = step.links || [];
  const isDoubly = algorithmId.includes('doubly');
  const isCircular = algorithmId.includes('circular');
  const isReversal = algorithmId.includes('reverse');

  const comparingList = highlights.comparing || [];
  const swappingList = highlights.swapping || [];
  const activeList = highlights.active || [];

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '28px 10px',
      overflowX: 'auto'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
        {/* Leading NULL when head points backwards to None during reversal */}
        {isReversal && links[0] === null && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            marginRight: '6px',
            animation: 'fadeIn 0.3s ease'
          }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: '#f43f5e',
              fontWeight: 800,
              background: 'rgba(244, 63, 94, 0.1)',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              padding: '2px 6px',
              borderRadius: '4px'
            }}>
              NULL
            </span>
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
              <line x1="26" y1="10" x2="6" y2="10" stroke="#f43f5e" strokeWidth="2.5" />
              <polygon points="6,6 0,10 6,14" fill="#f43f5e" />
            </svg>
          </div>
        )}

        {items.map((val, idx) => {
          const isComparing = comparingList.includes(idx);
          const isSwapping = swappingList.includes(idx);
          const isCurr = pointers.curr === idx;
          const isPrev = pointers.prev === idx;
          const isNext = pointers.next_temp === idx || pointers.next === idx;
          const isNewHead = pointers.newHead === idx;
          const isHead = (pointers.head === idx || (idx === 0 && !isNewHead)) && !isReversal;
          const isTail = idx === items.length - 1 && !isReversal;

          let nodeBg = 'rgba(15, 23, 42, 0.9)';
          let borderColor = 'rgba(192, 132, 252, 0.4)';
          let glow = 'none';

          if (isNewHead) {
            nodeBg = 'rgba(6, 78, 59, 0.95)';
            borderColor = '#10b981';
            glow = '0 0 22px #10b981';
          } else if (isSwapping || pointers.reversed === idx) {
            nodeBg = '#881337';
            borderColor = '#f43f5e';
            glow = '0 0 20px #f43f5e';
          } else if (isCurr) {
            nodeBg = '#451a03';
            borderColor = '#f59e0b';
            glow = '0 0 18px #f59e0b';
          } else if (isPrev) {
            nodeBg = '#2e1065';
            borderColor = '#c084fc';
            glow = '0 0 18px #c084fc';
          } else if (isNext) {
            nodeBg = '#0c4a6e';
            borderColor = '#38bdf8';
            glow = '0 0 18px #38bdf8';
          } else if (isComparing || activeList.includes(idx)) {
            nodeBg = '#0f2942';
            borderColor = accent;
            glow = `0 0 18px ${accent}`;
          }

          // Check the link between idx and idx + 1
          const isNextNodeReversed = isReversal && links[idx + 1] === idx;
          const isForward = !isReversal || links[idx] === idx + 1;

          return (
            <React.Fragment key={idx}>
              {/* CIRCULAR NODE CONTAINER */}
              <div style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                {/* Overhead Pointer Badges (PREV, CURR, NEXT, HEAD, NEW HEAD) */}
                <div style={{
                  position: 'absolute',
                  bottom: '100%',
                  marginBottom: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '3px',
                  whiteSpace: 'nowrap',
                  zIndex: 20
                }}>
                  {isNewHead && (
                    <span style={{
                      background: '#10b981',
                      border: '1px solid #6ee7b7',
                      color: '#030712',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px',
                      boxShadow: '0 0 10px #10b981'
                    }}>
                      ✦ NEW HEAD
                    </span>
                  )}
                  {isHead && (
                    <span style={{
                      background: 'rgba(3, 7, 18, 0.95)',
                      border: `1px solid ${accent}`,
                      color: accent,
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px'
                    }}>
                      HEAD
                    </span>
                  )}
                  {isPrev && (
                    <span style={{
                      background: '#c084fc',
                      border: '1px solid #e9d5ff',
                      color: '#030712',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px',
                      boxShadow: '0 0 10px rgba(192, 132, 252, 0.6)'
                    }}>
                      PREV
                    </span>
                  )}
                  {isCurr && (
                    <span style={{
                      background: '#f59e0b',
                      border: '1px solid #fef3c7',
                      color: '#030712',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px',
                      boxShadow: '0 0 10px rgba(245, 158, 11, 0.6)'
                    }}>
                      CURR
                    </span>
                  )}
                  {isNext && (
                    <span style={{
                      background: '#38bdf8',
                      border: '1px solid #bae6fd',
                      color: '#030712',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px',
                      boxShadow: '0 0 10px rgba(56, 189, 248, 0.6)'
                    }}>
                      NEXT
                    </span>
                  )}
                  {isTail && (
                    <span style={{
                      background: 'rgba(3, 7, 18, 0.95)',
                      border: '1px solid #64748b',
                      color: '#cbd5e1',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px'
                    }}>
                      TAIL
                    </span>
                  )}
                </div>

                {/* THE CIRCULAR NODE */}
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: nodeBg,
                  border: `2px solid ${borderColor}`,
                  boxShadow: glow,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: isCurr || isSwapping ? 'scale(1.15)' : 'scale(1)',
                  transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'pointer'
                }}>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '14.5px',
                    fontWeight: 900,
                    color: '#f8fafc'
                  }}>
                    {val}
                  </span>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '7.5px',
                    color: '#94a3b8'
                  }}>
                    ptr
                  </span>
                </div>

                {/* Index label below */}
                <span style={{
                  position: 'absolute',
                  top: '100%',
                  marginTop: '5px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '9px',
                  color: isCurr ? '#f59e0b' : isPrev ? '#c084fc' : '#64748b'
                }}>
                  Node[{idx}]
                </span>
              </div>

              {/* DIRECTIONAL LINK ARROW BETWEEN CIRCLES */}
              {idx < items.length - 1 ? (
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '0 4px',
                  position: 'relative'
                }}>
                  {isNextNodeReversed ? (
                    /* FLIPPED ARROW: Node[idx + 1] POINTS BACKWARDS TO Node[idx] */
                    <>
                      <span style={{
                        fontSize: '7px',
                        fontFamily: "'JetBrains Mono', monospace",
                        color: '#f43f5e',
                        fontWeight: 900,
                        letterSpacing: '0.4px',
                        marginBottom: '1px'
                      }}>
                        ◄ REVERSED
                      </span>
                      <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
                        <line x1="42" y1="12" x2="8" y2="12" stroke="#f43f5e" strokeWidth="2.8" />
                        <polygon points="8,7 1,12 8,17" fill="#f43f5e" />
                      </svg>
                    </>
                  ) : (
                    /* NORMAL FORWARD ARROW: Node[idx] POINTS FORWARD TO Node[idx + 1] */
                    <>
                      {isReversal && (
                        <span style={{
                          fontSize: '7px',
                          fontFamily: "'JetBrains Mono', monospace",
                          color: '#64748b',
                          fontWeight: 700,
                          marginBottom: '1px'
                        }}>
                          NEXT ►
                        </span>
                      )}
                      <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
                        <line x1="2" y1="12" x2="36" y2="12" stroke={accent} strokeWidth="2.5" />
                        <polygon points="36,7 43,12 36,17" fill={accent} />
                        {isDoubly && (
                          <>
                            <line x1="42" y1="18" x2="10" y2="18" stroke="#ec4899" strokeWidth="1.8" />
                            <polygon points="10,14 3,18 10,22" fill="#ec4899" />
                          </>
                        )}
                      </svg>
                    </>
                  )}
                </div>
              ) : (
                /* Tail Terminator or Circular Link */
                <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '8px' }}>
                  {isCircular ? (
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '10px',
                      color: accent,
                      fontWeight: 800,
                      border: `1px dashed ${accent}`,
                      padding: '3px 8px',
                      borderRadius: '6px'
                    }}>
                      ↺ ➔ [HEAD]
                    </span>
                  ) : !isReversal ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <line style={{ width: '18px', height: '2px', background: '#64748b' }} />
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '10px',
                        color: '#64748b',
                        fontWeight: 800
                      }}>
                        NULL
                      </span>
                    </div>
                  ) : null}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. TREE VISUALIZER (Hierarchical Binary Tree with Apex Root & Branches)
// -------------------------------------------------------------
// 2. TREE & HIERARCHICAL VISUALIZER (Binary Tree, Heap & Recursion)
// -------------------------------------------------------------
function TreeVisualizer({ step, accent, variant = 'tree' }) {
  const items = (step.state || []).slice(0, 7);
  const pointers = step.pointers || {};
  const activeIdx = pointers.currentNode ?? pointers.root ?? (step.highlights?.comparing?.[0] ?? (step.highlights?.active?.[0] ?? 0));

  const isHeap = variant === 'heap';
  const isRecursion = variant === 'recursion';

  const rootLabel = isHeap ? 'PEAK' : isRecursion ? 'CALL' : 'ROOT';
  const midLabel = isHeap ? 'CHILD' : isRecursion ? 'BRANCH' : 'INTERNAL';
  const leafLabel = isHeap ? 'CHILD' : isRecursion ? 'BASE' : 'LEAF';

  // Balanced Binary Tree 2D Coordinate Layout (Percentage Width & Height)
  const treeNodes = [
    { idx: 0, x: 50, y: 18, label: rootLabel },       // Level 0: Root Apex
    { idx: 1, x: 26, y: 50, label: midLabel },          // Level 1: Left Child
    { idx: 2, x: 74, y: 50, label: midLabel },          // Level 1: Right Child
    { idx: 3, x: 14, y: 80, label: leafLabel },       // Level 2: Left-Left
    { idx: 4, x: 38, y: 80, label: leafLabel },       // Level 2: Left-Right
    { idx: 5, x: 62, y: 80, label: leafLabel },       // Level 2: Right-Left
    { idx: 6, x: 86, y: 80, label: leafLabel }        // Level 2: Right-Right
  ];

  // Branch Lines: Parent -> Child
  const branches = [
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 1, to: 3 },
    { from: 1, to: 4 },
    { from: 2, to: 5 },
    { from: 2, to: 6 }
  ];

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }}>
      {/* SVG Vector Branches Connecting Nodes */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {branches.map((b, i) => {
          if (b.to >= items.length) return null;
          const p1 = treeNodes[b.from];
          const p2 = treeNodes[b.to];
          const isTraversed = activeIdx === b.to || activeIdx === b.from;
          return (
            <line
              key={i}
              x1={`${p1.x}%`}
              y1={`${p1.y}%`}
              x2={`${p2.x}%`}
              y2={`${p2.y}%`}
              stroke={isTraversed ? accent : 'rgba(255, 255, 255, 0.18)'}
              strokeWidth={isTraversed ? '2.5' : '1.5'}
              strokeDasharray={isTraversed ? 'none' : '3 3'}
              style={{ transition: 'all 0.3s ease' }}
            />
          );
        })}
      </svg>

      {/* Render Hierarchical Circular Tree Nodes */}
      {items.map((val, idx) => {
        const nodePos = treeNodes[idx];
        if (!nodePos) return null;
        const isActive = activeIdx === idx;
        const isRoot = idx === 0;

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: `${nodePos.x}%`,
              top: `${nodePos.y}%`,
              transform: `translate(-50%, -50%) ${isActive ? 'scale(1.18)' : 'scale(1)'}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              zIndex: isActive ? 20 : 10,
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* Active Visiting Badge */}
            {isActive && (
              <span style={{
                position: 'absolute',
                bottom: '100%',
                marginBottom: '4px',
                background: 'rgba(3, 7, 18, 0.95)',
                border: `1px solid ${accent}`,
                color: accent,
                fontSize: '8.5px',
                fontWeight: 900,
                fontFamily: "'JetBrains Mono', monospace",
                padding: '1px 5px',
                borderRadius: '3px',
                whiteSpace: 'nowrap'
              }}>
                VISITING
              </span>
            )}

            {/* Circular Tree Node */}
            <div style={{
              width: isRoot ? '44px' : '38px',
              height: isRoot ? '44px' : '38px',
              borderRadius: '50%',
              background: isActive
                ? `linear-gradient(135deg, ${accent}dd, #0284c7)`
                : isRoot
                ? (isHeap ? 'rgba(120, 53, 15, 0.95)' : 'rgba(6, 78, 59, 0.9)')
                : 'rgba(15, 23, 42, 0.95)',
              border: `2px solid ${isActive ? '#ffffff' : isRoot ? (isHeap ? '#f59e0b' : '#10b981') : 'rgba(255, 255, 255, 0.25)'}`,
              boxShadow: isActive ? `0 0 20px ${accent}` : isRoot ? (isHeap ? '0 0 14px #f59e0b' : '0 0 12px #10b981') : '0 4px 10px rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: isRoot ? '14px' : '12px',
              fontWeight: 900
            }}>
              {val}
            </div>

            {/* Level Label */}
            <span style={{
              marginTop: '2px',
              fontSize: '8px',
              fontFamily: "'JetBrains Mono', monospace",
              color: isRoot ? (isHeap ? '#f59e0b' : '#10b981') : '#64748b',
              fontWeight: 700
            }}>
              {nodePos.label}
            </span>
          </div>
        );
      })}

      {/* Informative Footer */}
      <div style={{
        position: 'absolute',
        bottom: '4px',
        left: 0,
        right: 0,
        textAlign: 'center',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '9px',
        color: '#94a3b8',
        pointerEvents: 'none'
      }}>
        {isHeap
          ? 'HEAP INVARIANT // PARENT ≥ CHILDREN EVERYWHERE'
          : isRecursion
          ? 'RECURSIVE DECISION TREE // DEPTH & BACKTRACK UNWINDING'
          : 'HIERARCHICAL TREE // ROOT APEX, INTERNAL & TERMINAL LEAF NODES'}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. GRAPH VISUALIZER (2D Network Topology with Circular Vertices & Edges)
// -------------------------------------------------------------
function GraphVisualizer({ step, accent }) {
  const items = step?.state || [];
  const pointers = step?.pointers || {};
  const activeVertex = pointers.activeVertex ?? pointers.visitedVertex ?? 0;
  const activeNeighbor = pointers.activeNeighbor;
  const activeEdge = pointers.activeEdge;
  const visited = pointers.visited || (pointers.visitedVertex !== undefined ? Array.from({ length: pointers.visitedVertex + 1 }, (_, k) => k) : [0]);
  const queue = pointers.queue || [];
  const stack = pointers.stack || [];
  const order = pointers.order || [];
  const distances = pointers.distances || null;
  const inDegrees = pointers.inDegrees || null;

  // 6 Network Vertices arranged in circular topology
  const vertices = [
    { id: 0, name: 'A', x: 22, y: 32 },
    { id: 1, name: 'B', x: 50, y: 18 },
    { id: 2, name: 'C', x: 78, y: 32 },
    { id: 3, name: 'D', x: 30, y: 76 },
    { id: 4, name: 'E', x: 70, y: 76 },
    { id: 5, name: 'F', x: 50, y: 48 }
  ];

  // Edges connecting vertices
  const edges = [
    { from: 0, to: 1, weight: 4 },
    { from: 1, to: 2, weight: 2 },
    { from: 0, to: 3, weight: 5 },
    { from: 1, to: 5, weight: 3 },
    { from: 2, to: 4, weight: 6 },
    { from: 3, to: 4, weight: 1 },
    { from: 3, to: 5, weight: 2 },
    { from: 4, to: 5, weight: 4 }
  ];

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }}>
      {/* Network Edges SVG */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {edges.map((e, idx) => {
          const v1 = vertices[e.from];
          const v2 = vertices[e.to];
          const isEdgeTraversing = activeEdge && ((activeEdge.from === e.from && activeEdge.to === e.to) || (activeEdge.from === e.to && activeEdge.to === e.from));
          const isBothVisited = visited.includes(e.from) && visited.includes(e.to);

          const midX = (v1.x + v2.x) / 2;
          const midY = (v1.y + v2.y) / 2;

          return (
            <g key={idx}>
              <line
                x1={`${v1.x}%`}
                y1={`${v1.y}%`}
                x2={`${v2.x}%`}
                y2={`${v2.y}%`}
                stroke={isEdgeTraversing ? '#f59e0b' : isBothVisited ? '#10b98188' : 'rgba(255, 255, 255, 0.15)'}
                strokeWidth={isEdgeTraversing ? '3.5' : isBothVisited ? '2' : '1.5'}
                style={{
                  filter: isEdgeTraversing ? 'drop-shadow(0 0 8px #f59e0b)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              />
              {/* Edge Weight Badge for weighted graphs (Dijkstra) */}
              <text
                x={`${midX}%`}
                y={`${midY}%`}
                fill={isEdgeTraversing ? '#f59e0b' : '#94a3b8'}
                fontSize="10"
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="800"
                textAnchor="middle"
                dy="-3"
              >
                {e.weight}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating State HUD (Queue / Stack / Order / Distances) */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        zIndex: 30,
        pointerEvents: 'none',
        background: 'rgba(3, 7, 18, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '8px',
        padding: '6px 12px',
        backdropFilter: 'blur(8px)'
      }}>
        {queue.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: '#38bdf8', fontWeight: 800 }}>QUEUE (FIFO):</span>
            <span style={{ color: '#f8fafc', fontWeight: 700 }}>
              [{queue.map(id => typeof id === 'number' ? vertices[id]?.name : id).join(', ')}]
            </span>
          </div>
        )}

        {stack.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: '#f43f5e', fontWeight: 800 }}>CALL STACK:</span>
            <span style={{ color: '#f8fafc', fontWeight: 700 }}>
              [{stack.map(id => typeof id === 'number' ? vertices[id]?.name : id).join(' ➔ ')}]
            </span>
          </div>
        )}

        {order.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: '#10b981', fontWeight: 800 }}>TRAVERSAL:</span>
            <span style={{ color: '#f8fafc', fontWeight: 700 }}>
              [{order.map(id => typeof id === 'number' ? vertices[id]?.name : id).join(' ➔ ')}]
            </span>
          </div>
        )}
      </div>

      {/* Circular Vertices */}
      {vertices.map((v) => {
        const isCurrent = activeVertex === v.id;
        const isNeighbor = activeNeighbor === v.id;
        const isVisited = visited.includes(v.id);
        const distVal = distances ? distances[v.id] : null;
        const inDegVal = inDegrees ? inDegrees[v.id] : null;

        return (
          <div
            key={v.id}
            style={{
              position: 'absolute',
              left: `${v.x}%`,
              top: `${v.y}%`,
              transform: `translate(-50%, -50%) ${isCurrent ? 'scale(1.22)' : isNeighbor ? 'scale(1.12)' : 'scale(1)'}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              zIndex: isCurrent ? 25 : isNeighbor ? 20 : 10,
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* Overhead Badge */}
            {isCurrent && (
              <span style={{
                position: 'absolute',
                bottom: '100%',
                marginBottom: '4px',
                background: '#f59e0b',
                color: '#030712',
                fontSize: '9px',
                fontWeight: 900,
                fontFamily: "'JetBrains Mono', monospace",
                padding: '1px 6px',
                borderRadius: '4px',
                whiteSpace: 'nowrap',
                boxShadow: '0 0 10px rgba(245, 158, 11, 0.6)'
              }}>
                ACTIVE VERTEX
              </span>
            )}
            {!isCurrent && isNeighbor && (
              <span style={{
                position: 'absolute',
                bottom: '100%',
                marginBottom: '4px',
                background: '#38bdf8',
                color: '#030712',
                fontSize: '9px',
                fontWeight: 900,
                fontFamily: "'JetBrains Mono', monospace",
                padding: '1px 6px',
                borderRadius: '4px',
                whiteSpace: 'nowrap'
              }}>
                NEIGHBOR
              </span>
            )}

            {/* CIRCULAR VERTEX NODE */}
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: isCurrent
                ? 'linear-gradient(135deg, #f59e0b, #d97706)'
                : isNeighbor
                ? 'linear-gradient(135deg, #0284c7, #0369a1)'
                : isVisited
                ? 'rgba(6, 78, 59, 0.95)'
                : 'rgba(15, 23, 42, 0.95)',
              border: `2px solid ${isCurrent ? '#fef3c7' : isNeighbor ? '#7dd3fc' : isVisited ? '#10b981' : 'rgba(255, 255, 255, 0.2)'}`,
              boxShadow: isCurrent ? '0 0 24px #f59e0b' : isVisited ? '0 0 12px #10b981' : 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontFamily: "'JetBrains Mono', monospace",
              cursor: 'pointer'
            }}>
              <span style={{ fontSize: '15px', fontWeight: 900 }}>{v.name}</span>
              <span style={{ fontSize: '9px', color: isVisited ? '#a7f3d0' : '#94a3b8', fontWeight: 700 }}>
                {distVal !== null ? `d:${distVal === Infinity ? '∞' : distVal}` : inDegVal !== null ? `in:${inDegVal}` : isVisited ? '✓' : `[${items[v.id] || 0}]`}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// -------------------------------------------------------------
// 4. STACK AND QUEUE VISUALIZER (LIFO Chamber & FIFO Conveyor)
// -------------------------------------------------------------
function StackQueueVisualizer({ step, algorithmId, accent }) {
  const items = step.state || [];
  const isStack = algorithmId.includes('stack') || algorithmId.includes('parentheses');

  if (isStack) {
    // Vertical LIFO Chamber
    return (
      <div style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}>
        <div style={{
          position: 'relative',
          width: '180px',
          height: '210px',
          borderLeft: '3px solid #f43f5e',
          borderRight: '3px solid #f43f5e',
          borderBottom: '4px solid #f43f5e',
          borderRadius: '0 0 12px 12px',
          background: 'rgba(244, 63, 94, 0.04)',
          display: 'flex',
          flexDirection: 'column-reverse',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 8px 12px 8px'
        }}>
          {items.map((val, idx) => {
            const isTop = idx === items.length - 1;
            return (
              <div
                key={idx}
                style={{
                  width: '100%',
                  height: '32px',
                  borderRadius: '8px',
                  background: isTop ? 'linear-gradient(135deg, #f43f5e, #be123c)' : 'rgba(15, 23, 42, 0.95)',
                  border: `1.5px solid ${isTop ? '#fda4af' : 'rgba(255, 255, 255, 0.15)'}`,
                  boxShadow: isTop ? '0 0 16px rgba(244, 63, 94, 0.6)' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 12px',
                  fontFamily: "'JetBrains Mono', monospace",
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 800
                }}
              >
                <span>Item [{val}]</span>
                <span style={{ fontSize: '9px', color: isTop ? '#ffe4e6' : '#64748b' }}>
                  {isTop ? '◄ TOP (PEEK)' : `Slot ${idx}`}
                </span>
              </div>
            );
          })}
        </div>
        <span style={{
          marginTop: '8px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          color: '#f43f5e',
          fontWeight: 800
        }}>
          LIFO VERTICAL CONTAINER: PUSH / POP AT TOP
        </span>
      </div>
    );
  }

  // Horizontal FIFO Pipeline (Queue)
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '16px 20px',
        background: 'rgba(245, 158, 11, 0.04)',
        borderTop: '2px dashed #f59e0b',
        borderBottom: '2px dashed #f59e0b',
        borderRadius: '8px',
        width: '90%',
        justifyContent: 'center'
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#f43f5e', fontWeight: 800 }}>
          FRONT ➔
        </span>

        {items.map((val, idx) => {
          const isFront = idx === 0;
          const isRear = idx === items.length - 1;
          return (
            <div
              key={idx}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: isFront ? '#f43f5e' : isRear ? '#10b981' : 'rgba(15, 23, 42, 0.95)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                boxShadow: isFront || isRear ? '0 0 14px rgba(245, 158, 11, 0.5)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '13px',
                fontWeight: 900
              }}
            >
              {val}
            </div>
          );
        })}

        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#10b981', fontWeight: 800 }}>
          ➔ REAR
        </span>
      </div>
      <span style={{
        marginTop: '10px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px',
        color: '#f59e0b',
        fontWeight: 800
      }}>
        FIFO QUEUE: ENQUEUE REAR ➔ DEQUEUE FRONT
      </span>
    </div>
  );
}

// -------------------------------------------------------------
// 5. SEARCHING VISUALIZER (Full Iteration Value Highlighting & Line Sync)
// -------------------------------------------------------------
function SearchingVisualizer({ step, accent }) {
  const items = step?.state || [];
  const pointers = step?.pointers || {};
  const highlights = step?.highlights || {};
  const target = pointers.target ?? 39;

  const isLinear = pointers.i !== undefined;
  const probedIndex = isLinear
    ? pointers.i
    : pointers.mid !== undefined
    ? pointers.mid
    : (highlights.comparing && highlights.comparing.length > 0 ? highlights.comparing[0] : -1);

  const low = pointers.low ?? 0;
  const high = pointers.high ?? (items.length - 1);
  const foundAt = pointers.foundAt ?? (highlights.sorted && highlights.sorted.length > 0 ? highlights.sorted[0] : null);
  const currentVal = pointers.currentVal ?? (probedIndex >= 0 ? items[probedIndex] : null);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      {/* Top Search & Evaluation HUD Banner */}
      <div style={{
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        background: 'rgba(3, 7, 18, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '6px 16px',
        borderRadius: '10px',
        backdropFilter: 'blur(8px)',
        zIndex: 20
      }}>
        {/* Target Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#94a3b8', fontWeight: 800 }}>
            TARGET:
          </span>
          <span style={{
            background: 'rgba(0, 242, 254, 0.15)',
            border: `1px solid ${accent}`,
            color: accent,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '15px',
            fontWeight: 900,
            padding: '2px 8px',
            borderRadius: '6px'
          }}>
            {target}
          </span>
        </div>

        {/* Current Probing Element Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#94a3b8', fontWeight: 800 }}>
            PROBING SLOT:
          </span>
          <span style={{
            background: probedIndex >= 0 ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.05)',
            border: probedIndex >= 0 ? '1px solid #f59e0b' : '1px solid rgba(255, 255, 255, 0.1)',
            color: probedIndex >= 0 ? '#f59e0b' : '#64748b',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13.5px',
            fontWeight: 800,
            padding: '2px 8px',
            borderRadius: '6px'
          }}>
            {probedIndex >= 0 ? `arr[${probedIndex}] = ${currentVal}` : 'Idle'}
          </span>
        </div>

        {/* Real-time Predicate Comparison Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#94a3b8', fontWeight: 800 }}>
            EVALUATION:
          </span>
          <span style={{
            background: foundAt !== null
              ? 'rgba(16, 185, 129, 0.2)'
              : pointers.notFound
              ? 'rgba(244, 63, 94, 0.2)'
              : 'rgba(255, 255, 255, 0.05)',
            border: foundAt !== null
              ? '1px solid #10b981'
              : pointers.notFound
              ? '1px solid #f43f5e'
              : '1px solid rgba(255, 255, 255, 0.1)',
            color: foundAt !== null ? '#10b981' : pointers.notFound ? '#f43f5e' : '#e2e8f0',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            fontWeight: 800,
            padding: '3px 8px',
            borderRadius: '6px'
          }}>
            {foundAt !== null
              ? `✦ MATCH! arr[${foundAt}] == ${target}`
              : pointers.notFound
              ? '✕ TARGET NOT FOUND (-1)'
              : probedIndex >= 0
              ? `${currentVal} == ${target} ? ${currentVal === target ? 'TRUE' : 'FALSE'}`
              : 'Scanning memory...'}
          </span>
        </div>
      </div>

      {/* Memory Tape of Circular Cells */}
      <div style={{
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '10px 0'
      }}>
        {items.map((val, idx) => {
          const isMatch = foundAt === idx;
          const isProbed = probedIndex === idx;
          const isLow = !isLinear && idx === low;
          const isHigh = !isLinear && idx === high;
          const isEliminated = !isLinear && (idx < low || idx > high);
          const isPastLinear = isLinear && idx < (pointers.i ?? -1) && !isMatch;

          let cellBg = 'rgba(15, 23, 42, 0.95)';
          let cellBorder = 'rgba(255, 255, 255, 0.2)';
          let cellGlow = 'none';

          if (isMatch) {
            cellBg = '#10b981';
            cellBorder = '#6ee7b7';
            cellGlow = '0 0 24px #10b981';
          } else if (isProbed) {
            cellBg = 'linear-gradient(135deg, #f59e0b, #d97706)';
            cellBorder = '#fef3c7';
            cellGlow = '0 0 24px #f59e0b';
          } else if (isEliminated) {
            cellBg = 'rgba(3, 7, 18, 0.6)';
            cellBorder = 'rgba(255, 255, 255, 0.08)';
          }

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'all 0.22s ease'
              }}
            >
              {/* Pointer Markers above */}
              <div style={{ height: '20px', display: 'flex', alignItems: 'center', marginBottom: '6px' }}>
                {isMatch ? (
                  <span style={{
                    color: '#030712',
                    background: '#10b981',
                    fontSize: '9.5px',
                    fontWeight: 900,
                    fontFamily: "'JetBrains Mono', monospace",
                    padding: '1px 6px',
                    borderRadius: '4px',
                    boxShadow: '0 0 10px #10b981'
                  }}>
                    ✦ MATCH
                  </span>
                ) : isProbed ? (
                  <span style={{
                    color: '#030712',
                    background: '#f59e0b',
                    fontSize: '9.5px',
                    fontWeight: 900,
                    fontFamily: "'JetBrains Mono', monospace",
                    padding: '1px 6px',
                    borderRadius: '4px',
                    boxShadow: '0 0 10px #f59e0b'
                  }}>
                    {isLinear ? 'PROBING' : 'MID'}
                  </span>
                ) : isLow && isHigh ? (
                  <span style={{ color: '#38bdf8', fontSize: '9px', fontWeight: 900, fontFamily: 'monospace' }}>
                    LOW=HIGH
                  </span>
                ) : isLow ? (
                  <span style={{ color: '#38bdf8', fontSize: '9px', fontWeight: 900, fontFamily: 'monospace' }}>
                    LOW
                  </span>
                ) : isHigh ? (
                  <span style={{ color: '#ec4899', fontSize: '9px', fontWeight: 900, fontFamily: 'monospace' }}>
                    HIGH
                  </span>
                ) : null}
              </div>

              {/* Circular Node Cell */}
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: cellBg,
                border: `2px solid ${cellBorder}`,
                boxShadow: cellGlow,
                opacity: isEliminated ? 0.22 : isPastLinear ? 0.6 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '16px',
                fontWeight: 900,
                transform: isProbed || isMatch ? 'scale(1.22)' : 'scale(1)',
                transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
              }}>
                {val}
              </div>

              {/* Index & Checked Marker below */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '6px' }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  color: isProbed ? '#f59e0b' : isMatch ? '#10b981' : '#64748b',
                  fontWeight: isProbed || isMatch ? 800 : 500
                }}>
                  [{idx}]
                </span>

                {isPastLinear && (
                  <span style={{
                    fontSize: '8.5px',
                    fontFamily: "'JetBrains Mono', monospace",
                    color: '#f43f5e',
                    fontWeight: 700
                  }}>
                    ≠ {target}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 6. SORTING VISUALIZER (3D Physical Array Pillars with Swap Arcs)
// -------------------------------------------------------------
function SortingVisualizer({ step, accent }) {
  const items = step.state || [];
  const total = items.length;
  const maxVal = Math.max(...items, 100);
  const pointers = step.pointers || {};
  const highlights = step.highlights || {};

  const comparingList = highlights.comparing || [];
  const swappingList = highlights.swapping || [];
  const sortedList = highlights.sorted || [];
  const activeList = highlights.active || [];

  const slotPercent = 100 / total;

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'flex-end',
      paddingTop: '32px'
    }}>
      {items.map((val, idx) => {
        const heightPercent = Math.max((val / maxVal) * 78, 12);
        const isComparing = comparingList.includes(idx);
        const isSwapping = swappingList.includes(idx);
        const isSorted = sortedList.includes(idx);
        const isActive = activeList.includes(idx);

        let pillarBg = 'linear-gradient(180deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)';
        let borderColor = 'rgba(255, 255, 255, 0.12)';
        let glowColor = 'transparent';
        let textColor = '#cbd5e1';
        let capBg = 'rgba(71, 85, 105, 0.8)';

        if (isSwapping) {
          pillarBg = 'linear-gradient(180deg, #f43f5e 0%, #be123c 100%)';
          borderColor = '#fda4af';
          glowColor = 'rgba(244, 63, 94, 0.65)';
          textColor = '#ffffff';
          capBg = '#ffe4e6';
        } else if (isComparing) {
          pillarBg = 'linear-gradient(180deg, #f59e0b 0%, #b45309 100%)';
          borderColor = '#fcd34d';
          glowColor = 'rgba(245, 158, 11, 0.6)';
          textColor = '#ffffff';
          capBg = '#fef3c7';
        } else if (isSorted) {
          pillarBg = 'linear-gradient(180deg, #10b981 0%, #047857 100%)';
          borderColor = '#6ee7b7';
          glowColor = 'rgba(16, 185, 129, 0.45)';
          textColor = '#ffffff';
          capBg = '#d1fae5';
        } else if (isActive) {
          pillarBg = 'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)';
          borderColor = '#7dd3fc';
          glowColor = 'rgba(56, 189, 248, 0.5)';
          textColor = '#ffffff';
          capBg = '#e0f2fe';
        }

        const tags = [];
        if (pointers.j === idx) tags.push({ label: 'j', color: '#f59e0b' });
        if (pointers['j+1'] === idx) tags.push({ label: 'j+1', color: '#ec4899' });
        if (pointers.finalized === idx) tags.push({ label: 'SORTED', color: '#10b981' });

        const leftPos = idx * slotPercent;
        const barWidth = Math.max(16, slotPercent * 0.76);

        return (
          <div
            key={idx}
            className="bar-pillar"
            style={{
              position: 'absolute',
              left: `${leftPos + (slotPercent - barWidth) / 2}%`,
              width: `${barWidth}%`,
              bottom: '26px',
              height: `${heightPercent}%`,
              transform: isSwapping ? 'translateY(-12px) scale(1.04)' : 'translateY(0) scale(1)',
              zIndex: isSwapping ? 30 : isComparing ? 20 : isSorted ? 15 : 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderRadius: '6px 6px 3px 3px',
              border: `1px solid ${borderColor}`,
              background: pillarBg,
              boxShadow: glowColor !== 'transparent' ? `0 0 16px ${glowColor}, 0 6px 20px rgba(0,0,0,0.6)` : '0 3px 10px rgba(0,0,0,0.4)',
              padding: '3px 2px 2px 2px',
              boxSizing: 'border-box'
            }}
          >
            {tags.length > 0 && (
              <div style={{
                position: 'absolute',
                bottom: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                marginBottom: '6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
                pointerEvents: 'none',
                zIndex: 40
              }}>
                {tags.map((t, tIdx) => (
                  <div
                    key={tIdx}
                    style={{
                      background: 'rgba(3, 7, 18, 0.94)',
                      border: `1px solid ${t.color}`,
                      color: t.color,
                      boxShadow: `0 0 8px ${t.color}66`,
                      borderRadius: '3px',
                      padding: '1px 4px',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {t.label}
                  </div>
                ))}
              </div>
            )}

            <div style={{
              width: '88%',
              height: '5px',
              borderRadius: '50%',
              background: capBg,
              opacity: 0.85,
              marginBottom: '2px',
              flexShrink: 0
            }} />

            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: total > 15 ? '9px' : '11px',
              fontWeight: 800,
              color: textColor,
              textAlign: 'center',
              userSelect: 'none'
            }}>
              {val}
            </span>

            <span style={{
              position: 'absolute',
              top: '100%',
              marginTop: '4px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: total > 15 ? '8.5px' : '9.5px',
              color: isComparing || isSwapping ? accent : '#64748b',
              fontWeight: isComparing || isSwapping ? 800 : 500,
              userSelect: 'none'
            }}>
              [{idx}]
            </span>
          </div>
        );
      })}
    </div>
  );
}

// -------------------------------------------------------------
// 7. HASH TABLE VISUALIZER (Buckets & Direct Addressing)
// -------------------------------------------------------------
function HashTableVisualizer({ step, accent }) {
  const items = step.state || [];
  const pointers = step.pointers || {};
  const activeBucket = pointers.hashedBucket ?? (step.highlights?.active?.[0] ?? -1);

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      {/* Top Banner */}
      <div style={{
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        background: 'rgba(236, 72, 153, 0.08)',
        border: '1px solid rgba(236, 72, 153, 0.25)',
        padding: '4px 14px',
        borderRadius: '8px'
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#cbd5e1' }}>
          HASH FUNCTION: <strong style={{ color: '#ec4899' }}>h(key) = key % 8</strong>
        </span>
        {activeBucket !== -1 && (
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#10b981' }}>
            ➔ BUCKET [{activeBucket}]
          </span>
        )}
      </div>

      {/* 8 Buckets */}
      <div style={{
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        width: '100%'
      }}>
        {items.map((val, idx) => {
          const isActive = idx === activeBucket;
          const hasVal = val !== 0 && val !== null && val !== undefined;

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {/* Bucket Index */}
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '9.5px',
                color: isActive ? accent : '#64748b',
                fontWeight: 800
              }}>
                [{idx}]
              </span>

              {/* Bucket Slot Container */}
              <div style={{
                width: '48px',
                height: '70px',
                borderRadius: '8px',
                border: `2px solid ${isActive ? accent : hasVal ? '#ec4899' : 'rgba(255, 255, 255, 0.12)'}`,
                background: isActive ? 'rgba(236, 72, 153, 0.15)' : 'rgba(15, 23, 42, 0.95)',
                boxShadow: isActive ? `0 0 18px ${accent}` : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                padding: '4px',
                transform: isActive ? 'scale(1.08)' : 'scale(1)',
                transition: 'all 0.22s ease'
              }}>
                {hasVal ? (
                  <>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #ec4899, #be185d)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '11px',
                      fontWeight: 900
                    }}>
                      {val}
                    </div>
                    <span style={{
                      fontSize: '7.5px',
                      fontFamily: "'JetBrains Mono', monospace",
                      color: '#cbd5e1'
                    }}>
                      SLOT
                    </span>
                  </>
                ) : (
                  <span style={{
                    fontSize: '8px',
                    fontFamily: "'JetBrains Mono', monospace",
                    color: '#475569'
                  }}>
                    EMPTY
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <span style={{
        marginTop: '12px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '9.5px',
        color: '#94a3b8'
      }}>
        O(1) CONSTANT TIME DIRECT ADDRESSING // BUCKET RESOLUTION
      </span>
    </div>
  );
}

// -------------------------------------------------------------
// 8. DYNAMIC PROGRAMMING VISUALIZER (Memoization Table)
// -------------------------------------------------------------
function DPTableVisualizer({ step, accent }) {
  const items = step.state || [];
  const pointers = step.pointers || {};
  const activeIdx = pointers.i ?? (step.highlights?.active?.[0] ?? -1);
  const dep1 = pointers['i-1'];
  const dep2 = pointers['i-2'];

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      {/* Subproblem Banner */}
      <div style={{
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        background: 'rgba(20, 184, 166, 0.08)',
        border: '1px solid rgba(20, 184, 166, 0.25)',
        padding: '4px 14px',
        borderRadius: '8px'
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#cbd5e1' }}>
          STATE RECURRENCE: <strong style={{ color: '#14b8a6' }}>dp[i] = dp[i-1] + dp[i-2]</strong>
        </span>
      </div>

      {/* 1D DP Memoization Tape */}
      <div style={{
        display: 'flex',
        gap: '6px',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        width: '100%'
      }}>
        {items.map((val, idx) => {
          const isActive = idx === activeIdx;
          const isDep = idx === dep1 || idx === dep2;
          const isCalculated = val !== 0 || idx === 0;

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {/* State Tag */}
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '9px',
                color: isActive ? accent : isDep ? '#f59e0b' : '#64748b',
                fontWeight: 800
              }}>
                {isActive ? 'CURRENT' : isDep ? 'DEP' : `dp[${idx}]`}
              </span>

              {/* Memo Cell */}
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '8px',
                border: `2px solid ${isActive ? accent : isDep ? '#f59e0b' : isCalculated ? '#14b8a6' : 'rgba(255, 255, 255, 0.1)'}`,
                background: isActive ? 'linear-gradient(135deg, #14b8a6, #0f766e)' : isDep ? 'rgba(245, 158, 11, 0.15)' : 'rgba(15, 23, 42, 0.95)',
                boxShadow: isActive ? `0 0 18px ${accent}` : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '13px',
                fontWeight: 900,
                transform: isActive ? 'scale(1.12)' : 'scale(1)',
                transition: 'all 0.22s ease'
              }}>
                {val}
              </div>
            </div>
          );
        })}
      </div>

      <span style={{
        marginTop: '12px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '9.5px',
        color: '#94a3b8'
      }}>
        OPTIMAL SUBSTRUCTURE CACHE // AVOIDS EXPONENTIAL RECOMPUTATION
      </span>
    </div>
  );
}

// -------------------------------------------------------------
// MAIN SECTION VISUALIZER DISPATCHER
// -------------------------------------------------------------
export function SectionVisualizer({
  step,
  categoryId = 'sorting',
  algorithmId = 'bubble-sort',
  accent = '#00f2fe'
}) {
  if (!step || !Array.isArray(step.state)) return null;

  const cat = (categoryId || '').toLowerCase();
  const algo = (algorithmId || '').toLowerCase();

  // Determine which specialized data structure to render
  const isLinkedList = cat === 'linked-lists' || algo.includes('linked-list');
  const isTree = cat === 'trees' || algo.startsWith('tree-') || algo.startsWith('bst-') || algo.includes('tree');
  const isHeap = cat === 'heaps' || algo.includes('heap');
  const isRecursion = cat === 'recursion-and-backtracking' || algo.includes('queens') || algo.includes('sudoku') || algo.includes('subset') || algo.includes('permutation');
  const isGraph = cat === 'graphs' || algo.startsWith('graph-') || algo === 'dijkstra' || algo === 'topological-sort';
  const isStackOrQueue = cat === 'stack-and-queue' || algo.includes('stack') || algo.includes('queue') || algo.includes('parentheses');
  const isSearching = cat === 'searching' || algo.includes('search');
  const isHashing = cat === 'hashing' || algo.includes('hash');
  const isDP = cat === 'dynamic-programming' || algo.includes('dp') || algo.includes('knapsack') || algo.includes('subsequence') || algo.includes('coin');

  let title = '3D ARRAY PILLARS';
  if (isLinkedList) title = 'LINKED LIST CONDUIT';
  else if (isTree) title = 'HIERARCHICAL TREE';
  else if (isHeap) title = 'HEAP PRIORITY TREE';
  else if (isRecursion) title = 'RECURSION DECISION TREE';
  else if (isGraph) title = 'TOPOLOGY GRAPH';
  else if (isStackOrQueue) title = 'LIFO / FIFO CANISTER';
  else if (isSearching) title = 'SEARCH INTERVAL TAPE';
  else if (isHashing) title = 'HASH TABLE BUCKETS';
  else if (isDP) title = 'DP MEMOIZATION TABLE';

  return (
    <div
      className="glass-panel"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '230px',
        flex: '1 1 250px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '12px 16px 20px 16px',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* HUD Corner Tech Accents */}
      <div className="hud-corner-tl" style={{ borderColor: accent }} />
      <div className="hud-corner-tr" style={{ borderColor: accent }} />
      <div className="hud-corner-bl" style={{ borderColor: accent }} />
      <div className="hud-corner-br" style={{ borderColor: accent }} />

      {/* Top HUD State Banner */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          left: '16px',
          right: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10.5px',
          zIndex: 20
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ color: accent, fontWeight: 800 }}>
            ✦ SECTION B // {title}
          </span>
        </div>

        {step.pointers?.i !== undefined && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '2px 8px',
            borderRadius: '6px',
            color: '#cbd5e1'
          }}>
            CYCLE: <strong style={{ color: accent }}>#{step.pointers.i + 1}</strong>
          </div>
        )}
      </div>

      {/* RENDER THE EXACT APPROPRIATE DATA STRUCTURE */}
      {isLinkedList ? (
        <LinkedListVisualizer step={step} algorithmId={algo} accent={accent} />
      ) : isTree ? (
        <TreeVisualizer step={step} accent={accent} variant="tree" />
      ) : isHeap ? (
        <TreeVisualizer step={step} accent={accent} variant="heap" />
      ) : isRecursion ? (
        <TreeVisualizer step={step} accent={accent} variant="recursion" />
      ) : isGraph ? (
        <GraphVisualizer step={step} accent={accent} />
      ) : isStackOrQueue ? (
        <StackQueueVisualizer step={step} algorithmId={algo} accent={accent} />
      ) : isSearching ? (
        <SearchingVisualizer step={step} accent={accent} />
      ) : isHashing ? (
        <HashTableVisualizer step={step} accent={accent} />
      ) : isDP ? (
        <DPTableVisualizer step={step} accent={accent} />
      ) : (
        <SortingVisualizer step={step} accent={accent} />
      )}
    </div>
  );
}
