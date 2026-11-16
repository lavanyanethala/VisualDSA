// =========================================================================
// VisualDSA Immersive - pythonSnippets.js
// Complete Python Implementations, Line Counts & In-Depth Asymptotic Complexity Analysis
// Generated for all 44 Algorithms across all 10 DSA Categories
// =========================================================================

export const PYTHON_SNIPPETS = {
  'bubble-sort': {
    code: "def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        swapped = False\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swapped = True\n        if not swapped:\n            break\n    return arr",
    lineCount: 11,
    complexity: {
      best: 'O(N)',
      bestReason: "With the swapped flag optimization, an already sorted array terminates after a single pass of (N - 1) comparisons with zero swaps.",
      average: 'O(N²)',
      avgReason: "On random data, approximately N(N - 1)/4 comparisons require swaps, yielding quadratic time complexity.",
      worst: 'O(N²)',
      worstReason: "Reverse-sorted input forces N(N - 1)/2 pairwise comparisons and maximum swaps across all N passes.",
      space: 'O(1)',
      spaceReason: "Operates in-place with only a few primitive scalar pointers (i, j, n, swapped)."
    },
    properties: {
      stable: true,
      stableReason: "Only swaps when arr[j] > arr[j + 1]; equal elements never cross.",
      inPlace: true,
      inPlaceReason: "Directly mutates input buffer without allocating extra memory.",
      adaptive: true,
      adaptiveReason: "Detects sorted input via swapped flag in O(N) time."
    },
    useCases: ["Pedagogical demonstration of loop invariants", "Nearly sorted inputs with very few inversions"]
  },

  'selection-sort': {
    code: "def selection_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        min_idx = i\n        for j in range(i + 1, n):\n            if arr[j] < arr[min_idx]:\n                min_idx = j\n        arr[i], arr[min_idx] = arr[min_idx], arr[i]\n    return arr",
    lineCount: 9,
    complexity: {
      best: 'O(N²)',
      bestReason: "Always scans the entire remaining unsorted suffix to confirm the minimum, irrespective of existing order.",
      average: 'O(N²)',
      avgReason: "Performs exactly N(N - 1)/2 comparisons across all input permutations.",
      worst: 'O(N²)',
      worstReason: "Inner loop always runs (n - 1 - i) times regardless of data distribution.",
      space: 'O(1)',
      spaceReason: "Requires only scalar indices i, j, min_idx."
    },
    properties: {
      stable: false,
      stableReason: "Long-distance swaps can move equal keys past each other.",
      inPlace: true,
      inPlaceReason: "In-place memory mutation with at most N total swaps.",
      adaptive: false,
      adaptiveReason: "Performs identical number of comparisons on all inputs."
    },
    useCases: ["Systems where memory writes are extremely expensive (Flash EEPROM) as it makes at most N swaps."]
  },

  'insertion-sort': {
    code: "def insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n    return arr",
    lineCount: 9,
    complexity: {
      best: 'O(N)',
      bestReason: "When sorted, key is immediately greater than arr[i - 1], inner while loop never executes.",
      average: 'O(N²)',
      avgReason: "Each element shifts over roughly half the sorted prefix on random inputs.",
      worst: 'O(N²)',
      worstReason: "Reversed array forces every key to slide all the way to index 0 (1 + 2 + ... + N-1 shifts).",
      space: 'O(1)',
      spaceReason: "Operates in-place shifting elements within the buffer."
    },
    properties: {
      stable: true,
      stableReason: "Elements only shift if strictly greater than key; equal elements maintain relative order.",
      inPlace: true,
      inPlaceReason: "Zero auxiliary allocation beyond key and index variables.",
      adaptive: true,
      adaptiveReason: "Runs in O(N + K) where K is the number of inversions."
    },
    useCases: ["Small arrays (N < 25) and online streaming data where elements arrive sequentially."]
  },

  'merge-sort': {
    code: "def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result",
    lineCount: 22,
    complexity: {
      best: 'O(N log N)',
      bestReason: "Always divides into log N levels and merges all N elements at each level.",
      average: 'O(N log N)',
      avgReason: "Recurrence relation T(N) = 2T(N/2) + O(N) solves to \u0398(N log N) by Master Theorem.",
      worst: 'O(N log N)',
      worstReason: "Guaranteed logarithmic depth with linear merge cost regardless of input layout.",
      space: 'O(N)',
      spaceReason: "Requires auxiliary buffer to assemble merged subarrays during recursion."
    },
    properties: {
      stable: true,
      stableReason: "Breaks ties by favoring elements from the left subarray (left[i] <= right[j]).",
      inPlace: false,
      inPlaceReason: "Standard array merge allocates auxiliary buffers of size N.",
      adaptive: false,
      adaptiveReason: "Performs full recursive divide and conquer regardless of initial order."
    },
    useCases: ["Sorting linked lists in O(1) extra space and external sorting of large disk-based datasets."]
  },

  'quick-sort': {
    code: "def quick_sort(arr, low=0, high=None):\n    if high is None:\n        high = len(arr) - 1\n    if low < high:\n        p = partition(arr, low, high)\n        quick_sort(arr, low, p - 1)\n        quick_sort(arr, p + 1, high)\n    return arr\n\ndef partition(arr, low, high):\n    pivot = arr[high]\n    i = low - 1\n    for j in range(low, high):\n        if arr[j] <= pivot:\n            i += 1\n            arr[i], arr[j] = arr[j], arr[i]\n    arr[i + 1], arr[high] = arr[high], arr[i + 1]\n    return i + 1",
    lineCount: 19,
    complexity: {
      best: 'O(N log N)',
      bestReason: "When pivot bisects array into two equal halves at every level of the recursive tree.",
      average: 'O(N log N)',
      avgReason: "Expected runtime across all random permutations is 2N ln N \u2248 1.39 N log\u2082 N.",
      worst: 'O(N²)',
      worstReason: "Occurs when pivot is consistently the extreme (smallest or largest), causing N recursive levels.",
      space: 'O(log N)',
      spaceReason: "Recursive call stack frames require logarithmic memory on average."
    },
    properties: {
      stable: false,
      stableReason: "Long-distance swaps over the pivot can reorder duplicate values.",
      inPlace: true,
      inPlaceReason: "Partitions elements directly within the input array.",
      adaptive: false,
      adaptiveReason: "Standard Lomuto partition does not adapt to pre-sorted inputs without randomization."
    },
    useCases: ["Default general-purpose sorting algorithm across major language standard libraries due to cache locality."]
  },

  'heap-sort': {
    code: "def heap_sort(arr):\n    n = len(arr)\n    # Build max heap\n    for i in range(n // 2 - 1, -1, -1):\n        heapify(arr, n, i)\n    # Extract elements one by one\n    for i in range(n - 1, 0, -1):\n        arr[i], arr[0] = arr[0], arr[i]\n        heapify(arr, i, 0)\n    return arr\n\ndef heapify(arr, n, i):\n    largest = i\n    left = 2 * i + 1\n    right = 2 * i + 2\n    if left < n and arr[left] > arr[largest]:\n        largest = left\n    if right < n and arr[right] > arr[largest]:\n        largest = right\n    if largest != i:\n        arr[i], arr[largest] = arr[largest], arr[i]\n        heapify(arr, n, largest)",
    lineCount: 22,
    complexity: {
      best: 'O(N log N)',
      bestReason: "Building the heap takes O(N), and each of the N extractions takes O(log N) sift-downs.",
      average: 'O(N log N)',
      avgReason: "Guaranteed O(N log N) with small constant factors and zero risk of quadratic degradation.",
      worst: 'O(N log N)',
      worstReason: "Heap height is strictly bounded by log\u2082 N, ensuring worst-case upper bound.",
      space: 'O(1)',
      spaceReason: "Max-heap is embedded directly in array indices: left=2i+1, right=2i+2."
    },
    properties: {
      stable: false,
      stableReason: "Heap tree restructuring does not preserve original order of equal items.",
      inPlace: true,
      inPlaceReason: "Operates entirely inside existing array without extra allocation.",
      adaptive: false,
      adaptiveReason: "Always executes full heapify cycles."
    },
    useCases: ["Embedded systems and real-time flight software requiring strict guaranteed O(N log N) runtime."]
  },

  'heap-sort-algo': {
    code: "def heap_sort(arr):\n    n = len(arr)\n    for i in range(n // 2 - 1, -1, -1):\n        heapify(arr, n, i)\n    for i in range(n - 1, 0, -1):\n        arr[i], arr[0] = arr[0], arr[i]\n        heapify(arr, i, 0)\n    return arr\n\ndef heapify(arr, n, i):\n    largest = i\n    l = 2 * i + 1\n    r = 2 * i + 2\n    if l < n and arr[l] > arr[largest]:\n        largest = l\n    if r < n and arr[r] > arr[largest]:\n        largest = r\n    if largest != i:\n        arr[i], arr[largest] = arr[largest], arr[i]\n        heapify(arr, n, largest)",
    lineCount: 20,
    complexity: {
      best: 'O(N log N)',
      bestReason: "Heap construction takes O(N), extraction takes N * O(log N).",
      average: 'O(N log N)',
      avgReason: "Guaranteed logarithmic depth across all extraction steps.",
      worst: 'O(N log N)',
      worstReason: "Strictly bounded by heap height.",
      space: 'O(1)',
      spaceReason: "Operates in-place within array."
    },
    properties: {
      stable: false,
      stableReason: "Tree extraction disrupts original order of duplicate keys.",
      inPlace: true,
      inPlaceReason: "No auxiliary buffers needed.",
      adaptive: false,
      adaptiveReason: "Runtime is uniform across all inputs."
    },
    useCases: ["Safety-critical real-time systems."]
  },

  'count-sort': {
    code: "def counting_sort(arr):\n    if not arr:\n        return arr\n    max_val = max(arr)\n    min_val = min(arr)\n    k = max_val - min_val + 1\n    count = [0] * k\n    output = [0] * len(arr)\n    for num in arr:\n        count[num - min_val] += 1\n    for i in range(1, k):\n        count[i] += count[i - 1]\n    for num in reversed(arr):\n        output[count[num - min_val] - 1] = num\n        count[num - min_val] -= 1\n    return output",
    lineCount: 17,
    complexity: {
      best: 'O(N + K)',
      bestReason: "Non-comparison sort that tallies key frequencies in one pass and accumulates prefix sums in K steps.",
      average: 'O(N + K)',
      avgReason: "Linear in the size of input array N and range of keys K.",
      worst: 'O(N + K)',
      worstReason: "Constant number of linear passes over N elements and K frequency slots.",
      space: 'O(N + K)',
      spaceReason: "Allocates count array of size K and output array of size N."
    },
    properties: {
      stable: true,
      stableReason: "Iterates reversed(arr) to place identical keys from back to front, preserving order.",
      inPlace: false,
      inPlaceReason: "Requires auxiliary count frequency buffer and output array.",
      adaptive: false,
      adaptiveReason: "Always executes full frequency tallying."
    },
    useCases: ["Dense integer datasets with small key ranges K << N (e.g. exam marks, age distributions)."]
  },

  'radix-sort': {
    code: "def radix_sort(arr):\n    if not arr:\n        return arr\n    max_val = max(arr)\n    exp = 1\n    while max_val // exp > 0:\n        counting_sort_by_digit(arr, exp)\n        exp *= 10\n    return arr\n\ndef counting_sort_by_digit(arr, exp):\n    n = len(arr)\n    output = [0] * n\n    count = [0] * 10\n    for num in arr:\n        idx = (num // exp) % 10\n        count[idx] += 1\n    for i in range(1, 10):\n        count[i] += count[i - 1]\n    for num in reversed(arr):\n        idx = (num // exp) % 10\n        output[count[idx] - 1] = num\n        count[idx] -= 1\n    for i in range(n):\n        arr[i] = output[i]",
    lineCount: 25,
    complexity: {
      best: 'O(D · (N + B))',
      bestReason: "D is maximum digit length, B is radix base (10). Performs D stable counting passes.",
      average: 'O(D · (N + B))',
      avgReason: "Linear time when digit length D is a small constant.",
      worst: 'O(D · (N + B))',
      worstReason: "Strictly determined by number of digits in maximum element.",
      space: 'O(N + B)',
      spaceReason: "Output array of size N plus frequency buckets of size B."
    },
    properties: {
      stable: true,
      stableReason: "Relies on stable counting sort subroutine per digit.",
      inPlace: false,
      inPlaceReason: "Uses output auxiliary buffer during each digit pass.",
      adaptive: false,
      adaptiveReason: "Processes all digits regardless of sorting state."
    },
    useCases: ["Sorting fixed-width strings, IP addresses, zip codes, and 64-bit integers."]
  },

  'bucket-sort': {
    code: "def bucket_sort(arr):\n    if not arr:\n        return arr\n    min_v, max_v = min(arr), max(arr)\n    if min_v == max_v:\n        return arr\n    bucket_count = len(arr)\n    buckets = [[] for _ in range(bucket_count)]\n    for num in arr:\n        idx = int((num - min_v) / (max_v - min_v + 1) * bucket_count)\n        buckets[idx].append(num)\n    sorted_arr = []\n    for bucket in buckets:\n        sorted_arr.extend(sorted(bucket))\n    return sorted_arr",
    lineCount: 15,
    complexity: {
      best: 'O(N + K)',
      bestReason: "When input is uniformly distributed across buckets, each bucket has O(1) items.",
      average: 'O(N + K)',
      avgReason: "Uniform distribution ensures constant-time bucket sorting.",
      worst: 'O(N²)',
      worstReason: "When all elements cluster into a single bucket and sorting degenerates.",
      space: 'O(N + K)',
      spaceReason: "Maintains K buckets containing N total elements."
    },
    properties: {
      stable: true,
      stableReason: "If underlying bucket sort subroutine is stable, overall sort is stable.",
      inPlace: false,
      inPlaceReason: "Allocates buckets and output list.",
      adaptive: false,
      adaptiveReason: "Partitioning is invariant to pre-existing order."
    },
    useCases: ["Floating-point numbers uniformly distributed over a known range [0.0, 1.0)."]
  },

  'linear-search': {
    code: "def linear_search(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i  # Target found at index i\n    return -1  # Target not found",
    lineCount: 5,
    complexity: {
      best: 'O(1)',
      bestReason: "Target is located at index 0 on the very first comparison.",
      average: 'O(N)',
      avgReason: "On average, the target is located after inspecting N/2 elements.",
      worst: 'O(N)',
      worstReason: "Target is at the final index N - 1 or does not exist in the array.",
      space: 'O(1)',
      spaceReason: "Only stores index counter i."
    },
    properties: {
      stable: true,
      stableReason: "Finds first occurrence chronologically.",
      inPlace: true,
      inPlaceReason: "Zero extra memory allocated.",
      adaptive: true,
      adaptiveReason: "Terminates early when target is encountered."
    },
    useCases: ["Unsorted lists and small collections where sorting overhead exceeds linear scanning cost."]
  },

  'binary-search': {
    code: "def binary_search(arr, target):\n    low = 0\n    high = len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid  # Found target\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1  # Not found",
    lineCount: 12,
    complexity: {
      best: 'O(1)',
      bestReason: "Target sits precisely at the initial midpoint (low + high) // 2.",
      average: 'O(log N)',
      avgReason: "Each comparison cuts the search interval exactly in half.",
      worst: 'O(log N)',
      worstReason: "Search interval is halved until length becomes 0; takes at most \u230alog\u2082 N\u230b + 1 steps.",
      space: 'O(1)',
      spaceReason: "Iterative approach uses only low, high, mid pointers."
    },
    properties: {
      stable: true,
      stableReason: "Can be tailored to find first or last occurrence of duplicates.",
      inPlace: true,
      inPlaceReason: "Operates in-place on existing sorted buffer.",
      adaptive: true,
      adaptiveReason: "Can find target in 1 step if placed at midpoint."
    },
    useCases: ["Sorted databases, dictionary lookups, Git bisect bug tracing, and binary search on answer spaces."]
  },

  'jump-search': {
    code: "import math\n\ndef jump_search(arr, target):\n    n = len(arr)\n    step = int(math.sqrt(n))\n    prev = 0\n    while arr[min(step, n) - 1] < target:\n        prev = step\n        step += int(math.sqrt(n))\n        if prev >= n:\n            return -1\n    while arr[prev] < target:\n        prev += 1\n        if prev == min(step, n):\n            return -1\n    if arr[prev] == target:\n        return prev\n    return -1",
    lineCount: 18,
    complexity: {
      best: 'O(1)',
      bestReason: "Target is at the very first index inspected.",
      average: 'O(√N)',
      avgReason: "Performs \u221aN block jumps followed by at most \u221aN linear scan steps.",
      worst: 'O(√N)',
      worstReason: "Optimal step size m = \u221aN minimizes (n/m) + (m - 1).",
      space: 'O(1)',
      spaceReason: "Primitive scalar pointers step and prev."
    },
    properties: {
      stable: true,
      stableReason: "Linear scan preserves order.",
      inPlace: true,
      inPlaceReason: "In-place array access.",
      adaptive: true,
      adaptiveReason: "Halts once boundary exceeds target."
    },
    useCases: ["Systems where backward stepping is expensive (e.g. unidirectional disk heads or tape drives)."]
  },

  'ternary-search': {
    code: "def ternary_search(arr, target, low=0, high=None):\n    if high is None:\n        high = len(arr) - 1\n    while low <= high:\n        mid1 = low + (high - low) // 3\n        mid2 = high - (high - low) // 3\n        if arr[mid1] == target:\n            return mid1\n        if arr[mid2] == target:\n            return mid2\n        if target < arr[mid1]:\n            high = mid1 - 1\n        elif target > arr[mid2]:\n            low = mid2 + 1\n        else:\n            low = mid1 + 1\n            high = mid2 - 1\n    return -1",
    lineCount: 18,
    complexity: {
      best: 'O(1)',
      bestReason: "Target matches mid1 or mid2 on the first iteration.",
      average: 'O(log₃ N)',
      avgReason: "Trisects the search space at each iteration, eliminating two thirds.",
      worst: 'O(log₃ N)',
      worstReason: "Logarithmic in base 3: takes 2 * log\u2083(N) comparisons per step.",
      space: 'O(1)',
      spaceReason: "Uses constant auxiliary pointers."
    },
    properties: {
      stable: true,
      stableReason: "Deterministic interval selection.",
      inPlace: true,
      inPlaceReason: "Direct array indexing.",
      adaptive: true,
      adaptiveReason: "Early match returns immediately."
    },
    useCases: ["Finding the maximum or minimum of unimodal functions where calculus derivatives are unavailable."]
  },

  'singly-linked-list': {
    code: "class Node:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\nclass SinglyLinkedList:\n    def __init__(self):\n        self.head = None\n\n    def append(self, val):\n        new_node = Node(val)\n        if not self.head:\n            self.head = new_node\n            return\n        curr = self.head\n        while curr.next:\n            curr = curr.next\n        curr.next = new_node\n\n    def search(self, target):\n        curr = self.head\n        while curr:\n            if curr.val == target:\n                return True\n            curr = curr.next\n        return False",
    lineCount: 25,
    complexity: {
      best: 'O(1)',
      bestReason: "Head insertion or accessing head node takes O(1) pointer updates.",
      average: 'O(N)',
      avgReason: "Traversal requires chasing next pointers across heap memory.",
      worst: 'O(N)',
      worstReason: "Appending or searching tail node visits all N nodes.",
      space: 'O(N)',
      spaceReason: "Each node requires memory for value payload and next pointer."
    },
    properties: {
      stable: true,
      stableReason: "Strict chronological order maintained.",
      inPlace: true,
      inPlaceReason: "Pointer rewiring operates in-place.",
      adaptive: false,
      adaptiveReason: "Linear scan required for random access."
    },
    useCases: ["Dynamic collections where size is unpredictable and constant-time head insertions are vital."]
  },

  'doubly-linked-list': {
    code: "class DNode:\n    def __init__(self, val=0):\n        self.val = val\n        self.prev = None\n        self.next = None\n\nclass DoublyLinkedList:\n    def __init__(self):\n        self.head = None\n        self.tail = None\n\n    def append(self, val):\n        new_node = DNode(val)\n        if not self.head:\n            self.head = self.tail = new_node\n            return\n        new_node.prev = self.tail\n        self.tail.next = new_node\n        self.tail = new_node\n\n    def delete_node(self, node):\n        if node.prev:\n            node.prev.next = node.next\n        else:\n            self.head = node.next\n        if node.next:\n            node.next.prev = node.prev\n        else:\n            self.tail = node.prev",
    lineCount: 28,
    complexity: {
      best: 'O(1)',
      bestReason: "Given a node pointer, deletion takes O(1) by updating prev and next pointers directly.",
      average: 'O(N)',
      avgReason: "Searching by value requires sequential scan.",
      worst: 'O(N)',
      worstReason: "Full traversal from head to tail.",
      space: 'O(N)',
      spaceReason: "Two pointers (prev and next) per node."
    },
    properties: {
      stable: true,
      stableReason: "Bidirectional node integrity.",
      inPlace: true,
      inPlaceReason: "Zero data reallocation during pointer excision.",
      adaptive: false,
      adaptiveReason: "Linear search required for unindexed nodes."
    },
    useCases: ["LRU Cache implementations, browser tab history navigation, music playlist players."]
  },

  'circular-linked-list': {
    code: "class CNode:\n    def __init__(self, val):\n        self.val = val\n        self.next = None\n\nclass CircularLinkedList:\n    def __init__(self):\n        self.head = None\n\n    def append(self, val):\n        new_node = CNode(val)\n        if not self.head:\n            self.head = new_node\n            new_node.next = self.head\n            return\n        curr = self.head\n        while curr.next != self.head:\n            curr = curr.next\n        curr.next = new_node\n        new_node.next = self.head",
    lineCount: 19,
    complexity: {
      best: 'O(1)',
      bestReason: "Head insertion with tail pointer takes O(1).",
      average: 'O(N)',
      avgReason: "Traversing cycle takes proportional steps.",
      worst: 'O(N)',
      worstReason: "Searching node takes N steps before cycling back to head.",
      space: 'O(N)',
      spaceReason: "N nodes linked in closed loop."
    },
    properties: {
      stable: true,
      stableReason: "Sequential cyclicity.",
      inPlace: true,
      inPlaceReason: "Pointer rewiring in-place.",
      adaptive: false,
      adaptiveReason: "Cycle traversal."
    },
    useCases: ["Round-robin CPU task scheduling, multiplayer turn taking games."]
  },

  'reverse-linked-list': {
    code: "def reverse_linked_list(head):\n    prev = None\n    curr = head\n    while curr:\n        next_temp = curr.next  # Save next node\n        curr.next = prev       # Reverse pointer\n        prev = curr            # Move prev forward\n        curr = next_temp       # Move curr forward\n    return prev  # New head of reversed list",
    lineCount: 9,
    complexity: {
      best: 'O(1)',
      bestReason: "List has 0 or 1 node.",
      average: 'O(N)',
      avgReason: "Every node pointer is reoriented exactly once.",
      worst: 'O(N)',
      worstReason: "Traverses all N nodes in single pass.",
      space: 'O(1)',
      spaceReason: "Uses three pointers: prev, curr, next_temp."
    },
    properties: {
      stable: true,
      stableReason: "Perfect inverse sequence.",
      inPlace: true,
      inPlaceReason: "Rewires existing pointer fields without copying node objects.",
      adaptive: true,
      adaptiveReason: "Single pass O(N)."
    },
    useCases: ["Reversing navigation stacks, polynomial arithmetic, LeetCode classic problem 206."]
  },

  'stack-operations': {
    code: "class Stack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, item):\n        self.items.append(item)\n\n    def pop(self):\n        if not self.is_empty():\n            return self.items.pop()\n        raise IndexError(\"pop from empty stack\")\n\n    def peek(self):\n        if not self.is_empty():\n            return self.items[-1]\n        return None\n\n    def is_empty(self):\n        return len(self.items) == 0",
    lineCount: 18,
    complexity: {
      best: 'O(1)',
      bestReason: "Push, pop, and peek operate on the top element in constant time.",
      average: 'O(1)',
      avgReason: "Amortized O(1) push and pop on dynamic array back.",
      worst: 'O(1)',
      worstReason: "Direct top-of-stack indexing.",
      space: 'O(N)',
      spaceReason: "Stores N elements in LIFO buffer."
    },
    properties: {
      stable: true,
      stableReason: "Strict Last-In-First-Out access.",
      inPlace: true,
      inPlaceReason: "Buffer modifications.",
      adaptive: true,
      adaptiveReason: "O(1) operations."
    },
    useCases: ["Function call stack, Undo/Redo buffers in text editors, expression evaluation."]
  },

  'valid-parentheses': {
    code: "def is_valid_parentheses(s):\n    stack = []\n    mapping = {')': '(', '}': '{', ']': '['}\n    for char in s:\n        if char in mapping:\n            top_elem = stack.pop() if stack else '#'\n            if mapping[char] != top_elem:\n                return False\n        else:\n            stack.append(char)\n    return len(stack) == 0",
    lineCount: 11,
    complexity: {
      best: 'O(1)',
      bestReason: "Fails on first character if starting with closing bracket.",
      average: 'O(N)',
      avgReason: "Processes each character in the string once.",
      worst: 'O(N)',
      worstReason: "Iterates all N characters pushing and popping from stack.",
      space: 'O(N)',
      spaceReason: "Stack stores at most N opening brackets in worst case like \"(((((\". "
    },
    properties: {
      stable: true,
      stableReason: "Preserves nesting structure.",
      inPlace: false,
      inPlaceReason: "Allocates stack buffer.",
      adaptive: true,
      adaptiveReason: "Returns False immediately upon mismatched bracket."
    },
    useCases: ["Compiler syntax checkers, JSON parsers, IDE bracket matching."]
  },

  'queue-operations': {
    code: "from collections import deque\n\nclass Queue:\n    def __init__(self):\n        self.items = deque()\n\n    def enqueue(self, item):\n        self.items.append(item)\n\n    def dequeue(self):\n        if not self.is_empty():\n            return self.items.popleft()\n        raise IndexError(\"dequeue from empty queue\")\n\n    def peek(self):\n        if not self.is_empty():\n            return self.items[0]\n        return None\n\n    def is_empty(self):\n        return len(self.items) == 0",
    lineCount: 19,
    complexity: {
      best: 'O(1)',
      bestReason: "Enqueue to tail and dequeue from head are O(1) operations using double-ended queue.",
      average: 'O(1)',
      avgReason: "Direct pointer operations on deque block heads and tails.",
      worst: 'O(1)',
      worstReason: "Guaranteed O(1) with collections.deque doubly linked blocks.",
      space: 'O(N)',
      spaceReason: "Stores N elements in FIFO sequence."
    },
    properties: {
      stable: true,
      stableReason: "Strict First-In-First-Out ordering.",
      inPlace: true,
      inPlaceReason: "Maintains internal deque buffer.",
      adaptive: true,
      adaptiveReason: "Constant time operations."
    },
    useCases: ["Printer spooling, Web server request queues, Breadth-First Search (BFS) graph traversal."]
  },

  'circular-queue': {
    code: "class CircularQueue:\n    def __init__(self, k):\n        self.queue = [None] * k\n        self.head = 0\n        self.tail = 0\n        self.size = 0\n        self.capacity = k\n\n    def enqueue(self, value):\n        if self.size == self.capacity:\n            return False\n        self.queue[self.tail] = value\n        self.tail = (self.tail + 1) % self.capacity\n        self.size += 1\n        return True\n\n    def dequeue(self):\n        if self.size == 0:\n            return False\n        self.queue[self.head] = None\n        self.head = (self.head + 1) % self.capacity\n        self.size -= 1\n        return True",
    lineCount: 23,
    complexity: {
      best: 'O(1)',
      bestReason: "Modular arithmetic head = (head + 1) % capacity takes O(1) time.",
      average: 'O(1)',
      avgReason: "Constant time ring buffer updates.",
      worst: 'O(1)',
      worstReason: "Zero memory reallocation or element shifting.",
      space: 'O(K)',
      spaceReason: "Pre-allocates fixed buffer of size K."
    },
    properties: {
      stable: true,
      stableReason: "Strict FIFO ring buffer.",
      inPlace: true,
      inPlaceReason: "Fixed circular memory buffer.",
      adaptive: true,
      adaptiveReason: "Zero overhead operations."
    },
    useCases: ["Audio streaming buffers, traffic light sequence controllers, network packet buffers."]
  },

  'bst-search': {
    code: "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef search_bst(root, target):\n    curr = root\n    while curr:\n        if curr.val == target:\n            return curr  # Found node\n        elif target < curr.val:\n            curr = curr.left\n        else:\n            curr = curr.right\n    return None  # Target not in tree",
    lineCount: 16,
    complexity: {
      best: 'O(1)',
      bestReason: "Target value matches root node on the first inspection.",
      average: 'O(log N)',
      avgReason: "On balanced binary search trees, each branch eliminates half the subtrees.",
      worst: 'O(N)',
      worstReason: "On skewed degenerate trees (linear linked list), height equals N.",
      space: 'O(1)',
      spaceReason: "Iterative traversal uses only current pointer."
    },
    properties: {
      stable: true,
      stableReason: "Unique key invariant.",
      inPlace: true,
      inPlaceReason: "Tree traversal without allocation.",
      adaptive: true,
      adaptiveReason: "Logarithmic height on balanced trees."
    },
    useCases: ["Database indexing, symbol tables in compilers, autocomplete lookup prefixes."]
  },

  'bst-insert': {
    code: "def insert_bst(root, val):\n    if not root:\n        return TreeNode(val)\n    if val < root.val:\n        root.left = insert_bst(root.left, val)\n    elif val > root.val:\n        root.right = insert_bst(root.right, val)\n    return root",
    lineCount: 8,
    complexity: {
      best: 'O(1)',
      bestReason: "Tree is empty; inserted as root.",
      average: 'O(log N)',
      avgReason: "Descends to leaf position in log N steps on balanced trees.",
      worst: 'O(N)',
      worstReason: "Degenerate tree forces N recursive calls.",
      space: 'O(log N)',
      spaceReason: "Recursive stack frames bounded by tree height."
    },
    properties: {
      stable: true,
      stableReason: "Duplicate keys handled deterministically.",
      inPlace: true,
      inPlaceReason: "Mutates child pointers.",
      adaptive: false,
      adaptiveReason: "Must traverse to leaf."
    },
    useCases: ["Dynamically building ordered lookup structures."]
  },

  'tree-inorder': {
    code: "def inorder_traversal(root):\n    result = []\n    def traverse(node):\n        if not node:\n            return\n        traverse(node.left)\n        result.append(node.val)\n        traverse(node.right)\n    traverse(root)\n    return result",
    lineCount: 10,
    complexity: {
      best: 'O(N)',
      bestReason: "Must visit all N nodes exactly once.",
      average: 'O(N)',
      avgReason: "Left -> Root -> Right traversal visits every node.",
      worst: 'O(N)',
      worstReason: "Visits all N nodes.",
      space: 'O(H)',
      spaceReason: "Stack depth equals tree height H (O(log N) balanced, O(N) worst)."
    },
    properties: {
      stable: true,
      stableReason: "Produces strictly non-decreasing sorted order for BST.",
      inPlace: false,
      inPlaceReason: "Accumulates result list.",
      adaptive: false,
      adaptiveReason: "Visits every node."
    },
    useCases: ["Retrieving sorted keys from a Binary Search Tree."]
  },

  'tree-preorder': {
    code: "def preorder_traversal(root):\n    result = []\n    def traverse(node):\n        if not node:\n            return\n        result.append(node.val)\n        traverse(node.left)\n        traverse(node.right)\n    traverse(root)\n    return result",
    lineCount: 10,
    complexity: {
      best: 'O(N)',
      bestReason: "Visits every node.",
      average: 'O(N)',
      avgReason: "Root -> Left -> Right visitation.",
      worst: 'O(N)',
      worstReason: "Visits all N nodes.",
      space: 'O(H)',
      spaceReason: "Call stack bounded by tree height H."
    },
    properties: {
      stable: true,
      stableReason: "Deterministic pre-order sequence.",
      inPlace: false,
      inPlaceReason: "Accumulates result array.",
      adaptive: false,
      adaptiveReason: "Full traversal."
    },
    useCases: ["Tree cloning, serialization and deserialization of tree hierarchies."]
  },

  'tree-postorder': {
    code: "def postorder_traversal(root):\n    result = []\n    def traverse(node):\n        if not node:\n            return\n        traverse(node.left)\n        traverse(node.right)\n        result.append(node.val)\n    traverse(root)\n    return result",
    lineCount: 10,
    complexity: {
      best: 'O(N)',
      bestReason: "Visits every node.",
      average: 'O(N)',
      avgReason: "Left -> Right -> Root visitation.",
      worst: 'O(N)',
      worstReason: "Visits all N nodes.",
      space: 'O(H)',
      spaceReason: "Stack depth bounded by tree height H."
    },
    properties: {
      stable: true,
      stableReason: "Bottom-up order.",
      inPlace: false,
      inPlaceReason: "Output array accumulation.",
      adaptive: false,
      adaptiveReason: "Full traversal."
    },
    useCases: ["Deleting nodes in bottom-up garbage collection, evaluating postfix math expressions."]
  },

  'invert-binary-tree': {
    code: "def invert_tree(root):\n    if not root:\n        return None\n    # Swap left and right child subtrees\n    root.left, root.right = root.right, root.left\n    invert_tree(root.left)\n    invert_tree(root.right)\n    return root",
    lineCount: 8,
    complexity: {
      best: 'O(1)',
      bestReason: "Empty tree.",
      average: 'O(N)',
      avgReason: "Swaps child pointers for all N nodes.",
      worst: 'O(N)',
      worstReason: "Visits all N nodes.",
      space: 'O(H)',
      spaceReason: "Recursive stack frames bounded by height H."
    },
    properties: {
      stable: true,
      stableReason: "Mirrors tree topology.",
      inPlace: true,
      inPlaceReason: "Swaps child pointers directly.",
      adaptive: false,
      adaptiveReason: "All nodes inverted."
    },
    useCases: ["Mirroring graphical rendering trees, famous Max Howell interview problem."]
  },

  'max-heap-ops': {
    code: "class MaxHeap:\n    def __init__(self):\n        self.heap = []\n\n    def push(self, val):\n        self.heap.append(val)\n        self._sift_up(len(self.heap) - 1)\n\n    def pop_max(self):\n        if not self.heap:\n            return None\n        max_val = self.heap[0]\n        tail = self.heap.pop()\n        if self.heap:\n            self.heap[0] = tail\n            self._sift_down(0)\n        return max_val\n\n    def _sift_up(self, idx):\n        parent = (idx - 1) // 2\n        if idx > 0 and self.heap[idx] > self.heap[parent]:\n            self.heap[idx], self.heap[parent] = self.heap[parent], self.heap[idx]\n            self._sift_up(parent)\n\n    def _sift_down(self, idx):\n        largest = idx\n        left, right = 2 * idx + 1, 2 * idx + 2\n        if left < len(self.heap) and self.heap[left] > self.heap[largest]:\n            largest = left\n        if right < len(self.heap) and self.heap[right] > self.heap[largest]:\n            largest = right\n        if largest != idx:\n            self.heap[idx], self.heap[largest] = self.heap[largest], self.heap[idx]\n            self._sift_down(largest)",
    lineCount: 35,
    complexity: {
      best: 'O(1)',
      bestReason: "Peek maximum is at index 0 in O(1); push where child <= parent takes 1 check.",
      average: 'O(log N)',
      avgReason: "Sift-up and sift-down traverse at most height log\u2082 N.",
      worst: 'O(log N)',
      worstReason: "Complete binary tree strictly limits depth to \u230alog\u2082 N\u230b.",
      space: 'O(N)',
      spaceReason: "Embedded in contiguous 1D array."
    },
    properties: {
      stable: false,
      stableReason: "Heap structure swaps non-adjacent keys.",
      inPlace: true,
      inPlaceReason: "In-place array manipulation.",
      adaptive: true,
      adaptiveReason: "Sift-up stops when parent >= child."
    },
    useCases: ["Priority schedulers, real-time leaderboards, Dijkstra shortest path algorithm."]
  },

  'min-heap-ops': {
    code: "import heapq\n\nclass MinHeap:\n    def __init__(self):\n        self.data = []\n\n    def push(self, val):\n        heapq.heappush(self.data, val)\n\n    def pop_min(self):\n        if self.data:\n            return heapq.heappop(self.data)\n        return None\n\n    def peek_min(self):\n        return self.data[0] if self.data else None",
    lineCount: 15,
    complexity: {
      best: 'O(1)',
      bestReason: "Peek minimum root in O(1).",
      average: 'O(log N)',
      avgReason: "Push and pop maintain min-heap invariant in logarithmic time.",
      worst: 'O(log N)',
      worstReason: "Tree height log N.",
      space: 'O(N)',
      spaceReason: "Array representation of complete binary tree."
    },
    properties: {
      stable: false,
      stableReason: "Unstable heap extraction.",
      inPlace: true,
      inPlaceReason: "Embedded array.",
      adaptive: true,
      adaptiveReason: "Sift-up terminates early."
    },
    useCases: ["Huffman coding compression trees, event-driven simulation loops, Prim's MST."]
  },

  'graph-bfs': {
    code: "from collections import deque\n\ndef bfs_traversal(graph, start_vertex):\n    visited = set([start_vertex])\n    queue = deque([start_vertex])\n    traversal_order = []\n\n    while queue:\n        vertex = queue.popleft()\n        traversal_order.append(vertex)\n        for neighbor in graph.get(vertex, []):\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append(neighbor)\n\n    return traversal_order",
    lineCount: 15,
    complexity: {
      best: 'O(1)',
      bestReason: "Isolated start vertex with zero neighbors.",
      average: 'O(V + E)',
      avgReason: "Visits every vertex V and inspects every incident edge E.",
      worst: 'O(V + E)',
      worstReason: "Connected graph explores all vertices and edges once.",
      space: 'O(V)',
      spaceReason: "Queue and visited set hold at most V vertices."
    },
    properties: {
      stable: true,
      stableReason: "Guarantees shortest path in unweighted graphs.",
      inPlace: false,
      inPlaceReason: "Allocates queue and visited hash set.",
      adaptive: true,
      adaptiveReason: "Terminates early if target vertex reached."
    },
    useCases: ["Shortest path in unweighted networks, GPS routing, social network degree-of-separation."]
  },

  'graph-dfs': {
    code: "def dfs_traversal(graph, start_vertex):\n    visited = set()\n    order = []\n\n    def dfs(vertex):\n        visited.add(vertex)\n        order.append(vertex)\n        for neighbor in graph.get(vertex, []):\n            if neighbor not in visited:\n                dfs(neighbor)\n\n    dfs(start_vertex)\n    return order",
    lineCount: 13,
    complexity: {
      best: 'O(1)',
      bestReason: "Isolated start vertex.",
      average: 'O(V + E)',
      avgReason: "Traverses deepest path visiting each vertex and edge once.",
      worst: 'O(V + E)',
      worstReason: "Fully connected component exploration.",
      space: 'O(V)',
      spaceReason: "Recursive call stack can reach depth V on linear graph."
    },
    properties: {
      stable: true,
      stableReason: "Deterministic recursive depth exploration.",
      inPlace: false,
      inPlaceReason: "Visited set and call stack.",
      adaptive: false,
      adaptiveReason: "Exhaustive path scan."
    },
    useCases: ["Cycle detection in dependency graphs, maze generation and solving, connected components."]
  },

  'topological-sort': {
    code: "from collections import deque\n\ndef topological_sort(num_courses, prerequisites):\n    adj = {i: [] for i in range(num_courses)}\n    in_degree = [0] * num_courses\n    for dest, src in prerequisites:\n        adj[src].append(dest)\n        in_degree[dest] += 1\n\n    queue = deque([i for i in range(num_courses) if in_degree[i] == 0])\n    order = []\n\n    while queue:\n        node = queue.popleft()\n        order.append(node)\n        for neighbor in adj[node]:\n            in_degree[neighbor] -= 1\n            if in_degree[neighbor] == 0:\n                queue.append(neighbor)\n\n    return order if len(order) == num_courses else []",
    lineCount: 20,
    complexity: {
      best: 'O(V + E)',
      bestReason: "Kahn's algorithm processes each vertex and edge once.",
      average: 'O(V + E)',
      avgReason: "Linear in number of vertices and directed dependency edges.",
      worst: 'O(V + E)',
      worstReason: "Detects cycles if order length < V.",
      space: 'O(V + E)',
      spaceReason: "Adjacency list and in-degree array."
    },
    properties: {
      stable: true,
      stableReason: "Respects prerequisite constraints.",
      inPlace: false,
      inPlaceReason: "Uses queue and degree arrays.",
      adaptive: true,
      adaptiveReason: "Detects cyclic deadlock."
    },
    useCases: ["Build system task compilation (Make, Gradle, Webpack), course scheduling prerequisites."]
  },

  'dijkstra': {
    code: "import heapq\n\ndef dijkstra(graph, start):\n    distances = {vertex: float('inf') for vertex in graph}\n    distances[start] = 0\n    pq = [(0, start)]\n\n    while pq:\n        curr_dist, u = heapq.heappop(pq)\n        if curr_dist > distances[u]:\n            continue\n        for neighbor, weight in graph[u].items():\n            dist = curr_dist + weight\n            if dist < distances[neighbor]:\n                distances[neighbor] = dist\n                heapq.heappush(pq, (dist, neighbor))\n\n    return distances",
    lineCount: 17,
    complexity: {
      best: 'O((V + E) log V)',
      bestReason: "With min-heap priority queue, every edge relaxation and vertex extraction takes logarithmic time.",
      average: 'O((V + E) log V)',
      avgReason: "Min-heap priority queue ensures efficient lowest-cost extraction.",
      worst: 'O((V + E) log V)',
      worstReason: "Extracts V vertices and relaxes at most E incident edges.",
      space: 'O(V)',
      spaceReason: "Distance map and priority queue hold at most V elements."
    },
    properties: {
      stable: true,
      stableReason: "Greedily extracts optimal shortest paths monotonically.",
      inPlace: false,
      inPlaceReason: "Allocates priority queue and distance dictionary.",
      adaptive: true,
      adaptiveReason: "Skips sub-optimal paths via distance check."
    },
    useCases: ["GPS route planning, IP network packet routing (OSPF), flight connectivity networks."]
  },

  'hash-table': {
    code: "class HashTableChaining:\n    def __init__(self, capacity=10):\n        self.capacity = capacity\n        self.buckets = [[] for _ in range(capacity)]\n\n    def _hash(self, key):\n        return hash(key) % self.capacity\n\n    def put(self, key, value):\n        bucket = self.buckets[self._hash(key)]\n        for i, (k, v) in enumerate(bucket):\n            if k == key:\n                bucket[i] = (key, value)\n                return\n        bucket.append((key, value))\n\n    def get(self, key):\n        bucket = self.buckets[self._hash(key)]\n        for k, v in bucket:\n            if k == key:\n                return v\n        return None",
    lineCount: 22,
    complexity: {
      best: 'O(1)',
      bestReason: "Uniform hash distribution maps key directly to bucket with zero collisions.",
      average: 'O(1)',
      avgReason: "Expected chain length is load factor \u03b1 = N / capacity \u2248 O(1).",
      worst: 'O(N)',
      worstReason: "Pathological hash function maps all keys to the exact same bucket.",
      space: 'O(N + K)',
      spaceReason: "Stores N key-value pairs across K bucket slots."
    },
    properties: {
      stable: true,
      stableReason: "Deterministic collision chaining.",
      inPlace: false,
      inPlaceReason: "Allocates buckets and entry tuples.",
      adaptive: true,
      adaptiveReason: "O(1) average lookup."
    },
    useCases: ["Database indexing, Python dict internals, caching API responses, Redis key-value stores."]
  },

  'open-addressing': {
    code: "class HashTableOpenAddressing:\n    def __init__(self, capacity=11):\n        self.capacity = capacity\n        self.keys = [None] * capacity\n        self.vals = [None] * capacity\n\n    def _hash(self, key):\n        return hash(key) % self.capacity\n\n    def put(self, key, val):\n        idx = self._hash(key)\n        start_idx = idx\n        while self.keys[idx] is not None and self.keys[idx] != key:\n            idx = (idx + 1) % self.capacity\n            if idx == start_idx:\n                raise OverflowError(\"Hash table full\")\n        self.keys[idx] = key\n        self.vals[idx] = val\n\n    def get(self, key):\n        idx = self._hash(key)\n        start_idx = idx\n        while self.keys[idx] is not None:\n            if self.keys[idx] == key:\n                return self.vals[idx]\n            idx = (idx + 1) % self.capacity\n            if idx == start_idx:\n                break\n        return None",
    lineCount: 28,
    complexity: {
      best: 'O(1)',
      bestReason: "Target slot is immediately empty or matches key on first probe.",
      average: 'O(1)',
      avgReason: "Linear probing finds slot in 1 / (1 - \u03b1) expected probes.",
      worst: 'O(N)',
      worstReason: "Severe primary clustering where all items form one contiguous block.",
      space: 'O(K)',
      spaceReason: "Pre-allocated parallel arrays of capacity K."
    },
    properties: {
      stable: true,
      stableReason: "Deterministic probing sequence.",
      inPlace: true,
      inPlaceReason: "Zero pointer chaining overhead; excellent CPU cache locality.",
      adaptive: true,
      adaptiveReason: "Fast sequential cache hits."
    },
    useCases: ["High-performance systems where pointer overhead and memory fragmentation must be minimized."]
  },

  'two-sum-hash': {
    code: "def two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]  # Pair found\n        seen[num] = i\n    return []  # No pair found",
    lineCount: 8,
    complexity: {
      best: 'O(1)',
      bestReason: "The very first two numbers in the array sum to target.",
      average: 'O(N)',
      avgReason: "Single linear pass checking hash map in O(1) expected time.",
      worst: 'O(N)',
      worstReason: "Target pair is at the end or does not exist.",
      space: 'O(N)',
      spaceReason: "Stores at most N numbers and indices in the hash map."
    },
    properties: {
      stable: true,
      stableReason: "Preserves index order.",
      inPlace: false,
      inPlaceReason: "Allocates hash table seen.",
      adaptive: true,
      adaptiveReason: "Halts immediately upon finding valid complement."
    },
    useCases: ["LeetCode problem #1, financial ledger balance reconciliation, collision detection in games."]
  },

  'n-queens': {
    code: "def solve_n_queens(n):\n    solutions = []\n    board = [['.'] * n for _ in range(n)]\n    cols, diag1, diag2 = set(), set(), set()\n\n    def backtrack(r):\n        if r == n:\n            solutions.append([\"\".join(row) for row in board])\n            return\n        for c in range(n):\n            if c in cols or (r - c) in diag1 or (r + c) in diag2:\n                continue\n            cols.add(c)\n            diag1.add(r - c)\n            diag2.add(r + c)\n            board[r][c] = 'Q'\n\n            backtrack(r + 1)\n\n            cols.remove(c)\n            diag1.remove(r - c)\n            diag2.remove(r + c)\n            board[r][c] = '.'\n\n    backtrack(0)\n    return solutions",
    lineCount: 26,
    complexity: {
      best: 'O(N!)',
      bestReason: "Backtracking prunes conflicting columns and diagonals, running far faster than O(N^N).",
      average: 'O(N!)',
      avgReason: "At row r, at most (N - r) choices remain.",
      worst: 'O(N!)',
      worstReason: "Upper bound bounded by N! search permutations.",
      space: 'O(N)',
      spaceReason: "Recursion stack depth is N; hash sets store at most N constraints."
    },
    properties: {
      stable: true,
      stableReason: "Deterministic exhaustive backtracking.",
      inPlace: false,
      inPlaceReason: "Maintains board state and constraint sets.",
      adaptive: true,
      adaptiveReason: "Prunes invalid subtrees immediately."
    },
    useCases: ["Constraint Satisfaction Problems (CSP), VLSI circuit routing, automated timetable scheduling."]
  },

  'sudoku-solver': {
    code: "def solve_sudoku(board):\n    def is_valid(r, c, ch):\n        for i in range(9):\n            if board[r][i] == ch or board[i][c] == ch:\n                return False\n            if board[3 * (r // 3) + i // 3][3 * (c // 3) + i % 3] == ch:\n                return False\n        return True\n\n    def backtrack():\n        for r in range(9):\n            for c in range(9):\n                if board[r][c] == '.':\n                    for num in \"123456789\":\n                        if is_valid(r, c, num):\n                            board[r][c] = num\n                            if backtrack():\n                                return True\n                            board[r][c] = '.'\n                    return False\n        return True\n\n    backtrack()\n    return board",
    lineCount: 24,
    complexity: {
      best: 'O(1)',
      bestReason: "Board is already solved.",
      average: 'O(9^(M))',
      avgReason: "Where M is number of empty cells; heavy pruning keeps typical runtime under 5ms.",
      worst: 'O(9^81)',
      worstReason: "Theoretical worst-case upper bound without pruning.",
      space: 'O(1)',
      spaceReason: "Board is fixed 9x9 grid; recursive stack depth at most 81."
    },
    properties: {
      stable: true,
      stableReason: "Validates mathematical row/col/box rules.",
      inPlace: true,
      inPlaceReason: "Mutates 9x9 board in-place.",
      adaptive: true,
      adaptiveReason: "Branches prune immediately."
    },
    useCases: ["Game puzzle solvers, SAT solvers, logical theorem provers."]
  },

  'subset-generation': {
    code: "def generate_subsets(nums):\n    result = []\n    subset = []\n\n    def backtrack(i):\n        if i == len(nums):\n            result.append(list(subset))\n            return\n        # Decision 1: Include nums[i]\n        subset.append(nums[i])\n        backtrack(i + 1)\n        # Decision 2: Do NOT include nums[i]\n        subset.pop()\n        backtrack(i + 1)\n\n    backtrack(0)\n    return result",
    lineCount: 16,
    complexity: {
      best: 'O(2^N)',
      bestReason: "A set of N elements has exactly 2^N subsets; all must be generated.",
      average: 'O(N · 2^N)',
      avgReason: "Generates 2^N subsets, each taking on average N/2 copying time.",
      worst: 'O(N · 2^N)',
      worstReason: "Strictly exponential size of power set.",
      space: 'O(N)',
      spaceReason: "Current subset buffer and recursion stack depth N."
    },
    properties: {
      stable: true,
      stableReason: "Binary decision tree order.",
      inPlace: false,
      inPlaceReason: "Accumulates power set.",
      adaptive: false,
      adaptiveReason: "Exhaustive generation."
    },
    useCases: ["Combinatorial optimization, generating feature subsets in machine learning, power sets."]
  },

  'permutations': {
    code: "def permute(nums):\n    result = []\n    def backtrack(start):\n        if start == len(nums):\n            result.append(list(nums))\n            return\n        for i in range(start, len(nums)):\n            nums[start], nums[i] = nums[i], nums[start]\n            backtrack(start + 1)\n            nums[start], nums[i] = nums[i], nums[start]\n    backtrack(0)\n    return result",
    lineCount: 12,
    complexity: {
      best: 'O(N · N!)',
      bestReason: "There are N! permutations, each taking O(N) time to copy.",
      average: 'O(N · N!)',
      avgReason: "Full factorial state-space exploration.",
      worst: 'O(N · N!)',
      worstReason: "Factorial scaling.",
      space: 'O(N)',
      spaceReason: "Recursive stack depth N plus in-place swapping."
    },
    properties: {
      stable: true,
      stableReason: "Systematic swap-and-backtrack order.",
      inPlace: true,
      inPlaceReason: "Swaps elements inside nums array directly.",
      adaptive: false,
      adaptiveReason: "Exhaustive permutation."
    },
    useCases: ["Traveling Salesperson Problem brute-force, cryptographic key analysis, word anagram generators."]
  },

  'dp-fibonacci': {
    code: "def fibonacci_dp(n):\n    if n <= 1:\n        return n\n    dp = [0] * (n + 1)\n    dp[1] = 1\n    for i in range(2, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n    return dp[n]",
    lineCount: 8,
    complexity: {
      best: 'O(1)',
      bestReason: "Base cases n = 0 or n = 1 return immediately.",
      average: 'O(N)',
      avgReason: "Calculates each subproblem from 2 to N exactly once.",
      worst: 'O(N)',
      worstReason: "Linear tabulation reduces 2^N naive recursive tree to N table lookups.",
      space: 'O(N)',
      spaceReason: "DP table of size N + 1 (can be optimized to O(1) space with two variables)."
    },
    properties: {
      stable: true,
      stableReason: "Deterministic recurrence relation.",
      inPlace: false,
      inPlaceReason: "Allocates dp array.",
      adaptive: true,
      adaptiveReason: "Reuses previous solutions instantly."
    },
    useCases: ["Pedagogical introduction to memoization vs tabulation, mathematical sequence modeling."]
  },

  'dp-knapsack': {
    code: "def knapsack_01(weights, values, capacity):\n    n = len(values)\n    dp = [[0] * (capacity + 1) for _ in range(n + 1)]\n\n    for i in range(1, n + 1):\n        for w in range(1, capacity + 1):\n            if weights[i - 1] <= w:\n                dp[i][w] = max(\n                    values[i - 1] + dp[i - 1][w - weights[i - 1]],\n                    dp[i - 1][w]\n                )\n            else:\n                dp[i][w] = dp[i - 1][w]\n\n    return dp[n][capacity]",
    lineCount: 15,
    complexity: {
      best: 'O(N · W)',
      bestReason: "Fills table of dimensions (N + 1) x (W + 1).",
      average: 'O(N · W)',
      avgReason: "Pseudo-polynomial time complexity based on item count N and integer capacity W.",
      worst: 'O(N · W)',
      worstReason: "Evaluates every item and sub-capacity state.",
      space: 'O(N · W)',
      spaceReason: "2D DP table storing optimal values."
    },
    properties: {
      stable: true,
      stableReason: "Optimal substructure and overlapping subproblems guarantee global optimum.",
      inPlace: false,
      inPlaceReason: "Requires matrix buffer.",
      adaptive: false,
      adaptiveReason: "Fills all matrix cells."
    },
    useCases: ["Resource allocation, portfolio asset selection, cargo loading, budget maximization."]
  },

  'longest-common-subsequence': {
    code: "def longest_common_subsequence(text1, text2):\n    m, n = len(text1), len(text2)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if text1[i - 1] == text2[j - 1]:\n                dp[i][j] = 1 + dp[i - 1][j - 1]\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n\n    return dp[m][n]",
    lineCount: 12,
    complexity: {
      best: 'O(M · N)',
      bestReason: "Matrix of size (M + 1) x (N + 1) computed in linear row order.",
      average: 'O(M · N)',
      avgReason: "Compares characters across all pairs (i, j).",
      worst: 'O(M · N)',
      worstReason: "Full matrix computation.",
      space: 'O(M · N)',
      spaceReason: "2D DP table."
    },
    properties: {
      stable: true,
      stableReason: "Preserves relative character sequence.",
      inPlace: false,
      inPlaceReason: "Matrix allocation.",
      adaptive: false,
      adaptiveReason: "Systematic table fill."
    },
    useCases: ["Git diff change tracking, DNA sequence alignment in bioinformatics, plagiarism detection."]
  },

  'coin-change-dp': {
    code: "def coin_change(coins, amount):\n    dp = [float('inf')] * (amount + 1)\n    dp[0] = 0\n\n    for a in range(1, amount + 1):\n        for c in coins:\n            if a - c >= 0:\n                dp[a] = min(dp[a], 1 + dp[a - c])\n\n    return dp[amount] if dp[amount] != float('inf') else -1",
    lineCount: 10,
    complexity: {
      best: 'O(1)',
      bestReason: "Amount is 0 requires 0 coins.",
      average: 'O(Amount · |Coins|)',
      avgReason: "For every sub-amount from 1 to Amount, tests every coin denomination.",
      worst: 'O(Amount · |Coins|)',
      worstReason: "Evaluates all coin transitions per value.",
      space: 'O(Amount)',
      spaceReason: "1D DP array of size Amount + 1."
    },
    properties: {
      stable: true,
      stableReason: "Finds mathematically minimum coin count.",
      inPlace: false,
      inPlaceReason: "Allocates dp array of length Amount + 1.",
      adaptive: true,
      adaptiveReason: "Reuses optimal coin counts of smaller sub-amounts."
    },
    useCases: ["Cashier currency change dispensing, vending machine coin return, integer partition theory."]
  }
};
