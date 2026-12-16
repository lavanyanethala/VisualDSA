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
                    {isLinear ? 'CHECK' : 'MID'}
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

        let pillarBg = 'linear-gradient(180deg, #EFEAF8 0%, #E4DEEA 100%)';
        let borderColor = '#C9C3D6';
        let glowColor = 'transparent';
        let textColor = '#1B1630';
        let capBg = '#C9C3D6';

        if (isSwapping) {
          pillarBg = 'linear-gradient(180deg, #B84A39 0%, #9A3324 100%)';
          borderColor = '#7C261A';
          glowColor = 'rgba(154, 51, 36, 0.25)';
          textColor = '#FFFFFF';
          capBg = '#FBE9E6';
        } else if (isComparing) {
          pillarBg = 'linear-gradient(180deg, #D97706 0%, #B45309 100%)';
          borderColor = '#92400E';
          glowColor = 'rgba(180, 83, 9, 0.24)';
          textColor = '#FFFFFF';
          capBg = '#FFF1C4';
        } else if (isSorted) {
          pillarBg = 'linear-gradient(180deg, #28B479 0%, #22A06B 100%)';
          borderColor = '#187E53';
          glowColor = 'rgba(34, 160, 107, 0.24)';
          textColor = '#FFFFFF';
          capBg = '#E9F7F0';
        } else if (isActive) {
          pillarBg = 'linear-gradient(180deg, #6E54E0 0%, #5B3FD6 100%)';
          borderColor = '#462BB8';
          glowColor = 'rgba(91, 63, 214, 0.25)';
          textColor = '#FFFFFF';
          capBg = '#EFEAF8';
        }

        const tags = [];
        if (pointers.j === idx) tags.push({ label: 'j', color: '#B45309' });
        if (pointers['j+1'] === idx) tags.push({ label: 'j+1', color: '#9A3324' });
        if (pointers.finalized === idx) tags.push({ label: 'SORTED', color: '#22A06B' });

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
              transform: isSwapping ? 'translateY(-10px) scale(1.03)' : 'translateY(0) scale(1)',
              zIndex: isSwapping ? 30 : isComparing ? 20 : isSorted ? 15 : 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderRadius: '6px 6px 3px 3px',
              border: `1px solid ${borderColor}`,
              background: pillarBg,
              boxShadow: glowColor !== 'transparent' ? `0 4px 12px ${glowColor}` : '0 2px 6px rgba(15, 23, 42, 0.08)',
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
                      background: '#ffffff',
                      border: `1px solid ${t.color}`,
                      color: t.color,
                      boxShadow: '0 2px 6px rgba(15, 23, 42, 0.1)',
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
              color: isComparing || isSwapping ? '#5B3FD6' : '#8A829F',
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
        background: '#EFEAF8',
        border: '1px solid #E2DDE8',
        padding: '4px 14px',
        borderRadius: '999px'
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#4A4460' }}>
          HASH FUNCTION: <strong style={{ color: '#5B3FD6' }}>h(key) = key % 8</strong>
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
      {/* Recurrence Banner (Fibonacci only) */}
      {algorithmId === 'dp-fibonacci' && (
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
            Recurrence: <strong style={{ color: '#5B3FD6' }}>dp[i] = dp[i-1] + dp[i-2]</strong>
          </span>
        </div>
      )}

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
  const isHeap = cat === 'heaps' || algo.includes('heap');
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

  return (
    <div
      className="glass-panel"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '165px',
        flex: '1 1 180px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '12px 16px 20px 16px',
        background: '#FFFFFF',
        border: '1px solid #E2DDE8',
        borderRadius: '20px',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Top State Banner */}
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
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5B3FD6' }} />
          <span style={{ color: '#1B1630', fontWeight: 700 }}>
            {title}
          </span>
        </div>

        {step.pointers?.i !== undefined && (
          <div style={{
            background: '#F6F4F1',
            border: '1px solid #E2DDE8',
            padding: '2px 10px',
            borderRadius: '999px',
            color: '#5C566E',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10.5px'
          }}>
            Pass <strong style={{ color: '#5B3FD6' }}>#{step.pointers.i + 1}</strong>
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
        <DPTableVisualizer step={step} algorithmId={algo} accent={accent} />
      ) : (
        <SortingVisualizer step={step} accent={accent} />
      )}
    </div>
  );
}
