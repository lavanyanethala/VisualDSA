// =========================================================================
// VisualDSA Immersive - algorithms.js
// Catalog of Algorithms with Curated High-Resolution Visual Artwork & Editorial Quotes
// =========================================================================

export const ALGORITHM_CATALOG = {
  // 1. SORTING ALGORITHMS
  'sorting': [
    {
      id: 'bubble-sort',
      name: 'Bubble Sort',
      category: 'sorting',
      tagline: 'Pairwise Sinking & Bubbling',
      heroQuote: 'In the crucible of adjacent exchanges, disorder yields to deterministic alignment as heaviest values sink into their permanent repose.',
      imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
      summary: 'Iteratively compares adjacent elements and swaps them if out of order. With each pass, the largest remaining element bubbles up to its permanent slot.',
      difficulty: 'Foundational',
      bestTime: 'O(N)',
      avgTime: 'O(N²)',
      worstTime: 'O(N²)',
      space: 'O(1)',
      stable: true,
      inPlace: true,
      implemented: true
    },
    {
      id: 'selection-sort',
      name: 'Selection Sort',
      category: 'sorting',
      tagline: 'Iterative Extremum Selection',
      heroQuote: 'By methodically isolating the true minimum from the unknown horizon, each slot is filled with irreversible certainty.',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
      summary: 'Divides the array into sorted and unsorted regions; continuously locates the minimum item in the unsorted suffix and swaps it to the front.',
      difficulty: 'Foundational',
      bestTime: 'O(N²)',
      avgTime: 'O(N²)',
      worstTime: 'O(N²)',
      space: 'O(1)',
      stable: false,
      inPlace: true,
      implemented: false
    },
    {
      id: 'insertion-sort',
      name: 'Insertion Sort',
      category: 'sorting',
      tagline: 'Adaptive Sorted Prefix Expansion',
      heroQuote: 'Like cards slotted into a player\'s hand, every newcomer navigates backward until finding its rightful, harmonious equilibrium.',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
      summary: 'Builds a sorted array one element at a time by sliding each key backwards into its correct relative position among previously sorted items.',
      difficulty: 'Foundational',
      bestTime: 'O(N)',
      avgTime: 'O(N²)',
      worstTime: 'O(N²)',
      space: 'O(1)',
      stable: true,
      inPlace: true,
      implemented: false
    },
    {
      id: 'merge-sort',
      name: 'Merge Sort',
      category: 'sorting',
      tagline: 'Guaranteed Divide & Conquer Merge',
      heroQuote: 'Shatter complexity into elementary singletons, then weave them together through linear-time harmonic reconciliation.',
      imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1000&q=80',
      summary: 'Recursively divides the array into single-element halves, then merges sorted sub-arrays in linear time using an auxiliary buffer.',
      difficulty: 'Intermediate',
      bestTime: 'O(N log N)',
      avgTime: 'O(N log N)',
      worstTime: 'O(N log N)',
      space: 'O(N)',
      stable: true,
      inPlace: false,
      implemented: false
    },
    {
      id: 'quick-sort',
      name: 'Quick Sort',
      category: 'sorting',
      tagline: 'Lomuto Partitioning Pivot',
      heroQuote: 'A solitary pivot cleaves the world into lesser and greater dominions, resolving chaos through recursive geometric authority.',
      imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
      summary: 'Selects a pivot element and partitions the array into values smaller and greater than the pivot, recursively conquering both partitions.',
      difficulty: 'Intermediate',
      bestTime: 'O(N log N)',
      avgTime: 'O(N log N)',
      worstTime: 'O(N²)',
      space: 'O(log N)',
      stable: false,
      inPlace: true,
      implemented: false
    },
    {
      id: 'heap-sort',
      name: 'Heap Sort',
      category: 'sorting',
      tagline: 'Complete Binary Heap Extraction',
      heroQuote: 'Crystalline heap invariants channel the apex maximum to the surface, continuously extracting peaks to sculpt a monotonically ascending continuum.',
      imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
      summary: 'Constructs an in-place max-heap, then successively swaps the root maximum with the final unsorted index, heapifying downward.',
      difficulty: 'Intermediate',
      bestTime: 'O(N log N)',
      avgTime: 'O(N log N)',
      worstTime: 'O(N log N)',
      space: 'O(1)',
      stable: false,
      inPlace: true,
      implemented: false
    },
    {
      id: 'count-sort',
      name: 'Counting Sort',
      category: 'sorting',
      tagline: 'Non-Comparison Key Frequency Accumulation',
      heroQuote: 'Transcending pairwise comparison through numerical tallying, mapping discrete integer occurrences directly to their destiny.',
      imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80',
      summary: 'Determines the frequency of each distinct integer key, computes cumulative prefix sums, and maps each element directly to its output index.',
      difficulty: 'Specialized',
      bestTime: 'O(N + K)',
      avgTime: 'O(N + K)',
      worstTime: 'O(N + K)',
      space: 'O(N + K)',
      stable: true,
      inPlace: false,
      implemented: false
    },
    {
      id: 'radix-sort',
      name: 'Radix Sort',
      category: 'sorting',
      tagline: 'Least Significant Digit Bucket Passes',
      heroQuote: 'Deconstructing magnitudes into elementary positional digits, sorting slice by spectral slice from units to cosmic scales.',
      imageUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1000&q=80',
      summary: 'Sorts keys digit by digit from least significant to most significant using stable counting sort passes as a subroutine.',
      difficulty: 'Specialized',
      bestTime: 'O(N · K)',
      avgTime: 'O(N · K)',
      worstTime: 'O(N · K)',
      space: 'O(N + K)',
      stable: true,
      inPlace: false,
      implemented: false
    },
    {
      id: 'bucket-sort',
      name: 'Bucket Sort',
      category: 'sorting',
      tagline: 'Uniform Distribution Partitioning',
      heroQuote: 'Distributing continuous probabilistic streams into calibrated geometric chambers for localized, parallel ordering.',
      imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80',
      summary: 'Partitions elements into a finite number of buckets, individually sorts each bucket, and concatenates the resulting lists.',
      difficulty: 'Specialized',
      bestTime: 'O(N + K)',
      avgTime: 'O(N + K)',
      worstTime: 'O(N²)',
      space: 'O(N)',
      stable: true,
      inPlace: false,
      implemented: false
    }
  ],

  // 2. SEARCHING ALGORITHMS
  'searching': [
    {
      id: 'linear-search',
      name: 'Linear Search',
      category: 'searching',
      tagline: 'Sequential Space Probing',
      heroQuote: 'An unwavering chronological gaze sweeping across contiguous memory without prejudice or prior arrangement.',
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(1)',
      summary: 'Sequential inspection of every item until target is found or stream terminates.'
    },
    {
      id: 'binary-search',
      name: 'Binary Search',
      category: 'searching',
      tagline: 'Logarithmic Space Bisection',
      heroQuote: 'At every threshold, half the known universe is discarded, homing in on target coordinates with laser logarithmic speed.',
      imageUrl: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(1)',
      summary: 'Interval halving on sorted arrays eliminating 50% of candidates at each step.'
    },
    {
      id: 'jump-search',
      name: 'Jump Search',
      category: 'searching',
      tagline: 'Square-Root Block Leap',
      heroQuote: 'Striding forward in uniform square-root leaps, then gently stepping back to precisely capture the target item.',
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(√N)',
      space: 'O(1)',
      summary: 'Block skipping by square-root steps followed by backward linear scan.'
    },
    {
      id: 'ternary-search',
      name: 'Ternary Search',
      category: 'searching',
      tagline: 'Dual-Midpoint Trisection',
      heroQuote: 'Cleaving search space into three distinct realms, narrowing candidate horizons with dual balance points.',
      imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(log₃ N)',
      space: 'O(1)',
      summary: 'Trisecting search intervals with two midpoints for monotonic or unimodal extrema.'
    }
  ],

  // 3. LINKED LISTS
  'linked-lists': [
    {
      id: 'singly-linked-list',
      name: 'Singly Linked List',
      category: 'linked-lists',
      tagline: 'Unidirectional Node Chaining',
      heroQuote: 'Scattered across heap memory, discrete node vessels forge an unbreakable sequence via forward pointer links.',
      imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)',
      summary: 'Dynamic linear node collection bound by next-pointer references.'
    },
    {
      id: 'doubly-linked-list',
      name: 'Doubly Linked List',
      category: 'linked-lists',
      tagline: 'Bidirectional Memory Conduit',
      heroQuote: 'Two-way navigational freedom bridging past and future states through reciprocal prev and next pointers.',
      imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)',
      summary: 'Bidirectional node traversal enabling instantaneous backward navigation.'
    },
    {
      id: 'circular-linked-list',
      name: 'Circular Linked List',
      category: 'linked-lists',
      tagline: 'Infinite Closed Cycle',
      heroQuote: 'The tail bows to the head, creating an endless unbroken ring for round-robin scheduling and cyclic execution.',
      imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)',
      summary: 'Terminal node connects back to head, forming a perpetual circular buffer.'
    },
    {
      id: 'reverse-linked-list',
      name: 'Reverse Linked List',
      category: 'linked-lists',
      tagline: 'Three-Pointer Phase Inversion',
      heroQuote: 'A delicate dance of prev, curr, and next pointers reversing temporal causality one link at a time.',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(1)',
      summary: 'In-place pointer reversal transforming head to tail without allocating extra memory.'
    }
  ],

  // 4. STACK AND QUEUE
  'stack-and-queue': [
    {
      id: 'stack-operations',
      name: 'Stack Operations',
      category: 'stack-and-queue',
      tagline: 'LIFO Strict Vertical Discipline',
      heroQuote: 'Last in, first out: a sacred vertical sanctuary where the most recently arrived item commands immediate priority.',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(N)',
      summary: 'Push, pop, and peek operations governing call stacks, parsing, and undo histories.'
    },
    {
      id: 'valid-parentheses',
      name: 'Valid Parentheses',
      category: 'stack-and-queue',
      tagline: 'Symmetrical Nesting Balance',
      heroQuote: 'For every opening gesture, an exact matching closure must arrive in reverse chronological symmetry.',
      imageUrl: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(N)',
      summary: 'Validating mathematical grammar and nested scopes using stack pairing.'
    },
    {
      id: 'queue-operations',
      name: 'Queue Operations',
      category: 'stack-and-queue',
      tagline: 'FIFO Equitable Transit Flow',
      heroQuote: 'First in, first out: an unyielding pipeline of fairness preserving chronological arrival order.',
      imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(N)',
      summary: 'Enqueue at rear and dequeue at front driving task scheduling and BFS exploration.'
    },
    {
      id: 'circular-queue',
      name: 'Circular Queue Buffer',
      category: 'stack-and-queue',
      tagline: 'Modulo Ring Buffer Recycling',
      heroQuote: 'Eliminating memory fragmentation by allowing the rear pointer to wrap back to index zero in harmony.',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(N)',
      summary: 'Fixed-size array with modular indexing for high-speed streaming buffers.'
    }
  ],

  // 5. TREES
  'trees': [
    {
      id: 'bst-search',
      name: 'BST Search & Traversal',
      category: 'trees',
      tagline: 'Hierarchical Key Navigation',
      heroQuote: 'Branching from root apex down to terminal leaves, every decision halved by the eternal BST invariant.',
      imageUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(log N)',
      summary: 'Traversing left for smaller keys and right for larger keys in binary search trees.'
    },
    {
      id: 'bst-insert',
      name: 'BST Insert',
      category: 'trees',
      tagline: 'Recursive Node Grafting',
      heroQuote: 'Navigating empty leaf boundaries to welcome new keys while preserving ancestral invariant sanctity.',
      imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(log N)',
      summary: 'Attaching new leaf nodes into binary search trees preserving relative ordering.'
    },
    {
      id: 'tree-inorder',
      name: 'In-order Traversal',
      category: 'trees',
      tagline: 'Left-Root-Right Natural Harmony',
      heroQuote: 'Visiting Left Subtree, then Current Root, then Right Subtree: revealing keys in monotonic ascending glory.',
      imageUrl: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(H)',
      summary: 'Depth-first traversal yielding sorted order on valid binary search trees.'
    },
    {
      id: 'tree-preorder',
      name: 'Pre-order Traversal',
      category: 'trees',
      tagline: 'Root-First Serialization',
      heroQuote: 'Processing the parent before its progeny: the quintessential blueprint for tree cloning and serialization.',
      imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(H)',
      summary: 'Root, Left, Right sequence essential for expression evaluation and tree duplication.'
    },
    {
      id: 'tree-postorder',
      name: 'Post-order Traversal',
      category: 'trees',
      tagline: 'Bottom-Up Leaf First',
      heroQuote: 'Honoring child nodes before parent consumption: the foundation of bottom-up evaluation and safe deletion.',
      imageUrl: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(H)',
      summary: 'Left, Right, Root sequence ensuring descendants are processed before ancestors.'
    },
    {
      id: 'invert-binary-tree',
      name: 'Invert Binary Tree',
      category: 'trees',
      tagline: 'Chiral Mirror Reflection',
      heroQuote: 'Exchanging left and right child pointers at every node to reflect the entire tree along its vertical axis.',
      imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(H)',
      summary: 'Recursive swap of child pointers producing a geometric mirror image of the tree.'
    }
  ],

  // 6. HEAPS
  'heaps': [
    {
      id: 'max-heap-ops',
      name: 'Max-Heap Operations',
      category: 'heaps',
      tagline: 'Parental Hegemony Invariant',
      heroQuote: 'Ensuring every parent stands taller than its children, yielding instant O(1) access to peak magnitudes.',
      imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(N)',
      summary: 'Insert with bubble-up and extract-max with downward heapify.'
    },
    {
      id: 'min-heap-ops',
      name: 'Min-Heap Priority Queue',
      category: 'heaps',
      tagline: 'Lowest Element Supremacy',
      heroQuote: 'Channeling the smallest element to the root apex for high-priority task dispatching and Dijkstra relaxation.',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(N)',
      summary: 'Priority queue implementation maintaining minimum root element.'
    },
    {
      id: 'heap-sort-algo',
      name: 'Heap Sort',
      category: 'heaps',
      tagline: 'Binary Heap In-Place Extraction',
      heroQuote: 'Transforming an unstructured array into a max-heap, then systematically peeling root maxima into sorted slots.',
      imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N log N)',
      worstTime: 'O(N log N)',
      space: 'O(1)',
      summary: 'Guaranteed O(N log N) in-place sorting without auxiliary memory.'
    }
  ],

  // 7. GRAPHS
  'graphs': [
    {
      id: 'graph-bfs',
      name: 'Breadth-First Search (BFS)',
      category: 'graphs',
      tagline: 'Concentric Wavefront Radiance',
      heroQuote: 'Expanding outward in uniform concentric ripples, discovering shortest paths across unweighted graphs with queue discipline.',
      imageUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      summary: 'Level-order shortest path exploration using FIFO queue.'
    },
    {
      id: 'graph-dfs',
      name: 'Depth-First Search (DFS)',
      category: 'graphs',
      tagline: 'Deep Backtracking Laser Trail',
      heroQuote: 'Probing solitary paths to the deepest abyss before unwinding call-stack filaments to explore untrodden branches.',
      imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      summary: 'Deep recursive vertex exploration for connectivity and cycle detection.'
    },
    {
      id: 'dijkstra',
      name: "Dijkstra's Algorithm",
      category: 'graphs',
      tagline: 'Optimal Geodesic Navigation',
      heroQuote: 'Greedy edge relaxation guided by min-priority heaps, uncovering optimal geodesics across weighted spatial networks.',
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O((V + E) log V)',
      worstTime: 'O((V + E) log V)',
      space: 'O(V)',
      summary: 'Single-source shortest path on non-negative weighted graphs.'
    },
    {
      id: 'topological-sort',
      name: 'Topological Sort',
      category: 'graphs',
      tagline: 'Directed Dependency Linearization',
      heroQuote: 'Translating directed acyclic dependencies into a coherent temporal order where causes precede effects.',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)',
      summary: 'Linear ordering of DAG vertices respecting all directional dependencies.'
    }
  ],

  // 8. HASHING
  'hashing': [
    {
      id: 'hash-table',
      name: 'Hash Table (Chaining)',
      category: 'hashing',
      tagline: 'Constant-Time Key Dissolution',
      heroQuote: 'Dissolving arbitrary string keys into bounded array slots, resolving collisions through elegant linked bucket chains.',
      imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)',
      summary: 'O(1) average lookup and insertion with linked list collision handling.'
    },
    {
      id: 'open-addressing',
      name: 'Open Addressing (Linear Probing)',
      category: 'hashing',
      tagline: 'Sequential Slot Stepping',
      heroQuote: 'When collisions occur, stepping gracefully into the next available contiguous slot within a monolithic array.',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)',
      summary: 'In-table collision resolution probing consecutive array slots.'
    },
    {
      id: 'two-sum-hash',
      name: 'Two Sum Hash Mapping',
      category: 'hashing',
      tagline: 'Single-Pass Complement Lookup',
      heroQuote: 'Remembering seen numbers in hash memory to identify matching target complements in a single linear O(N) sweep.',
      imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)',
      summary: 'Classic O(N) solution using hash dictionary for instant complement query.'
    }
  ],

  // 9. RECURSION AND BACKTRACKING
  'recursion-and-backtracking': [
    {
      id: 'n-queens',
      name: 'N-Queens Problem',
      category: 'recursion-and-backtracking',
      tagline: 'Non-Attacking Chessboard Symphony',
      heroQuote: 'Placing queens across mathematical grids, unwinding conflict states to orchestrate peaceful coexistence.',
      imageUrl: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N!)',
      worstTime: 'O(N!)',
      space: 'O(N)',
      summary: 'Placing N non-attacking queens on an N×N chessboard via backtracking.'
    },
    {
      id: 'sudoku-solver',
      name: 'Sudoku Solver',
      category: 'recursion-and-backtracking',
      tagline: 'Constraint Propagation & Pruning',
      heroQuote: 'Testing digit candidates with surgical precision, pruning branches the instant row, column, or box constraints break.',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(9^(N*N))',
      worstTime: 'O(9^81)',
      space: 'O(N*N)',
      summary: 'Constraint satisfaction solving standard 9×9 Sudoku boards.'
    },
    {
      id: 'subset-generation',
      name: 'Subsets (Power Set)',
      category: 'recursion-and-backtracking',
      tagline: 'Binary Decision Tree Unfolding',
      heroQuote: 'At every element, choosing to include or exclude, unfolding the full 2^N dimensional power set universe.',
      imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(2^N)',
      worstTime: 'O(2^N)',
      space: 'O(N)',
      summary: 'Generating all 2^N subsets of a collection through recursive branching.'
    },
    {
      id: 'permutations',
      name: 'Permutations Generator',
      category: 'recursion-and-backtracking',
      tagline: 'Complete Factorial Sequencing',
      heroQuote: 'Exchanging every position to illuminate all N! possible ordered permutations of an element sequence.',
      imageUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N!)',
      worstTime: 'O(N!)',
      space: 'O(N)',
      summary: 'Generating all N! distinct orderings using in-place swap backtracking.'
    }
  ],

  // 10. DYNAMIC PROGRAMMING
  'dynamic-programming': [
    {
      id: 'dp-fibonacci',
      name: 'Fibonacci (Memoized & Tabulated)',
      category: 'dynamic-programming',
      tagline: 'Overlapping Subproblem Memory',
      heroQuote: 'Never solve the same question twice: recording subproblem truths in memory tables to tame exponential storms.',
      imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(1)',
      summary: 'Collapsing exponential O(2^N) recursion into linear O(N) memory tabulation.'
    },
    {
      id: 'dp-knapsack',
      name: '0/1 Knapsack Problem',
      category: 'dynamic-programming',
      tagline: 'Optimal Value-Weight Frontier',
      heroQuote: 'Balancing discrete weight capacities against maximum value returns, mapping optimal policy across 2D DP grids.',
      imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N · W)',
      worstTime: 'O(N · W)',
      space: 'O(N · W)',
      summary: 'Selecting optimal subset of items maximizing value within weight bound.'
    },
    {
      id: 'longest-common-subsequence',
      name: 'Longest Common Subsequence',
      category: 'dynamic-programming',
      tagline: 'Genetic Sequence Alignment',
      heroQuote: 'Aligning character strings across mathematical matrices to uncover shared ancestral DNA sequences.',
      imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(M · N)',
      worstTime: 'O(M · N)',
      space: 'O(M · N)',
      summary: '2D matrix character alignment solving diff algorithms and git merges.'
    },
    {
      id: 'coin-change-dp',
      name: 'Coin Change Minimum Coins',
      category: 'dynamic-programming',
      tagline: 'Optimal Substructure Synthesis',
      heroQuote: 'Constructing minimal currency combinations by building incrementally upon previously mastered target amounts.',
      imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1000&q=80',
      bestTime: 'O(N · Amount)',
      worstTime: 'O(N · Amount)',
      space: 'O(Amount)',
      summary: 'Determining fewest coins necessary to make up a given amount.'
    }
  ]
};
