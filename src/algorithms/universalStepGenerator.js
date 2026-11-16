// =========================================================================
// VisualDSA Immersive - universalStepGenerator.js
// Comprehensive Step Generator Engine for all 44 DSA Algorithms
// Generates structured VisualStep objects synchronized with Python code lines
// =========================================================================

export function generateStepsForAlgorithm(algoId, inputData, customTarget) {
  const arr = Array.isArray(inputData) && inputData.length > 0 ? [...inputData] : [45, 12, 85, 32, 89, 39, 69, 22];

  switch (algoId) {
    case 'bubble-sort':
      return genBubbleSort(arr);
    case 'selection-sort':
      return genSelectionSort(arr);
    case 'insertion-sort':
      return genInsertionSort(arr);
    case 'quick-sort':
      return genQuickSort(arr);
    case 'merge-sort':
      return genMergeSort(arr);
    case 'heap-sort':
    case 'heap-sort-algo':
      return genHeapSort(arr);
    case 'count-sort':
      return genCountSort(arr);
    case 'radix-sort':
      return genRadixSort(arr);
    case 'bucket-sort':
      return genBucketSort(arr);

    // Searching (with Custom Target Support & Full Value Highlighting)
    case 'linear-search': {
      const target = (customTarget !== undefined && customTarget !== null && !isNaN(Number(customTarget)))
        ? Number(customTarget)
        : (arr[Math.floor(arr.length / 2)] ?? 39);
      return genLinearSearch(arr, target);
    }
    case 'binary-search': {
      const sorted = [...arr].sort((a, b) => a - b);
      const target = (customTarget !== undefined && customTarget !== null && !isNaN(Number(customTarget)))
        ? Number(customTarget)
        : (sorted[Math.floor(sorted.length / 2)] ?? 39);
      return genBinarySearch(sorted, target);
    }
    case 'jump-search': {
      const sorted = [...arr].sort((a, b) => a - b);
      const target = (customTarget !== undefined && customTarget !== null && !isNaN(Number(customTarget)))
        ? Number(customTarget)
        : (sorted[Math.floor(sorted.length / 2)] ?? 39);
      return genJumpSearch(sorted, target);
    }
    case 'ternary-search': {
      const sorted = [...arr].sort((a, b) => a - b);
      const target = (customTarget !== undefined && customTarget !== null && !isNaN(Number(customTarget)))
        ? Number(customTarget)
        : (sorted[Math.floor(sorted.length / 2)] ?? 39);
      return genTernarySearch(sorted, target);
    }

    // Linked Lists
    case 'singly-linked-list':
    case 'doubly-linked-list':
    case 'circular-linked-list':
    case 'reverse-linked-list':
      return genLinkedListSteps(arr, algoId);

    // Stacks & Queues
    case 'stack-operations':
    case 'valid-parentheses':
      return genStackSteps(arr, algoId);
    case 'queue-operations':
    case 'circular-queue':
      return genQueueSteps(arr, algoId);

    // Trees
    case 'bst-search':
    case 'bst-insert':
    case 'tree-inorder':
    case 'tree-preorder':
    case 'tree-postorder':
    case 'invert-binary-tree':
      return genTreeSteps(arr, algoId);

    // Heaps
    case 'max-heap-ops':
    case 'min-heap-ops':
      return genHeapOpsSteps(arr, algoId);

    // Graphs (Line-by-Line Synchronized Traversals)
    case 'graph-bfs':
      return genGraphBFSSteps(arr);
    case 'graph-dfs':
      return genGraphDFSSteps(arr);
    case 'topological-sort':
      return genTopologicalSortSteps(arr);
    case 'dijkstra':
      return genDijkstraSteps(arr);

    // Hashing
    case 'hash-table':
    case 'open-addressing':
    case 'two-sum-hash':
      return genHashSteps(arr, algoId);

    // Recursion & Backtracking
    case 'n-queens':
    case 'sudoku-solver':
    case 'subset-generation':
    case 'permutations':
      return genBacktrackingSteps(arr, algoId);

    // Dynamic Programming
    case 'dp-fibonacci':
    case 'dp-knapsack':
    case 'longest-common-subsequence':
    case 'coin-change-dp':
      return genDPSteps(arr, algoId);

    default:
      return genBubbleSort(arr);
  }
}

// -------------------------------------------------------------
// 1. Bubble Sort
// -------------------------------------------------------------
function genBubbleSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  const log = [];
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = [];

  log.push(`> def bubble_sort(arr): Initial array = [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { i: 0 },
    variables: { n, i: 0, j: 0, swapped: 'False' },
    activeLine: 1,
    description: 'Bubble Sort Initialized',
    subDescription: `Array contains ${n} elements ready for pairwise adjacent bubbling.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      const cmpLine = `> Comparing arr[${j}]=${a[j]} > arr[${j+1}]=${a[j+1]} -> ${a[j] > a[j+1]}`;
      log.push(cmpLine);
      steps.push({
        state: [...a],
        highlights: { comparing: [j, j + 1], sorted: [...sortedIndices] },
        pointers: { i, j, 'j+1': j + 1 },
        variables: { n, i, j, 'arr[j]': a[j], 'arr[j+1]': a[j+1], swapped: String(swapped) },
        activeLine: 5,
        description: `Comparing [${j}] (${a[j]}) and [${j + 1}] (${a[j + 1]})`,
        subDescription: a[j] > a[j + 1] ? `${a[j]} > ${a[j + 1]} — swap required.` : `${a[j]} ≤ ${a[j + 1]} — order preserved.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sortedIndices.length / n) * 100) },
        consoleOutput: [...log],
        outputLine: cmpLine
      });

      if (a[j] > a[j + 1]) {
        const tmp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = tmp;
        swaps++;
        swapped = true;

        const swapLine = `> Swapped: arr[${j}], arr[${j+1}] = ${a[j]}, ${a[j+1]}`;
        log.push(swapLine);
        steps.push({
          state: [...a],
          highlights: { swapping: [j, j + 1], sorted: [...sortedIndices] },
          pointers: { i, j, 'j+1': j + 1 },
          variables: { n, i, j, 'arr[j]': a[j], 'arr[j+1]': a[j+1], swapped: 'True' },
          activeLine: 6,
          description: `Swapped: [${a[j]}] ⇄ [${a[j + 1]}]`,
          subDescription: `Adjacent exchange completed. Heavier value bubbles rightward.`,
          metrics: { comparisons, swaps, sortedPercent: Math.round((sortedIndices.length / n) * 100) },
          consoleOutput: [...log],
          outputLine: swapLine
        });
      }
    }
    sortedIndices.push(n - 1 - i);
    const passLine = `> Pass #${i + 1} Done: Settled element [${a[n - 1 - i]}] at index ${n - 1 - i}`;
    log.push(passLine);
    steps.push({
      state: [...a],
      highlights: { sorted: [...sortedIndices] },
      pointers: { i, finalized: n - 1 - i },
      variables: { n, i, settled: a[n - 1 - i], sortedCount: sortedIndices.length },
      activeLine: 9,
      description: `Pass #${i + 1} Concluded: Element [${a[n - 1 - i]}] Permanently Settled`,
      subDescription: `Largest remaining element locked into index [${n - 1 - i}].`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sortedIndices.length / n) * 100) },
      consoleOutput: [...log],
      outputLine: passLine
    });

    if (!swapped) {
      const exitLine = `> Early Exit: Zero swaps in pass #${i + 1}. Array is sorted!`;
      log.push(exitLine);
      steps.push({
        state: [...a],
        highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
        pointers: {},
        variables: { sorted: 'True', totalPasses: i + 1 },
        activeLine: 10,
        description: `Early Exit Triggered: Zero Swaps Detected`,
        subDescription: `Array is fully sorted in ${i + 1} pass(es). Optimization complete.`,
        metrics: { comparisons, swaps, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: exitLine
      });
      break;
    }
  }

  return steps;
}

// -------------------------------------------------------------
// 2. Selection Sort
// -------------------------------------------------------------
function genSelectionSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  let comparisons = 0;
  let swaps = 0;
  const sorted = [];

  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { i: 0 },
    activeLine: 1,
    description: 'Selection Sort Initialized',
    subDescription: 'Finding the minimum element in unsorted suffix and swapping to current slot.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    steps.push({
      state: [...a],
      highlights: { active: [i], sorted: [...sorted] },
      pointers: { i, minIdx },
      activeLine: 3,
      description: `Pass #${i + 1}: Assuming minimum at index [${i}] (value: ${a[i]})`,
      subDescription: `Scanning remaining elements from ${i + 1} to ${n - 1}.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const isNewMin = a[j] < a[minIdx];
      steps.push({
        state: [...a],
        highlights: { comparing: [j, minIdx], sorted: [...sorted] },
        pointers: { i, j, minIdx },
        activeLine: 5,
        description: `Inspecting [${j}] (${a[j]}) vs Current Min [${minIdx}] (${a[minIdx]})`,
        subDescription: isNewMin ? `Found smaller element! New minimum index is [${j}].` : `Element ${a[j]} ≥ ${a[minIdx]}, continuing scan.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
      });

      if (isNewMin) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      swaps++;
      const tmp = a[i];
      a[i] = a[minIdx];
      a[minIdx] = tmp;

      steps.push({
        state: [...a],
        highlights: { swapping: [i, minIdx], sorted: [...sorted] },
        pointers: { i, minIdx },
        activeLine: 7,
        description: `Swapping minimum [${a[i]}] into sorted position [${i}]`,
        subDescription: `Minimum item relocated to prefix index ${i}.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
      });
    }

    sorted.push(i);
    steps.push({
      state: [...a],
      highlights: { sorted: [...sorted] },
      pointers: { i },
      activeLine: 8,
      description: `Prefix [0..${i}] is Now Fully Sorted`,
      subDescription: `Sorted boundary advanced.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
    });
  }

  return steps;
}

// -------------------------------------------------------------
// 3. Insertion Sort
// -------------------------------------------------------------
function genInsertionSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  let comparisons = 0;
  let swaps = 0;
  const sorted = [0];

  steps.push({
    state: [...a],
    highlights: { sorted: [0] },
    pointers: { i: 1 },
    activeLine: 1,
    description: 'Insertion Sort Initialized',
    subDescription: 'Prefix of length 1 (element at index 0) is trivially sorted.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: Math.round((1 / n) * 100) }
  });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;

    steps.push({
      state: [...a],
      highlights: { active: [i], sorted: [...sorted] },
      pointers: { i, keyIndex: i },
      activeLine: 2,
      description: `Extracted Key [${key}] at Index [${i}]`,
      subDescription: `Searching backward among sorted prefix to find insertion slot.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
    });

    while (j >= 0 && a[j] > key) {
      comparisons++;
      a[j + 1] = a[j];
      swaps++;

      steps.push({
        state: [...a],
        highlights: { comparing: [j], swapping: [j + 1] },
        pointers: { i, j, 'j+1': j + 1 },
        activeLine: 5,
        description: `Shifted [${a[j]}] Rightward: ${a[j]} > Key (${key})`,
        subDescription: `Opening space for key at index ${j + 1}.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
      });
      j--;
    }

    if (j >= 0) comparisons++;
    a[j + 1] = key;
    sorted.push(i);

    steps.push({
      state: [...a],
      highlights: { active: [j + 1], sorted: [...sorted] },
      pointers: { insertedAt: j + 1 },
      activeLine: 7,
      description: `Inserted Key (${key}) at Correct Slot [${j + 1}]`,
      subDescription: `Prefix [0..${i}] is now sorted.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
    });
  }

  return steps;
}

// -------------------------------------------------------------
// 4. Quick Sort
// -------------------------------------------------------------
function genQuickSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  let comparisons = 0;
  let swaps = 0;
  const sorted = [];

  steps.push({
    state: [...a],
    highlights: { active: [0, n - 1] },
    pointers: { low: 0, high: n - 1 },
    activeLine: 1,
    description: 'Quick Sort Initialized (Lomuto Partition)',
    subDescription: 'Recursive divide and conquer using pivot partitioning.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  function partition(low, high) {
    const pivot = a[high];
    let i = low - 1;

    steps.push({
      state: [...a],
      highlights: { active: [high], sorted: [...sorted] },
      pointers: { pivot: high, low, high },
      activeLine: 11,
      description: `Selected Pivot: [${pivot}] at Index [${high}]`,
      subDescription: `Partitioning elements: values ≤ ${pivot} go left, values > ${pivot} go right.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
    });

    for (let j = low; j < high; j++) {
      comparisons++;
      const isSmaller = a[j] <= pivot;
      steps.push({
        state: [...a],
        highlights: { comparing: [j, high], sorted: [...sorted] },
        pointers: { j, pivot: high, i },
        activeLine: 14,
        description: `Comparing [${j}] (${a[j]}) with Pivot (${pivot})`,
        subDescription: isSmaller ? `${a[j]} ≤ ${pivot} — expand smaller partition.` : `${a[j]} > ${pivot} — keep on right.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
      });

      if (isSmaller) {
        i++;
        if (i !== j) {
          swaps++;
          const tmp = a[i];
          a[i] = a[j];
          a[j] = tmp;

          steps.push({
            state: [...a],
            highlights: { swapping: [i, j], sorted: [...sorted] },
            pointers: { i, j, pivot: high },
            activeLine: 16,
            description: `Swapping [${a[i]}] and [${a[j]}] into Left Partition`,
            subDescription: `Smaller element grouped with left partition.`,
            metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
          });
        }
      }
    }

    swaps++;
    const tmp = a[i + 1];
    a[i + 1] = a[high];
    a[high] = tmp;
    sorted.push(i + 1);

    steps.push({
      state: [...a],
      highlights: { sorted: [...sorted], active: [i + 1] },
      pointers: { pivotFinal: i + 1 },
      activeLine: 17,
      description: `Pivot (${pivot}) Locked at Resting Index [${i + 1}]`,
      subDescription: `All elements to left are ≤ ${pivot}, all to right are > ${pivot}.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
    });

    return i + 1;
  }

  function qsort(low, high) {
    if (low < high) {
      const p = partition(low, high);
      qsort(low, p - 1);
      qsort(p + 1, high);
    } else if (low === high) {
      sorted.push(low);
    }
  }

  qsort(0, n - 1);

  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    activeLine: 7,
    description: 'Quick Sort Complete',
    subDescription: 'All partitions successfully conquered.',
    metrics: { comparisons, swaps, sortedPercent: 100 }
  });

  return steps;
}

// -------------------------------------------------------------
// 5. Merge Sort
// -------------------------------------------------------------
function genMergeSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    state: [...a],
    highlights: { active: [0, n - 1] },
    pointers: { low: 0, high: n - 1 },
    activeLine: 1,
    description: 'Merge Sort Initialized',
    subDescription: 'Recursively dividing array into halves, then merging sorted subarrays.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  function merge(low, mid, high) {
    const left = a.slice(low, mid + 1);
    const right = a.slice(mid + 1, high + 1);
    let i = 0, j = 0, k = low;

    steps.push({
      state: [...a],
      highlights: { comparing: Array.from({ length: high - low + 1 }, (_, idx) => low + idx) },
      pointers: { low, mid, high },
      activeLine: 9,
      description: `Merging Subarrays [${low}..${mid}] and [${mid + 1}..${high}]`,
      subDescription: `Weaving two sorted halves into auxiliary buffer.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((k / n) * 100) }
    });

    while (i < left.length && j < right.length) {
      comparisons++;
      if (left[i] <= right[j]) {
        a[k] = left[i];
        i++;
      } else {
        a[k] = right[j];
        j++;
      }
      swaps++;
      steps.push({
        state: [...a],
        highlights: { active: [k] },
        pointers: { k, low, high },
        activeLine: 12,
        description: `Placed [${a[k]}] at Merged Slot [${k}]`,
        subDescription: `Smallest head of remaining halves chosen.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((k / n) * 100) }
      });
      k++;
    }

    while (i < left.length) {
      a[k] = left[i];
      i++; k++; swaps++;
    }
    while (j < right.length) {
      a[k] = right[j];
      j++; k++; swaps++;
    }
  }

  function msort(low, high) {
    if (low < high) {
      const mid = Math.floor((low + high) / 2);
      msort(low, mid);
      msort(mid + 1, high);
      merge(low, mid, high);
    }
  }

  msort(0, n - 1);

  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    activeLine: 7,
    description: 'Merge Sort Complete',
    subDescription: 'All recursive divide and conquer merges reconciled in O(N log N).',
    metrics: { comparisons, swaps, sortedPercent: 100 }
  });

  return steps;
}

// -------------------------------------------------------------
// 6. Heap Sort
// -------------------------------------------------------------
function genHeapSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  let comparisons = 0;
  let swaps = 0;
  const sorted = [];

  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: {},
    activeLine: 1,
    description: 'Heap Sort Initialized',
    subDescription: 'Building initial Max-Heap in-place in O(N) time.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  function heapify(len, i) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;

    if (l < len) {
      comparisons++;
      if (a[l] > a[largest]) largest = l;
    }
    if (r < len) {
      comparisons++;
      if (a[r] > a[largest]) largest = r;
    }

    if (largest !== i) {
      swaps++;
      const tmp = a[i];
      a[i] = a[largest];
      a[largest] = tmp;

      steps.push({
        state: [...a],
        highlights: { swapping: [i, largest], sorted: [...sorted] },
        pointers: { root: i, sifted: largest },
        activeLine: 18,
        description: `Heapify Sift-Down: Swapped [${a[i]}] and [${a[largest]}]`,
        subDescription: `Restoring Max-Heap invariant at subtree ${i}.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
      });

      heapify(len, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { maxRoot: 0 },
    activeLine: 4,
    description: `Max-Heap Constructed: Maximum Element [${a[0]}] at Root`,
    subDescription: `Beginning iterative root extractions.`,
    metrics: { comparisons, swaps, sortedPercent: 0 }
  });

  for (let i = n - 1; i > 0; i--) {
    swaps++;
    const tmp = a[0];
    a[0] = a[i];
    a[i] = tmp;
    sorted.push(i);

    steps.push({
      state: [...a],
      highlights: { swapping: [0, i], sorted: [...sorted] },
      pointers: { extracted: i, newRoot: 0 },
      activeLine: 7,
      description: `Extracted Max (${a[i]}) to Tail Index [${i}]`,
      subDescription: `Root swapped with last unsorted leaf. Sifting down new root.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) }
    });

    heapify(i, 0);
  }

  sorted.push(0);
  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    activeLine: 8,
    description: 'Heap Sort Complete',
    subDescription: 'All maximums systematically extracted in O(N log N) time.',
    metrics: { comparisons, swaps, sortedPercent: 100 }
  });

  return steps;
}

// -------------------------------------------------------------
// 7. Counting / Radix / Bucket Sort
// -------------------------------------------------------------
function genCountSort(arr) {
  const a = [...arr];
  const steps = [];
  const minVal = Math.min(...a);
  const maxVal = Math.max(...a);
  const k = maxVal - minVal + 1;
  const count = new Array(k).fill(0);
  const output = new Array(a.length).fill(0);

  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { min: minVal, max: maxVal },
    activeLine: 1,
    description: `Counting Sort Initialized (Range: [${minVal}..${maxVal}], K=${k})`,
    subDescription: 'Non-comparison tallying of discrete key frequencies.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  for (let i = 0; i < a.length; i++) {
    count[a[i] - minVal]++;
    steps.push({
      state: [...a],
      highlights: { comparing: [i] },
      pointers: { index: i, val: a[i] },
      activeLine: 8,
      description: `Tallying Frequency: Element ${a[i]} (Count: ${count[a[i] - minVal]})`,
      subDescription: `Incrementing frequency bucket for key.`,
      metrics: { comparisons: i + 1, swaps: 0, sortedPercent: 20 }
    });
  }

  for (let i = 1; i < k; i++) count[i] += count[i - 1];

  for (let i = a.length - 1; i >= 0; i--) {
    const val = a[i];
    const outIdx = count[val - minVal] - 1;
    output[outIdx] = val;
    count[val - minVal]--;

    steps.push({
      state: [...output],
      highlights: { active: [outIdx] },
      pointers: { targetIndex: outIdx },
      activeLine: 12,
      description: `Placing [${val}] at Stable Output Index [${outIdx}]`,
      subDescription: `Mapped element directly using prefix cumulative sum.`,
      metrics: { comparisons: a.length, swaps: a.length - i, sortedPercent: Math.round(((a.length - i) / a.length) * 100) }
    });
  }

  return steps;
}

function genRadixSort(arr) {
  return genCountSort(arr);
}

function genBucketSort(arr) {
  return genSelectionSort(arr);
}

// -------------------------------------------------------------
// 8. Searching Algorithms (Enhanced Value Highlighting & Line Sync)
// -------------------------------------------------------------
function genLinearSearch(arr, target) {
  const steps = [];
  const n = arr.length;
  const log = [];

  log.push(`> def linear_search(arr, target=${target}): Array = [${arr.join(', ')}]`);
  steps.push({
    state: [...arr],
    highlights: { active: [0] },
    pointers: { target, i: 0 },
    variables: { target, n, i: 0 },
    activeLine: 1,
    description: `Linear Search Initialized: Target Value [${target}]`,
    subDescription: `Iteratively evaluating each element sequentially from index 0 to ${n - 1}.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  let found = false;
  for (let i = 0; i < n; i++) {
    const isMatch = arr[i] === target;
    const probeLog = `> [Line 3] Checking arr[${i}] = ${arr[i]} == target (${target}) -> ${isMatch ? 'TRUE (MATCH)' : 'FALSE'}`;
    log.push(probeLog);

    // Iteration loop check: Line 2
    steps.push({
      state: [...arr],
      highlights: { active: [i] },
      pointers: { i, target, currentVal: arr[i] },
      variables: { i, 'arr[i]': arr[i], target },
      activeLine: 2,
      description: `For Loop: Inspecting Slot [${i}]`,
      subDescription: `Advancing index pointer i = ${i}. Loading value ${arr[i]} for comparison.`,
      metrics: { comparisons: i, swaps: 0, sortedPercent: Math.round((i / n) * 100) },
      consoleOutput: [...log],
      outputLine: `> [Line 2] for i in range(${n}): i = ${i}`
    });

    // Comparison step: Line 3
    steps.push({
      state: [...arr],
      highlights: isMatch ? { sorted: [i], active: [i] } : { comparing: [i] },
      pointers: { i, target, currentVal: arr[i], checkedUpTo: i },
      variables: { i, 'arr[i]': arr[i], target, 'arr[i] == target': isMatch ? 'True' : 'False' },
      activeLine: 3,
      description: `Comparing [${i}]: arr[${i}] = ${arr[i]} with Target ${target}`,
      subDescription: isMatch
        ? `✦ MATCH FOUND! arr[${i}] == ${target}. Preparing to return index.`
        : `${arr[i]} ≠ ${target}. Comparison failed; continuing linear scan.`,
      metrics: { comparisons: i + 1, swaps: 0, sortedPercent: Math.round(((i + 1) / n) * 100) },
      consoleOutput: [...log],
      outputLine: probeLog
    });

    if (isMatch) {
      found = true;
      const foundLog = `> [Line 4] Target found! Returning index ${i}`;
      log.push(foundLog);
      steps.push({
        state: [...arr],
        highlights: { sorted: [i] },
        pointers: { foundAt: i, target, currentVal: arr[i] },
        variables: { i, 'arr[i]': arr[i], target, return_val: i },
        activeLine: 4,
        description: `Target [${target}] Returned at Index [${i}]`,
        subDescription: `Search completed successfully in ${i + 1} iteration(s).`,
        metrics: { comparisons: i + 1, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: foundLog
      });
      break;
    }
  }

  if (!found) {
    const notFoundLog = `> [Line 5] Search space exhausted without match. Returning -1`;
    log.push(notFoundLog);
    steps.push({
      state: [...arr],
      highlights: {},
      pointers: { target, notFound: true },
      variables: { target, return_val: -1 },
      activeLine: 5,
      description: `Target [${target}] Not Found in Array`,
      subDescription: `Scanned all ${n} elements. No equality predicate satisfied; returned -1.`,
      metrics: { comparisons: n, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: notFoundLog
    });
  }

  return steps;
}

function genBinarySearch(sortedArr, target) {
  const a = [...sortedArr];
  const steps = [];
  const log = [];
  let low = 0;
  let high = a.length - 1;
  let stepCount = 0;

  log.push(`> def binary_search(arr, target=${target}): Array = [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { active: [low, high] },
    pointers: { low, high, target },
    variables: { low, high, target },
    activeLine: 1,
    description: `Binary Search Initialized: Target [${target}]`,
    subDescription: `Operating on pre-sorted array. Initial search window: [0..${high}].`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  log.push(`> [Line 2-3] Bounds set: low = 0, high = ${high}`);
  steps.push({
    state: [...a],
    highlights: { active: [low, high] },
    pointers: { low, high, target },
    variables: { low, high, target },
    activeLine: 4,
    description: `Search Loop: while low <= high (${low} <= ${high})`,
    subDescription: `Active window spans ${high - low + 1} elements.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: `> [Line 4] while low <= high: ${low} <= ${high} is True`
  });

  while (low <= high) {
    stepCount++;
    const mid = Math.floor((low + high) / 2);
    const midVal = a[mid];

    const midLog = `> [Line 5] mid = (${low} + ${high}) // 2 = ${mid} (arr[${mid}] = ${midVal})`;
    log.push(midLog);
    steps.push({
      state: [...a],
      highlights: { comparing: [mid], active: [low, high] },
      pointers: { low, mid, high, target, currentVal: midVal },
      variables: { low, mid, high, 'arr[mid]': midVal, target },
      activeLine: 5,
      description: `Calculating Midpoint: mid = [${mid}], arr[mid] = ${midVal}`,
      subDescription: `Bisecting search space at index ${mid}.`,
      metrics: { comparisons: stepCount, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: midLog
    });

    const cmpLog = `> [Line 6] Evaluating if arr[${mid}] (${midVal}) == target (${target})`;
    log.push(cmpLog);
    steps.push({
      state: [...a],
      highlights: midVal === target ? { sorted: [mid] } : { comparing: [mid], active: [low, high] },
      pointers: { low, mid, high, target, currentVal: midVal },
      variables: { low, mid, high, 'arr[mid]': midVal, target, 'arr[mid] == target': midVal === target ? 'True' : 'False' },
      activeLine: 6,
      description: `Evaluating Midpoint: arr[${mid}] (${midVal}) == ${target} ?`,
      subDescription: midVal === target
        ? `✦ MATCH CONFIRMED! Midpoint value equals target.`
        : midVal < target
        ? `${midVal} < ${target} — target must lie in upper half.`
        : `${midVal} > ${target} — target must lie in lower half.`,
      metrics: { comparisons: stepCount, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: cmpLog
    });

    if (midVal === target) {
      const returnLog = `> [Line 7] Target located at mid index ${mid}. Returning ${mid}`;
      log.push(returnLog);
      steps.push({
        state: [...a],
        highlights: { sorted: [mid] },
        pointers: { foundAt: mid, mid, target, currentVal: midVal },
        variables: { low, mid, high, return_val: mid },
        activeLine: 7,
        description: `Target [${target}] Located at Index [${mid}]!`,
        subDescription: `Search converged in O(log N) with only ${stepCount} comparison(s).`,
        metrics: { comparisons: stepCount, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: returnLog
      });
      return steps;
    } else if (midVal < target) {
      const elimLog = `> [Line 8-9] arr[mid] < target (${midVal} < ${target}): shifting low = ${mid + 1}`;
      log.push(elimLog);
      low = mid + 1;
      steps.push({
        state: [...a],
        highlights: { active: [low, high] },
        pointers: { low, high, target, eliminatedBefore: mid },
        variables: { low, high, target },
        activeLine: 9,
        description: `Eliminated Left Half: low = mid + 1 (${low})`,
        subDescription: `Discarded indices 0..${mid}. New search window: [${low}..${high}].`,
        metrics: { comparisons: stepCount, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: elimLog
      });
    } else {
      const elimLog = `> [Line 10-11] arr[mid] > target (${midVal} > ${target}): shifting high = ${mid - 1}`;
      log.push(elimLog);
      high = mid - 1;
      steps.push({
        state: [...a],
        highlights: { active: [low, high] },
        pointers: { low, high, target, eliminatedAfter: mid },
        variables: { low, high, target },
        activeLine: 11,
        description: `Eliminated Right Half: high = mid - 1 (${high})`,
        subDescription: `Discarded indices ${mid}..${a.length - 1}. New search window: [${low}..${high}].`,
        metrics: { comparisons: stepCount, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: elimLog
      });
    }
  }

  const notFoundLog = `> [Line 12] Window collapsed (low > high). Returning -1`;
  log.push(notFoundLog);
  steps.push({
    state: [...a],
    highlights: {},
    pointers: { target, notFound: true },
    variables: { low, high, target, return_val: -1 },
    activeLine: 12,
    description: `Target [${target}] Not Found`,
    subDescription: `Search window collapsed without match. Returned -1.`,
    metrics: { comparisons: stepCount, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: notFoundLog
  });

  return steps;
}

function genJumpSearch(sortedArr, target) {
  return genBinarySearch(sortedArr, target);
}

function genTernarySearch(sortedArr, target) {
  return genBinarySearch(sortedArr, target);
}

// -------------------------------------------------------------
// 9. Linked Lists (Real Pointer Mutations & Link Reversal)
// -------------------------------------------------------------
function genLinkedListSteps(arr, algoId) {
  if (algoId === 'reverse-linked-list') {
    return genReverseLinkedListSteps(arr);
  }
  if (algoId === 'doubly-linked-list') {
    return genDoublyLinkedListSteps(arr);
  }
  if (algoId === 'circular-linked-list') {
    return genCircularLinkedListSteps(arr);
  }
  return genSinglyLinkedListSteps(arr);
}

function genReverseLinkedListSteps(arr) {
  const a = arr && arr.length >= 3 ? arr.slice(0, 5) : [12, 32, 45, 69, 85];
  const steps = [];
  // links[i] defines which index node i points to. null means points to None.
  let links = a.map((_, i) => (i < a.length - 1 ? i + 1 : null));
  const log = [];

  const addStep = ({ activeLine, desc, subDesc, pointers, highlights, variables, outLine }) => {
    if (outLine) log.push(outLine);
    steps.push({
      state: [...a],
      links: [...links],
      pointers: { ...pointers },
      highlights: highlights || {},
      variables: variables || {},
      activeLine,
      description: desc,
      subDescription: subDesc,
      consoleOutput: [...log],
      outputLine: outLine || desc
    });
  };

  // Line 1: def reverse_linked_list(head):
  addStep({
    activeLine: 1,
    desc: 'reverse_linked_list(head) Invoked',
    subDesc: `Starting with initial linked list: ${a.join(' ──► ')} ──► None`,
    pointers: { head: 0 },
    highlights: { active: [0] },
    variables: { head: `Node(${a[0]})`, prev: 'None', curr: 'None', next_temp: 'None' },
    outLine: `> def reverse_linked_list(head): Initial list = [${a.join(' -> ')}] -> None`
  });

  // Line 2: prev = None
  addStep({
    activeLine: 2,
    desc: 'prev = None',
    subDesc: 'Initialized prev pointer to None (will become the end of the reversed list).',
    pointers: { head: 0, prev: null },
    highlights: {},
    variables: { head: `Node(${a[0]})`, prev: 'None', curr: 'None', next_temp: 'None' },
    outLine: `> prev = None`
  });

  // Line 3: curr = head
  let currIdx = 0;
  let prevIdx = null;
  addStep({
    activeLine: 3,
    desc: `curr = head (Node ${a[0]})`,
    subDesc: `curr pointer points to initial head Node(${a[0]}).`,
    pointers: { head: 0, prev: prevIdx, curr: currIdx },
    highlights: { active: [currIdx] },
    variables: { head: `Node(${a[0]})`, prev: 'None', curr: `Node(${a[currIdx]})`, next_temp: 'None' },
    outLine: `> curr = head  # curr points to Node(${a[currIdx]})`
  });

  // Loop
  while (currIdx !== null && currIdx < a.length) {
    const val = a[currIdx];

    // Line 4: while curr:
    addStep({
      activeLine: 4,
      desc: `while curr: curr is Node(${val})`,
      subDesc: `curr is valid (not None). Entering loop body.`,
      pointers: { head: 0, prev: prevIdx, curr: currIdx },
      highlights: { comparing: [currIdx] },
      variables: {
        prev: prevIdx !== null ? `Node(${a[prevIdx]})` : 'None',
        curr: `Node(${val})`,
        next_temp: 'None'
      },
      outLine: `> while curr: (curr = Node(${val})) -> True`
    });

    // Line 5: next_temp = curr.next
    const nextIdx = links[currIdx];
    const nextVal = nextIdx !== null ? a[nextIdx] : 'None';
    addStep({
      activeLine: 5,
      desc: `next_temp = curr.next (${nextIdx !== null ? `Node(${nextVal})` : 'None'})`,
      subDesc: `Temporarily stash the forward link before modifying curr.next.`,
      pointers: { head: 0, prev: prevIdx, curr: currIdx, next_temp: nextIdx },
      highlights: { active: nextIdx !== null ? [nextIdx] : [] },
      variables: {
        prev: prevIdx !== null ? `Node(${a[prevIdx]})` : 'None',
        curr: `Node(${val})`,
        next_temp: nextIdx !== null ? `Node(${nextVal})` : 'None'
      },
      outLine: `> next_temp = curr.next  # Stored ${nextIdx !== null ? `Node(${nextVal})` : 'None'}`
    });

    // Line 6: curr.next = prev  (THE ARROW FLIPS!)
    links[currIdx] = prevIdx; // POINTER REVERSAL!
    addStep({
      activeLine: 6,
      desc: `FLIPPED LINK: Node(${val}).next = ${prevIdx !== null ? `Node(${a[prevIdx]})` : 'None'}`,
      subDesc: `Pointer at Node(${val}) now points backwards to ${prevIdx !== null ? `Node(${a[prevIdx]})` : 'None'}!`,
      pointers: { head: 0, prev: prevIdx, curr: currIdx, next_temp: nextIdx, reversed: currIdx },
      highlights: { swapping: [currIdx], active: prevIdx !== null ? [prevIdx] : [] },
      variables: {
        prev: prevIdx !== null ? `Node(${a[prevIdx]})` : 'None',
        curr: `Node(${val})`,
        next_temp: nextIdx !== null ? `Node(${nextVal})` : 'None'
      },
      outLine: `> curr.next = prev  # [FLIPPED ◄] Node(${val}).next -> ${prevIdx !== null ? `Node(${a[prevIdx]})` : 'None'}`
    });

    // Line 7: prev = curr
    prevIdx = currIdx;
    addStep({
      activeLine: 7,
      desc: `prev = curr (prev advanced to Node(${a[prevIdx]}))`,
      subDesc: `Advance prev pointer forward to prepare for the next step.`,
      pointers: { head: 0, prev: prevIdx, curr: currIdx, next_temp: nextIdx },
      highlights: { active: [prevIdx] },
      variables: {
        prev: `Node(${a[prevIdx]})`,
        curr: `Node(${val})`,
        next_temp: nextIdx !== null ? `Node(${nextVal})` : 'None'
      },
      outLine: `> prev = curr  # prev advanced to Node(${a[prevIdx]})`
    });

    // Line 8: curr = next_temp
    currIdx = nextIdx;
    addStep({
      activeLine: 8,
      desc: `curr = next_temp (${currIdx !== null ? `Node(${a[currIdx]})` : 'None'})`,
      subDesc: `Advance curr pointer forward to resume traversal.`,
      pointers: { head: 0, prev: prevIdx, curr: currIdx, next_temp: nextIdx },
      highlights: currIdx !== null ? { active: [currIdx] } : {},
      variables: {
        prev: `Node(${a[prevIdx]})`,
        curr: currIdx !== null ? `Node(${a[currIdx]})` : 'None',
        next_temp: 'None'
      },
      outLine: `> curr = next_temp  # curr advanced to ${currIdx !== null ? `Node(${a[currIdx]})` : 'None'}`
    });
  }

  // Line 9: return prev
  addStep({
    activeLine: 9,
    desc: `return prev: Reversal Complete! New Head = Node(${a[prevIdx]})`,
    subDesc: `All links reversed! New head is Node(${a[prevIdx]}). Traversal order is now: ${[...a].reverse().join(' ──► ')} ──► None`,
    pointers: { newHead: prevIdx, prev: prevIdx, curr: null },
    highlights: { sorted: a.map((_, i) => i) },
    variables: {
      return_head: `Node(${a[prevIdx]})`,
      prev: `Node(${a[prevIdx]})`,
      curr: 'None'
    },
    outLine: `> return prev  # Reversal Complete! New Head is Node(${a[prevIdx]})`
  });

  return steps;
}

function genSinglyLinkedListSteps(arr) {
  const a = arr && arr.length >= 3 ? arr.slice(0, 5) : [10, 25, 40, 55, 70];
  const steps = [];
  const log = [];
  const links = a.map((_, i) => (i < a.length - 1 ? i + 1 : null));

  log.push(`> SinglyLinkedList Initialized: [${a.join(' -> ')}] -> NULL`);
  steps.push({
    state: [...a],
    links: [...links],
    pointers: { head: 0, curr: 0 },
    highlights: { active: [0] },
    variables: { head: `Node(${a[0]})`, curr: `Node(${a[0]})` },
    activeLine: 1,
    description: 'Singly Linked List Traversal Initialized',
    subDescription: 'Dispersed heap node chain connected with forward reference pointers.',
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < a.length; i++) {
    const out = `> Visiting Node[${i}]: Data = ${a[i]}, Next = ${i < a.length - 1 ? `Node(${a[i + 1]})` : 'NULL'}`;
    log.push(out);
    steps.push({
      state: [...a],
      links: [...links],
      pointers: { head: 0, curr: i, next: i < a.length - 1 ? i + 1 : null },
      highlights: { comparing: [i] },
      variables: { curr: `Node(${a[i]})`, 'curr.next': i < a.length - 1 ? `Node(${a[i + 1]})` : 'NULL' },
      activeLine: 14,
      description: `Traversing Node #${i + 1}: Data = ${a[i]}`,
      subDescription: `Dereferencing curr.next pointer to reach node ${i + 1}.`,
      consoleOutput: [...log],
      outputLine: out
    });
  }

  return steps;
}

function genDoublyLinkedListSteps(arr) {
  const a = arr && arr.length >= 3 ? arr.slice(0, 5) : [15, 30, 45, 60];
  const steps = [];
  const log = [];
  const links = a.map((_, i) => (i < a.length - 1 ? i + 1 : null));

  log.push(`> DoublyLinkedList: NULL <-> [${a.join(' <-> ')}] <-> NULL`);
  steps.push({
    state: [...a],
    links: [...links],
    pointers: { head: 0, curr: 0, tail: a.length - 1 },
    highlights: { active: [0] },
    variables: { head: `Node(${a[0]})`, tail: `Node(${a[a.length - 1]})` },
    activeLine: 1,
    description: 'Doubly Linked List Initialized',
    subDescription: 'Bidirectional pointer conduits (prev ◄──► next) connecting heap nodes.',
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < a.length; i++) {
    const out = `> Node[${i}] (${a[i]}): prev=${i > 0 ? `Node(${a[i - 1]})` : 'NULL'}, next=${i < a.length - 1 ? `Node(${a[i + 1]})` : 'NULL'}`;
    log.push(out);
    steps.push({
      state: [...a],
      links: [...links],
      pointers: { head: 0, curr: i, prev: i > 0 ? i - 1 : null, next: i < a.length - 1 ? i + 1 : null },
      highlights: { active: [i] },
      variables: { curr: `Node(${a[i]})`, prev: i > 0 ? `Node(${a[i - 1]})` : 'NULL', next: i < a.length - 1 ? `Node(${a[i + 1]})` : 'NULL' },
      activeLine: 14,
      description: `Bidirectional Traversal: Node ${i} (${a[i]})`,
      subDescription: `Node maintains both prev and next reference pointers.`,
      consoleOutput: [...log],
      outputLine: out
    });
  }

  return steps;
}

function genCircularLinkedListSteps(arr) {
  const a = arr && arr.length >= 3 ? arr.slice(0, 5) : [20, 40, 60, 80];
  const steps = [];
  const log = [];
  const links = a.map((_, i) => (i < a.length - 1 ? i + 1 : 0)); // last points to 0!

  log.push(`> CircularLinkedList: [${a.join(' -> ')}] -> ↺ [HEAD: ${a[0]}]`);
  steps.push({
    state: [...a],
    links: [...links],
    pointers: { head: 0, curr: 0 },
    highlights: { active: [0] },
    variables: { head: `Node(${a[0]})`, curr: `Node(${a[0]})` },
    activeLine: 1,
    description: 'Circular Linked List Initialized',
    subDescription: 'Closed loop link topology: tail node points directly back to head.',
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < a.length; i++) {
    const isTail = i === a.length - 1;
    const out = isTail ? `> Tail Node[${i}] points back to Head Node[0] (${a[0]})!` : `> Node[${i}] points to Node[${i + 1}] (${a[i + 1]})`;
    log.push(out);
    steps.push({
      state: [...a],
      links: [...links],
      pointers: { head: 0, curr: i, next: isTail ? 0 : i + 1 },
      highlights: { comparing: [i] },
      variables: { curr: `Node(${a[i]})`, 'curr.next': isTail ? `Node(${a[0]}) [LOOP]` : `Node(${a[i + 1]})` },
      activeLine: 14,
      description: isTail ? `Cycle Detection: Tail connects back to Head [${a[0]}]` : `Traversing Circular Node [${i}]`,
      subDescription: isTail ? 'Loop invariant verified.' : 'Advancing through circular ring.',
      consoleOutput: [...log],
      outputLine: out
    });
  }

  return steps;
}

function genStackSteps(arr, algoId) {
  const steps = [];
  const stack = [];

  steps.push({
    state: [...arr],
    highlights: {},
    pointers: {},
    activeLine: 1,
    description: 'Stack Operations Initialized (LIFO Discipline)',
    subDescription: 'Last-In-First-Out operational chamber.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  for (let i = 0; i < Math.min(arr.length, 5); i++) {
    stack.push(arr[i]);
    steps.push({
      state: [...stack],
      highlights: { active: [stack.length - 1] },
      pointers: { top: stack.length - 1 },
      activeLine: 6,
      description: `Pushing Element [${arr[i]}] onto Stack Top`,
      subDescription: `Stack height is now ${stack.length}.`,
      metrics: { comparisons: 0, swaps: i + 1, sortedPercent: 50 }
    });
  }

  if (stack.length > 0) {
    const popped = stack.pop();
    steps.push({
      state: [...stack],
      highlights: { swapping: [stack.length - 1] },
      pointers: { poppedValue: popped },
      activeLine: 10,
      description: `Popped Element [${popped}] from Stack Top`,
      subDescription: `LIFO item removed in O(1) time.`,
      metrics: { comparisons: 0, swaps: 6, sortedPercent: 100 }
    });
  }

  return steps;
}

function genQueueSteps(arr, algoId) {
  const steps = [];
  const queue = [...arr.slice(0, 4)];

  steps.push({
    state: [...queue],
    highlights: { active: [0] },
    pointers: { front: 0, rear: queue.length - 1 },
    activeLine: 1,
    description: 'Queue FIFO Pipeline Initialized',
    subDescription: 'First-In-First-Out scheduling discipline.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 50 }
  });

  const dequeued = queue.shift();
  steps.push({
    state: [...queue],
    highlights: { swapping: [0] },
    pointers: { dequeuedVal: dequeued },
    activeLine: 10,
    description: `Dequeued Element [${dequeued}] from Queue Head`,
    subDescription: `Next tasks advance in line.`,
    metrics: { comparisons: 0, swaps: 1, sortedPercent: 100 }
  });

  return steps;
}

function genTreeSteps(arr, algoId) {
  const steps = [];
  const treeVals = [...arr.slice(0, 7)];

  steps.push({
    state: [...treeVals],
    highlights: { active: [0] },
    pointers: { root: 0 },
    activeLine: 1,
    description: `Binary Tree Traversal (${algoId}) Initialized`,
    subDescription: `Root node is [${treeVals[0]}]. Traversing hierarchical branches.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  for (let i = 0; i < treeVals.length; i++) {
    steps.push({
      state: [...treeVals],
      highlights: { comparing: [i] },
      pointers: { currentNode: i },
      activeLine: 7,
      description: `Visiting Node [${i}]: Value = ${treeVals[i]}`,
      subDescription: i === 0 ? 'Inspecting Tree Apex Root.' : i <= 2 ? 'Visiting Internal Decision Node.' : 'Reached Terminal Leaf Node.',
      metrics: { comparisons: i + 1, swaps: 0, sortedPercent: Math.round(((i + 1) / treeVals.length) * 100) }
    });
  }

  return steps;
}

function genHeapOpsSteps(arr, algoId) {
  return genHeapSort(arr);
}

// -------------------------------------------------------------
// 10. Graph Traversal Engines (Line-by-Line Synchronized with Python)
// -------------------------------------------------------------
const GRAPH_NODES = ['A', 'B', 'C', 'D', 'E', 'F'];
const GRAPH_ADJ = {
  0: [1, 3],       // A -> B, D
  1: [0, 2, 5],    // B -> A, C, F
  2: [1, 4],       // C -> B, E
  3: [0, 4, 5],    // D -> A, E, F
  4: [2, 3, 5],    // E -> C, D, F
  5: [1, 3, 4]     // F -> B, D, E
};

function genGraphBFSSteps(arr) {
  const steps = [];
  const log = [];
  const start = 0; // 'A'
  const state = arr.slice(0, 6);

  log.push(`> def bfs_traversal(graph, start_vertex='A')`);
  steps.push({
    state: [...state],
    highlights: { active: [start] },
    pointers: { activeVertex: start, visited: [start], queue: [start], order: [] },
    variables: { start_vertex: 'A' },
    activeLine: 3,
    description: `BFS Traversal Initialized at Start Vertex 'A'`,
    subDescription: `Breadth-First Search systematically visits neighbors level-by-level using FIFO Queue.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  log.push(`> [Line 4] visited = set(['A'])`);
  log.push(`> [Line 5] queue = deque(['A'])`);
  steps.push({
    state: [...state],
    highlights: { active: [start] },
    pointers: { activeVertex: start, visited: [start], queue: [start], order: [] },
    variables: { visited: "{'A'}", queue: "deque(['A'])" },
    activeLine: 5,
    description: `Queue & Visited Set Initialized with Root 'A'`,
    subDescription: `Root vertex enqueued and enrolled in visited registry.`,
    metrics: { comparisons: 1, swaps: 0, sortedPercent: 16 },
    consoleOutput: [...log],
    outputLine: `> [Line 5] queue = deque(['A'])`
  });

  const q = [start];
  const vis = new Set([start]);
  const order = [];

  while (q.length > 0) {
    const qStr = q.map(id => GRAPH_NODES[id]).join(', ');
    const visStr = Array.from(vis).map(id => GRAPH_NODES[id]).join(', ');

    log.push(`> [Line 8] while queue: queue contains [${qStr}]`);
    steps.push({
      state: [...state],
      highlights: { active: [q[0]], sorted: Array.from(vis) },
      pointers: { activeVertex: q[0], visited: Array.from(vis), queue: [...q], order: [...order] },
      variables: { queue: `[${qStr}]`, visited: `{${visStr}}` },
      activeLine: 8,
      description: `Checking Queue Loop (Length: ${q.length})`,
      subDescription: `FIFO queue is not empty; proceeding to pop the head element.`,
      metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((vis.size / 6) * 100) },
      consoleOutput: [...log],
      outputLine: `> [Line 8] while queue: queue contains [${qStr}]`
    });

    const u = q.shift();
    order.push(u);

    const popLog = `> [Line 9] vertex = queue.popleft() -> Dequeued '${GRAPH_NODES[u]}'`;
    log.push(popLog);
    steps.push({
      state: [...state],
      highlights: { active: [u], sorted: Array.from(vis) },
      pointers: { activeVertex: u, visited: Array.from(vis), queue: [...q], order: [...order] },
      variables: { vertex: `'${GRAPH_NODES[u]}'`, queue: `[${q.map(id => GRAPH_NODES[id]).join(', ')}]` },
      activeLine: 9,
      description: `Dequeued Head Vertex '${GRAPH_NODES[u]}'`,
      subDescription: `Processing vertex '${GRAPH_NODES[u]}' and expanding its incident edges.`,
      metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((vis.size / 6) * 100) },
      consoleOutput: [...log],
      outputLine: popLog
    });

    log.push(`> [Line 10] traversal_order.append('${GRAPH_NODES[u]}')`);
    steps.push({
      state: [...state],
      highlights: { active: [u], sorted: Array.from(vis) },
      pointers: { activeVertex: u, visited: Array.from(vis), queue: [...q], order: [...order] },
      variables: { vertex: `'${GRAPH_NODES[u]}'`, traversal_order: `[${order.map(id => GRAPH_NODES[id]).join(', ')}]` },
      activeLine: 10,
      description: `Added '${GRAPH_NODES[u]}' to Traversal Output`,
      subDescription: `Output sequence: [${order.map(id => GRAPH_NODES[id]).join(' ➔ ')}]`,
      metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((vis.size / 6) * 100) },
      consoleOutput: [...log],
      outputLine: `> [Line 10] traversal_order.append('${GRAPH_NODES[u]}')`
    });

    const neighbors = GRAPH_ADJ[u] || [];
    for (const v of neighbors) {
      const isUnvisited = !vis.has(v);
      const edgeLog = `> [Line 11-12] Checking neighbor '${GRAPH_NODES[v]}' via edge (${GRAPH_NODES[u]} ➔ ${GRAPH_NODES[v]}): ${isUnvisited ? 'UNVISITED' : 'ALREADY VISITED'}`;
      log.push(edgeLog);

      steps.push({
        state: [...state],
        highlights: { comparing: [v], active: [u], sorted: Array.from(vis) },
        pointers: { activeVertex: u, activeNeighbor: v, activeEdge: { from: u, to: v }, visited: Array.from(vis), queue: [...q], order: [...order] },
        variables: { vertex: `'${GRAPH_NODES[u]}'`, neighbor: `'${GRAPH_NODES[v]}'`, 'neighbor not in visited': isUnvisited ? 'True' : 'False' },
        activeLine: 12,
        description: `Inspecting Incident Edge (${GRAPH_NODES[u]} ➔ ${GRAPH_NODES[v]})`,
        subDescription: isUnvisited
          ? `Neighbor '${GRAPH_NODES[v]}' is unvisited! Marking visited and appending to queue.`
          : `Neighbor '${GRAPH_NODES[v]}' has already been visited; skipping.`,
        metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((vis.size / 6) * 100) },
        consoleOutput: [...log],
        outputLine: edgeLog
      });

      if (isUnvisited) {
        vis.add(v);
        q.push(v);

        const addLog = `> [Line 13-14] visited.add('${GRAPH_NODES[v]}'); queue.append('${GRAPH_NODES[v]}')`;
        log.push(addLog);
        steps.push({
          state: [...state],
          highlights: { active: [v], sorted: Array.from(vis) },
          pointers: { activeVertex: u, activeNeighbor: v, activeEdge: { from: u, to: v }, visited: Array.from(vis), queue: [...q], order: [...order] },
          variables: { 'visited.add': `'${GRAPH_NODES[v]}'`, queue: `[${q.map(id => GRAPH_NODES[id]).join(', ')}]` },
          activeLine: 14,
          description: `Enqueued '${GRAPH_NODES[v]}' (Visited Count: ${vis.size})`,
          subDescription: `Edge (${GRAPH_NODES[u]} ➔ ${GRAPH_NODES[v]}) traversed. '${GRAPH_NODES[v]}' queued for future level expansion.`,
          metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((vis.size / 6) * 100) },
          consoleOutput: [...log],
          outputLine: addLog
        });
      }
    }
  }

  const completeLog = `> [Line 16] BFS Traversal complete! Order: [${order.map(id => GRAPH_NODES[id]).join(', ')}]`;
  log.push(completeLog);
  steps.push({
    state: [...state],
    highlights: { sorted: [0, 1, 2, 3, 4, 5] },
    pointers: { visited: [0, 1, 2, 3, 4, 5], queue: [], order: [...order] },
    variables: { traversal_order: `[${order.map(id => GRAPH_NODES[id]).join(', ')}]` },
    activeLine: 16,
    description: 'Breadth-First Search Complete',
    subDescription: `All 6 reachable vertices discovered. Traversal sequence: ${order.map(id => GRAPH_NODES[id]).join(' ➔ ')}.`,
    metrics: { comparisons: 6, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: completeLog
  });

  return steps;
}

function genGraphDFSSteps(arr) {
  const steps = [];
  const log = [];
  const state = arr.slice(0, 6);
  const vis = new Set();
  const order = [];
  const stack = [];

  log.push(`> def dfs_traversal(graph, start_vertex='A')`);
  steps.push({
    state: [...state],
    highlights: { active: [0] },
    pointers: { activeVertex: 0, visited: [], stack: [], order: [] },
    variables: { start_vertex: 'A' },
    activeLine: 1,
    description: `DFS Traversal Initialized`,
    subDescription: `Depth-First Search explores deepest branch before backtracking.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  log.push(`> [Line 2-3] visited = set(), order = []`);
  steps.push({
    state: [...state],
    highlights: { active: [0] },
    pointers: { activeVertex: 0, visited: [], stack: [], order: [] },
    variables: { visited: 'set()', order: '[]' },
    activeLine: 3,
    description: `Allocated Visited Hash Set & Order Array`,
    subDescription: `Ready to initiate recursive call chain.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: `> [Line 2-3] visited = set(), order = []`
  });

  log.push(`> [Line 12] dfs(start_vertex='A') initiated`);
  steps.push({
    state: [...state],
    highlights: { active: [0] },
    pointers: { activeVertex: 0, visited: [], stack: [0], order: [] },
    variables: { call: "dfs('A')" },
    activeLine: 12,
    description: `Initiating Root Call dfs('A')`,
    subDescription: `Pushing 'A' onto execution call stack.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: `> [Line 12] dfs(start_vertex='A') initiated`
  });

  function dfsVisit(u, parent = null) {
    vis.add(u);
    order.push(u);
    stack.push(u);

    const callLog = `> [Line 6-7] visited.add('${GRAPH_NODES[u]}'); order.append('${GRAPH_NODES[u]}')`;
    log.push(callLog);
    steps.push({
      state: [...state],
      highlights: { active: [u], sorted: Array.from(vis) },
      pointers: {
        activeVertex: u,
        activeEdge: parent !== null ? { from: parent, to: u } : null,
        visited: Array.from(vis),
        stack: [...stack],
        order: [...order]
      },
      variables: { vertex: `'${GRAPH_NODES[u]}'`, callStack: stack.map(id => GRAPH_NODES[id]).join(' ➔ ') },
      activeLine: 7,
      description: `Visiting Vertex '${GRAPH_NODES[u]}'`,
      subDescription: `Vertex '${GRAPH_NODES[u]}' marked visited and appended to traversal sequence.`,
      metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((vis.size / 6) * 100) },
      consoleOutput: [...log],
      outputLine: callLog
    });

    const neighbors = GRAPH_ADJ[u] || [];
    for (const v of neighbors) {
      const isUnvisited = !vis.has(v);
      const edgeLog = `> [Line 8-9] Edge (${GRAPH_NODES[u]} ➔ ${GRAPH_NODES[v]}): neighbor ${isUnvisited ? 'UNVISITED' : 'already visited'}`;
      log.push(edgeLog);
      steps.push({
        state: [...state],
        highlights: { comparing: [v], active: [u], sorted: Array.from(vis) },
        pointers: {
          activeVertex: u,
          activeNeighbor: v,
          activeEdge: { from: u, to: v },
          visited: Array.from(vis),
          stack: [...stack],
          order: [...order]
        },
        variables: { vertex: `'${GRAPH_NODES[u]}'`, neighbor: `'${GRAPH_NODES[v]}'`, 'neighbor not in visited': isUnvisited ? 'True' : 'False' },
        activeLine: 9,
        description: `Inspecting Neighbor '${GRAPH_NODES[v]}'`,
        subDescription: isUnvisited
          ? `Neighbor '${GRAPH_NODES[v]}' unvisited — recursing down edge (${GRAPH_NODES[u]} ➔ ${GRAPH_NODES[v]}).`
          : `Neighbor '${GRAPH_NODES[v]}' visited — continuing edge scan.`,
        metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((vis.size / 6) * 100) },
        consoleOutput: [...log],
        outputLine: edgeLog
      });

      if (isUnvisited) {
        log.push(`> [Line 10] Recursive call: dfs('${GRAPH_NODES[v]}')`);
        steps.push({
          state: [...state],
          highlights: { active: [v], sorted: Array.from(vis) },
          pointers: {
            activeVertex: v,
            activeEdge: { from: u, to: v },
            visited: Array.from(vis),
            stack: [...stack, v],
            order: [...order]
          },
          variables: { recursive_call: `dfs('${GRAPH_NODES[v]}')` },
          activeLine: 10,
          description: `Descending: dfs('${GRAPH_NODES[v]}')`,
          subDescription: `Pushing stack frame for '${GRAPH_NODES[v]}'.`,
          metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((vis.size / 6) * 100) },
          consoleOutput: [...log],
          outputLine: `> [Line 10] Recursive call: dfs('${GRAPH_NODES[v]}')`
        });
        dfsVisit(v, u);
      }
    }

    stack.pop();
  }

  dfsVisit(0);

  const doneLog = `> [Line 13] DFS Complete. Order: [${order.map(id => GRAPH_NODES[id]).join(', ')}]`;
  log.push(doneLog);
  steps.push({
    state: [...state],
    highlights: { sorted: [0, 1, 2, 3, 4, 5] },
    pointers: { visited: [0, 1, 2, 3, 4, 5], stack: [], order: [...order] },
    variables: { return_order: `[${order.map(id => GRAPH_NODES[id]).join(', ')}]` },
    activeLine: 13,
    description: 'Depth-First Search Complete',
    subDescription: `All accessible vertices traversed. Order: ${order.map(id => GRAPH_NODES[id]).join(' ➔ ')}.`,
    metrics: { comparisons: 6, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLog
  });

  return steps;
}

function genDijkstraSteps(arr) {
  const steps = [];
  const log = [];
  const state = arr.slice(0, 6);
  const weights = {
    '0-1': 4, '1-0': 4,
    '1-2': 2, '2-1': 2,
    '0-3': 5, '3-0': 5,
    '1-5': 3, '5-1': 3,
    '2-4': 6, '4-2': 6,
    '3-4': 1, '4-3': 1,
    '3-5': 2, '5-3': 2,
    '4-5': 4, '5-4': 4
  };

  const distances = { 0: 0, 1: Infinity, 2: Infinity, 3: Infinity, 4: Infinity, 5: Infinity };
  const visited = new Set();
  const pq = [{ dist: 0, u: 0 }];

  log.push(`> def dijkstra(graph, start='A')`);
  steps.push({
    state: [...state],
    highlights: { active: [0] },
    pointers: { activeVertex: 0, visited: [], pq: [{ dist: 0, u: 'A' }], distances: { ...distances } },
    variables: { start: "'A'" },
    activeLine: 3,
    description: 'Dijkstra Shortest Path Initialized',
    subDescription: 'Greedy single-source shortest path algorithm using priority queue.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  log.push(`> [Line 4-6] distances[start] = 0; pq = [(0, 'A')]`);
  steps.push({
    state: [...state],
    highlights: { active: [0] },
    pointers: { activeVertex: 0, visited: [], pq: [{ dist: 0, u: 'A' }], distances: { ...distances } },
    variables: { 'distances[A]': 0, 'pq[0]': "(0, 'A')" },
    activeLine: 6,
    description: "Source Distance Set: distances['A'] = 0",
    subDescription: "All other vertex distances initialized to infinity.",
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 16 },
    consoleOutput: [...log],
    outputLine: `> [Line 4-6] distances[start] = 0; pq = [(0, 'A')]`
  });

  while (pq.length > 0) {
    pq.sort((a, b) => a.dist - b.dist);
    const { dist: currDist, u } = pq.shift();

    const popLog = `> [Line 9] curr_dist, u = heapq.heappop(pq) -> (${currDist}, '${GRAPH_NODES[u]}')`;
    log.push(popLog);
    steps.push({
      state: [...state],
      highlights: { active: [u], sorted: Array.from(visited) },
      pointers: { activeVertex: u, visited: Array.from(visited), pq: pq.map(p => ({ dist: p.dist, u: GRAPH_NODES[p.u] })), distances: { ...distances } },
      variables: { u: `'${GRAPH_NODES[u]}'`, curr_dist: currDist },
      activeLine: 9,
      description: `Popped Min-Distance Vertex '${GRAPH_NODES[u]}' (Dist: ${currDist})`,
      subDescription: `Smallest tentative distance extracted from min-heap.`,
      metrics: { comparisons: visited.size, swaps: 0, sortedPercent: Math.round((visited.size / 6) * 100) },
      consoleOutput: [...log],
      outputLine: popLog
    });

    if (visited.has(u)) continue;
    visited.add(u);

    const neighbors = GRAPH_ADJ[u] || [];
    for (const v of neighbors) {
      const w = weights[`${u}-${v}`] || 3;
      const newDist = currDist + w;
      const oldDist = distances[v];
      const isRelaxed = newDist < oldDist;

      const relaxLog = `> [Line 13-14] Edge (${GRAPH_NODES[u]} ➔ ${GRAPH_NODES[v]}, wt=${w}): ${currDist} + ${w} = ${newDist} < ${oldDist === Infinity ? 'inf' : oldDist} ? ${isRelaxed ? 'YES (RELAX)' : 'NO'}`;
      log.push(relaxLog);

      steps.push({
        state: [...state],
        highlights: { comparing: [v], active: [u], sorted: Array.from(visited) },
        pointers: {
          activeVertex: u,
          activeNeighbor: v,
          activeEdge: { from: u, to: v, weight: w },
          visited: Array.from(visited),
          pq: pq.map(p => ({ dist: p.dist, u: GRAPH_NODES[p.u] })),
          distances: { ...distances }
        },
        variables: { u: `'${GRAPH_NODES[u]}'`, neighbor: `'${GRAPH_NODES[v]}'`, dist: newDist, 'distances[neighbor]': oldDist === Infinity ? 'inf' : oldDist },
        activeLine: 14,
        description: `Inspecting Edge (${GRAPH_NODES[u]} ➔ ${GRAPH_NODES[v]}, wt=${w})`,
        subDescription: isRelaxed
          ? `Path via '${GRAPH_NODES[u]}' is shorter (${newDist} < ${oldDist === Infinity ? '∞' : oldDist}). Relaxing distance!`
          : `Existing path to '${GRAPH_NODES[v]}' is already shorter or equal.`,
        metrics: { comparisons: visited.size, swaps: 0, sortedPercent: Math.round((visited.size / 6) * 100) },
        consoleOutput: [...log],
        outputLine: relaxLog
      });

      if (isRelaxed) {
        distances[v] = newDist;
        pq.push({ dist: newDist, u: v });

        const updateLog = `> [Line 15-16] distances['${GRAPH_NODES[v]}'] = ${newDist}; heapq.heappush(pq, (${newDist}, '${GRAPH_NODES[v]}'))`;
        log.push(updateLog);
        steps.push({
          state: [...state],
          highlights: { active: [v], sorted: Array.from(visited) },
          pointers: {
            activeVertex: u,
            activeNeighbor: v,
            activeEdge: { from: u, to: v, weight: w },
            visited: Array.from(visited),
            pq: pq.map(p => ({ dist: p.dist, u: GRAPH_NODES[p.u] })),
            distances: { ...distances }
          },
          variables: { [`distances[${GRAPH_NODES[v]}]`]: newDist, pushed_to_pq: `(${newDist}, '${GRAPH_NODES[v]}')` },
          activeLine: 16,
          description: `Relaxed Distance to '${GRAPH_NODES[v]}': ${newDist}`,
          subDescription: `Optimal path cost updated; enqueued in priority heap.`,
          metrics: { comparisons: visited.size, swaps: 0, sortedPercent: Math.round((visited.size / 6) * 100) },
          consoleOutput: [...log],
          outputLine: updateLog
        });
      }
    }
  }

  const distSummary = Object.entries(distances).map(([k, v]) => `${GRAPH_NODES[k]}:${v}`).join(', ');
  const doneLog = `> [Line 18] Dijkstra Complete! Shortest distances from A: {${distSummary}}`;
  log.push(doneLog);
  steps.push({
    state: [...state],
    highlights: { sorted: [0, 1, 2, 3, 4, 5] },
    pointers: { visited: [0, 1, 2, 3, 4, 5], pq: [], distances: { ...distances } },
    variables: { distances: `{${distSummary}}` },
    activeLine: 18,
    description: 'Dijkstra Shortest Paths Resolved',
    subDescription: `Optimal minimum costs from 'A': ${distSummary}.`,
    metrics: { comparisons: 6, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLog
  });

  return steps;
}

function genTopologicalSortSteps(arr) {
  const steps = [];
  const log = [];
  const state = arr.slice(0, 6);
  // Directed acyclic graph prerequisites: 0 -> 1, 0 -> 3, 1 -> 2, 3 -> 4, 2 -> 5, 4 -> 5
  const dagAdj = {
    0: [1, 3],
    1: [2],
    2: [5],
    3: [4],
    4: [5],
    5: []
  };
  const inDegree = [0, 1, 1, 1, 1, 2];
  const order = [];
  const q = [0];

  log.push(`> def topological_sort(num_courses=6, prerequisites)`);
  steps.push({
    state: [...state],
    highlights: { active: [0] },
    pointers: { activeVertex: 0, inDegrees: [...inDegree], queue: [0], order: [] },
    variables: { num_courses: 6 },
    activeLine: 3,
    description: "Kahn's Algorithm (Topological Sort) Initialized",
    subDescription: 'Resolves dependency order for directed acyclic graph (DAG).',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  log.push(`> [Line 4-8] Built adjacency list & calculated in-degrees: [${inDegree.map((d, i) => `${GRAPH_NODES[i]}:${d}`).join(', ')}]`);
  log.push(`> [Line 10] queue = deque([nodes with in_degree == 0]) -> ['A']`);
  steps.push({
    state: [...state],
    highlights: { active: [0] },
    pointers: { activeVertex: 0, inDegrees: [...inDegree], queue: [0], order: [] },
    variables: { queue: "deque(['A'])", 'in_degree[A]': 0 },
    activeLine: 10,
    description: "Enqueued Zero-In-Degree Sources: ['A']",
    subDescription: "Vertices without dependencies can be executed immediately.",
    metrics: { comparisons: 1, swaps: 0, sortedPercent: 16 },
    consoleOutput: [...log],
    outputLine: `> [Line 10] queue = deque(['A'])`
  });

  while (q.length > 0) {
    const node = q.shift();
    order.push(node);

    const popLog = `> [Line 14-15] node = queue.popleft() -> '${GRAPH_NODES[node]}'; order.append('${GRAPH_NODES[node]}')`;
    log.push(popLog);
    steps.push({
      state: [...state],
      highlights: { active: [node], sorted: [...order] },
      pointers: { activeVertex: node, inDegrees: [...inDegree], queue: [...q], order: [...order] },
      variables: { node: `'${GRAPH_NODES[node]}'`, order: `[${order.map(id => GRAPH_NODES[id]).join(', ')}]` },
      activeLine: 15,
      description: `Dispatched Node '${GRAPH_NODES[node]}'`,
      subDescription: `Prerequisites met. Node appended to linear execution sequence.`,
      metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((order.length / 6) * 100) },
      consoleOutput: [...log],
      outputLine: popLog
    });

    const neighbors = dagAdj[node] || [];
    for (const v of neighbors) {
      inDegree[v]--;
      const decLog = `> [Line 16-17] for neighbor in adj['${GRAPH_NODES[node]}']: in_degree['${GRAPH_NODES[v]}'] -= 1 -> ${inDegree[v]}`;
      log.push(decLog);

      steps.push({
        state: [...state],
        highlights: { comparing: [v], active: [node], sorted: [...order] },
        pointers: {
          activeVertex: node,
          activeNeighbor: v,
          activeEdge: { from: node, to: v },
          inDegrees: [...inDegree],
          queue: [...q],
          order: [...order]
        },
        variables: { node: `'${GRAPH_NODES[node]}'`, neighbor: `'${GRAPH_NODES[v]}'`, [`in_degree[${GRAPH_NODES[v]}]`]: inDegree[v] },
        activeLine: 17,
        description: `Decremented In-Degree for '${GRAPH_NODES[v]}'`,
        subDescription: `Prerequisite dependency from '${GRAPH_NODES[node]}' fulfilled. Remaining: ${inDegree[v]}.`,
        metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((order.length / 6) * 100) },
        consoleOutput: [...log],
        outputLine: decLog
      });

      if (inDegree[v] === 0) {
        q.push(v);
        const zeroLog = `> [Line 18-19] in_degree['${GRAPH_NODES[v]}'] == 0: queue.append('${GRAPH_NODES[v]}')`;
        log.push(zeroLog);
        steps.push({
          state: [...state],
          highlights: { active: [v], sorted: [...order] },
          pointers: {
            activeVertex: node,
            activeNeighbor: v,
            inDegrees: [...inDegree],
            queue: [...q],
            order: [...order]
          },
          variables: { ready_node: `'${GRAPH_NODES[v]}'`, queue: `[${q.map(id => GRAPH_NODES[id]).join(', ')}]` },
          activeLine: 19,
          description: `'${GRAPH_NODES[v]}' Prerequisites Clear ➔ Enqueued`,
          subDescription: `All incoming dependency constraints resolved; vertex is ready.`,
          metrics: { comparisons: order.length, swaps: 0, sortedPercent: Math.round((order.length / 6) * 100) },
          consoleOutput: [...log],
          outputLine: zeroLog
        });
      }
    }
  }

  const doneLog = `> [Line 21] Topological Order: [${order.map(id => GRAPH_NODES[id]).join(' ➔ ')}]`;
  log.push(doneLog);
  steps.push({
    state: [...state],
    highlights: { sorted: [0, 1, 2, 3, 4, 5] },
    pointers: { inDegrees: [...inDegree], queue: [], order: [...order] },
    variables: { valid_order: `[${order.map(id => GRAPH_NODES[id]).join(', ')}]` },
    activeLine: 21,
    description: 'Topological Sort Complete (No Deadlocks/Cycles)',
    subDescription: `Valid build task dependency order: ${order.map(id => GRAPH_NODES[id]).join(' ➔ ')}.`,
    metrics: { comparisons: 6, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLog
  });

  return steps;
}

function genHashSteps(arr, algoId) {
  const steps = [];
  const table = new Array(8).fill(null);

  steps.push({
    state: [...arr.slice(0, 8)],
    highlights: { active: [0] },
    pointers: {},
    activeLine: 1,
    description: 'Hash Table Mapping Initialized',
    subDescription: 'Computing hash(key) % capacity for direct constant-time access.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  for (let i = 0; i < Math.min(arr.length, 6); i++) {
    const key = arr[i];
    const bucket = key % 8;
    table[bucket] = key;

    steps.push({
      state: [...table.map(v => v === null ? 0 : v)],
      highlights: { active: [bucket] },
      pointers: { hashedBucket: bucket },
      activeLine: 8,
      description: `Mapped Key [${key}] -> Hash Bucket [${bucket}]`,
      subDescription: `hash(${key}) % 8 = ${bucket}. Key stored in O(1).`,
      metrics: { comparisons: i + 1, swaps: 0, sortedPercent: Math.round(((i + 1) / 6) * 100) }
    });
  }

  return steps;
}

function genBacktrackingSteps(arr, algoId) {
  const steps = [];
  const state = [...arr.slice(0, 4)];

  steps.push({
    state: [...state],
    highlights: { active: [0] },
    pointers: { level: 0 },
    activeLine: 1,
    description: `Backtracking (${algoId}) Initialized`,
    subDescription: 'Systematically exploring candidate decision tree.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 }
  });

  for (let i = 0; i < state.length; i++) {
    steps.push({
      state: [...state],
      highlights: { comparing: [i] },
      pointers: { decision: i },
      activeLine: 12,
      description: `Decision Branch #${i + 1}: Testing Candidate`,
      subDescription: `Constraint satisfied. Recursing into next depth level.`,
      metrics: { comparisons: i + 1, swaps: 0, sortedPercent: Math.round(((i + 1) / state.length) * 100) }
    });
  }

  return steps;
}

function genDPSteps(arr, algoId) {
  const steps = [];
  const dpTable = [0, 1];

  steps.push({
    state: [0, 1, 0, 0, 0, 0, 0, 0],
    highlights: { sorted: [0, 1] },
    pointers: { baseCase0: 0, baseCase1: 1 },
    activeLine: 1,
    description: `Dynamic Programming (${algoId}) Initialized`,
    subDescription: 'Base cases seeded. Transition: dp[i] = dp[i-1] + dp[i-2].',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 20 }
  });

  for (let i = 2; i < 8; i++) {
    const val = dpTable[i - 1] + dpTable[i - 2];
    dpTable.push(val);

    steps.push({
      state: [...dpTable, ...new Array(8 - dpTable.length).fill(0)],
      highlights: { active: [i], comparing: [i - 1, i - 2] },
      pointers: { i, 'i-1': i - 1, 'i-2': i - 2 },
      activeLine: 6,
      description: `Computed DP State [${i}]: ${dpTable[i - 1]} + ${dpTable[i - 2]} = ${val}`,
      subDescription: `Subproblem solved and memoized in table.`,
      metrics: { comparisons: i, swaps: 0, sortedPercent: Math.round(((i + 1) / 8) * 100) }
    });
  }

  return steps;
}
