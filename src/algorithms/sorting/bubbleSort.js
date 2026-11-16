// =========================================================================
// VisualDSA Immersive - bubbleSort.js
// True Step-Based Execution Generator for Bubble Sort
// =========================================================================

export function generateBubbleSortSteps(initialArray) {
  const steps = [];
  const arr = [...initialArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedIndices = new Set();

  function calcEntropy() {
    let inversions = 0;
    const totalPairs = (n * (n - 1)) / 2;
    if (totalPairs === 0) return 100;
    for (let a = 0; a < n; a++) {
      for (let b = a + 1; b < n; b++) {
        if (arr[a] > arr[b]) inversions++;
      }
    }
    return Math.round((1 - inversions / totalPairs) * 100);
  }

  function pushStep(
    activeLine,
    description,
    subDescription,
    pointers = {},
    highlights = {}
  ) {
    steps.push({
      stepIndex: steps.length,
      totalSteps: 0,
      state: [...arr],
      activeLine,
      description,
      subDescription,
      pointers,
      highlights: {
        comparing: highlights.comparing || [],
        swapping: highlights.swapping || [],
        sorted: Array.from(sortedIndices),
        active: highlights.active || []
      },
      metrics: {
        comparisons,
        swaps,
        sortedPercent: sortedIndices.size === n ? 100 : calcEntropy()
      }
    });
  }

  // Line 1: Definition / Start
  pushStep(
    1,
    'Starting Bubble Sort.',
    `Array initialized with ${n} elements: [${arr.join(', ')}]. Adjacent elements will be compared and swapped if out of order.`
  );

  // Line 2: n = len(arr)
  pushStep(
    2,
    `Measuring array size n = ${n}.`,
    `Algorithm will perform up to ${n} passes across the unsorted prefix.`,
    { n }
  );

  for (let i = 0; i < n; i++) {
    let swapped = false;

    // Line 3 & 4: Outer loop pass i
    pushStep(
      4,
      `Pass i = ${i}: Initializing swapped = False.`,
      `Pass #${i + 1} will compare adjacent pairs up to index ${n - 1 - i}, bubbling the largest remaining element to index ${n - 1 - i}.`,
      { i }
    );

    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      const valA = arr[j];
      const valB = arr[j + 1];

      // Line 6: Comparison condition
      const willSwap = valA > valB;
      pushStep(
        6,
        `Comparing arr[${j}] (${valA}) and arr[${j + 1}] (${valB}).`,
        willSwap
          ? `${valA} > ${valB}: Condition is True. The left element is strictly larger, requiring a position swap!`
          : `${valA} <= ${valB}: Condition is False. Elements are already in non-decreasing order. No swap.`,
        { i, j, 'j+1': j + 1 },
        { comparing: [j, j + 1] }
      );

      if (willSwap) {
        swaps++;
        arr[j] = valB;
        arr[j + 1] = valA;
        swapped = true;

        // Line 7 & 8: Swap execution
        pushStep(
          7,
          `Swapped arr[${j}] and arr[${j + 1}]: [${valB}, ${valA}].`,
          `Set swapped = True. Elements exchanged positions in array memory.`,
          { i, j, 'j+1': j + 1 },
          { swapping: [j, j + 1] }
        );
      }
    }

    // Element at n - 1 - i is now finalized
    const finalizedIdx = n - 1 - i;
    sortedIndices.add(finalizedIdx);

    pushStep(
      9,
      `Pass #${i + 1} complete. Element arr[${finalizedIdx}] (${arr[finalizedIdx]}) is permanently sorted.`,
      `Sorted suffix now includes index ${finalizedIdx}. Total comparisons so far: ${comparisons}, swaps: ${swaps}.`,
      { finalized: finalizedIdx },
      { sorted: [finalizedIdx] }
    );

    // Line 9 & 10: Optimization check
    if (!swapped) {
      pushStep(
        10,
        'Optimization triggered: No swaps occurred during this pass.',
        'Array is already completely sorted! Terminating early in O(N) best-case time.',
        { i }
      );
      break;
    }
  }

  // Ensure all elements marked sorted
  for (let k = 0; k < n; k++) sortedIndices.add(k);

  // Line 11: Return array
  pushStep(
    11,
    'Bubble Sort Execution Complete.',
    `Final sorted array: [${arr.join(', ')}]. Total Comparisons: ${comparisons}, Total Swaps: ${swaps}.`,
    {},
    { sorted: Array.from({ length: n }, (_, k) => k) }
  );

  // Set totalSteps on all steps
  for (const s of steps) {
    s.totalSteps = steps.length;
  }

  return steps;
}
