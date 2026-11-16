# -*- coding: utf-8 -*-
"""
Generates comprehensive pythonSnippets.js for all 44 algorithms in VisualDSA Immersive.
Each algorithm has:
- Complete Python code
- Exact lineCount
- Detailed complexity analysis (best, average, worst, space) with mathematical explanations
- Properties (stability, in-place, adaptivity)
- Practical use cases
"""

SNIPPETS = {
  # --- 1. SORTING ---
  'bubble-sort': {
    'code': '''def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr''',
    'lineCount': 11,
    'complexity': {
      'best': 'O(N)',
      'bestReason': 'With the swapped flag optimization, an already sorted array terminates after a single pass of (N - 1) comparisons with zero swaps.',
      'average': 'O(N²)',
      'avgReason': 'On random data, approximately N(N - 1)/4 comparisons require swaps, yielding quadratic time complexity.',
      'worst': 'O(N²)',
      'worstReason': 'Reverse-sorted input forces N(N - 1)/2 pairwise comparisons and maximum swaps across all N passes.',
      'space': 'O(1)',
      'spaceReason': 'Operates in-place with only a few primitive scalar pointers (i, j, n, swapped).'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Only swaps when arr[j] > arr[j + 1]; equal elements never cross.',
      'inPlace': True,
      'inPlaceReason': 'Directly mutates input buffer without allocating extra memory.',
      'adaptive': True,
      'adaptiveReason': 'Detects sorted input via swapped flag in O(N) time.'
    },
    'useCases': ['Pedagogical demonstration of loop invariants', 'Nearly sorted inputs with very few inversions']
  },

  'selection-sort': {
    'code': '''def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr''',
    'lineCount': 9,
    'complexity': {
      'best': 'O(N²)',
      'bestReason': 'Always scans the entire remaining unsorted suffix to confirm the minimum, irrespective of existing order.',
      'average': 'O(N²)',
      'avgReason': 'Performs exactly N(N - 1)/2 comparisons across all input permutations.',
      'worst': 'O(N²)',
      'worstReason': 'Inner loop always runs (n - 1 - i) times regardless of data distribution.',
      'space': 'O(1)',
      'spaceReason': 'Requires only scalar indices i, j, min_idx.'
    },
    'properties': {
      'stable': False,
      'stableReason': 'Long-distance swaps can move equal keys past each other.',
      'inPlace': True,
      'inPlaceReason': 'In-place memory mutation with at most N total swaps.',
      'adaptive': False,
      'adaptiveReason': 'Performs identical number of comparisons on all inputs.'
    },
    'useCases': ['Systems where memory writes are extremely expensive (Flash EEPROM) as it makes at most N swaps.']
  },

  'insertion-sort': {
    'code': '''def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr''',
    'lineCount': 9,
    'complexity': {
      'best': 'O(N)',
      'bestReason': 'When sorted, key is immediately greater than arr[i - 1], inner while loop never executes.',
      'average': 'O(N²)',
      'avgReason': 'Each element shifts over roughly half the sorted prefix on random inputs.',
      'worst': 'O(N²)',
      'worstReason': 'Reversed array forces every key to slide all the way to index 0 (1 + 2 + ... + N-1 shifts).',
      'space': 'O(1)',
      'spaceReason': 'Operates in-place shifting elements within the buffer.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Elements only shift if strictly greater than key; equal elements maintain relative order.',
      'inPlace': True,
      'inPlaceReason': 'Zero auxiliary allocation beyond key and index variables.',
      'adaptive': True,
      'adaptiveReason': 'Runs in O(N + K) where K is the number of inversions.'
    },
    'useCases': ['Small arrays (N < 25) and online streaming data where elements arrive sequentially.']
  },

  'merge-sort': {
    'code': '''def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result''',
    'lineCount': 22,
    'complexity': {
      'best': 'O(N log N)',
      'bestReason': 'Always divides into log N levels and merges all N elements at each level.',
      'average': 'O(N log N)',
      'avgReason': 'Recurrence relation T(N) = 2T(N/2) + O(N) solves to Θ(N log N) by Master Theorem.',
      'worst': 'O(N log N)',
      'worstReason': 'Guaranteed logarithmic depth with linear merge cost regardless of input layout.',
      'space': 'O(N)',
      'spaceReason': 'Requires auxiliary buffer to assemble merged subarrays during recursion.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Breaks ties by favoring elements from the left subarray (left[i] <= right[j]).',
      'inPlace': False,
      'inPlaceReason': 'Standard array merge allocates auxiliary buffers of size N.',
      'adaptive': False,
      'adaptiveReason': 'Performs full recursive divide and conquer regardless of initial order.'
    },
    'useCases': ['Sorting linked lists in O(1) extra space and external sorting of large disk-based datasets.']
  },

  'quick-sort': {
    'code': '''def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    if low < high:
        p = partition(arr, low, high)
        quick_sort(arr, low, p - 1)
        quick_sort(arr, p + 1, high)
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1''',
    'lineCount': 19,
    'complexity': {
      'best': 'O(N log N)',
      'bestReason': 'When pivot bisects array into two equal halves at every level of the recursive tree.',
      'average': 'O(N log N)',
      'avgReason': 'Expected runtime across all random permutations is 2N ln N ≈ 1.39 N log₂ N.',
      'worst': 'O(N²)',
      'worstReason': 'Occurs when pivot is consistently the extreme (smallest or largest), causing N recursive levels.',
      'space': 'O(log N)',
      'spaceReason': 'Recursive call stack frames require logarithmic memory on average.'
    },
    'properties': {
      'stable': False,
      'stableReason': 'Long-distance swaps over the pivot can reorder duplicate values.',
      'inPlace': True,
      'inPlaceReason': 'Partitions elements directly within the input array.',
      'adaptive': False,
      'adaptiveReason': 'Standard Lomuto partition does not adapt to pre-sorted inputs without randomization.'
    },
    'useCases': ['Default general-purpose sorting algorithm across major language standard libraries due to cache locality.']
  },

  'heap-sort': {
    'code': '''def heap_sort(arr):
    n = len(arr)
    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    # Extract elements one by one
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i]
        heapify(arr, i, 0)
    return arr

def heapify(arr, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2
    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)''',
    'lineCount': 22,
    'complexity': {
      'best': 'O(N log N)',
      'bestReason': 'Building the heap takes O(N), and each of the N extractions takes O(log N) sift-downs.',
      'average': 'O(N log N)',
      'avgReason': 'Guaranteed O(N log N) with small constant factors and zero risk of quadratic degradation.',
      'worst': 'O(N log N)',
      'worstReason': 'Heap height is strictly bounded by log₂ N, ensuring worst-case upper bound.',
      'space': 'O(1)',
      'spaceReason': 'Max-heap is embedded directly in array indices: left=2i+1, right=2i+2.'
    },
    'properties': {
      'stable': False,
      'stableReason': 'Heap tree restructuring does not preserve original order of equal items.',
      'inPlace': True,
      'inPlaceReason': 'Operates entirely inside existing array without extra allocation.',
      'adaptive': False,
      'adaptiveReason': 'Always executes full heapify cycles.'
    },
    'useCases': ['Embedded systems and real-time flight software requiring strict guaranteed O(N log N) runtime.']
  },

  'heap-sort-algo': {
    'code': '''def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i]
        heapify(arr, i, 0)
    return arr

def heapify(arr, n, i):
    largest = i
    l = 2 * i + 1
    r = 2 * i + 2
    if l < n and arr[l] > arr[largest]:
        largest = l
    if r < n and arr[r] > arr[largest]:
        largest = r
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)''',
    'lineCount': 20,
    'complexity': {
      'best': 'O(N log N)',
      'bestReason': 'Heap construction takes O(N), extraction takes N * O(log N).',
      'average': 'O(N log N)',
      'avgReason': 'Guaranteed logarithmic depth across all extraction steps.',
      'worst': 'O(N log N)',
      'worstReason': 'Strictly bounded by heap height.',
      'space': 'O(1)',
      'spaceReason': 'Operates in-place within array.'
    },
    'properties': {
      'stable': False,
      'stableReason': 'Tree extraction disrupts original order of duplicate keys.',
      'inPlace': True,
      'inPlaceReason': 'No auxiliary buffers needed.',
      'adaptive': False,
      'adaptiveReason': 'Runtime is uniform across all inputs.'
    },
    'useCases': ['Safety-critical real-time systems.']
  },

  'count-sort': {
    'code': '''def counting_sort(arr):
    if not arr:
        return arr
    max_val = max(arr)
    min_val = min(arr)
    k = max_val - min_val + 1
    count = [0] * k
    output = [0] * len(arr)
    for num in arr:
        count[num - min_val] += 1
    for i in range(1, k):
        count[i] += count[i - 1]
    for num in reversed(arr):
        output[count[num - min_val] - 1] = num
        count[num - min_val] -= 1
    return output''',
    'lineCount': 17,
    'complexity': {
      'best': 'O(N + K)',
      'bestReason': 'Non-comparison sort that tallies key frequencies in one pass and accumulates prefix sums in K steps.',
      'average': 'O(N + K)',
      'avgReason': 'Linear in the size of input array N and range of keys K.',
      'worst': 'O(N + K)',
      'worstReason': 'Constant number of linear passes over N elements and K frequency slots.',
      'space': 'O(N + K)',
      'spaceReason': 'Allocates count array of size K and output array of size N.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Iterates reversed(arr) to place identical keys from back to front, preserving order.',
      'inPlace': False,
      'inPlaceReason': 'Requires auxiliary count frequency buffer and output array.',
      'adaptive': False,
      'adaptiveReason': 'Always executes full frequency tallying.'
    },
    'useCases': ['Dense integer datasets with small key ranges K << N (e.g. exam marks, age distributions).']
  },

  'radix-sort': {
    'code': '''def radix_sort(arr):
    if not arr:
        return arr
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr

def counting_sort_by_digit(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    for num in arr:
        idx = (num // exp) % 10
        count[idx] += 1
    for i in range(1, 10):
        count[i] += count[i - 1]
    for num in reversed(arr):
        idx = (num // exp) % 10
        output[count[idx] - 1] = num
        count[idx] -= 1
    for i in range(n):
        arr[i] = output[i]''',
    'lineCount': 25,
    'complexity': {
      'best': 'O(D · (N + B))',
      'bestReason': 'D is maximum digit length, B is radix base (10). Performs D stable counting passes.',
      'average': 'O(D · (N + B))',
      'avgReason': 'Linear time when digit length D is a small constant.',
      'worst': 'O(D · (N + B))',
      'worstReason': 'Strictly determined by number of digits in maximum element.',
      'space': 'O(N + B)',
      'spaceReason': 'Output array of size N plus frequency buckets of size B.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Relies on stable counting sort subroutine per digit.',
      'inPlace': False,
      'inPlaceReason': 'Uses output auxiliary buffer during each digit pass.',
      'adaptive': False,
      'adaptiveReason': 'Processes all digits regardless of sorting state.'
    },
    'useCases': ['Sorting fixed-width strings, IP addresses, zip codes, and 64-bit integers.']
  },

  'bucket-sort': {
    'code': '''def bucket_sort(arr):
    if not arr:
        return arr
    min_v, max_v = min(arr), max(arr)
    if min_v == max_v:
        return arr
    bucket_count = len(arr)
    buckets = [[] for _ in range(bucket_count)]
    for num in arr:
        idx = int((num - min_v) / (max_v - min_v + 1) * bucket_count)
        buckets[idx].append(num)
    sorted_arr = []
    for bucket in buckets:
        sorted_arr.extend(sorted(bucket))
    return sorted_arr''',
    'lineCount': 15,
    'complexity': {
      'best': 'O(N + K)',
      'bestReason': 'When input is uniformly distributed across buckets, each bucket has O(1) items.',
      'average': 'O(N + K)',
      'avgReason': 'Uniform distribution ensures constant-time bucket sorting.',
      'worst': 'O(N²)',
      'worstReason': 'When all elements cluster into a single bucket and sorting degenerates.',
      'space': 'O(N + K)',
      'spaceReason': 'Maintains K buckets containing N total elements.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'If underlying bucket sort subroutine is stable, overall sort is stable.',
      'inPlace': False,
      'inPlaceReason': 'Allocates buckets and output list.',
      'adaptive': False,
      'adaptiveReason': 'Partitioning is invariant to pre-existing order.'
    },
    'useCases': ['Floating-point numbers uniformly distributed over a known range [0.0, 1.0).']
  },

  # --- 2. SEARCHING ---
  'linear-search': {
    'code': '''def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i  # Target found at index i
    return -1  # Target not found''',
    'lineCount': 5,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Target is located at index 0 on the very first comparison.',
      'average': 'O(N)',
      'avgReason': 'On average, the target is located after inspecting N/2 elements.',
      'worst': 'O(N)',
      'worstReason': 'Target is at the final index N - 1 or does not exist in the array.',
      'space': 'O(1)',
      'spaceReason': 'Only stores index counter i.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Finds first occurrence chronologically.',
      'inPlace': True,
      'inPlaceReason': 'Zero extra memory allocated.',
      'adaptive': True,
      'adaptiveReason': 'Terminates early when target is encountered.'
    },
    'useCases': ['Unsorted lists and small collections where sorting overhead exceeds linear scanning cost.']
  },

  'binary-search': {
    'code': '''def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid  # Found target
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1  # Not found''',
    'lineCount': 12,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Target sits precisely at the initial midpoint (low + high) // 2.',
      'average': 'O(log N)',
      'avgReason': 'Each comparison cuts the search interval exactly in half.',
      'worst': 'O(log N)',
      'worstReason': 'Search interval is halved until length becomes 0; takes at most ⌊log₂ N⌋ + 1 steps.',
      'space': 'O(1)',
      'spaceReason': 'Iterative approach uses only low, high, mid pointers.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Can be tailored to find first or last occurrence of duplicates.',
      'inPlace': True,
      'inPlaceReason': 'Operates in-place on existing sorted buffer.',
      'adaptive': True,
      'adaptiveReason': 'Can find target in 1 step if placed at midpoint.'
    },
    'useCases': ['Sorted databases, dictionary lookups, Git bisect bug tracing, and binary search on answer spaces.']
  },

  'jump-search': {
    'code': '''import math

def jump_search(arr, target):
    n = len(arr)
    step = int(math.sqrt(n))
    prev = 0
    while arr[min(step, n) - 1] < target:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1
    while arr[prev] < target:
        prev += 1
        if prev == min(step, n):
            return -1
    if arr[prev] == target:
        return prev
    return -1''',
    'lineCount': 18,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Target is at the very first index inspected.',
      'average': 'O(√N)',
      'avgReason': 'Performs √N block jumps followed by at most √N linear scan steps.',
      'worst': 'O(√N)',
      'worstReason': 'Optimal step size m = √N minimizes (n/m) + (m - 1).',
      'space': 'O(1)',
      'spaceReason': 'Primitive scalar pointers step and prev.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Linear scan preserves order.',
      'inPlace': True,
      'inPlaceReason': 'In-place array access.',
      'adaptive': True,
      'adaptiveReason': 'Halts once boundary exceeds target.'
    },
    'useCases': ['Systems where backward stepping is expensive (e.g. unidirectional disk heads or tape drives).']
  },

  'ternary-search': {
    'code': '''def ternary_search(arr, target, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    while low <= high:
        mid1 = low + (high - low) // 3
        mid2 = high - (high - low) // 3
        if arr[mid1] == target:
            return mid1
        if arr[mid2] == target:
            return mid2
        if target < arr[mid1]:
            high = mid1 - 1
        elif target > arr[mid2]:
            low = mid2 + 1
        else:
            low = mid1 + 1
            high = mid2 - 1
    return -1''',
    'lineCount': 18,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Target matches mid1 or mid2 on the first iteration.',
      'average': 'O(log₃ N)',
      'avgReason': 'Trisects the search space at each iteration, eliminating two thirds.',
      'worst': 'O(log₃ N)',
      'worstReason': 'Logarithmic in base 3: takes 2 * log₃(N) comparisons per step.',
      'space': 'O(1)',
      'spaceReason': 'Uses constant auxiliary pointers.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Deterministic interval selection.',
      'inPlace': True,
      'inPlaceReason': 'Direct array indexing.',
      'adaptive': True,
      'adaptiveReason': 'Early match returns immediately.'
    },
    'useCases': ['Finding the maximum or minimum of unimodal functions where calculus derivatives are unavailable.']
  },

  # --- 3. LINKED LISTS ---
  'singly-linked-list': {
    'code': '''class Node:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def append(self, val):
        new_node = Node(val)
        if not self.head:
            self.head = new_node
            return
        curr = self.head
        while curr.next:
            curr = curr.next
        curr.next = new_node

    def search(self, target):
        curr = self.head
        while curr:
            if curr.val == target:
                return True
            curr = curr.next
        return False''',
    'lineCount': 25,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Head insertion or accessing head node takes O(1) pointer updates.',
      'average': 'O(N)',
      'avgReason': 'Traversal requires chasing next pointers across heap memory.',
      'worst': 'O(N)',
      'worstReason': 'Appending or searching tail node visits all N nodes.',
      'space': 'O(N)',
      'spaceReason': 'Each node requires memory for value payload and next pointer.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Strict chronological order maintained.',
      'inPlace': True,
      'inPlaceReason': 'Pointer rewiring operates in-place.',
      'adaptive': False,
      'adaptiveReason': 'Linear scan required for random access.'
    },
    'useCases': ['Dynamic collections where size is unpredictable and constant-time head insertions are vital.']
  },

  'doubly-linked-list': {
    'code': '''class DNode:
    def __init__(self, val=0):
        self.val = val
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def append(self, val):
        new_node = DNode(val)
        if not self.head:
            self.head = self.tail = new_node
            return
        new_node.prev = self.tail
        self.tail.next = new_node
        self.tail = new_node

    def delete_node(self, node):
        if node.prev:
            node.prev.next = node.next
        else:
            self.head = node.next
        if node.next:
            node.next.prev = node.prev
        else:
            self.tail = node.prev''',
    'lineCount': 28,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Given a node pointer, deletion takes O(1) by updating prev and next pointers directly.',
      'average': 'O(N)',
      'avgReason': 'Searching by value requires sequential scan.',
      'worst': 'O(N)',
      'worstReason': 'Full traversal from head to tail.',
      'space': 'O(N)',
      'spaceReason': 'Two pointers (prev and next) per node.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Bidirectional node integrity.',
      'inPlace': True,
      'inPlaceReason': 'Zero data reallocation during pointer excision.',
      'adaptive': False,
      'adaptiveReason': 'Linear search required for unindexed nodes.'
    },
    'useCases': ['LRU Cache implementations, browser tab history navigation, music playlist players.']
  },

  'circular-linked-list': {
    'code': '''class CNode:
    def __init__(self, val):
        self.val = val
        self.next = None

class CircularLinkedList:
    def __init__(self):
        self.head = None

    def append(self, val):
        new_node = CNode(val)
        if not self.head:
            self.head = new_node
            new_node.next = self.head
            return
        curr = self.head
        while curr.next != self.head:
            curr = curr.next
        curr.next = new_node
        new_node.next = self.head''',
    'lineCount': 19,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Head insertion with tail pointer takes O(1).',
      'average': 'O(N)',
      'avgReason': 'Traversing cycle takes proportional steps.',
      'worst': 'O(N)',
      'worstReason': 'Searching node takes N steps before cycling back to head.',
      'space': 'O(N)',
      'spaceReason': 'N nodes linked in closed loop.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Sequential cyclicity.',
      'inPlace': True,
      'inPlaceReason': 'Pointer rewiring in-place.',
      'adaptive': False,
      'adaptiveReason': 'Cycle traversal.'
    },
    'useCases': ['Round-robin CPU task scheduling, multiplayer turn taking games.']
  },

  'reverse-linked-list': {
    'code': '''def reverse_linked_list(head):
    prev = None
    curr = head
    while curr:
        next_temp = curr.next  # Save next node
        curr.next = prev       # Reverse pointer
        prev = curr            # Move prev forward
        curr = next_temp       # Move curr forward
    return prev  # New head of reversed list''',
    'lineCount': 9,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'List has 0 or 1 node.',
      'average': 'O(N)',
      'avgReason': 'Every node pointer is reoriented exactly once.',
      'worst': 'O(N)',
      'worstReason': 'Traverses all N nodes in single pass.',
      'space': 'O(1)',
      'spaceReason': 'Uses three pointers: prev, curr, next_temp.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Perfect inverse sequence.',
      'inPlace': True,
      'inPlaceReason': 'Rewires existing pointer fields without copying node objects.',
      'adaptive': True,
      'adaptiveReason': 'Single pass O(N).'
    },
    'useCases': ['Reversing navigation stacks, polynomial arithmetic, LeetCode classic problem 206.']
  },

  # --- 4. STACK AND QUEUE ---
  'stack-operations': {
    'code': '''class Stack:
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if not self.is_empty():
            return self.items.pop()
        raise IndexError("pop from empty stack")

    def peek(self):
        if not self.is_empty():
            return self.items[-1]
        return None

    def is_empty(self):
        return len(self.items) == 0''',
    'lineCount': 18,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Push, pop, and peek operate on the top element in constant time.',
      'average': 'O(1)',
      'avgReason': 'Amortized O(1) push and pop on dynamic array back.',
      'worst': 'O(1)',
      'worstReason': 'Direct top-of-stack indexing.',
      'space': 'O(N)',
      'spaceReason': 'Stores N elements in LIFO buffer.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Strict Last-In-First-Out access.',
      'inPlace': True,
      'inPlaceReason': 'Buffer modifications.',
      'adaptive': True,
      'adaptiveReason': 'O(1) operations.'
    },
    'useCases': ['Function call stack, Undo/Redo buffers in text editors, expression evaluation.']
  },

  'valid-parentheses': {
    'code': '''def is_valid_parentheses(s):
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    for char in s:
        if char in mapping:
            top_elem = stack.pop() if stack else '#'
            if mapping[char] != top_elem:
                return False
        else:
            stack.append(char)
    return len(stack) == 0''',
    'lineCount': 11,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Fails on first character if starting with closing bracket.',
      'average': 'O(N)',
      'avgReason': 'Processes each character in the string once.',
      'worst': 'O(N)',
      'worstReason': 'Iterates all N characters pushing and popping from stack.',
      'space': 'O(N)',
      'spaceReason': 'Stack stores at most N opening brackets in worst case like "(((((". '
    },
    'properties': {
      'stable': True,
      'stableReason': 'Preserves nesting structure.',
      'inPlace': False,
      'inPlaceReason': 'Allocates stack buffer.',
      'adaptive': True,
      'adaptiveReason': 'Returns False immediately upon mismatched bracket.'
    },
    'useCases': ['Compiler syntax checkers, JSON parsers, IDE bracket matching.']
  },

  'queue-operations': {
    'code': '''from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        if not self.is_empty():
            return self.items.popleft()
        raise IndexError("dequeue from empty queue")

    def peek(self):
        if not self.is_empty():
            return self.items[0]
        return None

    def is_empty(self):
        return len(self.items) == 0''',
    'lineCount': 19,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Enqueue to tail and dequeue from head are O(1) operations using double-ended queue.',
      'average': 'O(1)',
      'avgReason': 'Direct pointer operations on deque block heads and tails.',
      'worst': 'O(1)',
      'worstReason': 'Guaranteed O(1) with collections.deque doubly linked blocks.',
      'space': 'O(N)',
      'spaceReason': 'Stores N elements in FIFO sequence.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Strict First-In-First-Out ordering.',
      'inPlace': True,
      'inPlaceReason': 'Maintains internal deque buffer.',
      'adaptive': True,
      'adaptiveReason': 'Constant time operations.'
    },
    'useCases': ['Printer spooling, Web server request queues, Breadth-First Search (BFS) graph traversal.']
  },

  'circular-queue': {
    'code': '''class CircularQueue:
    def __init__(self, k):
        self.queue = [None] * k
        self.head = 0
        self.tail = 0
        self.size = 0
        self.capacity = k

    def enqueue(self, value):
        if self.size == self.capacity:
            return False
        self.queue[self.tail] = value
        self.tail = (self.tail + 1) % self.capacity
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:
            return False
        self.queue[self.head] = None
        self.head = (self.head + 1) % self.capacity
        self.size -= 1
        return True''',
    'lineCount': 23,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Modular arithmetic head = (head + 1) % capacity takes O(1) time.',
      'average': 'O(1)',
      'avgReason': 'Constant time ring buffer updates.',
      'worst': 'O(1)',
      'worstReason': 'Zero memory reallocation or element shifting.',
      'space': 'O(K)',
      'spaceReason': 'Pre-allocates fixed buffer of size K.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Strict FIFO ring buffer.',
      'inPlace': True,
      'inPlaceReason': 'Fixed circular memory buffer.',
      'adaptive': True,
      'adaptiveReason': 'Zero overhead operations.'
    },
    'useCases': ['Audio streaming buffers, traffic light sequence controllers, network packet buffers.']
  },

  # --- 5. TREES ---
  'bst-search': {
    'code': '''class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def search_bst(root, target):
    curr = root
    while curr:
        if curr.val == target:
            return curr  # Found node
        elif target < curr.val:
            curr = curr.left
        else:
            curr = curr.right
    return None  # Target not in tree''',
    'lineCount': 16,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Target value matches root node on the first inspection.',
      'average': 'O(log N)',
      'avgReason': 'On balanced binary search trees, each branch eliminates half the subtrees.',
      'worst': 'O(N)',
      'worstReason': 'On skewed degenerate trees (linear linked list), height equals N.',
      'space': 'O(1)',
      'spaceReason': 'Iterative traversal uses only current pointer.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Unique key invariant.',
      'inPlace': True,
      'inPlaceReason': 'Tree traversal without allocation.',
      'adaptive': True,
      'adaptiveReason': 'Logarithmic height on balanced trees.'
    },
    'useCases': ['Database indexing, symbol tables in compilers, autocomplete lookup prefixes.']
  },

  'bst-insert': {
    'code': '''def insert_bst(root, val):
    if not root:
        return TreeNode(val)
    if val < root.val:
        root.left = insert_bst(root.left, val)
    elif val > root.val:
        root.right = insert_bst(root.right, val)
    return root''',
    'lineCount': 8,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Tree is empty; inserted as root.',
      'average': 'O(log N)',
      'avgReason': 'Descends to leaf position in log N steps on balanced trees.',
      'worst': 'O(N)',
      'worstReason': 'Degenerate tree forces N recursive calls.',
      'space': 'O(log N)',
      'spaceReason': 'Recursive stack frames bounded by tree height.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Duplicate keys handled deterministically.',
      'inPlace': True,
      'inPlaceReason': 'Mutates child pointers.',
      'adaptive': False,
      'adaptiveReason': 'Must traverse to leaf.'
    },
    'useCases': ['Dynamically building ordered lookup structures.']
  },

  'tree-inorder': {
    'code': '''def inorder_traversal(root):
    result = []
    def traverse(node):
        if not node:
            return
        traverse(node.left)
        result.append(node.val)
        traverse(node.right)
    traverse(root)
    return result''',
    'lineCount': 10,
    'complexity': {
      'best': 'O(N)',
      'bestReason': 'Must visit all N nodes exactly once.',
      'average': 'O(N)',
      'avgReason': 'Left -> Root -> Right traversal visits every node.',
      'worst': 'O(N)',
      'worstReason': 'Visits all N nodes.',
      'space': 'O(H)',
      'spaceReason': 'Stack depth equals tree height H (O(log N) balanced, O(N) worst).'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Produces strictly non-decreasing sorted order for BST.',
      'inPlace': False,
      'inPlaceReason': 'Accumulates result list.',
      'adaptive': False,
      'adaptiveReason': 'Visits every node.'
    },
    'useCases': ['Retrieving sorted keys from a Binary Search Tree.']
  },

  'tree-preorder': {
    'code': '''def preorder_traversal(root):
    result = []
    def traverse(node):
        if not node:
            return
        result.append(node.val)
        traverse(node.left)
        traverse(node.right)
    traverse(root)
    return result''',
    'lineCount': 10,
    'complexity': {
      'best': 'O(N)',
      'bestReason': 'Visits every node.',
      'average': 'O(N)',
      'avgReason': 'Root -> Left -> Right visitation.',
      'worst': 'O(N)',
      'worstReason': 'Visits all N nodes.',
      'space': 'O(H)',
      'spaceReason': 'Call stack bounded by tree height H.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Deterministic pre-order sequence.',
      'inPlace': False,
      'inPlaceReason': 'Accumulates result array.',
      'adaptive': False,
      'adaptiveReason': 'Full traversal.'
    },
    'useCases': ['Tree cloning, serialization and deserialization of tree hierarchies.']
  },

  'tree-postorder': {
    'code': '''def postorder_traversal(root):
    result = []
    def traverse(node):
        if not node:
            return
        traverse(node.left)
        traverse(node.right)
        result.append(node.val)
    traverse(root)
    return result''',
    'lineCount': 10,
    'complexity': {
      'best': 'O(N)',
      'bestReason': 'Visits every node.',
      'average': 'O(N)',
      'avgReason': 'Left -> Right -> Root visitation.',
      'worst': 'O(N)',
      'worstReason': 'Visits all N nodes.',
      'space': 'O(H)',
      'spaceReason': 'Stack depth bounded by tree height H.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Bottom-up order.',
      'inPlace': False,
      'inPlaceReason': 'Output array accumulation.',
      'adaptive': False,
      'adaptiveReason': 'Full traversal.'
    },
    'useCases': ['Deleting nodes in bottom-up garbage collection, evaluating postfix math expressions.']
  },

  'invert-binary-tree': {
    'code': '''def invert_tree(root):
    if not root:
        return None
    # Swap left and right child subtrees
    root.left, root.right = root.right, root.left
    invert_tree(root.left)
    invert_tree(root.right)
    return root''',
    'lineCount': 8,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Empty tree.',
      'average': 'O(N)',
      'avgReason': 'Swaps child pointers for all N nodes.',
      'worst': 'O(N)',
      'worstReason': 'Visits all N nodes.',
      'space': 'O(H)',
      'spaceReason': 'Recursive stack frames bounded by height H.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Mirrors tree topology.',
      'inPlace': True,
      'inPlaceReason': 'Swaps child pointers directly.',
      'adaptive': False,
      'adaptiveReason': 'All nodes inverted.'
    },
    'useCases': ['Mirroring graphical rendering trees, famous Max Howell interview problem.']
  },

  # --- 6. HEAPS ---
  'max-heap-ops': {
    'code': '''class MaxHeap:
    def __init__(self):
        self.heap = []

    def push(self, val):
        self.heap.append(val)
        self._sift_up(len(self.heap) - 1)

    def pop_max(self):
        if not self.heap:
            return None
        max_val = self.heap[0]
        tail = self.heap.pop()
        if self.heap:
            self.heap[0] = tail
            self._sift_down(0)
        return max_val

    def _sift_up(self, idx):
        parent = (idx - 1) // 2
        if idx > 0 and self.heap[idx] > self.heap[parent]:
            self.heap[idx], self.heap[parent] = self.heap[parent], self.heap[idx]
            self._sift_up(parent)

    def _sift_down(self, idx):
        largest = idx
        left, right = 2 * idx + 1, 2 * idx + 2
        if left < len(self.heap) and self.heap[left] > self.heap[largest]:
            largest = left
        if right < len(self.heap) and self.heap[right] > self.heap[largest]:
            largest = right
        if largest != idx:
            self.heap[idx], self.heap[largest] = self.heap[largest], self.heap[idx]
            self._sift_down(largest)''',
    'lineCount': 35,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Peek maximum is at index 0 in O(1); push where child <= parent takes 1 check.',
      'average': 'O(log N)',
      'avgReason': 'Sift-up and sift-down traverse at most height log₂ N.',
      'worst': 'O(log N)',
      'worstReason': 'Complete binary tree strictly limits depth to ⌊log₂ N⌋.',
      'space': 'O(N)',
      'spaceReason': 'Embedded in contiguous 1D array.'
    },
    'properties': {
      'stable': False,
      'stableReason': 'Heap structure swaps non-adjacent keys.',
      'inPlace': True,
      'inPlaceReason': 'In-place array manipulation.',
      'adaptive': True,
      'adaptiveReason': 'Sift-up stops when parent >= child.'
    },
    'useCases': ['Priority schedulers, real-time leaderboards, Dijkstra shortest path algorithm.']
  },

  'min-heap-ops': {
    'code': '''import heapq

class MinHeap:
    def __init__(self):
        self.data = []

    def push(self, val):
        heapq.heappush(self.data, val)

    def pop_min(self):
        if self.data:
            return heapq.heappop(self.data)
        return None

    def peek_min(self):
        return self.data[0] if self.data else None''',
    'lineCount': 15,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Peek minimum root in O(1).',
      'average': 'O(log N)',
      'avgReason': 'Push and pop maintain min-heap invariant in logarithmic time.',
      'worst': 'O(log N)',
      'worstReason': 'Tree height log N.',
      'space': 'O(N)',
      'spaceReason': 'Array representation of complete binary tree.'
    },
    'properties': {
      'stable': False,
      'stableReason': 'Unstable heap extraction.',
      'inPlace': True,
      'inPlaceReason': 'Embedded array.',
      'adaptive': True,
      'adaptiveReason': 'Sift-up terminates early.'
    },
    'useCases': ['Huffman coding compression trees, event-driven simulation loops, Prim\'s MST.']
  },

  # --- 7. GRAPHS ---
  'graph-bfs': {
    'code': '''from collections import deque

def bfs_traversal(graph, start_vertex):
    visited = set([start_vertex])
    queue = deque([start_vertex])
    traversal_order = []

    while queue:
        vertex = queue.popleft()
        traversal_order.append(vertex)
        for neighbor in graph.get(vertex, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return traversal_order''',
    'lineCount': 15,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Isolated start vertex with zero neighbors.',
      'average': 'O(V + E)',
      'avgReason': 'Visits every vertex V and inspects every incident edge E.',
      'worst': 'O(V + E)',
      'worstReason': 'Connected graph explores all vertices and edges once.',
      'space': 'O(V)',
      'spaceReason': 'Queue and visited set hold at most V vertices.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Guarantees shortest path in unweighted graphs.',
      'inPlace': False,
      'inPlaceReason': 'Allocates queue and visited hash set.',
      'adaptive': True,
      'adaptiveReason': 'Terminates early if target vertex reached.'
    },
    'useCases': ['Shortest path in unweighted networks, GPS routing, social network degree-of-separation.']
  },

  'graph-dfs': {
    'code': '''def dfs_traversal(graph, start_vertex):
    visited = set()
    order = []

    def dfs(vertex):
        visited.add(vertex)
        order.append(vertex)
        for neighbor in graph.get(vertex, []):
            if neighbor not in visited:
                dfs(neighbor)

    dfs(start_vertex)
    return order''',
    'lineCount': 13,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Isolated start vertex.',
      'average': 'O(V + E)',
      'avgReason': 'Traverses deepest path visiting each vertex and edge once.',
      'worst': 'O(V + E)',
      'worstReason': 'Fully connected component exploration.',
      'space': 'O(V)',
      'spaceReason': 'Recursive call stack can reach depth V on linear graph.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Deterministic recursive depth exploration.',
      'inPlace': False,
      'inPlaceReason': 'Visited set and call stack.',
      'adaptive': False,
      'adaptiveReason': 'Exhaustive path scan.'
    },
    'useCases': ['Cycle detection in dependency graphs, maze generation and solving, connected components.']
  },

  'topological-sort': {
    'code': '''from collections import deque

def topological_sort(num_courses, prerequisites):
    adj = {i: [] for i in range(num_courses)}
    in_degree = [0] * num_courses
    for dest, src in prerequisites:
        adj[src].append(dest)
        in_degree[dest] += 1

    queue = deque([i for i in range(num_courses) if in_degree[i] == 0])
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in adj[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    return order if len(order) == num_courses else []''',
    'lineCount': 20,
    'complexity': {
      'best': 'O(V + E)',
      'bestReason': 'Kahn\'s algorithm processes each vertex and edge once.',
      'average': 'O(V + E)',
      'avgReason': 'Linear in number of vertices and directed dependency edges.',
      'worst': 'O(V + E)',
      'worstReason': 'Detects cycles if order length < V.',
      'space': 'O(V + E)',
      'spaceReason': 'Adjacency list and in-degree array.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Respects prerequisite constraints.',
      'inPlace': False,
      'inPlaceReason': 'Uses queue and degree arrays.',
      'adaptive': True,
      'adaptiveReason': 'Detects cyclic deadlock.'
    },
    'useCases': ['Build system task compilation (Make, Gradle, Webpack), course scheduling prerequisites.']
  },

  'dijkstra': {
    'code': '''import heapq

def dijkstra(graph, start):
    distances = {vertex: float('inf') for vertex in graph}
    distances[start] = 0
    pq = [(0, start)]

    while pq:
        curr_dist, u = heapq.heappop(pq)
        if curr_dist > distances[u]:
            continue
        for neighbor, weight in graph[u].items():
            dist = curr_dist + weight
            if dist < distances[neighbor]:
                distances[neighbor] = dist
                heapq.heappush(pq, (dist, neighbor))

    return distances''',
    'lineCount': 17,
    'complexity': {
      'best': 'O((V + E) log V)',
      'bestReason': 'With min-heap priority queue, every edge relaxation and vertex extraction takes logarithmic time.',
      'average': 'O((V + E) log V)',
      'avgReason': 'Min-heap priority queue ensures efficient lowest-cost extraction.',
      'worst': 'O((V + E) log V)',
      'worstReason': 'Extracts V vertices and relaxes at most E incident edges.',
      'space': 'O(V)',
      'spaceReason': 'Distance map and priority queue hold at most V elements.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Greedily extracts optimal shortest paths monotonically.',
      'inPlace': False,
      'inPlaceReason': 'Allocates priority queue and distance dictionary.',
      'adaptive': True,
      'adaptiveReason': 'Skips sub-optimal paths via distance check.'
    },
    'useCases': ['GPS route planning, IP network packet routing (OSPF), flight connectivity networks.']
  },

  # --- 8. HASHING ---
  'hash-table': {
    'code': '''class HashTableChaining:
    def __init__(self, capacity=10):
        self.capacity = capacity
        self.buckets = [[] for _ in range(capacity)]

    def _hash(self, key):
        return hash(key) % self.capacity

    def put(self, key, value):
        bucket = self.buckets[self._hash(key)]
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return
        bucket.append((key, value))

    def get(self, key):
        bucket = self.buckets[self._hash(key)]
        for k, v in bucket:
            if k == key:
                return v
        return None''',
    'lineCount': 22,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Uniform hash distribution maps key directly to bucket with zero collisions.',
      'average': 'O(1)',
      'avgReason': 'Expected chain length is load factor α = N / capacity ≈ O(1).',
      'worst': 'O(N)',
      'worstReason': 'Pathological hash function maps all keys to the exact same bucket.',
      'space': 'O(N + K)',
      'spaceReason': 'Stores N key-value pairs across K bucket slots.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Deterministic collision chaining.',
      'inPlace': False,
      'inPlaceReason': 'Allocates buckets and entry tuples.',
      'adaptive': True,
      'adaptiveReason': 'O(1) average lookup.'
    },
    'useCases': ['Database indexing, Python dict internals, caching API responses, Redis key-value stores.']
  },

  'open-addressing': {
    'code': '''class HashTableOpenAddressing:
    def __init__(self, capacity=11):
        self.capacity = capacity
        self.keys = [None] * capacity
        self.vals = [None] * capacity

    def _hash(self, key):
        return hash(key) % self.capacity

    def put(self, key, val):
        idx = self._hash(key)
        start_idx = idx
        while self.keys[idx] is not None and self.keys[idx] != key:
            idx = (idx + 1) % self.capacity
            if idx == start_idx:
                raise OverflowError("Hash table full")
        self.keys[idx] = key
        self.vals[idx] = val

    def get(self, key):
        idx = self._hash(key)
        start_idx = idx
        while self.keys[idx] is not None:
            if self.keys[idx] == key:
                return self.vals[idx]
            idx = (idx + 1) % self.capacity
            if idx == start_idx:
                break
        return None''',
    'lineCount': 28,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Target slot is immediately empty or matches key on first probe.',
      'average': 'O(1)',
      'avgReason': 'Linear probing finds slot in 1 / (1 - α) expected probes.',
      'worst': 'O(N)',
      'worstReason': 'Severe primary clustering where all items form one contiguous block.',
      'space': 'O(K)',
      'spaceReason': 'Pre-allocated parallel arrays of capacity K.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Deterministic probing sequence.',
      'inPlace': True,
      'inPlaceReason': 'Zero pointer chaining overhead; excellent CPU cache locality.',
      'adaptive': True,
      'adaptiveReason': 'Fast sequential cache hits.'
    },
    'useCases': ['High-performance systems where pointer overhead and memory fragmentation must be minimized.']
  },

  'two-sum-hash': {
    'code': '''def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]  # Pair found
        seen[num] = i
    return []  # No pair found''',
    'lineCount': 8,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'The very first two numbers in the array sum to target.',
      'average': 'O(N)',
      'avgReason': 'Single linear pass checking hash map in O(1) expected time.',
      'worst': 'O(N)',
      'worstReason': 'Target pair is at the end or does not exist.',
      'space': 'O(N)',
      'spaceReason': 'Stores at most N numbers and indices in the hash map.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Preserves index order.',
      'inPlace': False,
      'inPlaceReason': 'Allocates hash table seen.',
      'adaptive': True,
      'adaptiveReason': 'Halts immediately upon finding valid complement.'
    },
    'useCases': ['LeetCode problem #1, financial ledger balance reconciliation, collision detection in games.']
  },

  # --- 9. RECURSION AND BACKTRACKING ---
  'n-queens': {
    'code': '''def solve_n_queens(n):
    solutions = []
    board = [['.'] * n for _ in range(n)]
    cols, diag1, diag2 = set(), set(), set()

    def backtrack(r):
        if r == n:
            solutions.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            cols.add(c)
            diag1.add(r - c)
            diag2.add(r + c)
            board[r][c] = 'Q'

            backtrack(r + 1)

            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)
            board[r][c] = '.'

    backtrack(0)
    return solutions''',
    'lineCount': 26,
    'complexity': {
      'best': 'O(N!)',
      'bestReason': 'Backtracking prunes conflicting columns and diagonals, running far faster than O(N^N).',
      'average': 'O(N!)',
      'avgReason': 'At row r, at most (N - r) choices remain.',
      'worst': 'O(N!)',
      'worstReason': 'Upper bound bounded by N! search permutations.',
      'space': 'O(N)',
      'spaceReason': 'Recursion stack depth is N; hash sets store at most N constraints.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Deterministic exhaustive backtracking.',
      'inPlace': False,
      'inPlaceReason': 'Maintains board state and constraint sets.',
      'adaptive': True,
      'adaptiveReason': 'Prunes invalid subtrees immediately.'
    },
    'useCases': ['Constraint Satisfaction Problems (CSP), VLSI circuit routing, automated timetable scheduling.']
  },

  'sudoku-solver': {
    'code': '''def solve_sudoku(board):
    def is_valid(r, c, ch):
        for i in range(9):
            if board[r][i] == ch or board[i][c] == ch:
                return False
            if board[3 * (r // 3) + i // 3][3 * (c // 3) + i % 3] == ch:
                return False
        return True

    def backtrack():
        for r in range(9):
            for c in range(9):
                if board[r][c] == '.':
                    for num in "123456789":
                        if is_valid(r, c, num):
                            board[r][c] = num
                            if backtrack():
                                return True
                            board[r][c] = '.'
                    return False
        return True

    backtrack()
    return board''',
    'lineCount': 24,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Board is already solved.',
      'average': 'O(9^(M))',
      'avgReason': 'Where M is number of empty cells; heavy pruning keeps typical runtime under 5ms.',
      'worst': 'O(9^81)',
      'worstReason': 'Theoretical worst-case upper bound without pruning.',
      'space': 'O(1)',
      'spaceReason': 'Board is fixed 9x9 grid; recursive stack depth at most 81.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Validates mathematical row/col/box rules.',
      'inPlace': True,
      'inPlaceReason': 'Mutates 9x9 board in-place.',
      'adaptive': True,
      'adaptiveReason': 'Branches prune immediately.'
    },
    'useCases': ['Game puzzle solvers, SAT solvers, logical theorem provers.']
  },

  'subset-generation': {
    'code': '''def generate_subsets(nums):
    result = []
    subset = []

    def backtrack(i):
        if i == len(nums):
            result.append(list(subset))
            return
        # Decision 1: Include nums[i]
        subset.append(nums[i])
        backtrack(i + 1)
        # Decision 2: Do NOT include nums[i]
        subset.pop()
        backtrack(i + 1)

    backtrack(0)
    return result''',
    'lineCount': 16,
    'complexity': {
      'best': 'O(2^N)',
      'bestReason': 'A set of N elements has exactly 2^N subsets; all must be generated.',
      'average': 'O(N · 2^N)',
      'avgReason': 'Generates 2^N subsets, each taking on average N/2 copying time.',
      'worst': 'O(N · 2^N)',
      'worstReason': 'Strictly exponential size of power set.',
      'space': 'O(N)',
      'spaceReason': 'Current subset buffer and recursion stack depth N.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Binary decision tree order.',
      'inPlace': False,
      'inPlaceReason': 'Accumulates power set.',
      'adaptive': False,
      'adaptiveReason': 'Exhaustive generation.'
    },
    'useCases': ['Combinatorial optimization, generating feature subsets in machine learning, power sets.']
  },

  'permutations': {
    'code': '''def permute(nums):
    result = []
    def backtrack(start):
        if start == len(nums):
            result.append(list(nums))
            return
        for i in range(start, len(nums)):
            nums[start], nums[i] = nums[i], nums[start]
            backtrack(start + 1)
            nums[start], nums[i] = nums[i], nums[start]
    backtrack(0)
    return result''',
    'lineCount': 12,
    'complexity': {
      'best': 'O(N · N!)',
      'bestReason': 'There are N! permutations, each taking O(N) time to copy.',
      'average': 'O(N · N!)',
      'avgReason': 'Full factorial state-space exploration.',
      'worst': 'O(N · N!)',
      'worstReason': 'Factorial scaling.',
      'space': 'O(N)',
      'spaceReason': 'Recursive stack depth N plus in-place swapping.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Systematic swap-and-backtrack order.',
      'inPlace': True,
      'inPlaceReason': 'Swaps elements inside nums array directly.',
      'adaptive': False,
      'adaptiveReason': 'Exhaustive permutation.'
    },
    'useCases': ['Traveling Salesperson Problem brute-force, cryptographic key analysis, word anagram generators.']
  },

  # --- 10. DYNAMIC PROGRAMMING ---
  'dp-fibonacci': {
    'code': '''def fibonacci_dp(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]''',
    'lineCount': 8,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Base cases n = 0 or n = 1 return immediately.',
      'average': 'O(N)',
      'avgReason': 'Calculates each subproblem from 2 to N exactly once.',
      'worst': 'O(N)',
      'worstReason': 'Linear tabulation reduces 2^N naive recursive tree to N table lookups.',
      'space': 'O(N)',
      'spaceReason': 'DP table of size N + 1 (can be optimized to O(1) space with two variables).'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Deterministic recurrence relation.',
      'inPlace': False,
      'inPlaceReason': 'Allocates dp array.',
      'adaptive': True,
      'adaptiveReason': 'Reuses previous solutions instantly.'
    },
    'useCases': ['Pedagogical introduction to memoization vs tabulation, mathematical sequence modeling.']
  },

  'dp-knapsack': {
    'code': '''def knapsack_01(weights, values, capacity):
    n = len(values)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(1, capacity + 1):
            if weights[i - 1] <= w:
                dp[i][w] = max(
                    values[i - 1] + dp[i - 1][w - weights[i - 1]],
                    dp[i - 1][w]
                )
            else:
                dp[i][w] = dp[i - 1][w]

    return dp[n][capacity]''',
    'lineCount': 15,
    'complexity': {
      'best': 'O(N · W)',
      'bestReason': 'Fills table of dimensions (N + 1) x (W + 1).',
      'average': 'O(N · W)',
      'avgReason': 'Pseudo-polynomial time complexity based on item count N and integer capacity W.',
      'worst': 'O(N · W)',
      'worstReason': 'Evaluates every item and sub-capacity state.',
      'space': 'O(N · W)',
      'spaceReason': '2D DP table storing optimal values.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Optimal substructure and overlapping subproblems guarantee global optimum.',
      'inPlace': False,
      'inPlaceReason': 'Requires matrix buffer.',
      'adaptive': False,
      'adaptiveReason': 'Fills all matrix cells.'
    },
    'useCases': ['Resource allocation, portfolio asset selection, cargo loading, budget maximization.']
  },

  'longest-common-subsequence': {
    'code': '''def longest_common_subsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[m][n]''',
    'lineCount': 12,
    'complexity': {
      'best': 'O(M · N)',
      'bestReason': 'Matrix of size (M + 1) x (N + 1) computed in linear row order.',
      'average': 'O(M · N)',
      'avgReason': 'Compares characters across all pairs (i, j).',
      'worst': 'O(M · N)',
      'worstReason': 'Full matrix computation.',
      'space': 'O(M · N)',
      'spaceReason': '2D DP table.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Preserves relative character sequence.',
      'inPlace': False,
      'inPlaceReason': 'Matrix allocation.',
      'adaptive': False,
      'adaptiveReason': 'Systematic table fill.'
    },
    'useCases': ['Git diff change tracking, DNA sequence alignment in bioinformatics, plagiarism detection.']
  },

  'coin-change-dp': {
    'code': '''def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0

    for a in range(1, amount + 1):
        for c in coins:
            if a - c >= 0:
                dp[a] = min(dp[a], 1 + dp[a - c])

    return dp[amount] if dp[amount] != float('inf') else -1''',
    'lineCount': 10,
    'complexity': {
      'best': 'O(1)',
      'bestReason': 'Amount is 0 requires 0 coins.',
      'average': 'O(Amount · |Coins|)',
      'avgReason': 'For every sub-amount from 1 to Amount, tests every coin denomination.',
      'worst': 'O(Amount · |Coins|)',
      'worstReason': 'Evaluates all coin transitions per value.',
      'space': 'O(Amount)',
      'spaceReason': '1D DP array of size Amount + 1.'
    },
    'properties': {
      'stable': True,
      'stableReason': 'Finds mathematically minimum coin count.',
      'inPlace': False,
      'inPlaceReason': 'Allocates dp array of length Amount + 1.',
      'adaptive': True,
      'adaptiveReason': 'Reuses optimal coin counts of smaller sub-amounts.'
    },
    'useCases': ['Cashier currency change dispensing, vending machine coin return, integer partition theory.']
  }
}

import json

header = """// =========================================================================
// VisualDSA Immersive - pythonSnippets.js
// Complete Python Implementations, Line Counts & In-Depth Asymptotic Complexity Analysis
// Generated for all 44 Algorithms across all 10 DSA Categories
// =========================================================================

export const PYTHON_SNIPPETS = {
"""

footer = """};
"""

body_parts = []
for algo_id, data in SNIPPETS.items():
    code_esc = json.dumps(data['code'])
    best_reason = json.dumps(data['complexity']['bestReason'])
    avg_reason = json.dumps(data['complexity']['avgReason'])
    worst_reason = json.dumps(data['complexity']['worstReason'])
    space_reason = json.dumps(data['complexity']['spaceReason'])
    stable_reason = json.dumps(data['properties']['stableReason'])
    inplace_reason = json.dumps(data['properties']['inPlaceReason'])
    adaptive_reason = json.dumps(data['properties']['adaptiveReason'])
    use_cases = json.dumps(data.get('useCases', []))

    part = f"""  '{algo_id}': {{
    code: {code_esc},
    lineCount: {data['lineCount']},
    complexity: {{
      best: '{data['complexity']['best']}',
      bestReason: {best_reason},
      average: '{data['complexity']['average']}',
      avgReason: {avg_reason},
      worst: '{data['complexity']['worst']}',
      worstReason: {worst_reason},
      space: '{data['complexity']['space']}',
      spaceReason: {space_reason}
    }},
    properties: {{
      stable: {'true' if data['properties']['stable'] else 'false'},
      stableReason: {stable_reason},
      inPlace: {'true' if data['properties']['inPlace'] else 'false'},
      inPlaceReason: {inplace_reason},
      adaptive: {'true' if data['properties']['adaptive'] else 'false'},
      adaptiveReason: {adaptive_reason}
    }},
    useCases: {use_cases}
  }}"""
    body_parts.append(part)

full_content = header + ",\n\n".join(body_parts) + "\n" + footer

with open(r"D:\Nandini\Work Space\VisualDSA_Immersive\src\data\pythonSnippets.js", "w", encoding="utf-8") as f:
    f.write(full_content)

print(f"Successfully generated pythonSnippets.js with {len(SNIPPETS)} algorithms!")
