// =========================================================================
// VisualDSA - leetcodeProblems.js
// Curated LeetCode Problems Mapped Per Subtopic (algorithmId)
// =========================================================================

export const LEETCODE_BY_SUBTOPIC = {
  // Sorting
  'bubble-sort': [
    { id: 912, title: 'Sort an Array', difficulty: 'Medium', slug: 'sort-an-array' },
    { id: 75, title: 'Sort Colors', difficulty: 'Medium', slug: 'sort-colors' },
    { id: 1051, title: 'Height Checker', difficulty: 'Easy', slug: 'height-checker' }
  ],
  'selection-sort': [
    { id: 912, title: 'Sort an Array', difficulty: 'Medium', slug: 'sort-an-array' },
    { id: 215, title: 'Kth Largest Element in an Array', difficulty: 'Medium', slug: 'kth-largest-element-in-an-array' },
    { id: 1984, title: 'Minimum Difference Between Highest and Lowest of K Scores', difficulty: 'Easy', slug: 'minimum-difference-between-highest-and-lowest-of-k-scores' }
  ],
  'insertion-sort': [
    { id: 147, title: 'Insertion Sort List', difficulty: 'Medium', slug: 'insertion-sort-list' },
    { id: 912, title: 'Sort an Array', difficulty: 'Medium', slug: 'sort-an-array' },
    { id: 88, title: 'Merge Sorted Array', difficulty: 'Easy', slug: 'merge-sorted-array' }
  ],
  'merge-sort': [
    { id: 912, title: 'Sort an Array', difficulty: 'Medium', slug: 'sort-an-array' },
    { id: 148, title: 'Sort List', difficulty: 'Medium', slug: 'sort-list' },
    { id: 88, title: 'Merge Sorted Array', difficulty: 'Easy', slug: 'merge-sorted-array' },
    { id: 315, title: 'Count of Smaller Numbers After Self', difficulty: 'Hard', slug: 'count-of-smaller-numbers-after-self' }
  ],
  'quick-sort': [
    { id: 215, title: 'Kth Largest Element in an Array', difficulty: 'Medium', slug: 'kth-largest-element-in-an-array' },
    { id: 75, title: 'Sort Colors', difficulty: 'Medium', slug: 'sort-colors' },
    { id: 973, title: 'K Closest Points to Origin', difficulty: 'Medium', slug: 'k-closest-points-to-origin' }
  ],
  'heap-sort': [
    { id: 912, title: 'Sort an Array', difficulty: 'Medium', slug: 'sort-an-array' },
    { id: 215, title: 'Kth Largest Element in an Array', difficulty: 'Medium', slug: 'kth-largest-element-in-an-array' },
    { id: 347, title: 'Top K Frequent Elements', difficulty: 'Medium', slug: 'top-k-frequent-elements' }
  ],
  'count-sort': [
    { id: 75, title: 'Sort Colors', difficulty: 'Medium', slug: 'sort-colors' },
    { id: 1122, title: 'Relative Sort Array', difficulty: 'Easy', slug: 'relative-sort-array' },
    { id: 274, title: 'H-Index', difficulty: 'Medium', slug: 'h-index' }
  ],
  'radix-sort': [
    { id: 164, title: 'Maximum Gap', difficulty: 'Medium', slug: 'maximum-gap' },
    { id: 2343, title: 'Query Kth Smallest Trimmed Number', difficulty: 'Medium', slug: 'query-kth-smallest-trimmed-number' }
  ],
  'bucket-sort': [
    { id: 347, title: 'Top K Frequent Elements', difficulty: 'Medium', slug: 'top-k-frequent-elements' },
    { id: 451, title: 'Sort Characters By Frequency', difficulty: 'Medium', slug: 'sort-characters-by-frequency' },
    { id: 164, title: 'Maximum Gap', difficulty: 'Medium', slug: 'maximum-gap' }
  ],

  // Searching
  'linear-search': [
    { id: 1, title: 'Two Sum', difficulty: 'Easy', slug: 'two-sum' },
    { id: 1295, title: 'Find Numbers with Even Number of Digits', difficulty: 'Easy', slug: 'find-numbers-with-even-number-of-digits' },
    { id: 485, title: 'Max Consecutive Ones', difficulty: 'Easy', slug: 'max-consecutive-ones' }
  ],
  'binary-search': [
    { id: 704, title: 'Binary Search', difficulty: 'Easy', slug: 'binary-search' },
    { id: 35, title: 'Search Insert Position', difficulty: 'Easy', slug: 'search-insert-position' },
    { id: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', slug: 'search-in-rotated-sorted-array' },
    { id: 34, title: 'Find First and Last Position of Element', difficulty: 'Medium', slug: 'find-first-and-last-position-of-element-in-sorted-array' }
  ],
  'jump-search': [
    { id: 704, title: 'Binary Search', difficulty: 'Easy', slug: 'binary-search' },
    { id: 74, title: 'Search a 2D Matrix', difficulty: 'Medium', slug: 'search-a-2d-matrix' }
  ],
  'ternary-search': [
    { id: 852, title: 'Peak Index in a Mountain Array', difficulty: 'Medium', slug: 'peak-index-in-a-mountain-array' },
    { id: 162, title: 'Find Peak Element', difficulty: 'Medium', slug: 'find-peak-element' }
  ],

  // Linked Lists
  'singly-linked-list': [
    { id: 707, title: 'Design Linked List', difficulty: 'Medium', slug: 'design-linked-list' },
    { id: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', slug: 'merge-two-sorted-lists' },
    { id: 19, title: 'Remove Nth Node From End of List', difficulty: 'Medium', slug: 'remove-nth-node-from-end-of-list' }
  ],
  'doubly-linked-list': [
    { id: 146, title: 'LRU Cache', difficulty: 'Medium', slug: 'lru-cache' },
    { id: 430, title: 'Flatten a Multilevel Doubly Linked List', difficulty: 'Medium', slug: 'flatten-a-multilevel-doubly-linked-list' },
    { id: 1472, title: 'Design Browser History', difficulty: 'Medium', slug: 'design-browser-history' }
  ],
  'circular-linked-list': [
    { id: 141, title: 'Linked List Cycle', difficulty: 'Easy', slug: 'linked-list-cycle' },
    { id: 142, title: 'Linked List Cycle II', difficulty: 'Medium', slug: 'linked-list-cycle-ii' },
    { id: 708, title: 'Insert into a Sorted Circular Linked List', difficulty: 'Medium', slug: 'insert-into-a-sorted-circular-linked-list' }
  ],
  'reverse-linked-list': [
    { id: 206, title: 'Reverse Linked List', difficulty: 'Easy', slug: 'reverse-linked-list' },
    { id: 92, title: 'Reverse Linked List II', difficulty: 'Medium', slug: 'reverse-linked-list-ii' },
    { id: 25, title: 'Reverse Nodes in k-Group', difficulty: 'Hard', slug: 'reverse-nodes-in-k-group' }
  ],

  // Stack & Queue
  'stack-operations': [
    { id: 155, title: 'Min Stack', difficulty: 'Medium', slug: 'min-stack' },
    { id: 150, title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', slug: 'evaluate-reverse-polish-notation' },
    { id: 739, title: 'Daily Temperatures', difficulty: 'Medium', slug: 'daily-temperatures' }
  ],
  'valid-parentheses': [
    { id: 20, title: 'Valid Parentheses', difficulty: 'Easy', slug: 'valid-parentheses' },
    { id: 22, title: 'Generate Parentheses', difficulty: 'Medium', slug: 'generate-parentheses' },
    { id: 32, title: 'Longest Valid Parentheses', difficulty: 'Hard', slug: 'longest-valid-parentheses' }
  ],
  'queue-operations': [
    { id: 232, title: 'Implement Queue using Stacks', difficulty: 'Easy', slug: 'implement-queue-using-stacks' },
    { id: 933, title: 'Number of Recent Calls', difficulty: 'Easy', slug: 'number-of-recent-calls' },
    { id: 239, title: 'Sliding Window Maximum', difficulty: 'Hard', slug: 'sliding-window-maximum' }
  ],
  'circular-queue': [
    { id: 622, title: 'Design Circular Queue', difficulty: 'Medium', slug: 'design-circular-queue' },
    { id: 641, title: 'Design Circular Deque', difficulty: 'Medium', slug: 'design-circular-deque' }
  ],

  // Trees
  'bst-search': [
    { id: 700, title: 'Search in a Binary Search Tree', difficulty: 'Easy', slug: 'search-in-a-binary-search-tree' },
    { id: 98, title: 'Validate Binary Search Tree', difficulty: 'Medium', slug: 'validate-binary-search-tree' },
    { id: 235, title: 'Lowest Common Ancestor of a BST', difficulty: 'Medium', slug: 'lowest-common-ancestor-of-a-binary-search-tree' }
  ],
  'bst-insert': [
    { id: 701, title: 'Insert into a Binary Search Tree', difficulty: 'Medium', slug: 'insert-into-a-binary-search-tree' },
    { id: 450, title: 'Delete Node in a BST', difficulty: 'Medium', slug: 'delete-node-in-a-bst' },
    { id: 108, title: 'Convert Sorted Array to Binary Search Tree', difficulty: 'Easy', slug: 'convert-sorted-array-to-binary-search-tree' }
  ],
  'tree-inorder': [
    { id: 94, title: 'Binary Tree Inorder Traversal', difficulty: 'Easy', slug: 'binary-tree-inorder-traversal' },
    { id: 230, title: 'Kth Smallest Element in a BST', difficulty: 'Medium', slug: 'kth-smallest-element-in-a-bst' }
  ],
  'tree-preorder': [
    { id: 144, title: 'Binary Tree Preorder Traversal', difficulty: 'Easy', slug: 'binary-tree-preorder-traversal' },
    { id: 105, title: 'Construct Binary Tree from Preorder and Inorder', difficulty: 'Medium', slug: 'construct-binary-tree-from-preorder-and-inorder-traversal' }
  ],
  'tree-postorder': [
    { id: 145, title: 'Binary Tree Postorder Traversal', difficulty: 'Easy', slug: 'binary-tree-postorder-traversal' },
    { id: 104, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', slug: 'maximum-depth-of-binary-tree' },
    { id: 124, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', slug: 'binary-tree-maximum-path-sum' }
  ],
  'invert-binary-tree': [
    { id: 226, title: 'Invert Binary Tree', difficulty: 'Easy', slug: 'invert-binary-tree' },
    { id: 101, title: 'Symmetric Tree', difficulty: 'Easy', slug: 'symmetric-tree' }
  ],

  // Heaps
  'max-heap-ops': [
    { id: 1046, title: 'Last Stone Weight', difficulty: 'Easy', slug: 'last-stone-weight' },
    { id: 215, title: 'Kth Largest Element in an Array', difficulty: 'Medium', slug: 'kth-largest-element-in-an-array' },
    { id: 295, title: 'Find Median from Data Stream', difficulty: 'Hard', slug: 'find-median-from-data-stream' }
  ],
  'min-heap-ops': [
    { id: 703, title: 'Kth Largest Element in a Stream', difficulty: 'Easy', slug: 'kth-largest-element-in-a-stream' },
    { id: 23, title: 'Merge k Sorted Lists', difficulty: 'Hard', slug: 'merge-k-sorted-lists' },
    { id: 347, title: 'Top K Frequent Elements', difficulty: 'Medium', slug: 'top-k-frequent-elements' }
  ],
  'heap-sort-algo': [
    { id: 912, title: 'Sort an Array', difficulty: 'Medium', slug: 'sort-an-array' },
    { id: 973, title: 'K Closest Points to Origin', difficulty: 'Medium', slug: 'k-closest-points-to-origin' }
  ],

  // Graphs
  'graph-bfs': [
    { id: 200, title: 'Number of Islands', difficulty: 'Medium', slug: 'number-of-islands' },
    { id: 994, title: 'Rotting Oranges', difficulty: 'Medium', slug: 'rotting-oranges' },
    { id: 127, title: 'Word Ladder', difficulty: 'Hard', slug: 'word-ladder' }
  ],
  'graph-dfs': [
    { id: 133, title: 'Clone Graph', difficulty: 'Medium', slug: 'clone-graph' },
    { id: 695, title: 'Max Area of Island', difficulty: 'Medium', slug: 'max-area-of-island' },
    { id: 417, title: 'Pacific Atlantic Water Flow', difficulty: 'Medium', slug: 'pacific-atlantic-water-flow' }
  ],
  'dijkstra': [
    { id: 743, title: 'Network Delay Time', difficulty: 'Medium', slug: 'network-delay-time' },
    { id: 787, title: 'Cheapest Flights Within K Stops', difficulty: 'Medium', slug: 'cheapest-flights-within-k-stops' },
    { id: 1631, title: 'Path With Minimum Effort', difficulty: 'Medium', slug: 'path-with-minimum-effort' }
  ],
  'topological-sort': [
    { id: 207, title: 'Course Schedule', difficulty: 'Medium', slug: 'course-schedule' },
    { id: 210, title: 'Course Schedule II', difficulty: 'Medium', slug: 'course-schedule-ii' },
    { id: 269, title: 'Alien Dictionary', difficulty: 'Hard', slug: 'alien-dictionary' }
  ],

  // Hashing
  'hash-table': [
    { id: 706, title: 'Design HashMap', difficulty: 'Easy', slug: 'design-hashmap' },
    { id: 49, title: 'Group Anagrams', difficulty: 'Medium', slug: 'group-anagrams' }
  ],
  'open-addressing': [
    { id: 705, title: 'Design HashSet', difficulty: 'Easy', slug: 'design-hashset' },
    { id: 128, title: 'Longest Consecutive Sequence', difficulty: 'Medium', slug: 'longest-consecutive-sequence' }
  ],
  'two-sum-hash': [
    { id: 1, title: 'Two Sum', difficulty: 'Easy', slug: 'two-sum' },
    { id: 560, title: 'Subarray Sum Equals K', difficulty: 'Medium', slug: 'subarray-sum-equals-k' },
    { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', slug: 'longest-substring-without-repeating-characters' }
  ],

  // Recursion & Backtracking
  'n-queens': [
    { id: 51, title: 'N-Queens', difficulty: 'Hard', slug: 'n-queens' },
    { id: 52, title: 'N-Queens II', difficulty: 'Hard', slug: 'n-queens-ii' }
  ],
  'sudoku-solver': [
    { id: 37, title: 'Sudoku Solver', difficulty: 'Hard', slug: 'sudoku-solver' },
    { id: 36, title: 'Valid Sudoku', difficulty: 'Medium', slug: 'valid-sudoku' }
  ],
  'subset-generation': [
    { id: 78, title: 'Subsets', difficulty: 'Medium', slug: 'subsets' },
    { id: 90, title: 'Subsets II', difficulty: 'Medium', slug: 'subsets-ii' },
    { id: 39, title: 'Combination Sum', difficulty: 'Medium', slug: 'combination-sum' }
  ],
  'permutations': [
    { id: 46, title: 'Permutations', difficulty: 'Medium', slug: 'permutations' },
    { id: 47, title: 'Permutations II', difficulty: 'Medium', slug: 'permutations-ii' },
    { id: 31, title: 'Next Permutation', difficulty: 'Medium', slug: 'next-permutation' }
  ],

  // Dynamic Programming
  'dp-fibonacci': [
    { id: 509, title: 'Fibonacci Number', difficulty: 'Easy', slug: 'fibonacci-number' },
    { id: 70, title: 'Climbing Stairs', difficulty: 'Easy', slug: 'climbing-stairs' },
    { id: 746, title: 'Min Cost Climbing Stairs', difficulty: 'Easy', slug: 'min-cost-climbing-stairs' }
  ],
  'dp-knapsack': [
    { id: 416, title: 'Partition Equal Subset Sum', difficulty: 'Medium', slug: 'partition-equal-subset-sum' },
    { id: 494, title: 'Target Sum', difficulty: 'Medium', slug: 'target-sum' },
    { id: 198, title: 'House Robber', difficulty: 'Medium', slug: 'house-robber' }
  ],
  'longest-common-subsequence': [
    { id: 1143, title: 'Longest Common Subsequence', difficulty: 'Medium', slug: 'longest-common-subsequence' },
    { id: 72, title: 'Edit Distance', difficulty: 'Medium', slug: 'edit-distance' },
    { id: 583, title: 'Delete Operation for Two Strings', difficulty: 'Medium', slug: 'delete-operation-for-two-strings' }
  ],
  'coin-change-dp': [
    { id: 322, title: 'Coin Change', difficulty: 'Medium', slug: 'coin-change' },
    { id: 518, title: 'Coin Change II', difficulty: 'Medium', slug: 'coin-change-ii' },
    { id: 279, title: 'Perfect Squares', difficulty: 'Medium', slug: 'perfect-squares' }
  ]
};
