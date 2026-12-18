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
      return genHeapSort(arr, 'heap-sort');
    case 'heap-sort-algo':
      return genHeapSort(arr, 'heap-sort-algo');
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
        activeLine: 6,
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
          activeLine: 7,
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

  log.push(`> return [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    variables: { sorted: 'True' },
    activeLine: 11,
    description: 'Bubble Sort Complete',
    subDescription: `All ${n} elements sorted in ascending order.`,
    metrics: { comparisons, swaps, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: `> return [${a.join(', ')}]`
  });

  return steps;
}

// -------------------------------------------------------------
// 2. Selection Sort
// -------------------------------------------------------------
function genSelectionSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  const log = [];
  let comparisons = 0;
  let swaps = 0;
  const sorted = [];

  log.push(`> def selection_sort(arr): Initial array = [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { i: 0 },
    variables: { n, i: 0, min_idx: 0 },
    activeLine: 1,
    description: 'Selection Sort Initialized',
    subDescription: 'Finding the minimum element in unsorted suffix and swapping to current slot.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    const initMinLine = `> Pass #${i + 1}: min_idx = ${i} (val=${a[i]})`;
    log.push(initMinLine);
    steps.push({
      state: [...a],
      highlights: { active: [i], sorted: [...sorted] },
      pointers: { i, minIdx },
      variables: { n, i, min_idx: minIdx, 'arr[min_idx]': a[minIdx] },
      activeLine: 4,
      description: `Pass #${i + 1}: Assuming minimum at index [${i}] (value: ${a[i]})`,
      subDescription: `Scanning remaining elements from ${i + 1} to ${n - 1}.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
      consoleOutput: [...log],
      outputLine: initMinLine
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const isNewMin = a[j] < a[minIdx];
      const cmpLine = `> Compare arr[${j}]=${a[j]} < arr[${minIdx}]=${a[minIdx]} -> ${isNewMin ? 'True' : 'False'}`;
      log.push(cmpLine);
      steps.push({
        state: [...a],
        highlights: { comparing: [j, minIdx], sorted: [...sorted] },
        pointers: { i, j, minIdx },
        variables: { i, j, min_idx: minIdx, 'arr[j]': a[j], 'arr[min_idx]': a[minIdx] },
        activeLine: 6,
        description: `Inspecting [${j}] (${a[j]}) vs Current Min [${minIdx}] (${a[minIdx]})`,
        subDescription: isNewMin ? `Found smaller element! New minimum index is [${j}].` : `Element ${a[j]} ≥ ${a[minIdx]}, continuing scan.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
        consoleOutput: [...log],
        outputLine: cmpLine
      });

      if (isNewMin) {
        minIdx = j;
        const updLine = `> min_idx = ${j} (new min = ${a[minIdx]})`;
        log.push(updLine);
        steps.push({
          state: [...a],
          highlights: { active: [minIdx], sorted: [...sorted] },
          pointers: { i, j, minIdx },
          variables: { i, j, min_idx: minIdx, 'arr[min_idx]': a[minIdx] },
          activeLine: 7,
          description: `Updated Minimum Index to [${minIdx}] (${a[minIdx]})`,
          subDescription: `Continuing scan for any smaller value.`,
          metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
          consoleOutput: [...log],
          outputLine: updLine
        });
      }
    }

    if (minIdx !== i) {
      swaps++;
      const tmp = a[i];
      a[i] = a[minIdx];
      a[minIdx] = tmp;

      const swapLine = `> Swapped arr[${i}] (${a[i]}) <-> arr[${minIdx}] (${a[minIdx]})`;
      log.push(swapLine);
      steps.push({
        state: [...a],
        highlights: { swapping: [i, minIdx], sorted: [...sorted] },
        pointers: { i, minIdx },
        variables: { i, min_idx: minIdx, 'arr[i]': a[i], 'arr[min_idx]': a[minIdx] },
        activeLine: 8,
        description: `Swapping minimum [${a[i]}] into sorted position [${i}]`,
        subDescription: `Minimum item relocated to prefix index ${i}.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
        consoleOutput: [...log],
        outputLine: swapLine
      });
    }

    sorted.push(i);
    const settledLine = `> Settled index ${i} = ${a[i]} (sorted: ${sorted.length}/${n})`;
    log.push(settledLine);
    steps.push({
      state: [...a],
      highlights: { sorted: [...sorted] },
      pointers: { i },
      variables: { i, sortedCount: sorted.length, n },
      activeLine: i === n - 1 ? 9 : 3,
      description: `Prefix [0..${i}] is Now Fully Sorted`,
      subDescription: `Sorted boundary advanced.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
      consoleOutput: [...log],
      outputLine: settledLine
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
  const log = [];
  let comparisons = 0;
  let swaps = 0;
  const sorted = [0];

  log.push(`> def insertion_sort(arr): Initial array = [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { sorted: [0] },
    pointers: { i: 1 },
    variables: { n, i: 1, key: a[1] ?? a[0], j: 0 },
    visualMeta: { mode: 'insertion', liftedKey: null, gapIdx: null, sortedPrefixEnd: 0 },
    activeLine: 1,
    description: 'Insertion Sort Initialized',
    subDescription: 'Prefix of length 1 (element at index 0) is trivially sorted.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: Math.round((1 / n) * 100) },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;

    const keyLine = `> i = ${i}, key = arr[${i}] = ${key}, j = ${j}`;
    log.push(keyLine);
    steps.push({
      state: [...a],
      highlights: { active: [i], sorted: [...sorted] },
      pointers: { i, keyIndex: i },
      variables: { i, key, j },
      visualMeta: { mode: 'insertion', liftedKey: key, gapIdx: i, sortedPrefixEnd: i - 1 },
      activeLine: 3,
      description: `Lifted Key [${key}] from Index [${i}]`,
      subDescription: `Scanning sorted prefix [0..${i - 1}] to find insertion slot.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
      consoleOutput: [...log],
      outputLine: keyLine
    });

    while (j >= 0 && a[j] > key) {
      comparisons++;
      const shiftedVal = a[j];
      a[j + 1] = shiftedVal;
      swaps++;

      const shiftLine = `> arr[${j}]=${shiftedVal} > key=${key}: shifted to index ${j + 1}`;
      log.push(shiftLine);
      steps.push({
        state: [...a],
        highlights: { comparing: [j], swapping: [j + 1], sorted: [...sorted] },
        pointers: { i, j, 'j+1': j + 1 },
        variables: { i, key, j, 'arr[j]': shiftedVal },
        visualMeta: { mode: 'insertion', liftedKey: key, gapIdx: j, sortedPrefixEnd: i },
        activeLine: 6,
        description: `Shifted [${shiftedVal}] Rightward: ${shiftedVal} > Key (${key})`,
        subDescription: `Gap moved to index ${j} while ${key} hovers above.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
        consoleOutput: [...log],
        outputLine: shiftLine
      });
      j--;
    }

    if (j >= 0) comparisons++;
    a[j + 1] = key;
    sorted.push(i);

    const insLine = `> Inserted key=${key} at arr[${j + 1}]`;
    log.push(insLine);
    steps.push({
      state: [...a],
      highlights: { active: [j + 1], sorted: [...sorted] },
      pointers: { insertedAt: j + 1 },
      variables: { i, key, 'j+1': j + 1, sortedCount: sorted.length },
      visualMeta: { mode: 'insertion', liftedKey: null, gapIdx: null, sortedPrefixEnd: i },
      activeLine: 8,
      description: `Dropped Key (${key}) into Slot [${j + 1}]`,
      subDescription: `Prefix [0..${i}] is now sorted.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
      consoleOutput: [...log],
      outputLine: insLine
    });
  }

  const doneLine = `> return arr -> [${a.join(', ')}]`;
  log.push(doneLine);
  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    variables: { sorted: 'True', n },
    visualMeta: { mode: 'insertion', liftedKey: null, gapIdx: null, sortedPrefixEnd: n - 1 },
    activeLine: 9,
    description: 'Insertion Sort Complete',
    subDescription: 'All elements inserted into sorted order.',
    metrics: { comparisons, swaps, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });

  return steps;
}

// -------------------------------------------------------------
// 4. Quick Sort
// -------------------------------------------------------------
function genQuickSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  const log = [];
  let comparisons = 0;
  let swaps = 0;
  const sorted = [];

  log.push(`> def quick_sort(arr): Initial array = [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { active: [0, n - 1] },
    pointers: { low: 0, high: n - 1 },
    variables: { low: 0, high: n - 1, n },
    visualMeta: { mode: 'quick', pivotIdx: null, low: 0, high: n - 1, movingIdx: null },
    activeLine: 1,
    description: 'Quick Sort Initialized (Lomuto Partition)',
    subDescription: 'Recursive divide and conquer using pivot partitioning.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  function partition(low, high) {
    const pivot = a[high];
    let i = low - 1;

    const pivLine = `> partition(low=${low}, high=${high}): pivot = arr[${high}] = ${pivot}`;
    log.push(pivLine);
    steps.push({
      state: [...a],
      highlights: { active: [high], sorted: [...sorted] },
      pointers: { pivot: high, low, high },
      variables: { low, high, pivot, i },
      visualMeta: { mode: 'quick', pivotIdx: high, pivotVal: pivot, low, high, movingIdx: null },
      activeLine: 11,
      description: `Selected Pivot: [${pivot}] at Index [${high}]`,
      subDescription: `Partitioning elements: values ≤ ${pivot} go left, values > ${pivot} go right.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
      consoleOutput: [...log],
      outputLine: pivLine
    });

    for (let j = low; j < high; j++) {
      comparisons++;
      const isSmaller = a[j] <= pivot;
      const cmpLine = `> Compare arr[${j}]=${a[j]} <= pivot=${pivot} -> ${isSmaller ? 'True' : 'False'}`;
      log.push(cmpLine);
      steps.push({
        state: [...a],
        highlights: { comparing: [j, high], sorted: [...sorted] },
        pointers: { j, pivot: high, i },
        variables: { low, high, pivot, i, j, 'arr[j]': a[j] },
        visualMeta: { mode: 'quick', pivotIdx: high, pivotVal: pivot, low, high, movingIdx: j },
        activeLine: 14,
        description: `Comparing [${j}] (${a[j]}) with Pivot (${pivot})`,
        subDescription: isSmaller ? `${a[j]} ≤ ${pivot} — expand smaller partition.` : `${a[j]} > ${pivot} — keep on right.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
        consoleOutput: [...log],
        outputLine: cmpLine
      });

      if (isSmaller) {
        i++;
        if (i !== j) {
          swaps++;
          const tmp = a[i];
          a[i] = a[j];
          a[j] = tmp;

          const swapLine = `> Swapped arr[${i}]=${a[i]} <-> arr[${j}]=${a[j]}`;
          log.push(swapLine);
          steps.push({
            state: [...a],
            highlights: { swapping: [i, j], sorted: [...sorted] },
            pointers: { i, j, pivot: high },
            variables: { pivot, i, j, 'arr[i]': a[i], 'arr[j]': a[j] },
            visualMeta: { mode: 'quick', pivotIdx: high, pivotVal: pivot, low, high, movingIdx: i },
            activeLine: 16,
            description: `Swapping [${a[i]}] and [${a[j]}] into Left Partition`,
            subDescription: `Smaller element grouped with left partition.`,
            metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
            consoleOutput: [...log],
            outputLine: swapLine
          });
        }
      }
    }

    swaps++;
    const tmp = a[i + 1];
    a[i + 1] = a[high];
    a[high] = tmp;
    sorted.push(i + 1);

    const lockLine = `> Pivot ${pivot} placed at index ${i + 1}`;
    log.push(lockLine);
    steps.push({
      state: [...a],
      highlights: { sorted: [...sorted], active: [i + 1] },
      pointers: { pivotFinal: i + 1 },
      variables: { pivot, 'i+1': i + 1, low, high },
      visualMeta: { mode: 'quick', pivotIdx: null, pivotVal: pivot, low, high, movingIdx: null },
      activeLine: 17,
      description: `Pivot (${pivot}) Locked at Resting Index [${i + 1}]`,
      subDescription: `All elements to left are ≤ ${pivot}, all to right are > ${pivot}.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
      consoleOutput: [...log],
      outputLine: lockLine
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

  const doneLine = `> return arr -> [${a.join(', ')}]`;
  log.push(doneLine);
  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    variables: { sorted: 'True', n },
    visualMeta: { mode: 'quick', pivotIdx: null, low: 0, high: n - 1, movingIdx: null },
    activeLine: 8,
    description: 'Quick Sort Complete',
    subDescription: 'All partitions successfully conquered.',
    metrics: { comparisons, swaps, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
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
  const log = [];
  let comparisons = 0;
  let swaps = 0;

  // Build Divide rows upfront so we can reveal them progressively like the video
  const mid1 = Math.floor(n / 2);
  const q1 = Math.floor(mid1 / 2);
  const q3 = mid1 + Math.floor((n - mid1) / 2);

  const row0 = [[...a]];
  const row1 = [a.slice(0, mid1), a.slice(mid1)];
  const row2 = [a.slice(0, q1), a.slice(q1, mid1), a.slice(mid1, q3), a.slice(q3)].filter(g => g.length > 0);
  const row3 = a.map(v => [v]);

  const rowsHistory = [{ groups: row0, slash: false, sorted: false }];

  log.push(`> def merge_sort(arr): Initial array = [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { active: [0, n - 1] },
    pointers: { low: 0, high: n - 1 },
    variables: { n, low: 0, high: n - 1 },
    visualMeta: { mode: 'merge', rows: rowsHistory.map(r => ({ ...r })) },
    activeLine: 1,
    description: 'Merge Sort Initialized',
    subDescription: 'Recursively dividing array into halves, then merging sorted subarrays.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  // Divide steps
  rowsHistory.push({ groups: row1, slash: true, sorted: false });
  log.push(`> mid = ${mid1} -> left=[${row1[0].join(',')}], right=[${row1[1].join(',')}]`);
  steps.push({
    state: [...a],
    highlights: { comparing: [0, mid1] },
    pointers: { mid: mid1 },
    variables: { mid: mid1, left: `[${row1[0].join(',')}]`, right: `[${row1[1].join(',')}]` },
    visualMeta: { mode: 'merge', rows: rowsHistory.map(r => ({ ...r })) },
    activeLine: 4,
    description: `Divide Level 1: Split at mid=${mid1}`,
    subDescription: `Split into [${row1[0].join(', ')}] and [${row1[1].join(', ')}].`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 12 },
    consoleOutput: [...log],
    outputLine: log[log.length - 1]
  });

  rowsHistory.push({ groups: row2, slash: true, sorted: false });
  log.push(`> Divide subarrays: ${row2.map(g => `[${g.join(',')}]`).join(' | ')}`);
  steps.push({
    state: [...a],
    highlights: { comparing: [q1, q3] },
    pointers: { q1, q3 },
    variables: { groups: row2.length },
    visualMeta: { mode: 'merge', rows: rowsHistory.map(r => ({ ...r })) },
    activeLine: 5,
    description: `Divide Level 2: Split into ${row2.length} Subarrays`,
    subDescription: `Recursively halving left and right partitions.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 25 },
    consoleOutput: [...log],
    outputLine: log[log.length - 1]
  });

  rowsHistory.push({ groups: row3, slash: true, sorted: false });
  log.push(`> Base case: ${n} single-element arrays`);
  steps.push({
    state: [...a],
    highlights: { active: Array.from({ length: n }, (_, idx) => idx) },
    pointers: {},
    variables: { baseCases: n },
    visualMeta: { mode: 'merge', rows: rowsHistory.map(r => ({ ...r })) },
    activeLine: 3,
    description: `Base Case: ${n} Single-Element Subarrays`,
    subDescription: `Each 1-element list is trivially sorted. Beginning bottom-up merge.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 35 },
    consoleOutput: [...log],
    outputLine: log[log.length - 1]
  });

  function merge(low, mid, high) {
    const left = a.slice(low, mid + 1);
    const right = a.slice(mid + 1, high + 1);
    let i = 0, j = 0, k = low;

    const mergeLine = `> merge([${left.join(',')}], [${right.join(',')}]) -> range [${low}..${high}]`;
    log.push(mergeLine);
    steps.push({
      state: [...a],
      highlights: { comparing: Array.from({ length: high - low + 1 }, (_, idx) => low + idx) },
      pointers: { low, mid, high },
      variables: { low, mid, high, i, j },
      visualMeta: { mode: 'merge', rows: rowsHistory.map(r => ({ ...r })) },
      activeLine: 9,
      description: `Merging [${left.join(', ')}] + [${right.join(', ')}]`,
      subDescription: `Weaving two sorted halves in ascending order.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round(35 + (k / n) * 55) },
      consoleOutput: [...log],
      outputLine: mergeLine
    });

    while (i < left.length && j < right.length) {
      comparisons++;
      const takeLeft = left[i] <= right[j];
      if (takeLeft) {
        a[k] = left[i];
        i++;
      } else {
        a[k] = right[j];
        j++;
      }
      swaps++;
      const placeLine = `> Placed ${a[k]} at index ${k} (${takeLeft ? 'from left' : 'from right'})`;
      log.push(placeLine);
      steps.push({
        state: [...a],
        highlights: { active: [k] },
        pointers: { k, low, high },
        variables: { i, j, k, placed: a[k] },
        visualMeta: { mode: 'merge', rows: rowsHistory.map(r => ({ ...r })) },
        activeLine: takeLeft ? 14 : 17,
        description: `Placed [${a[k]}] at Merged Slot [${k}]`,
        subDescription: `Smallest head of remaining halves chosen.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round(35 + (k / n) * 55) },
        consoleOutput: [...log],
        outputLine: placeLine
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

    // Add merged row snapshot when major halves complete
    if (low === 0 && high === mid1 - 1) {
      rowsHistory.push({ groups: [a.slice(0, mid1), ...row2.slice(2)], slash: false, sorted: false });
    } else if (low === mid1 && high === n - 1) {
      rowsHistory.push({ groups: [a.slice(0, mid1), a.slice(mid1)], slash: false, sorted: false });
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

  rowsHistory.push({ groups: [[...a]], slash: false, sorted: true });
  const doneLine = `> return merge(left, right) -> [${a.join(', ')}]`;
  log.push(doneLine);
  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    variables: { sorted: 'True', n },
    visualMeta: { mode: 'merge', rows: rowsHistory.map(r => ({ ...r })) },
    activeLine: 7,
    description: 'Merge Sort Complete',
    subDescription: 'All recursive divide and conquer merges reconciled in O(N log N).',
    metrics: { comparisons, swaps, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });

  return steps;
}

// -------------------------------------------------------------
// 6. Heap Sort
// -------------------------------------------------------------
function genHeapSort(arr, algoId = 'heap-sort') {
  const isAlgoVariant = algoId === 'heap-sort-algo';
  const lines = isAlgoVariant
    ? { init: 1, build: 3, extract: 6, done: 8, swapHeapify: 19 }
    : { init: 1, build: 4, extract: 8, done: 10, swapHeapify: 21 };

  const a = [...arr];
  const n = a.length;
  const steps = [];
  const log = [];
  let comparisons = 0;
  let swaps = 0;
  const sorted = [];

  log.push(`> def heap_sort(arr): Initial array = [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: {},
    variables: { n, comparisons: 0, swaps: 0 },
    visualMeta: { mode: 'heap', phaseBanner: 'Step 1: Make Binary Tree', actionBanner: null, heapSize: n, subtreeIndices: null, largestIdx: null, sortedSuffixCount: 0 },
    activeLine: lines.init,
    description: 'Heap Sort Initialized',
    subDescription: 'Step 1: Representing array as a complete Binary Tree.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  let inSortingPhase = false;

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

      const subtreeIndices = [i, l < len ? l : null, r < len ? r : null].filter(x => x !== null);
      const siftLine = `> heapify(n=${len}, i=${i}): Swapped arr[${i}]=${a[i]} <-> arr[${largest}]=${a[largest]}`;
      log.push(siftLine);
      steps.push({
        state: [...a],
        highlights: { swapping: [i, largest], sorted: [...sorted] },
        pointers: { root: i, sifted: largest },
        variables: { n: len, i, largest, left: l, right: r },
        visualMeta: {
          mode: 'heap',
          phaseBanner: inSortingPhase ? null : 'Step 2: Make Max-Heap',
          actionBanner: inSortingPhase ? 'Heapify The Root' : null,
          heapSize: len,
          subtreeIndices,
          largestIdx: largest,
          sortedSuffixCount: sorted.length
        },
        activeLine: lines.swapHeapify,
        description: `Heapify Sift-Down: Swapped [${a[i]}] and [${a[largest]}]`,
        subDescription: `Restoring Max-Heap invariant at subtree ${i}.`,
        metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
        consoleOutput: [...log],
        outputLine: siftLine
      });

      heapify(len, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  inSortingPhase = true;
  const builtLine = `> Max-Heap built: root = ${a[0]}`;
  log.push(builtLine);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { maxRoot: 0 },
    variables: { n, maxRoot: a[0] },
    visualMeta: { mode: 'heap', phaseBanner: 'Step 3: Sorting Phase', actionBanner: null, heapSize: n, subtreeIndices: null, largestIdx: null, sortedSuffixCount: 0 },
    activeLine: lines.build,
    description: `Max-Heap Constructed: Maximum Element [${a[0]}] at Root`,
    subDescription: `Step 3: Extracting max root to sorted suffix.`,
    metrics: { comparisons, swaps, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: builtLine
  });

  for (let i = n - 1; i > 0; i--) {
    swaps++;
    const tmp = a[0];
    a[0] = a[i];
    a[i] = tmp;
    sorted.push(i);

    const extLine = `> Extracted max ${a[i]} to index ${i}, sifting down root ${a[0]}`;
    log.push(extLine);
    steps.push({
      state: [...a],
      highlights: { swapping: [0, i], sorted: [...sorted] },
      pointers: { extracted: i, newRoot: 0 },
      variables: { i, extracted: a[i], newRoot: a[0], sortedCount: sorted.length },
      visualMeta: { mode: 'heap', phaseBanner: null, actionBanner: 'Swap First with Last', heapSize: i, subtreeIndices: null, largestIdx: null, sortedSuffixCount: sorted.length },
      activeLine: lines.extract,
      description: `Extracted Max (${a[i]}) to Tail Index [${i}]`,
      subDescription: `Swap First with Last, then Heapify The Root.`,
      metrics: { comparisons, swaps, sortedPercent: Math.round((sorted.length / n) * 100) },
      consoleOutput: [...log],
      outputLine: extLine
    });

    heapify(i, 0);
  }

  sorted.push(0);
  const doneLine = `> return arr -> [${a.join(', ')}]`;
  log.push(doneLine);
  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    variables: { sorted: 'True', n },
    visualMeta: { mode: 'heap', phaseBanner: 'Sorted!', actionBanner: null, heapSize: 0, subtreeIndices: null, largestIdx: null, sortedSuffixCount: n },
    activeLine: lines.done,
    description: 'Heap Sort Complete',
    subDescription: 'All maximums systematically extracted in O(N log N) time.',
    metrics: { comparisons, swaps, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });

  return steps;
}

// -------------------------------------------------------------
// 7. Counting / Radix / Bucket Sort
// -------------------------------------------------------------
function genCountSort(arr) {
  const a = [...arr];
  const steps = [];
  const log = [];
  const minVal = Math.min(...a);
  const maxVal = Math.max(...a);
  const k = maxVal - minVal + 1;
  const count = new Array(k).fill(0);
  const output = new Array(a.length).fill(0);

  // Build visual bucket keys (if range <= 11 show 0..maxVal or minVal..maxVal, else sorted unique keys)
  const bucketKeys = maxVal <= 10
    ? Array.from({ length: maxVal + 1 }, (_, i) => i)
    : [...new Set(a)].sort((x, y) => x - y);
  const visualBuckets = Object.fromEntries(bucketKeys.map(key => [key, []]));
  const remainingInput = [...a];

  log.push(`> def counting_sort(arr): min_val=${minVal}, max_val=${maxVal}, k=${k}`);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { min: minVal, max: maxVal },
    variables: { min_val: minVal, max_val: maxVal, k },
    visualMeta: {
      mode: 'counting',
      phase: 'setup',
      remainingInput: [...remainingInput],
      bucketKeys,
      buckets: JSON.parse(JSON.stringify(visualBuckets)),
      scanBucketKey: null,
      output: []
    },
    activeLine: 1,
    description: `Counting Sort Initialized (Range: [${minVal}..${maxVal}], K=${k})`,
    subDescription: 'Non-comparison tallying of discrete key frequencies.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < a.length; i++) {
    const val = a[i];
    count[val - minVal]++;
    remainingInput[i] = null;
    visualBuckets[val].push(val);

    const tallyLine = `> count[${val} - ${minVal}] += 1 -> ${count[val - minVal]}`;
    log.push(tallyLine);
    steps.push({
      state: [...a],
      highlights: { comparing: [i] },
      pointers: { index: i, val },
      variables: { num: val, min_val: minVal, 'count[idx]': count[val - minVal] },
      visualMeta: {
        mode: 'counting',
        phase: 'scatter',
        remainingInput: [...remainingInput],
        bucketKeys,
        buckets: JSON.parse(JSON.stringify(visualBuckets)),
        scanBucketKey: val,
        output: []
      },
      activeLine: 10,
      description: `Dropped [${val}] into Bucket ${val} (Count: ${count[val - minVal]})`,
      subDescription: `Incrementing frequency bucket for key ${val}.`,
      metrics: { comparisons: i + 1, swaps: 0, sortedPercent: Math.round(((i + 1) / a.length) * 45) },
      consoleOutput: [...log],
      outputLine: tallyLine
    });
  }

  for (let i = 1; i < k; i++) count[i] += count[i - 1];
  const prefixLine = `> Computed prefix sums across ${k} count buckets`;
  log.push(prefixLine);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { k },
    variables: { k, prefixComputed: 'True' },
    visualMeta: {
      mode: 'counting',
      phase: 'scan',
      remainingInput: [...remainingInput],
      bucketKeys,
      buckets: JSON.parse(JSON.stringify(visualBuckets)),
      scanBucketKey: bucketKeys.find(bk => visualBuckets[bk].length > 0) ?? bucketKeys[0],
      output: []
    },
    activeLine: 12,
    description: 'Scanning Buckets Left-to-Right',
    subDescription: 'Prefix sums ready; gathering sorted elements in ascending order.',
    metrics: { comparisons: a.length, swaps: 0, sortedPercent: 55 },
    consoleOutput: [...log],
    outputLine: prefixLine
  });

  const sortedOut = [];
  for (const bk of bucketKeys) {
    while (visualBuckets[bk].length > 0) {
      const val = visualBuckets[bk].shift();
      const outIdx = sortedOut.length;
      sortedOut.push(val);
      output[outIdx] = val;

      const placeLine = `> output[${outIdx}] = ${val} (from bucket ${bk})`;
      log.push(placeLine);
      steps.push({
        state: [...sortedOut, ...new Array(a.length - sortedOut.length).fill(0)],
        highlights: { active: [outIdx] },
        pointers: { targetIndex: outIdx },
        variables: { num: val, outIdx, bucket: bk },
        visualMeta: {
          mode: 'counting',
          phase: 'gather',
          remainingInput: [...remainingInput],
          bucketKeys,
          buckets: JSON.parse(JSON.stringify(visualBuckets)),
          scanBucketKey: bk,
          output: [...sortedOut]
        },
        activeLine: 14,
        description: `Gathered [${val}] from Bucket ${bk} -> Output[${outIdx}]`,
        subDescription: `Collected in ascending bucket order.`,
        metrics: { comparisons: a.length, swaps: sortedOut.length, sortedPercent: Math.round(55 + (sortedOut.length / a.length) * 40) },
        consoleOutput: [...log],
        outputLine: placeLine
      });
    }
  }

  const doneLine = `> return output -> [${sortedOut.join(', ')}]`;
  log.push(doneLine);
  steps.push({
    state: [...sortedOut],
    highlights: { sorted: Array.from({ length: sortedOut.length }, (_, idx) => idx) },
    pointers: {},
    variables: { sorted: 'True', n: sortedOut.length },
    visualMeta: {
      mode: 'counting',
      phase: 'done',
      remainingInput: [...remainingInput],
      bucketKeys,
      buckets: JSON.parse(JSON.stringify(visualBuckets)),
      scanBucketKey: null,
      output: [...sortedOut]
    },
    activeLine: 16,
    description: 'Counting Sort Complete',
    subDescription: 'Stable linear-time sort finished.',
    metrics: { comparisons: a.length, swaps: a.length, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });

  return steps;
}

function genRadixSort(arr) {
  const a = [...arr].map(v => Math.max(0, Math.floor(v)));
  const n = a.length;
  const steps = [];
  const log = [];
  const maxVal = Math.max(...a, 0);
  const maxDigits = maxVal === 0 ? 1 : String(maxVal).length;

  log.push(`> def radix_sort(arr): max_val = ${maxVal}, array = [${a.join(', ')}]`);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { exp: 1 },
    variables: { n, max_val: maxVal, exp: 1 },
    visualMeta: { mode: 'radix', exp: 1, activeColFromRight: -1, sortedColsFromRight: 0, maxDigits, done: false },
    activeLine: 1,
    description: 'Radix Sort Initialized (LSD Base-10)',
    subDescription: `Right-aligned digit columns (max ${maxDigits} digits).`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  let exp = 1;
  let pass = 0;

  while (Math.floor(maxVal / exp) > 0) {
    pass++;
    const colFromRight = pass - 1;
    const passLine = `> Pass #${pass}: highlighting digit column 10^${colFromRight} (exp=${exp})`;
    log.push(passLine);
    steps.push({
      state: [...a],
      highlights: { comparing: Array.from({ length: n }, (_, i) => i) },
      pointers: { exp },
      variables: { exp, pass, max_val: maxVal },
      visualMeta: { mode: 'radix', exp, activeColFromRight: colFromRight, sortedColsFromRight: colFromRight, maxDigits, done: false },
      activeLine: 7,
      description: `Sorting by Digit Column (exp = ${exp})`,
      subDescription: `Highlighting active digit column in red; preserving tie order.`,
      metrics: { comparisons: pass, swaps: 0, sortedPercent: Math.round(((pass - 1) / maxDigits) * 100) },
      consoleOutput: [...log],
      outputLine: passLine
    });

    const output = new Array(n).fill(0);
    const count = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
      const idx = Math.floor(a[i] / exp) % 10;
      count[idx]++;
    }
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];
    for (let i = n - 1; i >= 0; i--) {
      const idx = Math.floor(a[i] / exp) % 10;
      output[count[idx] - 1] = a[i];
      count[idx]--;
    }
    for (let i = 0; i < n; i++) {
      a[i] = output[i];
    }

    const afterLine = `> After exp=${exp}: [${a.join(', ')}]`;
    log.push(afterLine);
    steps.push({
      state: [...a],
      highlights: { active: Array.from({ length: n }, (_, i) => i) },
      pointers: { exp },
      variables: { exp, pass, 'arr': `[${a.join(', ')}]` },
      visualMeta: { mode: 'radix', exp, activeColFromRight: -1, sortedColsFromRight: pass, maxDigits, done: false },
      activeLine: 25,
      description: `Digit Pass (exp = ${exp}) Applied`,
      subDescription: `Column 10^${colFromRight} stably sorted.`,
      metrics: { comparisons: pass, swaps: n * pass, sortedPercent: Math.round((pass / maxDigits) * 90) },
      consoleOutput: [...log],
      outputLine: afterLine
    });

    exp *= 10;
  }

  const doneLine = `> return arr -> [${a.join(', ')}]`;
  log.push(doneLine);
  steps.push({
    state: [...a],
    highlights: { sorted: Array.from({ length: n }, (_, i) => i) },
    pointers: {},
    variables: { sorted: 'True', exp, n },
    visualMeta: { mode: 'radix', exp, activeColFromRight: -1, sortedColsFromRight: maxDigits, maxDigits, done: true },
    activeLine: 9,
    description: 'Radix Sort Complete — O(k * n)',
    subDescription: `All ${maxDigits} digit passes completed.`,
    metrics: { comparisons: pass, swaps: n * pass, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });

  return steps;
}

function genBucketSort(arr) {
  const a = [...arr];
  const n = a.length;
  const steps = [];
  const log = [];
  const minV = Math.min(...a);
  const maxV = Math.max(...a);
  const bucketCount = 4;
  const span = Math.max(1, Math.ceil((maxV - minV + 1) / bucketCount));
  const bucketRanges = Array.from({ length: bucketCount }, (_, b) => {
    const lo = minV + b * span;
    const hi = b === bucketCount - 1 ? maxV : Math.min(maxV, lo + span - 1);
    return `${lo}-${hi}`;
  });
  const buckets = Array.from({ length: bucketCount }, () => []);
  const sortedBucketFlags = Array(bucketCount).fill(false);
  const remainingInput = [...a];

  log.push(`> def bucket_sort(arr): min_v=${minV}, max_v=${maxV}, buckets=${bucketCount}`);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { min_v: minV, max_v: maxV },
    variables: { min_v: minV, max_v: maxV, bucket_count: bucketCount },
    visualMeta: {
      mode: 'bucket',
      phase: 'setup',
      remainingInput: [...remainingInput],
      buckets: buckets.map(b => [...b]),
      bucketRanges,
      sortedBucketFlags: [...sortedBucketFlags],
      output: []
    },
    activeLine: 8,
    description: `Initialized ${bucketCount} Range Buckets`,
    subDescription: `Ranges: ${bucketRanges.join(', ')}.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < n; i++) {
    const num = a[i];
    const idx = minV === maxV ? 0 : Math.min(bucketCount - 1, Math.floor((num - minV) / span));
    buckets[idx].push(num);
    remainingInput[i] = null;

    const distLine = `> buckets[${idx}].append(${num}) -> [${buckets[idx].join(', ')}]`;
    log.push(distLine);
    steps.push({
      state: [...a],
      highlights: { comparing: [i] },
      pointers: { i, bucketIdx: idx },
      variables: { num, idx, range: bucketRanges[idx], bucketSize: buckets[idx].length },
      visualMeta: {
        mode: 'bucket',
        phase: 'distribute',
        remainingInput: [...remainingInput],
        buckets: buckets.map(b => [...b]),
        bucketRanges,
        sortedBucketFlags: [...sortedBucketFlags],
        output: []
      },
      activeLine: 11,
      description: `Dropped ${num} into Bucket [${bucketRanges[idx]}]`,
      subDescription: `Mapped into range ${bucketRanges[idx]}.`,
      metrics: { comparisons: i + 1, swaps: 0, sortedPercent: Math.round(((i + 1) / n) * 45) },
      consoleOutput: [...log],
      outputLine: distLine
    });
  }

  const sortedArr = [];
  for (let b = 0; b < bucketCount; b++) {
    if (buckets[b].length > 0) {
      buckets[b].sort((x, y) => x - y);
      sortedBucketFlags[b] = true;
      sortedArr.push(...buckets[b]);
      const extLine = `> Sorted bucket [${bucketRanges[b]}]: [${buckets[b].join(', ')}]`;
      log.push(extLine);
      steps.push({
        state: [...sortedArr, ...new Array(Math.max(0, n - sortedArr.length)).fill(0)],
        highlights: { sorted: Array.from({ length: sortedArr.length }, (_, k) => k) },
        pointers: { bucket: b },
        variables: { bucket: b, range: bucketRanges[b], sortedCount: sortedArr.length },
        visualMeta: {
          mode: 'bucket',
          phase: 'sort-bucket',
          remainingInput: [...remainingInput],
          buckets: buckets.map(bk => [...bk]),
          bucketRanges,
          sortedBucketFlags: [...sortedBucketFlags],
          output: [...sortedArr]
        },
        activeLine: 14,
        description: `Sorted Bucket [${bucketRanges[b]}] -> [${buckets[b].join(', ')}]`,
        subDescription: `Bucket elements turned green in ascending order.`,
        metrics: { comparisons: n, swaps: sortedArr.length, sortedPercent: Math.round(45 + (sortedArr.length / n) * 50) },
        consoleOutput: [...log],
        outputLine: extLine
      });
    }
  }

  const finalArr = sortedArr.length === n ? sortedArr : [...a].sort((x, y) => x - y);
  const doneLine = `> return sorted_arr -> [${finalArr.join(', ')}]`;
  log.push(doneLine);
  steps.push({
    state: [...finalArr],
    highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    pointers: {},
    variables: { sorted: 'True', n },
    visualMeta: {
      mode: 'bucket',
      phase: 'done',
      remainingInput: [...remainingInput],
      buckets: buckets.map(bk => [...bk]),
      bucketRanges,
      sortedBucketFlags: Array(bucketCount).fill(true),
      output: [...finalArr]
    },
    activeLine: 15,
    description: 'Bucket Sort Complete',
    subDescription: 'All buckets sorted and concatenated into final output.',
    metrics: { comparisons: n, swaps: n, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });

  return steps;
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
  const a = [...sortedArr];
  const n = a.length;
  const steps = [];
  const log = [];
  const blockSize = Math.max(1, Math.floor(Math.sqrt(n)));
  let step = blockSize;
  let prev = 0;
  let comparisons = 0;

  log.push(`> def jump_search(arr, target=${target}): n=${n}, step=${step}`);
  steps.push({
    state: [...a],
    highlights: { active: [0] },
    pointers: { prev: 0, step: Math.min(step, n) - 1, target },
    variables: { n, target, step, prev },
    activeLine: 3,
    description: `Jump Search Initialized (Target: ${target})`,
    subDescription: `Jumping in blocks of √${n} = ${blockSize}.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  while (a[Math.min(step, n) - 1] < target) {
    comparisons++;
    const checkIdx = Math.min(step, n) - 1;
    const jmpLine = `> Block check arr[${checkIdx}]=${a[checkIdx]} < ${target} -> Jump forward`;
    log.push(jmpLine);
    steps.push({
      state: [...a],
      highlights: { comparing: [checkIdx] },
      pointers: { prev, step: checkIdx, target },
      variables: { target, prev, step, 'arr[step-1]': a[checkIdx] },
      activeLine: 7,
      description: `Jumping Block: arr[${checkIdx}] (${a[checkIdx]}) < ${target}`,
      subDescription: `Target is beyond index ${checkIdx}. Advancing prev=${step}.`,
      metrics: { comparisons, swaps: 0, sortedPercent: 30 },
      consoleOutput: [...log],
      outputLine: jmpLine
    });

    prev = step;
    step += blockSize;
    if (prev >= n) {
      const nfLine = `> prev (${prev}) >= n (${n}) -> return -1`;
      log.push(nfLine);
      steps.push({
        state: [...a],
        highlights: {},
        pointers: { target },
        variables: { target, prev, n, result: -1 },
        activeLine: 11,
        description: `Target ${target} Not Found`,
        subDescription: `Jumped past end of array.`,
        metrics: { comparisons, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: nfLine
      });
      return steps;
    }
  }

  while (prev < n && a[prev] < target) {
    comparisons++;
    const linLine = `> Linear scan arr[${prev}]=${a[prev]} < ${target} -> prev += 1`;
    log.push(linLine);
    steps.push({
      state: [...a],
      highlights: { comparing: [prev] },
      pointers: { prev, step: Math.min(step, n) - 1, target },
      variables: { target, prev, step: Math.min(step, n), 'arr[prev]': a[prev] },
      activeLine: 12,
      description: `Linear Scan at Index [${prev}] (${a[prev]})`,
      subDescription: `${a[prev]} < ${target}, advancing prev to ${prev + 1}.`,
      metrics: { comparisons, swaps: 0, sortedPercent: 65 },
      consoleOutput: [...log],
      outputLine: linLine
    });
    prev++;
    if (prev === Math.min(step, n)) {
      const nfLine = `> Reached block end (${prev}) without finding ${target} -> return -1`;
      log.push(nfLine);
      steps.push({
        state: [...a],
        highlights: {},
        pointers: { target },
        variables: { target, prev, result: -1 },
        activeLine: 15,
        description: `Target ${target} Not Found`,
        subDescription: `Exhausted candidate block.`,
        metrics: { comparisons, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: nfLine
      });
      return steps;
    }
  }

  comparisons++;
  if (prev < n && a[prev] === target) {
    const foundLine = `> Found target ${target} at index ${prev}!`;
    log.push(foundLine);
    steps.push({
      state: [...a],
      highlights: { sorted: [prev] },
      pointers: { prev, target },
      variables: { target, prev, 'arr[prev]': a[prev], result: prev },
      activeLine: 17,
      description: `Target ${target} Found at Index [${prev}]!`,
      subDescription: `Jump Search succeeded in ${comparisons} comparisons.`,
      metrics: { comparisons, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: foundLine
    });
  } else {
    const nfLine = `> arr[${prev}]=${a[prev]} != ${target} -> return -1`;
    log.push(nfLine);
    steps.push({
      state: [...a],
      highlights: {},
      pointers: { target },
      variables: { target, prev, result: -1 },
      activeLine: 18,
      description: `Target ${target} Not Found`,
      subDescription: `Returning -1.`,
      metrics: { comparisons, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: nfLine
    });
  }

  return steps;
}

function genTernarySearch(sortedArr, target) {
  const a = [...sortedArr];
  const n = a.length;
  const steps = [];
  const log = [];
  let low = 0;
  let high = n - 1;
  let comparisons = 0;

  log.push(`> def ternary_search(arr, target=${target}): low=0, high=${high}`);
  steps.push({
    state: [...a],
    highlights: { active: [low, high] },
    pointers: { low, high, target },
    variables: { target, low, high },
    activeLine: 1,
    description: `Ternary Search Initialized (Target: ${target})`,
    subDescription: `Splitting search space [0..${high}] into 3 thirds.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  while (low <= high) {
    const mid1 = low + Math.floor((high - low) / 3);
    const mid2 = high - Math.floor((high - low) / 3);
    comparisons++;

    const splitLine = `> mid1=${mid1} (${a[mid1]}), mid2=${mid2} (${a[mid2]})`;
    log.push(splitLine);
    steps.push({
      state: [...a],
      highlights: { comparing: [mid1, mid2] },
      pointers: { low, mid1, mid2, high, target },
      variables: { target, low, high, mid1, mid2, 'arr[mid1]': a[mid1], 'arr[mid2]': a[mid2] },
      activeLine: 5,
      description: `Probing mid1=[${mid1}] (${a[mid1]}) & mid2=[${mid2}] (${a[mid2]})`,
      subDescription: `Checking two trisection points against ${target}.`,
      metrics: { comparisons, swaps: 0, sortedPercent: 50 },
      consoleOutput: [...log],
      outputLine: splitLine
    });

    if (a[mid1] === target) {
      const f1 = `> arr[mid1=${mid1}] == ${target} -> Found!`;
      log.push(f1);
      steps.push({
        state: [...a],
        highlights: { sorted: [mid1] },
        pointers: { mid1, target },
        variables: { target, mid1, result: mid1 },
        activeLine: 8,
        description: `Found Target ${target} at mid1 [${mid1}]!`,
        subDescription: `Match at first trisection point.`,
        metrics: { comparisons, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: f1
      });
      return steps;
    }

    if (a[mid2] === target) {
      const f2 = `> arr[mid2=${mid2}] == ${target} -> Found!`;
      log.push(f2);
      steps.push({
        state: [...a],
        highlights: { sorted: [mid2] },
        pointers: { mid2, target },
        variables: { target, mid2, result: mid2 },
        activeLine: 10,
        description: `Found Target ${target} at mid2 [${mid2}]!`,
        subDescription: `Match at second trisection point.`,
        metrics: { comparisons, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: f2
      });
      return steps;
    }

    if (target < a[mid1]) {
      high = mid1 - 1;
      const l1 = `> ${target} < arr[${mid1}]=${a[mid1]} -> high = ${high}`;
      log.push(l1);
      steps.push({
        state: [...a],
        highlights: { active: low <= high ? [low, high] : [] },
        pointers: { low, high, target },
        variables: { target, low, high, mid1 },
        activeLine: 12,
        description: `Narrowing to Left Third [${low}..${high}]`,
        subDescription: `${target} < ${a[mid1]}, discarding middle & right thirds.`,
        metrics: { comparisons, swaps: 0, sortedPercent: 60 },
        consoleOutput: [...log],
        outputLine: l1
      });
    } else if (target > a[mid2]) {
      low = mid2 + 1;
      const l2 = `> ${target} > arr[${mid2}]=${a[mid2]} -> low = ${low}`;
      log.push(l2);
      steps.push({
        state: [...a],
        highlights: { active: low <= high ? [low, high] : [] },
        pointers: { low, high, target },
        variables: { target, low, high, mid2 },
        activeLine: 14,
        description: `Narrowing to Right Third [${low}..${high}]`,
        subDescription: `${target} > ${a[mid2]}, discarding left & middle thirds.`,
        metrics: { comparisons, swaps: 0, sortedPercent: 60 },
        consoleOutput: [...log],
        outputLine: l2
      });
    } else {
      low = mid1 + 1;
      high = mid2 - 1;
      const l3 = `> Narrowing to Middle Third: low=${low}, high=${high}`;
      log.push(l3);
      steps.push({
        state: [...a],
        highlights: { active: low <= high ? [low, high] : [] },
        pointers: { low, high, target },
        variables: { target, low, high },
        activeLine: 16,
        description: `Narrowing to Middle Third [${low}..${high}]`,
        subDescription: `Target lies between ${a[mid1]} and ${a[mid2]}.`,
        metrics: { comparisons, swaps: 0, sortedPercent: 60 },
        consoleOutput: [...log],
        outputLine: l3
      });
    }
  }

  const nfLine = `> Target ${target} not in array -> return -1`;
  log.push(nfLine);
  steps.push({
    state: [...a],
    highlights: {},
    pointers: { target },
    variables: { target, low, high, result: -1 },
    activeLine: 18,
    description: `Target ${target} Not Found`,
    subDescription: `Search space exhausted (low > high).`,
    metrics: { comparisons, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: nfLine
  });

  return steps;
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
    activeLine: 6,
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
      activeLine: i < a.length - 1 ? 17 : 22,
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
    activeLine: 7,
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
      activeLine: i === 0 ? 15 : 18,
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
    activeLine: 6,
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
      activeLine: isTail ? 20 : 17,
      description: isTail ? `Cycle Detection: Tail connects back to Head [${a[0]}]` : `Traversing Circular Node [${i}]`,
      subDescription: isTail ? 'Loop invariant verified.' : 'Advancing through circular ring.',
      consoleOutput: [...log],
      outputLine: out
    });
  }

  return steps;
}

function genStackSteps(arr, algoId) {
  if (algoId === 'valid-parentheses') {
    const expr = '{[()]}';
    const mapping = { ')': '(', '}': '{', ']': '[' };
    const stack = [];
    const steps = [];
    const log = [];

    log.push(`> def is_valid_parentheses("${expr}"): stack = []`);
    steps.push({
      state: [],
      highlights: {},
      pointers: {},
      variables: { s: `"${expr}"`, stack: '[]', valid: 'True' },
      activeLine: 1,
      description: `Valid Parentheses Initialized: "${expr}"`,
      subDescription: 'Using LIFO stack to match every closing bracket with its latest opening bracket.',
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i];
      if (mapping[ch]) {
        const topElem = stack.length > 0 ? stack.pop() : '#';
        const match = mapping[ch] === topElem;
        const popLine = `> char='${ch}': popped '${topElem}' -> ${match ? 'TRUE (MATCH)' : 'FALSE'}`;
        log.push(popLine);
        steps.push({
          state: [...stack],
          highlights: { comparing: stack.length > 0 ? [stack.length - 1] : [] },
          pointers: { char: ch, top_elem: topElem },
          variables: { i, char: `'${ch}'`, top_elem: `'${topElem}'`, stack: `[${stack.join('')}]` },
          activeLine: 6,
          description: `Matched '${ch}' with popped '${topElem}'`,
          subDescription: `Stack height is now ${stack.length}.`,
          metrics: { comparisons: i + 1, swaps: i + 1, sortedPercent: Math.round(((i + 1) / expr.length) * 90) },
          consoleOutput: [...log],
          outputLine: popLine
        });
      } else {
        stack.push(ch);
        const pushLine = `> char='${ch}': stack.append('${ch}') -> [${stack.join(', ')}]`;
        log.push(pushLine);
        steps.push({
          state: [...stack],
          highlights: { active: [stack.length - 1] },
          pointers: { top: stack.length - 1, char: ch },
          variables: { i, char: `'${ch}'`, stack: `[${stack.join('')}]`, size: stack.length },
          activeLine: 10,
          description: `Pushed Opening Bracket '${ch}' onto Stack`,
          subDescription: `Expecting matching '${ch === '(' ? ')' : ch === '{' ? '}' : ']'}' later.`,
          metrics: { comparisons: i + 1, swaps: i + 1, sortedPercent: Math.round(((i + 1) / expr.length) * 90) },
          consoleOutput: [...log],
          outputLine: pushLine
        });
      }
    }

    const doneLine = `> return len(stack) == 0 -> ${stack.length === 0 ? 'True' : 'False'}`;
    log.push(doneLine);
    steps.push({
      state: [...stack],
      highlights: {},
      pointers: {},
      variables: { stack: '[]', result: 'True' },
      activeLine: 11,
      description: 'Valid Parentheses: TRUE (Balanced)',
      subDescription: 'Stack is empty — every bracket was properly closed.',
      metrics: { comparisons: expr.length, swaps: expr.length, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: doneLine
    });

    return steps;
  }

  const steps = [];
  const log = [];
  const stack = [];
  const itemsToPush = arr.slice(0, 5);

  log.push(`> s = Stack()  # LIFO stack initialized`);
  steps.push({
    state: [],
    highlights: {},
    pointers: {},
    variables: { stack: '[]', size: 0 },
    activeLine: 1,
    description: 'Stack Operations Initialized (LIFO Discipline)',
    subDescription: 'Last-In-First-Out operational chamber.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < itemsToPush.length; i++) {
    const val = itemsToPush[i];
    stack.push(val);
    const pushLine = `> s.push(${val}) -> stack = [${stack.join(', ')}]`;
    log.push(pushLine);
    steps.push({
      state: [...stack],
      highlights: { active: [stack.length - 1] },
      pointers: { top: stack.length - 1 },
      variables: { item: val, top: val, size: stack.length },
      activeLine: 6,
      description: `Pushing Element [${val}] onto Stack Top`,
      subDescription: `Stack height is now ${stack.length}.`,
      metrics: { comparisons: 0, swaps: i + 1, sortedPercent: Math.round(((i + 1) / (itemsToPush.length + 2)) * 100) },
      consoleOutput: [...log],
      outputLine: pushLine
    });
  }

  if (stack.length > 0) {
    const topVal = stack[stack.length - 1];
    const peekLine = `> s.peek() -> ${topVal}`;
    log.push(peekLine);
    steps.push({
      state: [...stack],
      highlights: { comparing: [stack.length - 1] },
      pointers: { top: stack.length - 1 },
      variables: { top: topVal, size: stack.length },
      activeLine: 15,
      description: `Peeked Top Element: [${topVal}]`,
      subDescription: `Inspecting top element without removing it (O(1)).`,
      metrics: { comparisons: 1, swaps: itemsToPush.length, sortedPercent: 85 },
      consoleOutput: [...log],
      outputLine: peekLine
    });

    const popped = stack.pop();
    const popLine = `> s.pop() -> ${popped} (remaining size=${stack.length})`;
    log.push(popLine);
    steps.push({
      state: [...stack],
      highlights: { swapping: stack.length > 0 ? [stack.length - 1] : [] },
      pointers: { poppedValue: popped },
      variables: { popped, top: stack[stack.length - 1] ?? 'None', size: stack.length },
      activeLine: 10,
      description: `Popped Element [${popped}] from Stack Top`,
      subDescription: `LIFO item removed in O(1) time.`,
      metrics: { comparisons: 1, swaps: itemsToPush.length + 1, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: popLine
    });
  }

  return steps;
}

function genQueueSteps(arr, algoId) {
  const steps = [];
  const log = [];
  const items = arr.slice(0, 4);

  if (algoId === 'circular-queue') {
    const cap = 5;
    const queue = [];
    let head = 0;
    let tail = 0;

    log.push(`> cq = CircularQueue(${cap})  # head=0, tail=0, size=0`);
    steps.push({
      state: [],
      highlights: {},
      pointers: { head: 0, tail: 0 },
      variables: { capacity: cap, head: 0, tail: 0, size: 0 },
      activeLine: 1,
      description: `Circular Queue Initialized (Capacity: ${cap})`,
      subDescription: 'Fixed-size ring buffer using modulo wrap-around.',
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let i = 0; i < items.length; i++) {
      const val = items[i];
      queue.push(val);
      const prevTail = tail;
      tail = (tail + 1) % cap;
      const enqLine = `> cq.enqueue(${val}): slot[${prevTail}]=${val}, tail=${tail}, size=${queue.length}`;
      log.push(enqLine);
      steps.push({
        state: [...queue],
        highlights: { active: [queue.length - 1] },
        pointers: { front: 0, rear: queue.length - 1, tail },
        variables: { value: val, head, tail, size: queue.length, capacity: cap },
        activeLine: 13,
        description: `Enqueued [${val}] at Ring Slot [${prevTail}]`,
        subDescription: `tail wrapped to (${prevTail} + 1) % ${cap} = ${tail}.`,
        metrics: { comparisons: 0, swaps: i + 1, sortedPercent: Math.round(((i + 1) / (items.length + 1)) * 100) },
        consoleOutput: [...log],
        outputLine: enqLine
      });
    }

    const dequeued = queue.shift();
    head = (head + 1) % cap;
    const deqLine = `> cq.dequeue() -> ${dequeued}, head=${head}, size=${queue.length}`;
    log.push(deqLine);
    steps.push({
      state: [...queue],
      highlights: { swapping: [0] },
      pointers: { front: 0, head, tail },
      variables: { dequeued, head, tail, size: queue.length },
      activeLine: 21,
      description: `Dequeued [${dequeued}] — head Advanced to ${head}`,
      subDescription: `O(1) circular front removal.`,
      metrics: { comparisons: 0, swaps: items.length + 1, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: deqLine
    });

    return steps;
  }

  const queue = [];
  log.push(`> q = Queue()  # FIFO deque initialized`);
  steps.push({
    state: [],
    highlights: {},
    pointers: {},
    variables: { size: 0, front: 'None' },
    activeLine: 3,
    description: 'Queue FIFO Pipeline Initialized',
    subDescription: 'First-In-First-Out scheduling discipline.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < items.length; i++) {
    const val = items[i];
    queue.push(val);
    const enqLine = `> q.enqueue(${val}) -> [${queue.join(', ')}]`;
    log.push(enqLine);
    steps.push({
      state: [...queue],
      highlights: { active: [queue.length - 1] },
      pointers: { front: 0, rear: queue.length - 1 },
      variables: { item: val, front: queue[0], rear: val, size: queue.length },
      activeLine: 8,
      description: `Enqueued [${val}] at Rear`,
      subDescription: `Queue length is now ${queue.length}.`,
      metrics: { comparisons: 0, swaps: i + 1, sortedPercent: Math.round(((i + 1) / (items.length + 2)) * 100) },
      consoleOutput: [...log],
      outputLine: enqLine
    });
  }

  const peekLine = `> q.peek() -> ${queue[0]}`;
  log.push(peekLine);
  steps.push({
    state: [...queue],
    highlights: { comparing: [0] },
    pointers: { front: 0, rear: queue.length - 1 },
    variables: { front: queue[0], size: queue.length },
    activeLine: 17,
    description: `Peeked Front Element: [${queue[0]}]`,
    subDescription: `Oldest element in queue is ready to be served.`,
    metrics: { comparisons: 1, swaps: items.length, sortedPercent: 85 },
    consoleOutput: [...log],
    outputLine: peekLine
  });

  const dequeued = queue.shift();
  const deqLine = `> q.dequeue() -> ${dequeued} (remaining=[${queue.join(', ')}])`;
  log.push(deqLine);
  steps.push({
    state: [...queue],
    highlights: { swapping: queue.length > 0 ? [0] : [] },
    pointers: { dequeuedVal: dequeued, front: 0 },
    variables: { dequeued, front: queue[0] ?? 'None', size: queue.length },
    activeLine: 12,
    description: `Dequeued Element [${dequeued}] from Queue Head`,
    subDescription: `Next tasks advance in line.`,
    metrics: { comparisons: 1, swaps: items.length + 1, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: deqLine
  });

  return steps;
}

function genTreeSteps(arr, algoId) {
  const steps = [];
  const log = [];
  const baseVals = arr.slice(0, 7);

  if (algoId === 'bst-search' || algoId === 'bst-insert') {
    const s = [...baseVals].sort((x, y) => x - y);
    // Arrange 7 sorted values into a balanced BST level-order array: [3, 1, 5, 0, 2, 4, 6]
    const bst = s.length >= 7
      ? [s[3], s[1], s[5], s[0], s[2], s[4], s[6]]
      : [...s];

    if (algoId === 'bst-search') {
      const target = bst[bst.length - 1] ?? bst[0];
      log.push(`> def search_bst(root, target=${target}): root = ${bst[0]}`);
      steps.push({
        state: [...bst],
        highlights: { active: [0] },
        pointers: { root: 0, currentNode: 0, target },
        variables: { target, curr: bst[0], idx: 0 },
        activeLine: 7,
        description: `BST Search Initialized (Target: ${target})`,
        subDescription: `Starting at root Node(${bst[0]}).`,
        metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
        consoleOutput: [...log],
        outputLine: log[0]
      });

      let idx = 0;
      let cmp = 0;
      while (idx < bst.length) {
        cmp++;
        const val = bst[idx];
        if (val === target) {
          const fLine = `> curr.val (${val}) == target (${target}) -> Found at node ${idx}!`;
          log.push(fLine);
          steps.push({
            state: [...bst],
            highlights: { sorted: [idx] },
            pointers: { currentNode: idx, target },
            variables: { target, curr: val, idx, found: 'True' },
            activeLine: 11,
            description: `Found Target ${target} at Node [${idx}]!`,
            subDescription: `BST search located ${target} in ${cmp} step(s).`,
            metrics: { comparisons: cmp, swaps: 0, sortedPercent: 100 },
            consoleOutput: [...log],
            outputLine: fLine
          });
          return steps;
        } else if (target < val) {
          const lLine = `> ${target} < ${val}: curr = curr.left`;
          log.push(lLine);
          steps.push({
            state: [...bst],
            highlights: { comparing: [idx] },
            pointers: { currentNode: idx, target },
            variables: { target, curr: val, direction: 'left' },
            activeLine: 13,
            description: `${target} < ${val} — Moving to Left Child`,
            subDescription: `Discarding right subtree of ${val}.`,
            metrics: { comparisons: cmp, swaps: 0, sortedPercent: 50 },
            consoleOutput: [...log],
            outputLine: lLine
          });
          idx = 2 * idx + 1;
        } else {
          const rLine = `> ${target} > ${val}: curr = curr.right`;
          log.push(rLine);
          steps.push({
            state: [...bst],
            highlights: { comparing: [idx] },
            pointers: { currentNode: idx, target },
            variables: { target, curr: val, direction: 'right' },
            activeLine: 15,
            description: `${target} > ${val} — Moving to Right Child`,
            subDescription: `Discarding left subtree of ${val}.`,
            metrics: { comparisons: cmp, swaps: 0, sortedPercent: 50 },
            consoleOutput: [...log],
            outputLine: rLine
          });
          idx = 2 * idx + 2;
        }
      }

      const nfLine = `> curr is None -> return None`;
      log.push(nfLine);
      steps.push({
        state: [...bst],
        highlights: {},
        pointers: { target },
        variables: { target, curr: 'None', found: 'False' },
        activeLine: 16,
        description: `Target ${target} Not Found in BST`,
        subDescription: `Reached None leaf.`,
        metrics: { comparisons: cmp, swaps: 0, sortedPercent: 100 },
        consoleOutput: [...log],
        outputLine: nfLine
      });
      return steps;
    }

    // bst-insert
    const newVal = (bst[bst.length - 1] ?? 50) + 5;
    const partial = bst.slice(0, 6);
    log.push(`> def insert_bst(root, val=${newVal}): root = ${partial[0]}`);
    steps.push({
      state: [...partial],
      highlights: { active: [0] },
      pointers: { root: 0, currentNode: 0 },
      variables: { val: newVal, root: partial[0] },
      activeLine: 1,
      description: `BST Insert Initialized (Inserting ${newVal})`,
      subDescription: `Searching down BST from root (${partial[0]}) for empty insertion slot.`,
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    let idx = 0;
    let cmp = 0;
    while (idx < partial.length) {
      cmp++;
      const curVal = partial[idx];
      const goLeft = newVal < curVal;
      const dirLine = `> ${newVal} ${goLeft ? '<' : '>'} ${curVal}: recursing ${goLeft ? 'left' : 'right'}`;
      log.push(dirLine);
      steps.push({
        state: [...partial],
        highlights: { comparing: [idx] },
        pointers: { currentNode: idx },
        variables: { val: newVal, 'root.val': curVal, branch: goLeft ? 'left' : 'right' },
        activeLine: goLeft ? 5 : 7,
        description: `${newVal} ${goLeft ? '<' : '>'} ${curVal}: Descending ${goLeft ? 'Left' : 'Right'}`,
        subDescription: `Comparing ${newVal} against Node(${curVal}).`,
        metrics: { comparisons: cmp, swaps: 0, sortedPercent: 50 },
        consoleOutput: [...log],
        outputLine: dirLine
      });
      idx = goLeft ? 2 * idx + 1 : 2 * idx + 2;
    }

    const inserted = [...partial, newVal];
    const insLine = `> Empty slot reached -> return TreeNode(${newVal})`;
    log.push(insLine);
    steps.push({
      state: inserted,
      highlights: { sorted: [inserted.length - 1] },
      pointers: { currentNode: inserted.length - 1 },
      variables: { val: newVal, insertedAt: inserted.length - 1 },
      activeLine: 3,
      description: `Inserted TreeNode(${newVal})`,
      subDescription: `BST invariant preserved.`,
      metrics: { comparisons: cmp, swaps: 1, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: insLine
    });
    return steps;
  }

  if (algoId === 'invert-binary-tree') {
    const t = [...baseVals];
    log.push(`> def invert_tree(root): root = ${t[0]}`);
    steps.push({
      state: [...t],
      highlights: { active: [0] },
      pointers: { root: 0, currentNode: 0 },
      variables: { root: t[0], nodes: t.length },
      activeLine: 1,
      description: 'Invert Binary Tree Initialized',
      subDescription: `Mirroring left and right subtrees recursively from root (${t[0]}).`,
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    // Swap root's left and right subtrees (indices 1<->2, and children 3<->5, 4<->6)
    if (t.length >= 3) {
      [t[1], t[2]] = [t[2], t[1]];
      if (t.length >= 7) {
        [t[3], t[5]] = [t[5], t[3]];
        [t[4], t[6]] = [t[6], t[4]];
      }
      const sw1 = `> root.left, root.right = root.right, root.left  # Swapped ${t[2]} <-> ${t[1]}`;
      log.push(sw1);
      steps.push({
        state: [...t],
        highlights: { swapping: [1, 2] },
        pointers: { currentNode: 0 },
        variables: { node: t[0], 'left': t[1], 'right': t[2] },
        activeLine: 5,
        description: `Swapped Left & Right Subtrees of Root (${t[0]})`,
        subDescription: `Subtree roots ${t[2]} and ${t[1]} mirrored.`,
        metrics: { comparisons: 1, swaps: 1, sortedPercent: 40 },
        consoleOutput: [...log],
        outputLine: sw1
      });
    }

    if (t.length >= 5) {
      [t[3], t[4]] = [t[4], t[3]];
      const sw2 = `> invert_tree(root.left): swapped ${t[4]} <-> ${t[3]}`;
      log.push(sw2);
      steps.push({
        state: [...t],
        highlights: { swapping: [3, 4] },
        pointers: { currentNode: 1 },
        variables: { node: t[1], 'left': t[3], 'right': t[4] },
        activeLine: 6,
        description: `Inverted Left Subtree (${t[1]})`,
        subDescription: `Swapped children ${t[4]} and ${t[3]}.`,
        metrics: { comparisons: 2, swaps: 2, sortedPercent: 75 },
        consoleOutput: [...log],
        outputLine: sw2
      });
    }

    if (t.length >= 7) {
      [t[5], t[6]] = [t[6], t[5]];
      const sw3 = `> invert_tree(root.right): swapped ${t[6]} <-> ${t[5]}`;
      log.push(sw3);
      steps.push({
        state: [...t],
        highlights: { swapping: [5, 6] },
        pointers: { currentNode: 2 },
        variables: { node: t[2], 'left': t[5], 'right': t[6] },
        activeLine: 7,
        description: `Inverted Right Subtree (${t[2]})`,
        subDescription: `Swapped children ${t[6]} and ${t[5]}.`,
        metrics: { comparisons: 3, swaps: 3, sortedPercent: 95 },
        consoleOutput: [...log],
        outputLine: sw3
      });
    }

    const doneLine = `> return root -> [${t.join(', ')}]`;
    log.push(doneLine);
    steps.push({
      state: [...t],
      highlights: { sorted: t.map((_, i) => i) },
      pointers: { root: 0 },
      variables: { inverted: 'True', root: t[0] },
      activeLine: 8,
      description: 'Binary Tree Inversion Complete',
      subDescription: 'All subtrees mirrored.',
      metrics: { comparisons: 3, swaps: 3, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: doneLine
    });
    return steps;
  }

  // Tree Traversals: inorder, preorder, postorder
  const treeVals = [...baseVals];
  const result = [];
  const fnName = algoId === 'tree-preorder' ? 'preorder_traversal'
    : algoId === 'tree-postorder' ? 'postorder_traversal'
    : 'inorder_traversal';
  const lineMap = algoId === 'tree-preorder'
    ? { visit: 6, left: 7, right: 8 }
    : algoId === 'tree-postorder'
    ? { left: 6, right: 7, visit: 8 }
    : { left: 6, visit: 7, right: 8 };

  log.push(`> def ${fnName}(root): root = ${treeVals[0]}`);
  steps.push({
    state: [...treeVals],
    highlights: { active: [0] },
    pointers: { root: 0 },
    variables: { root: treeVals[0], result: '[]' },
    activeLine: 1,
    description: `Binary Tree Traversal (${algoId}) Initialized`,
    subDescription: `Root node is [${treeVals[0]}]. Traversing hierarchical branches.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  function traverse(idx) {
    if (idx >= treeVals.length) return;
    if (algoId === 'tree-preorder') {
      result.push(treeVals[idx]);
      const vLine = `> result.append(${treeVals[idx]}) -> [${result.join(', ')}]`;
      log.push(vLine);
      steps.push({
        state: [...treeVals],
        highlights: { active: [idx] },
        pointers: { currentNode: idx },
        variables: { 'node.val': treeVals[idx], result: `[${result.join(', ')}]` },
        activeLine: lineMap.visit,
        description: `Visited Node [${idx}]: Value = ${treeVals[idx]}`,
        subDescription: `Preorder: Root -> Left -> Right.`,
        metrics: { comparisons: result.length, swaps: 0, sortedPercent: Math.round((result.length / treeVals.length) * 100) },
        consoleOutput: [...log],
        outputLine: vLine
      });
    }

    if (2 * idx + 1 < treeVals.length) {
      traverse(2 * idx + 1);
    }

    if (algoId === 'tree-inorder') {
      result.push(treeVals[idx]);
      const vLine = `> result.append(${treeVals[idx]}) -> [${result.join(', ')}]`;
      log.push(vLine);
      steps.push({
        state: [...treeVals],
        highlights: { active: [idx] },
        pointers: { currentNode: idx },
        variables: { 'node.val': treeVals[idx], result: `[${result.join(', ')}]` },
        activeLine: lineMap.visit,
        description: `Visited Node [${idx}]: Value = ${treeVals[idx]}`,
        subDescription: `Inorder: Left -> Root -> Right.`,
        metrics: { comparisons: result.length, swaps: 0, sortedPercent: Math.round((result.length / treeVals.length) * 100) },
        consoleOutput: [...log],
        outputLine: vLine
      });
    }

    if (2 * idx + 2 < treeVals.length) {
      traverse(2 * idx + 2);
    }

    if (algoId === 'tree-postorder') {
      result.push(treeVals[idx]);
      const vLine = `> result.append(${treeVals[idx]}) -> [${result.join(', ')}]`;
      log.push(vLine);
      steps.push({
        state: [...treeVals],
        highlights: { active: [idx] },
        pointers: { currentNode: idx },
        variables: { 'node.val': treeVals[idx], result: `[${result.join(', ')}]` },
        activeLine: lineMap.visit,
        description: `Visited Node [${idx}]: Value = ${treeVals[idx]}`,
        subDescription: `Postorder: Left -> Right -> Root.`,
        metrics: { comparisons: result.length, swaps: 0, sortedPercent: Math.round((result.length / treeVals.length) * 100) },
        consoleOutput: [...log],
        outputLine: vLine
      });
    }
  }

  traverse(0);

  const doneLine = `> return result -> [${result.join(', ')}]`;
  log.push(doneLine);
  steps.push({
    state: [...treeVals],
    highlights: { sorted: treeVals.map((_, i) => i) },
    pointers: {},
    variables: { result: `[${result.join(', ')}]` },
    activeLine: 10,
    description: 'Tree Traversal Complete',
    subDescription: `Order: [${result.join(' -> ')}]`,
    metrics: { comparisons: result.length, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });

  return steps;
}

function genHeapOpsSteps(arr, algoId) {
  const isMin = algoId === 'min-heap-ops';
  const items = arr.slice(0, 7);
  const heap = [];
  const steps = [];
  const log = [];

  if (isMin) {
    log.push(`> h = MinHeap()  # heapq-backed min-heap initialized`);
    steps.push({
      state: [],
      highlights: {},
      pointers: {},
      variables: { data: '[]', size: 0 },
      activeLine: 3,
      description: 'Min-Heap Operations Initialized',
      subDescription: 'Smallest element always maintained at root index [0].',
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let i = 0; i < items.length; i++) {
      const val = items[i];
      heap.push(val);
      let idx = heap.length - 1;
      while (idx > 0) {
        const p = Math.floor((idx - 1) / 2);
        if (heap[idx] < heap[p]) {
          [heap[idx], heap[p]] = [heap[p], heap[idx]];
          idx = p;
        } else break;
      }
      const pushLine = `> heapq.heappush(self.data, ${val}) -> min=${heap[0]}, heap=[${heap.join(', ')}]`;
      log.push(pushLine);
      steps.push({
        state: [...heap],
        highlights: { active: [idx] },
        pointers: { currentNode: idx, root: 0 },
        variables: { val, min: heap[0], size: heap.length },
        activeLine: 8,
        description: `Pushed ${val} into Min-Heap (Min: ${heap[0]})`,
        subDescription: `Heap property restored via sift-up.`,
        metrics: { comparisons: i + 1, swaps: i, sortedPercent: Math.round(((i + 1) / (items.length + 2)) * 100) },
        consoleOutput: [...log],
        outputLine: pushLine
      });
    }

    const peekLine = `> h.peek_min() -> ${heap[0]}`;
    log.push(peekLine);
    steps.push({
      state: [...heap],
      highlights: { comparing: [0] },
      pointers: { currentNode: 0 },
      variables: { min: heap[0], size: heap.length },
      activeLine: 16,
      description: `Peeked Minimum: [${heap[0]}]`,
      subDescription: `O(1) read from root index 0.`,
      metrics: { comparisons: items.length + 1, swaps: items.length, sortedPercent: 85 },
      consoleOutput: [...log],
      outputLine: peekLine
    });

    const popped = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let idx = 0;
      while (true) {
        let smallest = idx;
        const l = 2 * idx + 1, r = 2 * idx + 2;
        if (l < heap.length && heap[l] < heap[smallest]) smallest = l;
        if (r < heap.length && heap[r] < heap[smallest]) smallest = r;
        if (smallest !== idx) {
          [heap[idx], heap[smallest]] = [heap[smallest], heap[idx]];
          idx = smallest;
        } else break;
      }
    }
    const popLine = `> h.pop_min() -> ${popped}, new min=${heap[0] ?? 'None'}`;
    log.push(popLine);
    steps.push({
      state: [...heap],
      highlights: { sorted: [0] },
      pointers: { currentNode: 0 },
      variables: { popped, newMin: heap[0] ?? 'None', size: heap.length },
      activeLine: 12,
      description: `Popped Min [${popped}] — New Root [${heap[0] ?? 'None'}]`,
      subDescription: `Heapify down restored Min-Heap invariant in O(log N).`,
      metrics: { comparisons: items.length + 2, swaps: items.length + 1, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: popLine
    });

    return steps;
  }

  // max-heap-ops
  log.push(`> h = MaxHeap()  # Max-heap initialized`);
  steps.push({
    state: [],
    highlights: {},
    pointers: {},
    variables: { heap: '[]', size: 0 },
    activeLine: 1,
    description: 'Max-Heap Operations Initialized',
    subDescription: 'Largest element always maintained at root index [0].',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  let swaps = 0;
  for (let i = 0; i < items.length; i++) {
    const val = items[i];
    heap.push(val);
    let idx = heap.length - 1;
    const appLine = `> h.push(${val}): appended at idx ${idx}`;
    log.push(appLine);
    steps.push({
      state: [...heap],
      highlights: { active: [idx] },
      pointers: { currentNode: idx },
      variables: { val, idx, max: heap[0], size: heap.length },
      activeLine: 6,
      description: `Appended ${val} at Leaf Index [${idx}]`,
      subDescription: `Calling _sift_up(${idx}) to restore Max-Heap.`,
      metrics: { comparisons: i + 1, swaps, sortedPercent: Math.round(((i + 1) / (items.length + 2)) * 85) },
      consoleOutput: [...log],
      outputLine: appLine
    });

    while (idx > 0) {
      const p = Math.floor((idx - 1) / 2);
      if (heap[idx] > heap[p]) {
        swaps++;
        [heap[idx], heap[p]] = [heap[p], heap[idx]];
        const siftLine = `> _sift_up: swapped idx ${idx} (${heap[p]}) <-> parent ${p} (${heap[idx]})`;
        log.push(siftLine);
        steps.push({
          state: [...heap],
          highlights: { swapping: [idx, p] },
          pointers: { currentNode: p },
          variables: { idx: p, parent: p, max: heap[0], size: heap.length },
          activeLine: 22,
          description: `Sift-Up: Swapped ${heap[p]} with Parent ${heap[idx]}`,
          subDescription: `Max-Heap invariant restored along path to root.`,
          metrics: { comparisons: i + 1, swaps, sortedPercent: Math.round(((i + 1) / (items.length + 2)) * 85) },
          consoleOutput: [...log],
          outputLine: siftLine
        });
        idx = p;
      } else break;
    }
  }

  const maxVal = heap[0];
  const tail = heap.pop();
  if (heap.length > 0) {
    heap[0] = tail;
    let idx = 0;
    while (true) {
      let largest = idx;
      const l = 2 * idx + 1, r = 2 * idx + 2;
      if (l < heap.length && heap[l] > heap[largest]) largest = l;
      if (r < heap.length && heap[r] > heap[largest]) largest = r;
      if (largest !== idx) {
        swaps++;
        [heap[idx], heap[largest]] = [heap[largest], heap[idx]];
        idx = largest;
      } else break;
    }
  }

  const popLine = `> h.pop_max() -> ${maxVal}, new max=${heap[0] ?? 'None'}`;
  log.push(popLine);
  steps.push({
    state: [...heap],
    highlights: { sorted: [0] },
    pointers: { currentNode: 0 },
    variables: { max_val: maxVal, newMax: heap[0] ?? 'None', size: heap.length },
    activeLine: 17,
    description: `Popped Max [${maxVal}] — New Root [${heap[0] ?? 'None'}]`,
    subDescription: `Sifted down tail element to restore Max-Heap.`,
    metrics: { comparisons: items.length + 2, swaps, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: popLine
  });

  return steps;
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
  const log = [];

  if (algoId === 'two-sum-hash') {
    const nums = arr.slice(0, 6);
    const idxA = 1;
    const idxB = Math.min(4, nums.length - 1);
    const target = nums[idxA] + nums[idxB];
    const seen = {};
    const table = new Array(8).fill(0);

    log.push(`> def two_sum(nums=[${nums.join(', ')}], target=${target}): seen = {}`);
    steps.push({
      state: [...table],
      highlights: {},
      pointers: { target },
      variables: { target, seen: '{}', i: 0 },
      activeLine: 1,
      description: `Two Sum Hash Map Initialized (Target: ${target})`,
      subDescription: `Looking for two numbers in [${nums.join(', ')}] summing to ${target}.`,
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let i = 0; i < nums.length; i++) {
      const num = nums[i];
      const complement = target - num;
      const bucket = num % 8;

      if (seen[complement] !== undefined) {
        table[bucket] = num;
        const matchLine = `> i=${i}, num=${num}: complement=${complement} in seen at [${seen[complement]}] -> return [${seen[complement]}, ${i}]`;
        log.push(matchLine);
        steps.push({
          state: [...table],
          highlights: { sorted: [bucket, complement % 8] },
          pointers: { hashedBucket: bucket, target },
          variables: { i, num, complement, result: `[${seen[complement]}, ${i}]` },
          activeLine: 6,
          description: `TRUE (MATCH): ${complement} + ${num} = ${target}`,
          subDescription: `Found pair at indices [${seen[complement]}, ${i}] in O(1) lookup.`,
          metrics: { comparisons: i + 1, swaps: 0, sortedPercent: 100 },
          consoleOutput: [...log],
          outputLine: matchLine
        });
        return steps;
      }

      seen[num] = i;
      table[bucket] = num;
      const addLine = `> i=${i}, num=${num}: complement=${complement} not in seen -> seen[${num}] = ${i}`;
      log.push(addLine);
      steps.push({
        state: [...table],
        highlights: { active: [bucket] },
        pointers: { hashedBucket: bucket },
        variables: { i, num, complement, [`seen[${num}]`]: i },
        activeLine: 7,
        description: `Stored seen[${num}] = ${i} (Need ${complement})`,
        subDescription: `Bucket [${bucket}] updated in hash map.`,
        metrics: { comparisons: i + 1, swaps: 0, sortedPercent: Math.round(((i + 1) / nums.length) * 90) },
        consoleOutput: [...log],
        outputLine: addLine
      });
    }
    return steps;
  }

  if (algoId === 'open-addressing') {
    const cap = 8;
    const keys = new Array(cap).fill(null);
    const items = arr.slice(0, 6);

    log.push(`> ht = HashTableOpenAddressing(capacity=${cap})`);
    steps.push({
      state: new Array(cap).fill(0),
      highlights: {},
      pointers: {},
      variables: { capacity: cap, probes: 0 },
      activeLine: 1,
      description: 'Open Addressing (Linear Probing) Initialized',
      subDescription: `Collisions resolve by probing (idx + 1) % ${cap}.`,
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let i = 0; i < items.length; i++) {
      const key = items[i];
      let idx = key % cap;
      let probes = 0;
      while (keys[idx] !== null && keys[idx] !== key) {
        probes++;
        const collLine = `> Collision at slot ${idx} for key=${key} -> probing ${(idx + 1) % cap}`;
        log.push(collLine);
        steps.push({
          state: keys.map(v => v === null ? 0 : v),
          highlights: { comparing: [idx] },
          pointers: { hashedBucket: idx },
          variables: { key, idx, probes, nextIdx: (idx + 1) % cap },
          activeLine: 14,
          description: `Collision at Slot [${idx}] — Linear Probing`,
          subDescription: `Advancing to (${idx} + 1) % ${cap} = ${(idx + 1) % cap}.`,
          metrics: { comparisons: i + 1, swaps: probes, sortedPercent: Math.round(((i + 1) / items.length) * 90) },
          consoleOutput: [...log],
          outputLine: collLine
        });
        idx = (idx + 1) % cap;
      }

      keys[idx] = key;
      const putLine = `> ht.put(${key}): stored at slot [${idx}]`;
      log.push(putLine);
      steps.push({
        state: keys.map(v => v === null ? 0 : v),
        highlights: { active: [idx] },
        pointers: { hashedBucket: idx },
        variables: { key, idx, probes },
        activeLine: 17,
        description: `Inserted Key [${key}] at Slot [${idx}]`,
        subDescription: probes > 0 ? `Resolved after ${probes} probe(s).` : `Direct O(1) placement.`,
        metrics: { comparisons: i + 1, swaps: probes, sortedPercent: Math.round(((i + 1) / items.length) * 100) },
        consoleOutput: [...log],
        outputLine: putLine
      });
    }
    return steps;
  }

  // hash-table (chaining)
  const table = new Array(8).fill(null);
  const items = arr.slice(0, 6);

  log.push(`> ht = HashTableChaining(capacity=8)`);
  steps.push({
    state: new Array(8).fill(0),
    highlights: { active: [0] },
    pointers: {},
    variables: { capacity: 8, items: 0 },
    activeLine: 1,
    description: 'Hash Table (Separate Chaining) Initialized',
    subDescription: 'Computing hash(key) % capacity for direct constant-time access.',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 0; i < items.length; i++) {
    const key = items[i];
    const bucket = key % 8;
    table[bucket] = key;

    const putLine = `> ht.put(${key}): bucket = ${key} % 8 = ${bucket}`;
    log.push(putLine);
    steps.push({
      state: table.map(v => v === null ? 0 : v),
      highlights: { active: [bucket] },
      pointers: { hashedBucket: bucket },
      variables: { key, bucket, 'hash(key)%8': bucket },
      activeLine: 15,
      description: `Mapped Key [${key}] -> Hash Bucket [${bucket}]`,
      subDescription: `hash(${key}) % 8 = ${bucket}. Key appended to bucket.`,
      metrics: { comparisons: i + 1, swaps: 0, sortedPercent: Math.round(((i + 1) / items.length) * 100) },
      consoleOutput: [...log],
      outputLine: putLine
    });
  }

  return steps;
}

function genBacktrackingSteps(arr, algoId) {
  const steps = [];
  const log = [];

  if (algoId === 'n-queens') {
    const queens = [1, 3, 0, 2]; // Valid 4-Queens solution
    const boardState = [0, 0, 0, 0];

    log.push(`> def solve_n_queens(n=4): board = 4x4`);
    steps.push({
      state: [...boardState],
      highlights: {},
      pointers: { row: 0 },
      variables: { n: 4, r: 0, solutions: 0 },
      activeLine: 1,
      description: 'N-Queens Backtracking Initialized (N=4)',
      subDescription: 'Placing 4 non-attacking queens row by row.',
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let r = 0; r < 4; r++) {
      boardState[r] = queens[r] + 1;
      const qLine = `> Row ${r}: board[${r}][${queens[r]}] = 'Q' (col=${queens[r]})`;
      log.push(qLine);
      steps.push({
        state: [...boardState],
        highlights: { active: [r] },
        pointers: { row: r, col: queens[r] },
        variables: { n: 4, r, c: queens[r], placed: r + 1 },
        activeLine: 16,
        description: `Placed Queen at (row=${r}, col=${queens[r]})`,
        subDescription: `Column ${queens[r]} and diagonals are safe. Recursing to row ${r + 1}.`,
        metrics: { comparisons: r + 1, swaps: 0, sortedPercent: Math.round(((r + 1) / 4) * 90) },
        consoleOutput: [...log],
        outputLine: qLine
      });
    }

    const doneLine = `> r == 4: solutions.append(board) -> Found valid 4-Queens!`;
    log.push(doneLine);
    steps.push({
      state: [...boardState],
      highlights: { sorted: [0, 1, 2, 3] },
      pointers: {},
      variables: { n: 4, solutions: 1, status: 'SOLVED' },
      activeLine: 8,
      description: '4-Queens Solution Found!',
      subDescription: 'All 4 queens placed with zero row, column, or diagonal conflicts.',
      metrics: { comparisons: 4, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: doneLine
    });
    return steps;
  }

  if (algoId === 'sudoku-solver') {
    const cells = [5, 3, 4, 6, 7, 8, 9, 1, 2];
    const grid = [5, 3, 0, 6, 0, 0, 9, 0, 2];
    log.push(`> def solve_sudoku(board): backtracking empty cells`);
    steps.push({
      state: [...grid],
      highlights: {},
      pointers: { cell: 0 },
      variables: { emptyCells: 4, status: 'SOLVING' },
      activeLine: 1,
      description: 'Sudoku Solver Initialized',
      subDescription: 'Backtracking digits 1-9 into empty cells while checking row/col/box.',
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    const emptyIndices = [2, 4, 5, 7];
    for (let k = 0; k < emptyIndices.length; k++) {
      const idx = emptyIndices[k];
      grid[idx] = cells[idx];
      const sLine = `> is_valid(idx=${idx}, num=${cells[idx]}) -> True: board[r][c] = '${cells[idx]}'`;
      log.push(sLine);
      steps.push({
        state: [...grid],
        highlights: { active: [idx] },
        pointers: { cell: idx },
        variables: { cell: idx, num: cells[idx], remaining: emptyIndices.length - k - 1 },
        activeLine: 16,
        description: `Placed Valid Digit [${cells[idx]}] at Cell [${idx}]`,
        subDescription: `Row, column, and 3x3 subgrid constraints satisfied.`,
        metrics: { comparisons: k + 1, swaps: 0, sortedPercent: Math.round(((k + 1) / emptyIndices.length) * 90) },
        consoleOutput: [...log],
        outputLine: sLine
      });
    }

    const doneLine = `> return board -> Sudoku solved!`;
    log.push(doneLine);
    steps.push({
      state: [...grid],
      highlights: { sorted: grid.map((_, i) => i) },
      pointers: {},
      variables: { status: 'SOLVED', emptyCells: 0 },
      activeLine: 24,
      description: 'Sudoku Solved!',
      subDescription: 'All constraints satisfied across the board.',
      metrics: { comparisons: emptyIndices.length, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: doneLine
    });
    return steps;
  }

  if (algoId === 'subset-generation') {
    const nums = arr.slice(0, 3);
    const subset = [];
    const results = [];

    log.push(`> def generate_subsets(nums=[${nums.join(', ')}]): result = []`);
    steps.push({
      state: [...nums],
      highlights: {},
      pointers: { i: 0 },
      variables: { nums: `[${nums.join(', ')}]`, subset: '[]', subsetsCount: 0 },
      activeLine: 1,
      description: 'Subset Generation (Power Set) Initialized',
      subDescription: `Exploring 2^${nums.length} = ${1 << nums.length} include/exclude branches.`,
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    function dfs(i) {
      if (i === nums.length) {
        results.push([...subset]);
        const bLine = `> Base case i=${i}: result.append([${subset.join(', ')}])`;
        log.push(bLine);
        steps.push({
          state: subset.length > 0 ? [...subset] : [0],
          highlights: { sorted: subset.map((_, idx) => idx) },
          pointers: { i },
          variables: { i, subset: `[${subset.join(', ')}]`, subsetsCount: results.length },
          activeLine: 7,
          description: `Recorded Subset #${results.length}: [${subset.join(', ')}]`,
          subDescription: `Leaf of decision tree reached.`,
          metrics: { comparisons: results.length, swaps: 0, sortedPercent: Math.round((results.length / (1 << nums.length)) * 95) },
          consoleOutput: [...log],
          outputLine: bLine
        });
        return;
      }

      subset.push(nums[i]);
      const incLine = `> Include nums[${i}]=${nums[i]} -> subset=[${subset.join(', ')}]`;
      log.push(incLine);
      steps.push({
        state: [...subset],
        highlights: { active: [subset.length - 1] },
        pointers: { i },
        variables: { i, 'nums[i]': nums[i], decision: 'INCLUDE', subset: `[${subset.join(', ')}]` },
        activeLine: 10,
        description: `Include ${nums[i]} -> [${subset.join(', ')}]`,
        subDescription: `Recursing to index ${i + 1}.`,
        metrics: { comparisons: results.length, swaps: 0, sortedPercent: Math.round((results.length / (1 << nums.length)) * 95) },
        consoleOutput: [...log],
        outputLine: incLine
      });
      dfs(i + 1);

      subset.pop();
      const excLine = `> Exclude nums[${i}]=${nums[i]} -> subset.pop() -> [${subset.join(', ')}]`;
      log.push(excLine);
      steps.push({
        state: subset.length > 0 ? [...subset] : [0],
        highlights: { comparing: [0] },
        pointers: { i },
        variables: { i, 'nums[i]': nums[i], decision: 'EXCLUDE', subset: `[${subset.join(', ')}]` },
        activeLine: 13,
        description: `Exclude ${nums[i]} (Backtrack)`,
        subDescription: `Popped ${nums[i]} and recursing without it.`,
        metrics: { comparisons: results.length, swaps: 0, sortedPercent: Math.round((results.length / (1 << nums.length)) * 95) },
        consoleOutput: [...log],
        outputLine: excLine
      });
      dfs(i + 1);
    }

    dfs(0);
    const doneLine = `> return result -> ${results.length} subsets generated`;
    log.push(doneLine);
    steps.push({
      state: [...nums],
      highlights: { sorted: nums.map((_, idx) => idx) },
      pointers: {},
      variables: { totalSubsets: results.length },
      activeLine: 17,
      description: `All ${results.length} Subsets Generated`,
      subDescription: `Complete power set computed.`,
      metrics: { comparisons: results.length, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: doneLine
    });
    return steps;
  }

  // permutations
  const nums = arr.slice(0, 3);
  const perms = [];
  log.push(`> def permute(nums=[${nums.join(', ')}]): result = []`);
  steps.push({
    state: [...nums],
    highlights: { active: [0] },
    pointers: { start: 0 },
    variables: { nums: `[${nums.join(', ')}]`, start: 0, count: 0 },
    activeLine: 1,
    description: 'Permutations Backtracking Initialized',
    subDescription: `Generating all ${nums.length}! = 6 permutations via in-place swaps.`,
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  function permute(start) {
    if (start === nums.length) {
      perms.push([...nums]);
      const pLine = `> Base case: result.append([${nums.join(', ')}]) (#${perms.length})`;
      log.push(pLine);
      steps.push({
        state: [...nums],
        highlights: { sorted: nums.map((_, idx) => idx) },
        pointers: { start },
        variables: { start, permutation: `[${nums.join(', ')}]`, count: perms.length },
        activeLine: 5,
        description: `Recorded Permutation #${perms.length}: [${nums.join(', ')}]`,
        subDescription: `All positions fixed.`,
        metrics: { comparisons: perms.length, swaps: 0, sortedPercent: Math.round((perms.length / 6) * 95) },
        consoleOutput: [...log],
        outputLine: pLine
      });
      return;
    }

    for (let i = start; i < nums.length; i++) {
      [nums[start], nums[i]] = [nums[i], nums[start]];
      const swLine = `> Swap start=${start} <-> i=${i} -> [${nums.join(', ')}]`;
      log.push(swLine);
      steps.push({
        state: [...nums],
        highlights: { swapping: [start, i] },
        pointers: { start, i },
        variables: { start, i, nums: `[${nums.join(', ')}]` },
        activeLine: 8,
        description: `Swapped [${start}] <-> [${i}] -> [${nums.join(', ')}]`,
        subDescription: `Recursing into backtrack(${start + 1}).`,
        metrics: { comparisons: perms.length, swaps: 1, sortedPercent: Math.round((perms.length / 6) * 95) },
        consoleOutput: [...log],
        outputLine: swLine
      });
      permute(start + 1);
      [nums[start], nums[i]] = [nums[i], nums[start]];
    }
  }

  permute(0);
  const doneLine = `> return result -> ${perms.length} permutations`;
  log.push(doneLine);
  steps.push({
    state: [...nums],
    highlights: { sorted: nums.map((_, idx) => idx) },
    pointers: {},
    variables: { totalPermutations: perms.length },
    activeLine: 12,
    description: `All ${perms.length} Permutations Generated`,
    subDescription: `Backtracking search complete.`,
    metrics: { comparisons: perms.length, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });
  return steps;
}

function genDPSteps(arr, algoId) {
  const steps = [];
  const log = [];

  if (algoId === 'dp-knapsack') {
    const weights = [1, 2, 3];
    const values = [10, 15, 40];
    const cap = 6;
    const dp = new Array(cap + 1).fill(0);

    log.push(`> def knapsack_01(weights=[1,2,3], values=[10,15,40], capacity=${cap})`);
    steps.push({
      state: [...dp],
      highlights: { sorted: [0] },
      pointers: { i: 0 },
      variables: { capacity: cap, n: 3, 'dp': `[${dp.join(', ')}]` },
      activeLine: 1,
      description: '0/1 Knapsack DP Initialized',
      subDescription: `Computing max value for capacities 0..${cap}.`,
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let i = 1; i <= weights.length; i++) {
      const wt = weights[i - 1];
      const val = values[i - 1];
      for (let w = cap; w >= 1; w--) {
        if (wt <= w) {
          const take = val + dp[w - wt];
          const skip = dp[w];
          dp[w] = Math.max(take, skip);
          const kLine = `> item ${i} (w=${wt}, v=${val}), cap=${w}: max(${take}, ${skip}) = ${dp[w]}`;
          log.push(kLine);
          steps.push({
            state: [...dp],
            highlights: { active: [w], comparing: [w - wt] },
            pointers: { i: w, 'i-1': w - wt },
            variables: { item: i, w, weight: wt, value: val, 'dp[w]': dp[w] },
            activeLine: 8,
            description: `Item #${i} at Cap ${w}: dp[${w}] = ${dp[w]}`,
            subDescription: `Compared take (${take}) vs skip (${skip}).`,
            metrics: { comparisons: i, swaps: 0, sortedPercent: Math.round((i / weights.length) * 90) },
            consoleOutput: [...log],
            outputLine: kLine
          });
        }
      }
    }

    const doneLine = `> return dp[n][capacity] -> ${dp[cap]}`;
    log.push(doneLine);
    steps.push({
      state: [...dp],
      highlights: { sorted: [cap] },
      pointers: { i: cap },
      variables: { maxProfit: dp[cap], capacity: cap },
      activeLine: 15,
      description: `0/1 Knapsack Complete: Max Value = ${dp[cap]}`,
      subDescription: `Optimal subset value memoized at dp[${cap}].`,
      metrics: { comparisons: weights.length, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: doneLine
    });
    return steps;
  }

  if (algoId === 'longest-common-subsequence') {
    const t1 = 'ABCBDAB';
    const t2 = 'BDCABA';
    const n = t2.length;
    const dp = new Array(n + 1).fill(0);
    let prev = new Array(n + 1).fill(0);

    log.push(`> def longest_common_subsequence("${t1}", "${t2}")`);
    steps.push({
      state: [...dp],
      highlights: { sorted: [0] },
      pointers: { i: 0 },
      variables: { text1: `"${t1}"`, text2: `"${t2}"`, m: t1.length, n },
      activeLine: 1,
      description: 'LCS Dynamic Programming Initialized',
      subDescription: `Comparing "${t1}" and "${t2}" character by character.`,
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 0 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let i = 1; i <= t1.length; i++) {
      const curr = new Array(n + 1).fill(0);
      for (let j = 1; j <= n; j++) {
        if (t1[i - 1] === t2[j - 1]) {
          curr[j] = 1 + prev[j - 1];
        } else {
          curr[j] = Math.max(prev[j], curr[j - 1]);
        }
      }
      prev = curr;
      const rLine = `> Row i=${i} ('${t1[i - 1]}'): dp_row = [${prev.join(', ')}]`;
      log.push(rLine);
      steps.push({
        state: [...prev],
        highlights: { active: [n] },
        pointers: { i: n },
        variables: { i, char1: `'${t1[i - 1]}'`, lcsSoFar: prev[n] },
        activeLine: t1[i - 1] === t2[n - 1] ? 8 : 10,
        description: `Processed '${t1[i - 1]}' (Row ${i}/${t1.length}) -> LCS = ${prev[n]}`,
        subDescription: `Updated DP row using match/mismatch recurrence.`,
        metrics: { comparisons: i, swaps: 0, sortedPercent: Math.round((i / t1.length) * 90) },
        consoleOutput: [...log],
        outputLine: rLine
      });
    }

    const doneLine = `> return dp[m][n] -> ${prev[n]}`;
    log.push(doneLine);
    steps.push({
      state: [...prev],
      highlights: { sorted: [n] },
      pointers: { i: n },
      variables: { lcsLength: prev[n] },
      activeLine: 12,
      description: `LCS Complete: Length = ${prev[n]}`,
      subDescription: `Longest common subsequence length computed in O(m*n).`,
      metrics: { comparisons: t1.length, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: doneLine
    });
    return steps;
  }

  if (algoId === 'coin-change-dp') {
    const coins = [1, 3, 4];
    const amount = 7;
    const dp = new Array(amount + 1).fill(99);
    dp[0] = 0;

    log.push(`> def coin_change(coins=[${coins.join(', ')}], amount=${amount}): dp[0] = 0`);
    steps.push({
      state: [...dp],
      highlights: { sorted: [0] },
      pointers: { i: 0 },
      variables: { coins: `[${coins.join(', ')}]`, amount, 'dp[0]': 0 },
      activeLine: 3,
      description: 'Coin Change DP Initialized',
      subDescription: `Base case dp[0] = 0. Solving amounts 1..${amount}.`,
      metrics: { comparisons: 0, swaps: 0, sortedPercent: 10 },
      consoleOutput: [...log],
      outputLine: log[0]
    });

    for (let a = 1; a <= amount; a++) {
      let bestCoin = coins[0];
      for (const c of coins) {
        if (a - c >= 0 && 1 + dp[a - c] < dp[a]) {
          dp[a] = 1 + dp[a - c];
          bestCoin = c;
        }
      }
      const cLine = `> amount a=${a}: dp[${a}] = 1 + dp[${a - bestCoin}] = ${dp[a]} (coin=${bestCoin})`;
      log.push(cLine);
      steps.push({
        state: [...dp],
        highlights: { active: [a], comparing: [a - bestCoin] },
        pointers: { i: a, 'i-1': a - bestCoin },
        variables: { a, bestCoin, 'dp[a]': dp[a] },
        activeLine: 8,
        description: `Min Coins for ${a}: dp[${a}] = ${dp[a]}`,
        subDescription: `Used coin ${bestCoin} + optimal subproblem dp[${a - bestCoin}].`,
        metrics: { comparisons: a, swaps: 0, sortedPercent: Math.round((a / amount) * 90) },
        consoleOutput: [...log],
        outputLine: cLine
      });
    }

    const doneLine = `> return dp[${amount}] -> ${dp[amount]}`;
    log.push(doneLine);
    steps.push({
      state: [...dp],
      highlights: { sorted: [amount] },
      pointers: { i: amount },
      variables: { minCoins: dp[amount], amount },
      activeLine: 10,
      description: `Coin Change Complete: Min Coins = ${dp[amount]}`,
      subDescription: `Optimal coin count for amount ${amount}.`,
      metrics: { comparisons: amount, swaps: 0, sortedPercent: 100 },
      consoleOutput: [...log],
      outputLine: doneLine
    });
    return steps;
  }

  // dp-fibonacci
  const dpTable = [0, 1];
  log.push(`> def fibonacci_dp(n=7): dp[0]=0, dp[1]=1`);
  steps.push({
    state: [0, 1, 0, 0, 0, 0, 0, 0],
    highlights: { sorted: [0, 1] },
    pointers: { baseCase0: 0, baseCase1: 1 },
    variables: { n: 7, 'dp[0]': 0, 'dp[1]': 1 },
    activeLine: 5,
    description: 'Dynamic Programming (Fibonacci) Initialized',
    subDescription: 'Base cases seeded. Transition: dp[i] = dp[i-1] + dp[i-2].',
    metrics: { comparisons: 0, swaps: 0, sortedPercent: 20 },
    consoleOutput: [...log],
    outputLine: log[0]
  });

  for (let i = 2; i < 8; i++) {
    const val = dpTable[i - 1] + dpTable[i - 2];
    dpTable.push(val);

    const fibLine = `> dp[${i}] = dp[${i - 1}](${dpTable[i - 1]}) + dp[${i - 2}](${dpTable[i - 2]}) = ${val}`;
    log.push(fibLine);
    steps.push({
      state: [...dpTable, ...new Array(8 - dpTable.length).fill(0)],
      highlights: { active: [i], comparing: [i - 1, i - 2] },
      pointers: { i, 'i-1': i - 1, 'i-2': i - 2 },
      variables: { i, 'dp[i-1]': dpTable[i - 1], 'dp[i-2]': dpTable[i - 2], 'dp[i]': val },
      activeLine: 7,
      description: `Computed DP State [${i}]: ${dpTable[i - 1]} + ${dpTable[i - 2]} = ${val}`,
      subDescription: `Subproblem solved and memoized in table.`,
      metrics: { comparisons: i, swaps: 0, sortedPercent: Math.round(((i + 1) / 8) * 95) },
      consoleOutput: [...log],
      outputLine: fibLine
    });
  }

  const doneLine = `> return dp[7] -> ${dpTable[7]}`;
  log.push(doneLine);
  steps.push({
    state: [...dpTable],
    highlights: { sorted: [7] },
    pointers: { i: 7 },
    variables: { result: dpTable[7], n: 7 },
    activeLine: 8,
    description: `Fibonacci DP Complete: F(7) = ${dpTable[7]}`,
    subDescription: `Linear O(N) bottom-up memoization finished.`,
    metrics: { comparisons: 7, swaps: 0, sortedPercent: 100 },
    consoleOutput: [...log],
    outputLine: doneLine
  });

  return steps;
}
