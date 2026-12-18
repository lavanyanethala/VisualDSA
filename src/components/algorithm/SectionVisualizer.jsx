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

          let nodeBg = '#FFFFFF';
          let borderColor = '#C9C3D6';
          let glow = '0 4px 12px rgba(27, 22, 48, 0.05)';
          let nodeTextColor = '#1B1630';
          let subTextColor = '#8A829F';

          if (isNewHead) {
            nodeBg = '#22A06B';
            borderColor = '#187E53';
            glow = '0 4px 14px rgba(34, 160, 107, 0.28)';
            nodeTextColor = '#FFFFFF';
            subTextColor = '#E9F7F0';
          } else if (isSwapping || pointers.reversed === idx) {
            nodeBg = '#9A3324';
            borderColor = '#7C261A';
            glow = '0 4px 14px rgba(154, 51, 36, 0.28)';
            nodeTextColor = '#FFFFFF';
            subTextColor = '#FBE9E6';
          } else if (isCurr) {
            nodeBg = '#B45309';
            borderColor = '#92400E';
            glow = '0 4px 14px rgba(180, 83, 9, 0.28)';
            nodeTextColor = '#FFFFFF';
            subTextColor = '#FFF1C4';
          } else if (isPrev) {
            nodeBg = '#5B3FD6';
            borderColor = '#462BB8';
            glow = '0 4px 14px rgba(91, 63, 214, 0.28)';
            nodeTextColor = '#FFFFFF';
            subTextColor = '#EFEAF8';
          } else if (isNext) {
            nodeBg = '#1B1630';
            borderColor = '#1B1630';
            glow = '0 4px 14px rgba(27, 22, 48, 0.28)';
            nodeTextColor = '#FFFFFF';
            subTextColor = '#B8A9FF';
          } else if (isComparing || activeList.includes(idx)) {
            nodeBg = '#5B3FD6';
            borderColor = '#5B3FD6';
            glow = '0 4px 14px rgba(91, 63, 214, 0.25)';
            nodeTextColor = '#FFFFFF';
            subTextColor = '#EFEAF8';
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
                      background: '#22A06B',
                      border: '1px solid #187E53',
                      color: '#FFFFFF',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px'
                    }}>
                      NEW HEAD
                    </span>
                  )}
                  {isHead && (
                    <span style={{
                      background: '#FFFFFF',
                      border: '1px solid #5B3FD6',
                      color: '#5B3FD6',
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
                      background: '#5B3FD6',
                      border: '1px solid #462BB8',
                      color: '#FFFFFF',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px'
                    }}>
                      PREV
                    </span>
                  )}
                  {isCurr && (
                    <span style={{
                      background: '#B45309',
                      border: '1px solid #92400E',
                      color: '#FFFFFF',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px'
                    }}>
                      CURR
                    </span>
                  )}
                  {isNext && (
                    <span style={{
                      background: '#1B1630',
                      border: '1px solid #1B1630',
                      color: '#FFFFFF',
                      fontSize: '8.5px',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace",
                      padding: '1px 5px',
                      borderRadius: '4px'
                    }}>
                      NEXT
                    </span>
                  )}
                  {isTail && (
                    <span style={{
                      background: '#F6F4F1',
                      border: '1px solid #C9C3D6',
                      color: '#5C566E',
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
                    color: nodeTextColor
                  }}>
                    {val}
                  </span>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '7.5px',
                    color: subTextColor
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
                  color: isCurr ? '#B45309' : isPrev ? '#5B3FD6' : '#8A829F'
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
                        color: '#9A3324',
                        fontWeight: 900,
                        letterSpacing: '0.4px',
                        marginBottom: '1px'
                      }}>
                        ◄ REVERSED
                      </span>
                      <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
                        <line x1="42" y1="12" x2="8" y2="12" stroke="#9A3324" strokeWidth="2.8" />
                        <polygon points="8,7 1,12 8,17" fill="#9A3324" />
                      </svg>
                    </>
                  ) : (
                    /* NORMAL FORWARD ARROW: Node[idx] POINTS FORWARD TO Node[idx + 1] */
                    <>
                      {isReversal && (
                        <span style={{
                          fontSize: '7px',
                          fontFamily: "'JetBrains Mono', monospace",
                          color: '#8A829F',
                          fontWeight: 700,
                          marginBottom: '1px'
                        }}>
                          NEXT ►
                        </span>
                      )}
                      <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
                        <line x1="2" y1="12" x2="36" y2="12" stroke="#1B1630" strokeWidth="2.2" />
                        <polygon points="36,7 43,12 36,17" fill="#1B1630" />
                        {isDoubly && (
                          <>
                            <line x1="42" y1="18" x2="10" y2="18" stroke="#5B3FD6" strokeWidth="1.8" />
                            <polygon points="10,14 3,18 10,22" fill="#5B3FD6" />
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
              stroke={isTraversed ? '#5B3FD6' : '#C9C3D6'}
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
                background: '#FFFFFF',
                border: '1px solid #5B3FD6',
                color: '#5B3FD6',
                fontSize: '8.5px',
                fontWeight: 900,
                fontFamily: "'JetBrains Mono', monospace",
                padding: '1px 5px',
                borderRadius: '999px',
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
                ? '#5B3FD6'
                : isRoot
                ? (isHeap ? '#B45309' : '#22A06B')
                : '#FFFFFF',
              border: `2px solid ${isActive ? '#462BB8' : isRoot ? (isHeap ? '#92400E' : '#187E53') : '#C9C3D6'}`,
              boxShadow: isActive ? '0 4px 16px rgba(91, 63, 214, 0.3)' : '0 2px 8px rgba(27, 22, 48, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: (isActive || isRoot) ? '#FFFFFF' : '#1B1630',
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
              color: isRoot ? (isHeap ? '#B45309' : '#22A06B') : '#8A829F',
              fontWeight: 700
            }}>
              {nodePos.label}
            </span>
          </div>
        );
      })}

      {/* Informative Footer (Heap property only) */}
      {isHeap && (
        <div style={{
          position: 'absolute',
          bottom: '4px',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '9px',
          color: '#5C566E',
          pointerEvents: 'none'
        }}>
          Heap property: parent ≥ children (Max-Heap) or parent ≤ children (Min-Heap)
        </div>
      )}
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
                stroke={isEdgeTraversing ? '#B45309' : isBothVisited ? '#22A06B' : '#C9C3D6'}
                strokeWidth={isEdgeTraversing ? '3.5' : isBothVisited ? '2.2' : '1.6'}
                style={{
                  transition: 'all 0.2s ease'
                }}
              />
              {/* Edge Weight Badge for weighted graphs (Dijkstra) */}
              <text
                x={`${midX}%`}
                y={`${midY}%`}
                fill={isEdgeTraversing ? '#B45309' : '#5C566E'}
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
        background: 'rgba(255, 255, 255, 0.94)',
        border: '1px solid #E2DDE8',
        borderRadius: '12px',
        padding: '6px 12px',
        backdropFilter: 'blur(8px)'
      }}>
        {queue.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: '#5B3FD6', fontWeight: 800 }}>QUEUE (FIFO):</span>
            <span style={{ color: '#1B1630', fontWeight: 700 }}>
              [{queue.map(id => typeof id === 'number' ? vertices[id]?.name : id).join(', ')}]
            </span>
          </div>
        )}

        {stack.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: '#9A3324', fontWeight: 800 }}>CALL STACK:</span>
            <span style={{ color: '#1B1630', fontWeight: 700 }}>
              [{stack.map(id => typeof id === 'number' ? vertices[id]?.name : id).join(' ➔ ')}]
            </span>
          </div>
        )}

        {order.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', fontFamily: "'JetBrains Mono', monospace" }}>
            <span style={{ color: '#22A06B', fontWeight: 800 }}>TRAVERSAL:</span>
            <span style={{ color: '#1B1630', fontWeight: 700 }}>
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
                background: '#B45309',
                color: '#FFFFFF',
                fontSize: '9px',
                fontWeight: 900,
                fontFamily: "'JetBrains Mono', monospace",
                padding: '1px 6px',
                borderRadius: '999px',
                whiteSpace: 'nowrap'
              }}>
                ACTIVE VERTEX
              </span>
            )}
            {!isCurrent && isNeighbor && (
              <span style={{
                position: 'absolute',
                bottom: '100%',
                marginBottom: '4px',
                background: '#5B3FD6',
                color: '#FFFFFF',
                fontSize: '9px',
                fontWeight: 900,
                fontFamily: "'JetBrains Mono', monospace",
                padding: '1px 6px',
                borderRadius: '999px',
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
                ? '#B45309'
                : isNeighbor
                ? '#5B3FD6'
                : isVisited
                ? '#22A06B'
                : '#FFFFFF',
              border: `2px solid ${isCurrent ? '#92400E' : isNeighbor ? '#462BB8' : isVisited ? '#187E53' : '#C9C3D6'}`,
              boxShadow: isCurrent ? '0 4px 16px rgba(180, 83, 9, 0.32)' : isVisited ? '0 4px 12px rgba(34, 160, 107, 0.24)' : '0 2px 8px rgba(27, 22, 48, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: (isCurrent || isNeighbor || isVisited) ? '#FFFFFF' : '#1B1630',
              fontFamily: "'JetBrains Mono', monospace",
              cursor: 'pointer'
            }}>
              <span style={{ fontSize: '15px', fontWeight: 900 }}>{v.name}</span>
              <span style={{ fontSize: '9px', color: (isCurrent || isNeighbor || isVisited) ? '#F6F4F1' : '#5C566E', fontWeight: 700 }}>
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
    const activeChar = step.pointers?.char;
    const isParens = algorithmId.includes('parentheses');
    const exprChars = ['{', '[', '(', ')', ']', '}'];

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
        padding: '12px 16px'
      }}>
        {isParens && (
          <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', alignItems: 'center' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#5C566E', fontWeight: 700 }}>EXPR:</span>
            {exprChars.map((c, cIdx) => {
              const isCur = step.variables?.i === cIdx;
              return (
                <span key={cIdx} style={{
                  width: '26px', height: '26px', borderRadius: '6px',
                  background: isCur ? '#5B3FD6' : '#F6F4F1',
                  color: isCur ? '#FFFFFF' : '#1B1630',
                  border: `1.5px solid ${isCur ? '#462BB8' : '#E2DDE8'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: 800
                }}>
                  {c}
                </span>
              );
            })}
          </div>
        )}
        <div style={{
          position: 'relative',
          width: '180px',
          height: isParens ? '175px' : '210px',
          borderLeft: '3px solid #1B1630',
          borderRight: '3px solid #1B1630',
          borderBottom: '4px solid #1B1630',
          borderRadius: '0 0 14px 14px',
          background: '#F6F4F1',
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
                  background: isTop ? '#9A3324' : '#FFFFFF',
                  border: `1.5px solid ${isTop ? '#7C261A' : '#E2DDE8'}`,
                  boxShadow: isTop ? '0 4px 12px rgba(154, 51, 36, 0.24)' : '0 1px 4px rgba(27, 22, 48, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 12px',
                  fontFamily: "'JetBrains Mono', monospace",
                  color: isTop ? '#FFFFFF' : '#1B1630',
                  fontSize: '12px',
                  fontWeight: 800
                }}
              >
                <span>Item [{val}]</span>
                <span style={{ fontSize: '9px', color: isTop ? '#FBE9E6' : '#8A829F' }}>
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
          color: '#9A3324',
          fontWeight: 700
        }}>
          Stack (LIFO): Push and Pop from top
        </span>
      </div>
    );
  }

  // Circular Queue Ring Buffer
  if (algorithmId.includes('circular')) {
    const cap = step.variables?.capacity ?? 5;
    const head = step.pointers?.head ?? 0;
    const tail = step.pointers?.tail ?? items.length % cap;
    const ringCoords = [
      { x: 130, y: 24 },
      { x: 205, y: 74 },
      { x: 178, y: 156 },
      { x: 82, y: 156 },
      { x: 55, y: 74 }
    ];
    return (
      <div style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: '12px'
      }}>
        <svg width="260" height="186" viewBox="0 0 260 186">
          <circle cx="130" cy="96" r="64" fill="none" stroke="#E2DDE8" strokeWidth="2" strokeDasharray="5 5" />
          {ringCoords.map((pos, idx) => {
            const val = items[idx];
            const hasVal = val !== undefined;
            const isHead = head === idx;
            const isTail = tail === idx;
            return (
              <g key={idx}>
                <circle
                  cx={pos.x} cy={pos.y} r="21"
                  fill={isHead && hasVal ? '#9A3324' : hasVal ? '#22A06B' : '#FFFFFF'}
                  stroke={isTail ? '#5B3FD6' : isHead ? '#7C261A' : '#C9C3D6'}
                  strokeWidth={isTail || isHead ? '2.5' : '1.5'}
                />
                <text x={pos.x} y={pos.y + 4} textAnchor="middle" fill={hasVal ? '#FFFFFF' : '#8A829F'} fontSize="12" fontWeight="800" fontFamily="'JetBrains Mono', monospace">
                  {hasVal ? val : idx}
                </text>
                {(isHead || isTail) && (
                  <text x={pos.x} y={pos.y + 32} textAnchor="middle" fill={isHead ? '#9A3324' : '#5B3FD6'} fontSize="9" fontWeight="800" fontFamily="'JetBrains Mono', monospace">
                    {isHead && isTail ? 'H/T' : isHead ? 'HEAD' : 'TAIL'}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#5C566E', fontWeight: 700 }}>
          Circular Queue (Modulo Wrap: (idx + 1) % {cap})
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
        background: '#F6F4F1',
        borderTop: '2px dashed #C9C3D6',
        borderBottom: '2px dashed #C9C3D6',
        borderRadius: '14px',
        width: '90%',
        justifyContent: 'center'
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#9A3324', fontWeight: 800 }}>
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
                background: isFront ? '#9A3324' : isRear ? '#22A06B' : '#FFFFFF',
                border: `2px solid ${isFront ? '#7C261A' : isRear ? '#187E53' : '#C9C3D6'}`,
                boxShadow: isFront || isRear ? '0 4px 12px rgba(27, 22, 48, 0.14)' : '0 1px 4px rgba(27, 22, 48, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: (isFront || isRear) ? '#FFFFFF' : '#1B1630',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '13px',
                fontWeight: 900
              }}
            >
              {val}
            </div>
          );
        })}

        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#22A06B', fontWeight: 800 }}>
          ➔ REAR
        </span>
      </div>
      <span style={{
        marginTop: '10px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px',
        color: '#5C566E',
        fontWeight: 700
      }}>
        Queue (FIFO): Enqueue at rear, Dequeue at front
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
  const isJump = pointers.prev !== undefined && pointers.step !== undefined;
  const isTernary = pointers.mid1 !== undefined && pointers.mid2 !== undefined;
  const probedIndex = isLinear
    ? pointers.i
    : pointers.mid !== undefined
    ? pointers.mid
    : isJump
    ? pointers.prev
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
        background: '#F6F4F1',
        border: '1px solid #E2DDE8',
        padding: '6px 16px',
        borderRadius: '999px',
        zIndex: 20
      }}>
        {/* Target Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#5C566E', fontWeight: 700 }}>
            TARGET:
          </span>
          <span style={{
            background: '#EFEAF8',
            border: '1px solid #C9C3D6',
            color: '#5B3FD6',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '14px',
            fontWeight: 900,
            padding: '2px 9px',
            borderRadius: '999px'
          }}>
            {target}
          </span>
        </div>

        {/* Current Checking Element Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#5C566E', fontWeight: 700 }}>
            CHECKING:
          </span>
          <span style={{
            background: probedIndex >= 0 ? '#FFF1C4' : '#FFFFFF',
            border: probedIndex >= 0 ? '1px solid #B45309' : '1px solid #E2DDE8',
            color: probedIndex >= 0 ? '#92400E' : '#8A829F',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
            fontWeight: 800,
            padding: '2px 9px',
            borderRadius: '999px'
          }}>
            {probedIndex >= 0 ? `arr[${probedIndex}] = ${currentVal}` : 'Idle'}
          </span>
        </div>

        {/* Comparison Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#5C566E', fontWeight: 700 }}>
            STATUS:
          </span>
          <span style={{
            background: foundAt !== null
              ? '#E9F7F0'
              : pointers.notFound
              ? '#FBE9E6'
              : '#FFFFFF',
            border: foundAt !== null
              ? '1px solid #22A06B'
              : pointers.notFound
              ? '1px solid #9A3324'
              : '1px solid #E2DDE8',
            color: foundAt !== null ? '#187E53' : pointers.notFound ? '#9A3324' : '#1B1630',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            fontWeight: 800,
            padding: '3px 9px',
            borderRadius: '999px'
          }}>
            {foundAt !== null
              ? `Found at index ${foundAt} (arr[${foundAt}] == ${target})`
              : pointers.notFound
              ? 'Not found (-1)'
              : probedIndex >= 0
              ? `${currentVal} == ${target} ? ${currentVal === target ? 'TRUE' : 'FALSE'}`
              : 'Ready'}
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

          let cellBg = '#FFFFFF';
          let cellBorder = '#C9C3D6';
          let cellGlow = '0 2px 6px rgba(27, 22, 48, 0.06)';
          let cellTextColor = '#1B1630';

          if (isMatch) {
            cellBg = '#22A06B';
            cellBorder = '#187E53';
            cellGlow = '0 4px 14px rgba(34, 160, 107, 0.32)';
            cellTextColor = '#FFFFFF';
          } else if (isProbed) {
            cellBg = '#B45309';
            cellBorder = '#92400E';
            cellGlow = '0 4px 14px rgba(180, 83, 9, 0.32)';
            cellTextColor = '#FFFFFF';
          } else if (isEliminated) {
            cellBg = '#F6F4F1';
            cellBorder = '#E2DDE8';
            cellGlow = 'none';
            cellTextColor = '#8A829F';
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
                    color: '#FFFFFF',
                    background: '#22A06B',
                    fontSize: '9.5px',
                    fontWeight: 900,
                    fontFamily: "'JetBrains Mono', monospace",
                    padding: '1px 6px',
                    borderRadius: '999px'
                  }}>
                    MATCH
                  </span>
                ) : (isTernary && (pointers.mid1 === idx || pointers.mid2 === idx)) ? (
                  <span style={{
                    color: '#FFFFFF',
                    background: '#B45309',
                    fontSize: '9px',
                    fontWeight: 900,
                    fontFamily: "'JetBrains Mono', monospace",
                    padding: '1px 6px',
                    borderRadius: '999px'
                  }}>
                    {pointers.mid1 === idx ? 'MID1' : 'MID2'}
                  </span>
                ) : (isJump && pointers.step === idx) ? (
                  <span style={{
                    color: '#FFFFFF',
                    background: '#5B3FD6',
                    fontSize: '9px',
                    fontWeight: 900,
                    fontFamily: "'JetBrains Mono', monospace",
                    padding: '1px 6px',
                    borderRadius: '999px'
                  }}>
                    STEP
                  </span>
                ) : isProbed ? (
                  <span style={{
                    color: '#FFFFFF',
                    background: '#B45309',
                    fontSize: '9.5px',
                    fontWeight: 900,
                    fontFamily: "'JetBrains Mono', monospace",
                    padding: '1px 6px',
                    borderRadius: '999px'
                  }}>
                    {isLinear ? 'CHECK' : isJump ? 'PREV' : 'MID'}
                  </span>
                ) : isLow && isHigh ? (
                  <span style={{ color: '#5B3FD6', fontSize: '9px', fontWeight: 900, fontFamily: 'monospace' }}>
                    LOW=HIGH
                  </span>
                ) : isLow ? (
                  <span style={{ color: '#5B3FD6', fontSize: '9px', fontWeight: 900, fontFamily: 'monospace' }}>
                    LOW
                  </span>
                ) : isHigh ? (
                  <span style={{ color: '#9A3324', fontSize: '9px', fontWeight: 900, fontFamily: 'monospace' }}>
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
                opacity: isEliminated ? 0.55 : isPastLinear ? 0.65 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: cellTextColor,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '16px',
                fontWeight: 900,
                transform: isProbed || isMatch ? 'scale(1.18)' : 'scale(1)',
                transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
              }}>
                {val}
              </div>

              {/* Index & Checked Marker below */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '6px' }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  color: isProbed ? '#B45309' : isMatch ? '#22A06B' : '#8A829F',
                  fontWeight: isProbed || isMatch ? 800 : 500
                }}>
                  [{idx}]
                </span>

                {isPastLinear && (
                  <span style={{
                    fontSize: '8.5px',
                    fontFamily: "'JetBrains Mono', monospace",
                    color: '#9A3324',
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
// 1. Insertion Sort Visual (Video W8x-df6vryw: Teal Frame + Black Stage + Olive Green Sorted + Sky Blue Unsorted + Lifted Gold Key)
function InsertionSortVisual({ step }) {
  const items = step.state || [];
  const meta = step.visualMeta || {};
  const liftedKey = meta.liftedKey ?? null;
  const gapIdx = meta.gapIdx ?? null;
  const sortedPrefixEnd = meta.sortedPrefixEnd ?? 0;
  const sortedSet = new Set(step.highlights?.sorted || []);
  const total = items.length;
  const tileSize = total > 8 ? 36 : 44;

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#0F766E', borderRadius: '14px', padding: '10px 14px', boxSizing: 'border-box', gap: '8px'
    }}>
      <div style={{
        background: '#BAE6FD', color: '#1E3A8A', padding: '2px 12px',
        fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 800
      }}>
        Insertion Sort
      </div>
      <div style={{
        width: '100%', flex: 1, background: '#000000', borderRadius: '6px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '10px'
      }}>
        {/* Upper Lift Track */}
        <div style={{ display: 'flex', gap: '8px', height: `${tileSize + 4}px`, alignItems: 'center', justifyContent: 'center' }}>
          {items.map((_, idx) => {
            const isLiftedHere = liftedKey !== null && gapIdx === idx;
            return (
              <div key={idx} style={{ width: `${tileSize}px`, height: `${tileSize}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {isLiftedHere && (
                  <div style={{
                    width: `${tileSize}px`, height: `${tileSize}px`, borderRadius: '2px',
                    background: '#D4A55B', color: '#111827',
                    boxShadow: '0 6px 18px rgba(212, 165, 91, 0.45)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '17px', fontWeight: 800
                  }}>
                    {liftedKey}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Main Array Row */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
          {items.map((val, idx) => {
            const isGap = gapIdx === idx;
            const isSorted = sortedSet.has(idx) || idx <= sortedPrefixEnd;
            if (isGap) {
              return (
                <div key={idx} style={{
                  width: `${tileSize}px`, height: `${tileSize}px`, borderRadius: '2px',
                  border: '1.5px dashed #334155', background: 'transparent'
                }} />
              );
            }
            return (
              <div key={idx} style={{
                width: `${tileSize}px`, height: `${tileSize}px`, borderRadius: '2px',
                background: isSorted ? '#7D9B56' : '#5BA4CF',
                color: '#111827',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '17px', fontWeight: 800,
                transition: 'all 0.22s ease'
              }}>
                {val}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 2. Merge Sort Visual (Video VeOSaDTWg8Q: Teal Frame + Black Stage + Stacked Rows + Cyan Slash + Sage Green Final)
function MergeSortVisual({ step }) {
  const meta = step.visualMeta || {};
  const rows = meta.rows || [{ groups: [step.state || []], slash: false, sorted: false }];
  const tileSize = rows.length > 5 ? 22 : 26;

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#0F766E', borderRadius: '14px', padding: '10px 14px', boxSizing: 'border-box', gap: '6px'
    }}>
      <div style={{
        background: '#BAE6FD', color: '#1E3A8A', padding: '2px 12px',
        fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 800
      }}>
        Merge Sort
      </div>
      <div style={{
        width: '100%', flex: 1, background: '#000000', borderRadius: '6px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '5px', padding: '8px'
      }}>
        {rows.map((row, rIdx) => (
          <div key={rIdx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: row.groups.length > 4 ? '7px' : '14px' }}>
            {row.groups.map((grp, gIdx) => (
              <React.Fragment key={gIdx}>
                {gIdx > 0 && row.slash && (
                  <span style={{ color: '#67E8F9', fontWeight: 900, fontSize: '15px', textShadow: '0 0 10px #22D3EE', margin: '0 -3px' }}>⚡</span>
                )}
                <div style={{ display: 'flex', gap: '2px' }}>
                  {grp.map((val, vIdx) => (
                    <div key={vIdx} style={{
                      width: `${tileSize}px`, height: `${tileSize}px`, borderRadius: '2px',
                      background: row.sorted ? '#84A955' : '#5BA4CF',
                      color: '#111827',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 800
                    }}>
                      {val}
                    </div>
                  ))}
                </div>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// 3. Quick Sort Visual (Video t40PfJDPWkk: Teal Frame + Black Stage + Lifted Tan Pivot + Sage Green Sorted)
function QuickSortVisual({ step }) {
  const items = step.state || [];
  const meta = step.visualMeta || {};
  const pivotIdx = meta.pivotIdx ?? null;
  const movingIdx = meta.movingIdx ?? null;
  const sortedSet = new Set(step.highlights?.sorted || []);
  const tileSize = items.length > 8 ? 36 : 42;

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#0F766E', borderRadius: '14px', padding: '10px 14px', boxSizing: 'border-box', gap: '8px'
    }}>
      <div style={{
        background: '#BAE6FD', color: '#1E3A8A', padding: '2px 12px',
        fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 800
      }}>
        Quick Sort
      </div>
      <div style={{
        width: '100%', flex: 1, background: '#000000', borderRadius: '6px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '10px'
      }}>
        {/* Lifted Pivot Track */}
        <div style={{ display: 'flex', gap: '8px', height: `${tileSize + 18}px`, alignItems: 'flex-end', justifyContent: 'center' }}>
          {items.map((val, idx) => (
            <div key={idx} style={{ width: `${tileSize}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
              {pivotIdx === idx && (
                <>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#F8FAFC', fontWeight: 700 }}>pivot</span>
                  <div style={{
                    width: `${tileSize}px`, height: `${tileSize}px`, borderRadius: '2px',
                    background: '#D4A55B', color: '#111827',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '16px', fontWeight: 800
                  }}>
                    {val}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Main Row */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
          {items.map((val, idx) => {
            if (pivotIdx === idx) {
              return <div key={idx} style={{ width: `${tileSize}px`, height: `${tileSize}px`, border: '1.5px dashed #334155', borderRadius: '2px' }} />;
            }
            const isSorted = sortedSet.has(idx);
            const isMoving = movingIdx === idx;
            return (
              <div key={idx} style={{
                width: `${tileSize}px`, height: `${tileSize}px`, borderRadius: '2px',
                background: isSorted ? '#84A955' : '#5BA4CF',
                color: '#111827',
                transform: isMoving ? 'translateY(14px)' : 'translateY(0)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '16px', fontWeight: 800,
                transition: 'transform 0.24s ease, background 0.22s ease'
              }}>
                {val}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 4. Heap Sort Visual (Video OVHSXvpseeM: Pure Black + Amber/Red Array + Red Extracted Circles + White/Red Banner + Green Tree)
function HeapSortVisual({ step }) {
  const items = step.state || [];
  const meta = step.visualMeta || {};
  const heapSize = meta.heapSize ?? items.length;
  const subtreeSet = new Set(meta.subtreeIndices || []);
  const largestIdx = meta.largestIdx ?? null;
  const swappingSet = new Set(step.highlights?.swapping || []);
  const sortedSet = new Set(step.highlights?.sorted || []);
  const phaseBanner = meta.phaseBanner;
  const actionBanner = meta.actionBanner;

  const treeNodes = items.slice(0, Math.min(heapSize, 7));
  const coords = [
    { x: 160, y: 18 },
    { x: 92, y: 56 }, { x: 228, y: 56 },
    { x: 58, y: 94 }, { x: 126, y: 94 }, { x: 194, y: 94 }, { x: 262, y: 94 }
  ];

  // Bounding box around active subtree
  const subCoords = [...subtreeSet].filter(i => i < coords.length).map(i => coords[i]);
  const box = subCoords.length > 0 ? {
    x: Math.min(...subCoords.map(c => c.x)) - 20,
    y: Math.min(...subCoords.map(c => c.y)) - 18,
    w: Math.max(...subCoords.map(c => c.x)) - Math.min(...subCoords.map(c => c.x)) + 40,
    h: Math.max(...subCoords.map(c => c.y)) - Math.min(...subCoords.map(c => c.y)) + 36
  } : null;

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'space-between', paddingTop: '6px', paddingBottom: '4px', gap: '4px'
    }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#E5E7EB', fontWeight: 700 }}>
        Heap Sort
      </div>

      {/* Top Array Squares + Extracted Red Circles Directly Underneath */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
        {items.map((val, idx) => {
          const isSorted = sortedSet.has(idx) || idx >= heapSize;
          const isSwap = swappingSet.has(idx);
          return (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <div style={{
                width: '30px', height: '30px', borderRadius: '5px',
                background: (isSorted || isSwap) ? '#EF4444' : '#F59E0B',
                color: '#000000',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '12.5px', fontWeight: 800
              }}>
                {val}
              </div>
              {isSorted && (
                <div style={{
                  width: '22px', height: '22px', borderRadius: '50%',
                  background: '#EF4444', color: '#000000',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', fontWeight: 800
                }}>
                  {val}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Phase / Action Banner */}
      {(phaseBanner || actionBanner) && (
        <div style={{
          background: actionBanner ? '#EF4444' : '#FFFFFF',
          color: actionBanner ? '#FFFFFF' : '#000000',
          borderRadius: actionBanner ? '3px' : '999px',
          padding: '2px 12px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10.5px',
          fontWeight: 800
        }}>
          {actionBanner || phaseBanner}
        </div>
      )}

      {/* Lower Binary Heap Tree */}
      <svg width="320" height="114" viewBox="0 0 320 114" style={{ overflow: 'visible' }}>
        {box && (
          <rect
            x={box.x} y={box.y} width={box.w} height={box.h} rx="10"
            fill="none" stroke="#FFFFFF" strokeWidth="1.5"
            style={{ filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.65))' }}
          />
        )}
        {treeNodes.map((_, idx) => {
          if (idx === 0) return null;
          const p = Math.floor((idx - 1) / 2);
          return (
            <line
              key={`e-${idx}`}
              x1={coords[p].x} y1={coords[p].y}
              x2={coords[idx].x} y2={coords[idx].y}
              stroke="#9CA3AF" strokeWidth="1.5"
            />
          );
        })}
        {treeNodes.map((val, idx) => {
          const isLargest = largestIdx === idx;
          return (
            <g key={`n-${idx}`}>
              <circle cx={coords[idx].x} cy={coords[idx].y} r="13" fill="#22C55E" />
              <text x={coords[idx].x} y={coords[idx].y + 4} textAnchor="middle" fill="#000000" fontSize="11" fontWeight="800" fontFamily="'JetBrains Mono', monospace">
                {val}
              </text>
              {isLargest && (
                <g transform={`translate(${coords[idx].x + 15}, ${coords[idx].y - 7})`}>
                  <rect x="0" y="0" width="44" height="14" rx="3" fill="#EF4444" />
                  <text x="22" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="'JetBrains Mono', monospace">Largest</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// 5. Counting Sort Visual (Video L23mvYmkGqo: Pure Black + Centered Title + Blue Input / Green Output + Warm Beige Pigeonhole Buckets)
function CountingSortVisual({ step }) {
  const meta = step.visualMeta || {};
  const remainingInput = meta.remainingInput || step.state || [];
  const bucketKeys = meta.bucketKeys || [];
  const buckets = meta.buckets || {};
  const scanKey = meta.scanBucketKey ?? null;
  const output = meta.output || [];
  const phase = meta.phase || 'setup';

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'space-between', paddingTop: '6px', paddingBottom: '6px'
    }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#E5E7EB', fontWeight: 700 }}>
        Counting Sort
      </div>

      {/* Upper Row: Output (green) or Remaining Input (blue) */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', minHeight: '34px', alignItems: 'center' }}>
        {(phase === 'gather' || phase === 'done') ? (
          output.map((val, idx) => (
            <div key={idx} style={{
              width: '34px', height: '34px', borderRadius: '2px', background: '#84A955', color: '#111827',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', fontWeight: 800
            }}>
              {val}
            </div>
          ))
        ) : (
          remainingInput.map((val, idx) => (
            <div key={idx} style={{
              width: '34px', height: '34px', borderRadius: '2px',
              background: val === null ? 'transparent' : '#5BA4CF',
              border: val === null ? '1px dashed #334155' : 'none',
              color: '#111827',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', fontWeight: 800
            }}>
              {val !== null ? val : ''}
            </div>
          ))
        )}
      </div>

      {/* Bottom Pigeonhole Buckets */}
      <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-end', justifyContent: 'center' }}>
        {bucketKeys.map(bk => {
          const stack = buckets[bk] || [];
          const isScanning = scanKey === bk;
          return (
            <div key={bk} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <div style={{ height: '14px', color: '#C084FC', fontSize: '13px', fontWeight: 900 }}>
                {isScanning ? '↓' : ''}
              </div>
              <div style={{
                position: 'relative', width: '34px', height: '34px', borderRadius: '2px',
                background: '#D6C7A9', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {stack.map((v, sIdx) => (
                  <div key={sIdx} style={{
                    position: 'absolute', top: `${-sIdx * 5}px`, left: 0,
                    width: '34px', height: '34px', borderRadius: '2px',
                    background: '#5BA4CF', border: '1px solid #0F172A', color: '#111827',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', fontWeight: 800
                  }}>
                    {v}
                  </div>
                ))}
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#E2E8F0', fontWeight: 700 }}>{bk}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 6. Radix Sort Visual (Video ZHjCj0Oz6hk: Manim-style Single Right-Aligned Vertical Digit-Tile Column)
function RadixSortVisual({ step }) {
  const items = step.state || [];
  const meta = step.visualMeta || {};
  const activeCol = meta.activeColFromRight ?? -1;
  const sortedCols = meta.sortedColsFromRight ?? 0;
  const maxDigits = meta.maxDigits ?? Math.max(...items.map(v => String(v).length), 1);
  const done = meta.done ?? false;
  const tileSize = items.length > 7 ? 20 : 23;

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', paddingTop: '4px', gap: '6px'
    }}>
      <div style={{ fontFamily: 'Georgia, serif', fontSize: '14px', color: '#22C55E', fontWeight: 700 }}>
        Radix Sort
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5px', alignItems: 'flex-end' }}>
        {items.map((num, rowIdx) => {
          const str = String(num);
          const padCount = maxDigits - str.length;
          return (
            <div key={rowIdx} style={{ display: 'flex', gap: '2px', justifyContent: 'flex-end', alignItems: 'center' }}>
              {Array.from({ length: padCount }).map((_, pIdx) => {
                const colFromRight = maxDigits - 1 - pIdx;
                const isYellowZero = activeCol === colFromRight;
                return (
                  <div key={`p-${pIdx}`} style={{
                    width: `${tileSize}px`, height: `${tileSize}px`,
                    border: isYellowZero ? '1.5px solid #FACC15' : '1.5px solid transparent',
                    background: 'transparent'
                  }} />
                );
              })}
              {str.split('').map((ch, dIdx) => {
                const colFromRight = str.length - 1 - dIdx;
                const isRed = activeCol === colFromRight;
                const isTeal = done || colFromRight < sortedCols;
                const bg = isRed ? '#EF4444' : isTeal ? '#2F8F7B' : '#4AA3C8';
                return (
                  <div key={`d-${dIdx}`} style={{
                    width: `${tileSize}px`, height: `${tileSize}px`, background: bg, border: '1.5px solid #FFFFFF',
                    color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Georgia, serif', fontSize: '12px', fontWeight: 700
                  }}>
                    {ch}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {done && (
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '12px', color: '#FFFFFF', fontWeight: 700 }}>
          O(k · n)
        </div>
      )}
    </div>
  );
}

// 7. Bucket Sort Visual (Video Ze2l9OS7r78: Pure Black + Centered Title + Blue Line + Open-Top Trapezoid Range Buckets)
function BucketSortVisual({ step }) {
  const meta = step.visualMeta || {};
  const remainingInput = meta.remainingInput || step.state || [];
  const buckets = meta.buckets || [[], [], [], []];
  const bucketRanges = meta.bucketRanges || ['0-24', '25-49', '50-74', '75-99'];
  const sortedFlags = meta.sortedBucketFlags || [false, false, false, false];
  const output = meta.output || [];
  const phase = meta.phase || 'setup';

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'space-between', paddingTop: '6px', paddingBottom: '4px'
    }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#9CA3AF', fontWeight: 700 }}>
        Bucket Sort
      </div>

      {/* Top Array under thin light-blue line */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
        <div style={{ width: '250px', height: '1.5px', background: '#7DD3FC' }} />
        <div style={{ display: 'flex', gap: '5px', justifyContent: 'center', minHeight: '28px' }}>
          {phase === 'done' ? (
            output.map((val, idx) => (
              <div key={idx} style={{
                width: '28px', height: '28px', borderRadius: '2px', background: '#84A955', color: '#111827',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 800
              }}>
                {val}
              </div>
            ))
          ) : (
            remainingInput.map((val, idx) => (
              <div key={idx} style={{
                width: '28px', height: '28px', borderRadius: '2px',
                background: val === null ? 'transparent' : '#5BA4CF',
                border: val === null ? '1px dashed #334155' : 'none',
                color: '#111827',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 800
              }}>
                {val !== null ? val : ''}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bottom Open-Top Trapezoid Buckets */}
      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', justifyContent: 'center' }}>
        {buckets.map((bk, bIdx) => (
          <div key={bIdx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <div style={{ position: 'relative', width: '74px', height: '76px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: '6px' }}>
              <svg width="74" height="76" viewBox="0 0 74 76" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                <polygon
                  points="2,2 72,2 62,74 12,74"
                  fill="rgba(255,255,255,0.05)"
                  stroke="none"
                />
                <polyline
                  points="2,2 12,74 62,74 72,2"
                  fill="none"
                  stroke="#7DD3FC"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', zIndex: 2, alignItems: 'center' }}>
                {bk.map((val, vIdx) => (
                  <div key={vIdx} style={{
                    width: '24px', height: '20px', borderRadius: '2px',
                    background: sortedFlags[bIdx] ? '#84A955' : '#5BA4CF',
                    color: '#111827',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', fontWeight: 800
                  }}>
                    {val}
                  </div>
                ))}
              </div>
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#9CA3AF', fontWeight: 700 }}>
              {bucketRanges[bIdx]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SortingVisualizer({ step, algorithmId = 'bubble-sort', accent }) {
  const mode = step.visualMeta?.mode;
  if (mode === 'insertion' || algorithmId === 'insertion-sort') return <InsertionSortVisual step={step} />;
  if (mode === 'merge' || algorithmId === 'merge-sort') return <MergeSortVisual step={step} />;
  if (mode === 'quick' || algorithmId === 'quick-sort') return <QuickSortVisual step={step} />;
  if (mode === 'heap' || algorithmId === 'heap-sort' || algorithmId === 'heap-sort-algo') return <HeapSortVisual step={step} />;
  if (mode === 'counting' || algorithmId === 'count-sort') return <CountingSortVisual step={step} />;
  if (mode === 'radix' || algorithmId === 'radix-sort') return <RadixSortVisual step={step} />;
  if (mode === 'bucket' || algorithmId === 'bucket-sort') return <BucketSortVisual step={step} />;
  const items = step.state || [];
  const total = items.length;
  const pointers = step.pointers || {};
  const highlights = step.highlights || {};

  const comparingList = highlights.comparing || [];
  const swappingList = highlights.swapping || [];
  const sortedList = highlights.sorted || [];
  const activeList = highlights.active || [];

  const isAllSorted = total > 0 && (sortedList.length === total || step.metrics?.sortedPercent === 100);
  const isInitial = step.metrics?.comparisons === 0 && step.metrics?.swaps === 0 && comparingList.length === 0 && swappingList.length === 0 && !isAllSorted;

  // Determine comparison expression & TRUE/FALSE badge for the lower overlay
  let cmpText = null;
  let cmpResult = null; // true | false | null
  if (swappingList.length >= 2) {
    const [aIdx, bIdx] = swappingList;
    if (items[aIdx] !== undefined && items[bIdx] !== undefined) {
      // After swap in state, aIdx < bIdx now holds smaller, larger; show the condition that triggered swap
      const leftVal = Math.max(items[aIdx], items[bIdx]);
      const rightVal = Math.min(items[aIdx], items[bIdx]);
      cmpText = `${leftVal} > ${rightVal}`;
      cmpResult = true;
    }
  } else if (comparingList.length >= 2) {
    const [aIdx, bIdx] = comparingList;
    if (items[aIdx] !== undefined && items[bIdx] !== undefined) {
      const aVal = items[aIdx];
      const bVal = items[bIdx];
      const sub = (step.subDescription || '').toLowerCase();
      const isTrue = sub.includes('swap required') || sub.includes('found smaller') || sub.includes('expand smaller') || sub.includes('true');
      if (algorithmId.includes('selection') || algorithmId.includes('insertion')) {
        cmpText = `${aVal} < ${bVal}`;
        cmpResult = aVal < bVal;
      } else if (algorithmId.includes('quick')) {
        cmpText = `${aVal} ≤ ${bVal}`;
        cmpResult = aVal <= bVal;
      } else {
        cmpText = `${aVal} > ${bVal}`;
        cmpResult = isTrue || aVal > bVal;
      }
    }
  }

  const algoTitle = algorithmId.replace(/-/g, ' ').toUpperCase();
  const circleSize = total > 10 ? 34 : total > 7 ? 44 : total > 5 ? 52 : 60;
  const fontSize = total > 10 ? '13px' : total > 7 ? '16px' : '20px';

  const confettiPieces = [
    { left: '12%', top: '18%', color: '#F59E0B', rot: '22deg' },
    { left: '22%', top: '12%', color: '#3B82F6', rot: '-18deg' },
    { left: '34%', top: '20%', color: '#10B981', rot: '40deg' },
    { left: '48%', top: '10%', color: '#EC4899', rot: '-30deg' },
    { left: '62%', top: '16%', color: '#A855F7', rot: '15deg' },
    { left: '74%', top: '12%', color: '#F97316', rot: '-25deg' },
    { left: '86%', top: '20%', color: '#22C55E', rot: '35deg' },
    { left: '18%', top: '76%', color: '#60A5FA', rot: '12deg' },
    { left: '82%', top: '74%', color: '#FACC15', rot: '-15deg' }
  ];

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: '34px',
      paddingBottom: '2px',
      boxSizing: 'border-box'
    }}>
      {/* Confetti on Completion */}
      {isAllSorted && confettiPieces.map((c, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: c.left,
            top: c.top,
            width: '10px',
            height: '6px',
            borderRadius: '2px',
            background: c.color,
            transform: `rotate(${c.rot})`,
            opacity: 0.9,
            pointerEvents: 'none'
          }}
        />
      ))}

      {/* Horizontal Row of Circular Nodes */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: total > 7 ? '8px' : '12px',
        flexWrap: 'nowrap',
        width: '100%',
        padding: '10px 4px 2px 4px',
        zIndex: 10
      }}>
        {items.map((val, idx) => {
          const isComparing = comparingList.includes(idx);
          const isSwapping = swappingList.includes(idx);
          const isSorted = sortedList.includes(idx);
          const isActive = activeList.includes(idx);
          const isHighlightedPair = isComparing || isSwapping;

          let circleBorder = '2px solid #26304A';
          let circleBg = '#151B2B';
          let circleShadow = '0 8px 20px rgba(0, 0, 0, 0.45)';
          let numColor = '#F8FAFC';

          if (isHighlightedPair) {
            circleBorder = '2.5px solid #F43F5E';
            circleBg = '#1B1626';
            circleShadow = '0 0 0 4px rgba(244, 63, 94, 0.25), 0 0 22px rgba(244, 63, 94, 0.5)';
          } else if (isSorted) {
            circleBorder = '2.5px solid #34D399';
            circleBg = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
            circleShadow = '0 0 0 4px rgba(16, 185, 129, 0.25), 0 6px 20px rgba(16, 185, 129, 0.38)';
            numColor = '#FFFFFF';
          } else if (isActive) {
            circleBorder = '2px solid #60A5FA';
            circleBg = '#152038';
            circleShadow = '0 0 0 3px rgba(96, 165, 250, 0.2), 0 8px 18px rgba(0, 0, 0, 0.4)';
          }

          const tags = [];
          if (pointers.j === idx) tags.push({ label: 'j', color: '#FACC15' });
          if (pointers['j+1'] === idx) tags.push({ label: 'j+1', color: '#F43F5E' });
          if (pointers.minIdx === idx) tags.push({ label: 'min', color: '#38BDF8' });
          if (pointers.pivot === idx || pointers.pivotFinal === idx) tags.push({ label: 'pivot', color: '#C084FC' });

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                position: 'relative',
                transform: isSwapping ? 'translateY(-10px) scale(1.07)' : isComparing ? 'scale(1.04)' : 'scale(1)',
                transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              {/* Pointer Pill Above Circle */}
              {tags.length > 0 && (
                <div style={{
                  position: 'absolute',
                  bottom: '100%',
                  marginBottom: '6px',
                  display: 'flex',
                  gap: '4px',
                  pointerEvents: 'none'
                }}>
                  {tags.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        background: '#0F172A',
                        border: `1px solid ${t.color}`,
                        color: t.color,
                        borderRadius: '6px',
                        padding: '1px 6px',
                        fontSize: '9.5px',
                        fontWeight: 800,
                        fontFamily: "'JetBrains Mono', monospace",
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {t.label}
                    </span>
                  ))}
                </div>
              )}

              {/* Circular Value Node */}
              <div
                style={{
                  width: `${circleSize}px`,
                  height: `${circleSize}px`,
                  borderRadius: '50%',
                  background: circleBg,
                  border: circleBorder,
                  boxShadow: circleShadow,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Bricolage Grotesque', 'DM Sans', sans-serif",
                  fontSize,
                  fontWeight: 800,
                  color: numColor,
                  userSelect: 'none',
                  transition: 'all 0.22s ease'
                }}
              >
                {val}
              </div>

              {/* Index Badge Below Circle */}
              <div
                style={{
                  minWidth: '24px',
                  height: '20px',
                  padding: '0 7px',
                  borderRadius: '6px',
                  background: isHighlightedPair ? '#1E293B' : isSorted ? '#064E3B' : '#111624',
                  border: `1px solid ${isHighlightedPair ? '#475569' : isSorted ? '#10B981' : '#1E293B'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10.5px',
                  fontWeight: 700,
                  color: isHighlightedPair ? '#E2E8F0' : isSorted ? '#6EE7B7' : '#64748B',
                  userSelect: 'none'
                }}
              >
                {idx}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lower Dynamic Overlay: Intro Title / Comparison Pill / Completion */}
      <div style={{
        marginTop: '6px',
        minHeight: '36px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4px',
        zIndex: 10
      }}>
        {isAllSorted ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: '#131B2E',
            border: '1px solid #10B981',
            borderRadius: '999px',
            padding: '7px 18px',
            boxShadow: '0 6px 20px rgba(16, 185, 129, 0.2)'
          }}>
            <span style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: '13px',
              fontWeight: 800,
              color: '#F8FAFC',
              letterSpacing: '0.6px'
            }}>
              {algoTitle}
            </span>
            <span style={{
              background: '#10B981',
              color: '#052E16',
              borderRadius: '999px',
              padding: '2px 10px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              fontWeight: 800
            }}>
              SORTED ✓
            </span>
          </div>
        ) : cmpText ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div style={{
              background: '#151B2B',
              border: '1px solid #2A334D',
              borderRadius: '999px',
              padding: '6px 16px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '14px',
              fontWeight: 800,
              color: '#F8FAFC',
              boxShadow: '0 4px 12px rgba(0,0,0,0.35)'
            }}>
              {cmpText}
            </div>
            <div style={{
              background: cmpResult ? '#16A34A' : '#334155',
              border: `1px solid ${cmpResult ? '#22C55E' : '#475569'}`,
              borderRadius: '999px',
              padding: '6px 16px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              fontWeight: 800,
              color: '#FFFFFF',
              boxShadow: cmpResult ? '0 4px 16px rgba(22, 163, 74, 0.35)' : '0 4px 12px rgba(0,0,0,0.25)'
            }}>
              {cmpResult ? 'TRUE ✓' : 'FALSE ×'}
            </div>
          </div>
        ) : isInitial ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: '18px',
              fontWeight: 800,
              color: '#F8FAFC',
              letterSpacing: '0.8px'
            }}>
              {algoTitle}
            </div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '12px',
              color: '#94A3B8',
              marginTop: '2px'
            }}>
              Watch the code work.
            </div>
          </div>
        ) : (
          <div style={{
            background: '#151B2B',
            border: '1px solid #26304A',
            borderRadius: '999px',
            padding: '5px 14px',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '12px',
            fontWeight: 600,
            color: '#CBD5E1'
          }}>
            {step.description}
          </div>
        )}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 7. HASH TABLE VISUALIZER (Buckets & Direct Addressing)
// -------------------------------------------------------------
function BacktrackingVisualizer({ step, algorithmId }) {
  const items = step.state || [];
  const highlights = step.highlights || {};
  const pointers = step.pointers || {};
  const vars = step.variables || {};

  if (algorithmId === 'n-queens') {
    const n = 4;
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '24px', gap: '8px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 40px)`, border: '2px solid #1B1630', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 8px 20px rgba(27,22,48,0.12)' }}>
          {Array.from({ length: n }).map((_, r) =>
            Array.from({ length: n }).map((__, c) => {
              const isDark = (r + c) % 2 === 1;
              const hasQueen = items[r] === c + 1;
              const isActiveRow = pointers.row === r;
              return (
                <div key={`${r}-${c}`} style={{
                  width: '40px', height: '40px',
                  background: hasQueen ? '#5B3FD6' : isDark ? '#D8D2E2' : '#FFFFFF',
                  border: isActiveRow && hasQueen ? '2px solid #FACC15' : 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '20px', color: hasQueen ? '#FFFFFF' : '#1B1630',
                  transition: 'all 0.2s ease'
                }}>
                  {hasQueen ? '♛' : ''}
                </div>
              );
            })
          )}
        </div>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#5C566E', fontWeight: 700 }}>
          4-Queens Board · Placed: {vars.placed ?? items.filter(v => v > 0).length}/4
        </span>
      </div>
    );
  }

  if (algorithmId === 'sudoku-solver') {
    const activeCell = pointers.cell ?? -1;
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '24px', gap: '8px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 48px)', border: '2.5px solid #1B1630', borderRadius: '8px', overflow: 'hidden', background: '#FFFFFF' }}>
          {items.slice(0, 9).map((val, idx) => {
            const isFilled = val > 0;
            const isActive = activeCell === idx;
            return (
              <div key={idx} style={{
                width: '48px', height: '48px',
                border: '1px solid #C9C3D6',
                background: isActive ? '#5B3FD6' : isFilled ? '#EFEAF8' : '#FFFFFF',
                color: isActive ? '#FFFFFF' : isFilled ? '#1B1630' : '#8A829F',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '17px', fontWeight: 900
              }}>
                {isFilled ? val : '·'}
              </div>
            );
          })}
        </div>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#5C566E', fontWeight: 700 }}>
          Sudoku 3×3 Subgrid · Backtracking Digits 1–9
        </span>
      </div>
    );
  }

  // subset-generation & permutations
  const isPerm = algorithmId === 'permutations';
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '24px', gap: '12px' }}>
      <div style={{ background: '#EFEAF8', border: '1px solid #E2DDE8', borderRadius: '999px', padding: '4px 14px', fontFamily: "'JetBrains Mono', monospace", fontSize: '10.5px', color: '#5B3FD6', fontWeight: 800 }}>
        {isPerm ? `PERMUTATIONS · COUNT: ${vars.count ?? vars.totalPermutations ?? 0}` : `SUBSET: ${vars.subset ?? '[]'} · FOUND: ${vars.subsetsCount ?? vars.totalSubsets ?? 0}`}
      </div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', justifyContent: 'center' }}>
        {items.map((val, idx) => {
          const isSwap = (highlights.swapping || []).includes(idx);
          const isSorted = (highlights.sorted || []).includes(idx);
          const isAct = (highlights.active || []).includes(idx);
          return (
            <div key={idx} style={{
              width: '52px', height: '52px', borderRadius: '14px',
              background: isSwap ? '#9A3324' : isSorted ? '#22A06B' : isAct ? '#5B3FD6' : '#FFFFFF',
              border: `2px solid ${isSwap ? '#7C261A' : isSorted ? '#187E53' : isAct ? '#462BB8' : '#C9C3D6'}`,
              color: (isSwap || isSorted || isAct) ? '#FFFFFF' : '#1B1630',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'JetBrains Mono', monospace", fontSize: '18px', fontWeight: 900,
              boxShadow: '0 4px 12px rgba(27,22,48,0.08)'
            }}>
              {val}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HashTableVisualizer({ step, algorithmId = 'hash-table', accent }) {
  const items = step.state || [];
  const pointers = step.pointers || {};
  const activeBucket = pointers.hashedBucket ?? (step.highlights?.active?.[0] ?? -1);
  const isTwoSum = algorithmId === 'two-sum-hash';
  const isOpenAddr = algorithmId === 'open-addressing';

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
        background: '#EFEAF8',
        border: '1px solid #E2DDE8',
        padding: '4px 14px',
        borderRadius: '999px'
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#4A4460' }}>
          {isTwoSum ? (
            <>TWO SUM TARGET: <strong style={{ color: '#5B3FD6' }}>{pointers.target ?? step.variables?.target ?? '—'}</strong> · complement = target - num</>
          ) : isOpenAddr ? (
            <>LINEAR PROBING: <strong style={{ color: '#5B3FD6' }}>(idx + 1) % 8</strong></>
          ) : (
            <>HASH FUNCTION: <strong style={{ color: '#5B3FD6' }}>h(key) = key % 8</strong></>
          )}
        </span>
        {activeBucket !== -1 && (
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#22A06B', fontWeight: 700 }}>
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
                color: isActive ? '#5B3FD6' : '#8A829F',
                fontWeight: 800
              }}>
                [{idx}]
              </span>

              {/* Bucket Slot Container */}
              <div style={{
                width: '48px',
                height: '70px',
                borderRadius: '12px',
                border: `2px solid ${isActive ? '#5B3FD6' : hasVal ? '#1B1630' : '#E2DDE8'}`,
                background: isActive ? '#EFEAF8' : '#FFFFFF',
                boxShadow: isActive ? '0 4px 14px rgba(91, 63, 214, 0.2)' : '0 2px 6px rgba(27, 22, 48, 0.04)',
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
                      background: '#1B1630',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '11px',
                      fontWeight: 900
                    }}>
                      {val}
                    </div>
                    <span style={{
                      fontSize: '7.5px',
                      fontFamily: "'JetBrains Mono', monospace",
                      color: '#5C566E',
                      fontWeight: 700
                    }}>
                      SLOT
                    </span>
                  </>
                ) : (
                  <span style={{
                    fontSize: '8px',
                    fontFamily: "'JetBrains Mono', monospace",
                    color: '#8A829F'
                  }}>
                    EMPTY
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
// 8. DYNAMIC PROGRAMMING VISUALIZER (DP Table)
// -------------------------------------------------------------
function DPTableVisualizer({ step, algorithmId, accent }) {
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
      {/* Recurrence Banner */}
      <div style={{
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        background: '#EFEAF8',
        border: '1px solid #E2DDE8',
        padding: '4px 14px',
        borderRadius: '999px'
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#4A4460' }}>
          {algorithmId === 'dp-knapsack' ? (
            <>0/1 Knapsack: <strong style={{ color: '#5B3FD6' }}>dp[w] = max(val + dp[w-wt], dp[w])</strong></>
          ) : algorithmId === 'longest-common-subsequence' ? (
            <>LCS(&quot;ABCBDAB&quot;, &quot;BDCABA&quot;): <strong style={{ color: '#5B3FD6' }}>dp[i][j] = 1 + dp[i-1][j-1]</strong></>
          ) : algorithmId === 'coin-change-dp' ? (
            <>Coin Change ([1, 3, 4]): <strong style={{ color: '#5B3FD6' }}>dp[a] = min(dp[a], 1 + dp[a-c])</strong></>
          ) : (
            <>Recurrence: <strong style={{ color: '#5B3FD6' }}>dp[i] = dp[i-1] + dp[i-2]</strong></>
          )}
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
                color: isActive ? '#5B3FD6' : isDep ? '#B45309' : '#8A829F',
                fontWeight: 800
              }}>
                {isActive ? 'CURRENT' : isDep ? 'DEP' : `dp[${idx}]`}
              </span>

              {/* Memo Cell */}
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                border: `2px solid ${isActive ? '#5B3FD6' : isDep ? '#B45309' : isCalculated ? '#22A06B' : '#E2DDE8'}`,
                background: isActive ? '#5B3FD6' : isDep ? '#FFF1C4' : isCalculated ? '#E9F7F0' : '#FFFFFF',
                boxShadow: isActive ? '0 4px 14px rgba(91, 63, 214, 0.25)' : '0 1px 4px rgba(27, 22, 48, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isActive ? '#FFFFFF' : isDep ? '#92400E' : '#1B1630',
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
  accent = '#4f46e5'
}) {
  if (!step || !Array.isArray(step.state)) return null;

  const cat = (categoryId || '').toLowerCase();
  const algo = (algorithmId || '').toLowerCase();

  // Determine which specialized data structure to render
  const isLinkedList = cat === 'linked-lists' || algo.includes('linked-list');
  const isTree = cat === 'trees' || algo.startsWith('tree-') || algo.startsWith('bst-') || algo.includes('tree');
  const isHeap = cat === 'heaps' || (algo.includes('heap') && cat !== 'sorting' && algo !== 'heap-sort');
  const isRecursion = cat === 'recursion-and-backtracking' || algo.includes('queens') || algo.includes('sudoku') || algo.includes('subset') || algo.includes('permutation');
  const isGraph = cat === 'graphs' || algo.startsWith('graph-') || algo === 'dijkstra' || algo === 'topological-sort';
  const isStackOrQueue = cat === 'stack-and-queue' || algo.includes('stack') || algo.includes('queue') || algo.includes('parentheses');
  const isSearching = cat === 'searching' || algo.includes('search');
  const isHashing = cat === 'hashing' || algo.includes('hash');
  const isDP = cat === 'dynamic-programming' || algo.includes('dp') || algo.includes('knapsack') || algo.includes('subsequence') || algo.includes('coin');

  let title = 'Array';
  if (isLinkedList) title = 'Linked List';
  else if (isTree) title = 'Binary Tree';
  else if (isHeap) title = 'Heap';
  else if (isRecursion) title = 'Recursion Tree';
  else if (isGraph) title = 'Graph';
  else if (isStackOrQueue) title = 'Stack & Queue';
  else if (isSearching) title = 'Search Array';
  else if (isHashing) title = 'Hash Table';
  else if (isDP) title = 'DP Table';

  const isSorting = !isLinkedList && !isTree && !isHeap && !isRecursion && !isGraph && !isStackOrQueue && !isSearching && !isHashing && !isDP;
  const isPureBlackStage = isSorting && !['bubble-sort', 'selection-sort'].includes(algo);

  return (
    <div
      className="glass-panel"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: isPureBlackStage ? '260px' : '165px',
        flex: isPureBlackStage ? '1 1 260px' : '1 1 180px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: isPureBlackStage ? '10px 12px 10px 12px' : '12px 16px 20px 16px',
        background: isPureBlackStage
          ? '#000000'
          : isSorting
          ? 'radial-gradient(circle at 82% 78%, rgba(30, 58, 138, 0.22), transparent 55%), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px), #0B0E17'
          : '#FFFFFF',
        backgroundSize: isSorting && !isPureBlackStage ? '100% 100%, 28px 28px, 28px 28px, 100% 100%' : undefined,
        border: isSorting ? '1px solid #1E293B' : '1px solid #E2DDE8',
        borderRadius: '20px',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Top State Banner (hidden on pure-black video stages which render their own video-matched title) */}
      {!isPureBlackStage && (
      <div
        style={{
          position: 'absolute',
          top: '12px',
          left: '16px',
          right: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontSize: '13px',
          zIndex: 20
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: isSorting ? '#F43F5E' : '#5B3FD6' }} />
          <span style={{ color: isSorting ? '#F8FAFC' : '#1B1630', fontWeight: 700 }}>
            {title}
          </span>
        </div>

        {step.pointers?.i !== undefined && (
          <div style={{
            background: isSorting ? '#151B2B' : '#F6F4F1',
            border: isSorting ? '1px solid #2A334D' : '1px solid #E2DDE8',
            padding: '2px 10px',
            borderRadius: '999px',
            color: isSorting ? '#94A3B8' : '#5C566E',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10.5px'
          }}>
            Pass <strong style={{ color: isSorting ? '#60A5FA' : '#5B3FD6' }}>#{step.pointers.i + 1}</strong>
          </div>
        )}
      </div>
      )}

      {/* RENDER THE EXACT APPROPRIATE DATA STRUCTURE */}
      {isLinkedList ? (
        <LinkedListVisualizer step={step} algorithmId={algo} accent={accent} />
      ) : isTree ? (
        <TreeVisualizer step={step} accent={accent} variant="tree" />
      ) : isHeap ? (
        <TreeVisualizer step={step} accent={accent} variant="heap" />
      ) : isRecursion ? (
        <BacktrackingVisualizer step={step} algorithmId={algo} />
      ) : isGraph ? (
        <GraphVisualizer step={step} accent={accent} />
      ) : isStackOrQueue ? (
        <StackQueueVisualizer step={step} algorithmId={algo} accent={accent} />
      ) : isSearching ? (
        <SearchingVisualizer step={step} accent={accent} />
      ) : isHashing ? (
        <HashTableVisualizer step={step} algorithmId={algo} accent={accent} />
      ) : isDP ? (
        <DPTableVisualizer step={step} algorithmId={algo} accent={accent} />
      ) : (
        <SortingVisualizer step={step} algorithmId={algo} accent={accent} />
      )}
    </div>
  );
}
