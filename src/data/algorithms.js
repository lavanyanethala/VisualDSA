// =========================================================================
// VisualDSA - algorithms.js
// Catalog of DSA Algorithms with Clean Summaries & Complexities
// =========================================================================

export const ALGORITHM_CATALOG = {
  // 1. SORTING ALGORITHMS
  'sorting': [
    {
      id: 'bubble-sort',
      name: 'Bubble Sort',
      category: 'sorting',
      summary: 'Compares adjacent elements and swaps them if out of order until the array is sorted.',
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
      summary: 'Repeatedly finds the minimum element from the unsorted part and swaps it to the front.',
      bestTime: 'O(N²)',
      avgTime: 'O(N²)',
      worstTime: 'O(N²)',
      space: 'O(1)',
      stable: false,
      inPlace: true,
      implemented: true
    },
    {
      id: 'insertion-sort',
      name: 'Insertion Sort',
      category: 'sorting',
      summary: 'Builds a sorted prefix one item at a time by shifting larger elements to the right.',
      bestTime: 'O(N)',
      avgTime: 'O(N²)',
      worstTime: 'O(N²)',
      space: 'O(1)',
      stable: true,
      inPlace: true,
      implemented: true
    },
    {
      id: 'merge-sort',
      name: 'Merge Sort',
      category: 'sorting',
      summary: 'Divides the array into halves recursively, sorts each half, and merges them in linear time.',
      bestTime: 'O(N log N)',
      avgTime: 'O(N log N)',
      worstTime: 'O(N log N)',
      space: 'O(N)',
      stable: true,
      inPlace: false,
      implemented: true
    },
    {
      id: 'quick-sort',
      name: 'Quick Sort',
      category: 'sorting',
      summary: 'Picks a pivot, partitions elements into smaller and larger groups, and sorts both sides recursively.',
      bestTime: 'O(N log N)',
      avgTime: 'O(N log N)',
      worstTime: 'O(N²)',
      space: 'O(log N)',
      stable: false,
      inPlace: true,
      implemented: true
    },
    {
      id: 'heap-sort',
      name: 'Heap Sort',
      category: 'sorting',
      summary: 'Builds a max-heap and repeatedly extracts the maximum element to the end of the array.',
      bestTime: 'O(N log N)',
      avgTime: 'O(N log N)',
      worstTime: 'O(N log N)',
      space: 'O(1)',
      stable: false,
      inPlace: true,
      implemented: true
    },
    {
      id: 'count-sort',
      name: 'Counting Sort',
      category: 'sorting',
      summary: 'Counts the frequency of each integer key and uses prefix sums to place elements in order.',
      bestTime: 'O(N + K)',
      avgTime: 'O(N + K)',
      worstTime: 'O(N + K)',
      space: 'O(N + K)',
      stable: true,
      inPlace: false,
      implemented: true
    },
    {
      id: 'radix-sort',
      name: 'Radix Sort',
      category: 'sorting',
      summary: 'Sorts numbers digit by digit from least significant to most significant using stable counting sort.',
      bestTime: 'O(N · K)',
      avgTime: 'O(N · K)',
      worstTime: 'O(N · K)',
      space: 'O(N + K)',
      stable: true,
      inPlace: false,
      implemented: true
    },
    {
      id: 'bucket-sort',
      name: 'Bucket Sort',
      category: 'sorting',
      summary: 'Distributes elements into buckets, sorts each bucket individually, and combines them.',
      bestTime: 'O(N + K)',
      avgTime: 'O(N + K)',
      worstTime: 'O(N²)',
      space: 'O(N)',
      stable: true,
      inPlace: false,
      implemented: true
    }
  ],

  // 2. SEARCHING ALGORITHMS
  'searching': [
    {
      id: 'linear-search',
      name: 'Linear Search',
      category: 'searching',
      summary: 'Checks each element sequentially until the target is found or the array ends.',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(1)'
    },
    {
      id: 'binary-search',
      name: 'Binary Search',
      category: 'searching',
      summary: 'Searches a sorted array by repeatedly halving the search interval.',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(1)'
    },
    {
      id: 'jump-search',
      name: 'Jump Search',
      category: 'searching',
      summary: 'Jumps ahead by √N steps in a sorted array, then scans backward linearly.',
      bestTime: 'O(1)',
      worstTime: 'O(√N)',
      space: 'O(1)'
    },
    {
      id: 'ternary-search',
      name: 'Ternary Search',
      category: 'searching',
      summary: 'Splits the search interval into three parts using two midpoints.',
      bestTime: 'O(1)',
      worstTime: 'O(log₃ N)',
      space: 'O(1)'
    }
  ],

  // 3. LINKED LISTS
  'linked-lists': [
    {
      id: 'singly-linked-list',
      name: 'Singly Linked List',
      category: 'linked-lists',
      summary: 'Linear list of nodes where each node stores a value and a pointer to the next node.',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)'
    },
    {
      id: 'doubly-linked-list',
      name: 'Doubly Linked List',
      category: 'linked-lists',
      summary: 'Linked list where each node holds both next and prev pointers for two-way traversal.',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)'
    },
    {
      id: 'circular-linked-list',
      name: 'Circular Linked List',
      category: 'linked-lists',
      summary: 'Linked list whose last node points back to the head node instead of null.',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)'
    },
    {
      id: 'reverse-linked-list',
      name: 'Reverse Linked List',
      category: 'linked-lists',
      summary: 'Reverses node links in-place using prev, curr, and next pointers.',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(1)'
    }
  ],

  // 4. STACK AND QUEUE
  'stack-and-queue': [
    {
      id: 'stack-operations',
      name: 'Stack Operations',
      category: 'stack-and-queue',
      summary: 'LIFO structure supporting O(1) push, pop, and peek at the top.',
      bestTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(N)'
    },
    {
      id: 'valid-parentheses',
      name: 'Valid Parentheses',
      category: 'stack-and-queue',
      summary: 'Uses a stack to verify that every opening bracket matches its closing bracket in order.',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(N)'
    },
    {
      id: 'queue-operations',
      name: 'Queue Operations',
      category: 'stack-and-queue',
      summary: 'FIFO structure supporting enqueue at the rear and dequeue from the front.',
      bestTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(N)'
    },
    {
      id: 'circular-queue',
      name: 'Circular Queue Buffer',
      category: 'stack-and-queue',
      summary: 'Fixed-size queue that wraps rear and front indices using modulo arithmetic.',
      bestTime: 'O(1)',
      worstTime: 'O(1)',
      space: 'O(N)'
    }
  ],

  // 5. TREES
  'trees': [
    {
      id: 'bst-search',
      name: 'BST Search & Traversal',
      category: 'trees',
      summary: 'Finds a key by moving left for smaller values and right for larger values.',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(log N)'
    },
    {
      id: 'bst-insert',
      name: 'BST Insert',
      category: 'trees',
      summary: 'Inserts a new key at the proper leaf position while keeping the BST ordering property.',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(log N)'
    },
    {
      id: 'tree-inorder',
      name: 'In-order Traversal',
      category: 'trees',
      summary: 'Visits Left, Root, Right — outputs keys in sorted order for a Binary Search Tree.',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(H)'
    },
    {
      id: 'tree-preorder',
      name: 'Pre-order Traversal',
      category: 'trees',
      summary: 'Visits Root, Left, Right — useful for copying or serializing a tree.',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(H)'
    },
    {
      id: 'tree-postorder',
      name: 'Post-order Traversal',
      category: 'trees',
      summary: 'Visits Left, Right, Root — useful for deleting nodes or evaluating expression trees.',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(H)'
    },
    {
      id: 'invert-binary-tree',
      name: 'Invert Binary Tree',
      category: 'trees',
      summary: 'Swaps left and right children at every node to mirror the binary tree.',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(H)'
    }
  ],

  // 6. HEAPS
  'heaps': [
    {
      id: 'max-heap-ops',
      name: 'Max-Heap Operations',
      category: 'heaps',
      summary: 'Complete binary tree where each parent is ≥ its children; supports O(log N) insert and extract-max.',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(N)'
    },
    {
      id: 'min-heap-ops',
      name: 'Min-Heap Priority Queue',
      category: 'heaps',
      summary: 'Priority queue where the smallest element stays at the root for O(1) peek and O(log N) pop.',
      bestTime: 'O(1)',
      worstTime: 'O(log N)',
      space: 'O(N)'
    },
    {
      id: 'heap-sort-algo',
      name: 'Heap Sort',
      category: 'heaps',
      summary: 'Sorts in-place in O(N log N) time by building a max-heap and extracting the root repeatedly.',
      bestTime: 'O(N log N)',
      worstTime: 'O(N log N)',
      space: 'O(1)'
    }
  ],

  // 7. GRAPHS
  'graphs': [
    {
      id: 'graph-bfs',
      name: 'Breadth-First Search (BFS)',
      category: 'graphs',
      summary: 'Explores vertices level by level using a queue; finds shortest paths in unweighted graphs.',
      bestTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)'
    },
    {
      id: 'graph-dfs',
      name: 'Depth-First Search (DFS)',
      category: 'graphs',
      summary: 'Explores as far down each branch as possible before backtracking; used for cycle checks and components.',
      bestTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)'
    },
    {
      id: 'dijkstra',
      name: "Dijkstra's Algorithm",
      category: 'graphs',
      summary: 'Finds shortest paths from a source vertex on graphs with non-negative edge weights.',
      bestTime: 'O((V + E) log V)',
      worstTime: 'O((V + E) log V)',
      space: 'O(V)'
    },
    {
      id: 'topological-sort',
      name: 'Topological Sort',
      category: 'graphs',
      summary: 'Orders vertices of a Directed Acyclic Graph (DAG) so every edge u → v places u before v.',
      bestTime: 'O(V + E)',
      worstTime: 'O(V + E)',
      space: 'O(V)'
    }
  ],

  // 8. HASHING
  'hashing': [
    {
      id: 'hash-table',
      name: 'Hash Table (Chaining)',
      category: 'hashing',
      summary: 'Stores key-value pairs in indexed buckets and handles collisions with linked lists.',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)'
    },
    {
      id: 'open-addressing',
      name: 'Open Addressing (Linear Probing)',
      category: 'hashing',
      summary: 'Resolves hash collisions by checking the next free slot directly inside the array.',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)'
    },
    {
      id: 'two-sum-hash',
      name: 'Two Sum Hash Mapping',
      category: 'hashing',
      summary: 'Finds two numbers summing to a target in one O(N) pass using a hash map of seen values.',
      bestTime: 'O(1)',
      worstTime: 'O(N)',
      space: 'O(N)'
    }
  ],

  // 9. RECURSION AND BACKTRACKING
  'recursion-and-backtracking': [
    {
      id: 'n-queens',
      name: 'N-Queens Problem',
      category: 'recursion-and-backtracking',
      summary: 'Places N queens on an N×N chessboard using backtracking so no two queens attack each other.',
      bestTime: 'O(N!)',
      worstTime: 'O(N!)',
      space: 'O(N)'
    },
    {
      id: 'sudoku-solver',
      name: 'Sudoku Solver',
      category: 'recursion-and-backtracking',
      summary: 'Fills empty Sudoku cells recursively, backtracking whenever row, column, or 3×3 box rules fail.',
      bestTime: 'O(9^(N*N))',
      worstTime: 'O(9^81)',
      space: 'O(N*N)'
    },
    {
      id: 'subset-generation',
      name: 'Subsets (Power Set)',
      category: 'recursion-and-backtracking',
      summary: 'Generates all 2^N subsets by branching on whether to include or exclude each element.',
      bestTime: 'O(2^N)',
      worstTime: 'O(2^N)',
      space: 'O(N)'
    },
    {
      id: 'permutations',
      name: 'Permutations Generator',
      category: 'recursion-and-backtracking',
      summary: 'Generates all N! orderings of elements using recursive swapping and backtracking.',
      bestTime: 'O(N!)',
      worstTime: 'O(N!)',
      space: 'O(N)'
    }
  ],

  // 10. DYNAMIC PROGRAMMING
  'dynamic-programming': [
    {
      id: 'dp-fibonacci',
      name: 'Fibonacci (Memoized & Tabulated)',
      category: 'dynamic-programming',
      summary: 'Computes Fibonacci numbers in O(N) time by saving subproblem values instead of recomputing.',
      bestTime: 'O(N)',
      worstTime: 'O(N)',
      space: 'O(1)'
    },
    {
      id: 'dp-knapsack',
      name: '0/1 Knapsack Problem',
      category: 'dynamic-programming',
      summary: 'Uses a DP table to pick items that maximize total value without exceeding capacity W.',
      bestTime: 'O(N · W)',
      worstTime: 'O(N · W)',
      space: 'O(N · W)'
    },
    {
      id: 'longest-common-subsequence',
      name: 'Longest Common Subsequence',
      category: 'dynamic-programming',
      summary: 'Finds the longest subsequence shared by two strings using a 2D DP table.',
      bestTime: 'O(M · N)',
      worstTime: 'O(M · N)',
      space: 'O(M · N)'
    },
    {
      id: 'coin-change-dp',
      name: 'Coin Change Minimum Coins',
      category: 'dynamic-programming',
      summary: 'Finds the minimum number of coins needed for a target amount using bottom-up DP.',
      bestTime: 'O(N · Amount)',
      worstTime: 'O(N · Amount)',
      space: 'O(Amount)'
    }
  ]
};
