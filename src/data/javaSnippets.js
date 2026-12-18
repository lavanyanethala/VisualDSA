// =========================================================================
// VisualDSA Immersive - javaSnippets.js
// Complete Java DSA Implementations & Line-Mapping for all 45 Algorithms
// =========================================================================

export const JAVA_SNIPPETS = {
  'bubble-sort': {
    code: `public static int[] bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}`,
    lineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 10, 9: 13, 10: 13, 11: 15 }
  },
  'selection-sort': {
    code: `public static int[] selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        int tmp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = tmp;
    }
    return arr;
}`,
    lineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 10, 9: 14 }
  },
  'insertion-sort': {
    code: `public static int[] insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}`,
    lineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 9, 9: 11 }
  },
  'merge-sort': {
    code: `public static void mergeSort(int[] arr, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(arr, l, mid);
    mergeSort(arr, mid + 1, r);
    merge(arr, l, mid, r);
}

static void merge(int[] arr, int l, int m, int r) {
    int[] left = Arrays.copyOfRange(arr, l, m + 1);
    int[] right = Arrays.copyOfRange(arr, m + 1, r + 1);
    int i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
    }
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
}`,
    lineMap: { 1: 1, 2: 2, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 9: 9, 12: 13, 14: 14, 17: 15 }
  },
  'quick-sort': {
    code: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}

static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
    }
    int tmp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = tmp;
    return i + 1;
}`,
    lineMap: { 1: 1, 4: 2, 5: 3, 6: 4, 7: 5, 8: 6, 10: 9, 11: 10, 14: 13, 16: 15, 17: 18 }
  },
  'heap-sort': {
    code: `public static int[] heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        int tmp = arr[0]; arr[0] = arr[i]; arr[i] = tmp;
        heapify(arr, i, 0);
    }
    return arr;
}

static void heapify(int[] arr, int n, int i) {
    int largest = i, left = 2 * i + 1, right = 2 * i + 2;
    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    if (largest != i) {
        int swap = arr[i]; arr[i] = arr[largest]; arr[largest] = swap;
        heapify(arr, n, largest);
    }
}`,
    lineMap: { 1: 1, 4: 3, 7: 5, 8: 6, 10: 9, 12: 12, 21: 17 }
  },
  'heap-sort-algo': {
    code: `public static int[] heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        int tmp = arr[0]; arr[0] = arr[i]; arr[i] = tmp;
        heapify(arr, i, 0);
    }
    return arr;
}

static void heapify(int[] arr, int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest != i) {
        int swap = arr[i]; arr[i] = arr[largest]; arr[largest] = swap;
        heapify(arr, n, largest);
    }
}`,
    lineMap: { 1: 1, 3: 3, 6: 6, 8: 9, 19: 17 }
  },
  'count-sort': {
    code: `public static int[] countingSort(int[] arr) {
    if (arr.length == 0) return arr;
    int max = Arrays.stream(arr).max().getAsInt();
    int min = Arrays.stream(arr).min().getAsInt();
    int k = max - min + 1;
    int[] count = new int[k];
    int[] output = new int[arr.length];
    for (int num : arr) count[num - min]++;
    for (int i = 1; i < k; i++) count[i] += count[i - 1];
    for (int i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    return output;
}`,
    lineMap: { 1: 1, 10: 8, 12: 9, 14: 11, 16: 14 }
  },
  'radix-sort': {
    code: `public static int[] radixSort(int[] arr) {
    if (arr.length == 0) return arr;
    int max = Arrays.stream(arr).max().getAsInt();
    for (int exp = 1; max / exp > 0; exp *= 10) {
        countingSortByDigit(arr, exp);
    }
    return arr;
}

static void countingSortByDigit(int[] arr, int exp) {
    int n = arr.length;
    int[] output = new int[n], count = new int[10];
    for (int num : arr) count[(num / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {
        int idx = (arr[i] / exp) % 10;
        output[count[idx] - 1] = arr[i];
        count[idx]--;
    }
    System.arraycopy(output, 0, arr, 0, n);
}`,
    lineMap: { 1: 1, 6: 4, 7: 5, 9: 7, 25: 20 }
  },
  'bucket-sort': {
    code: `public static int[] bucketSort(int[] arr) {
    if (arr.length == 0) return arr;
    int minV = Arrays.stream(arr).min().getAsInt();
    int maxV = Arrays.stream(arr).max().getAsInt();
    if (minV == maxV) return arr;
    int bucketCount = arr.length;
    List<List<Integer>> buckets = new ArrayList<>();
    for (int i = 0; i < bucketCount; i++) buckets.add(new ArrayList<>());
    for (int num : arr) {
        int idx = (int) ((double) (num - minV) / (maxV - minV + 1) * bucketCount);
        buckets.get(idx).add(num);
    }
    int k = 0;
    for (List<Integer> b : buckets) {
        Collections.sort(b);
        for (int val : b) arr[k++] = val;
    }
    return arr;
}`,
    lineMap: { 1: 1, 8: 7, 11: 11, 14: 15, 15: 18 }
  },
  'linear-search': {
    code: `public static int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return i; // Target found at index i
        }
    }
    return -1; // Target not found
}`,
    lineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 7 }
  },
  'binary-search': {
    code: `public static int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid; // Found target
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1; // Not found
}`,
    lineMap: { 1: 1, 4: 3, 5: 4, 6: 5, 7: 6, 9: 8, 11: 10, 12: 13 }
  },
  'jump-search': {
    code: `public static int jumpSearch(int[] arr, int target) {
    int n = arr.length;
    int step = (int) Math.sqrt(n);
    int prev = 0;
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        step += (int) Math.sqrt(n);
        if (prev >= n) return -1;
    }
    while (arr[prev] < target) {
        prev++;
        if (prev == Math.min(step, n)) return -1;
    }
    return (arr[prev] == target) ? prev : -1;
}`,
    lineMap: { 3: 1, 7: 5, 11: 8, 12: 10, 15: 12, 17: 14, 18: 14 }
  },
  'ternary-search': {
    code: `public static int ternarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid1 = low + (high - low) / 3;
        int mid2 = high - (high - low) / 3;
        if (arr[mid1] == target) return mid1;
        if (arr[mid2] == target) return mid2;
        if (target < arr[mid1]) {
            high = mid1 - 1;
        } else if (target > arr[mid2]) {
            low = mid2 + 1;
        } else {
            low = mid1 + 1;
            high = mid2 - 1;
        }
    }
    return -1;
}`,
    lineMap: { 1: 1, 5: 4, 8: 6, 10: 7, 12: 9, 14: 11, 16: 13, 18: 17 }
  },
  'singly-linked-list': {
    code: `class Node {
    int val;
    Node next;
    Node(int val) { this.val = val; }
}

class SinglyLinkedList {
    Node head;
    void append(int val) {
        Node newNode = new Node(val);
        if (head == null) { head = newNode; return; }
        Node curr = head;
        while (curr.next != null) {
            curr = curr.next;
        }
        curr.next = newNode;
    }
    boolean search(int target) {
        Node curr = head;
        while (curr != null) {
            if (curr.val == target) return true;
            curr = curr.next;
        }
        return false;
    }
}`,
    lineMap: { 6: 7, 17: 14, 22: 20 }
  },
  'doubly-linked-list': {
    code: `class DNode {
    int val;
    DNode prev, next;
    DNode(int val) { this.val = val; }
}

class DoublyLinkedList {
    DNode head, tail;
    void append(int val) {
        DNode newNode = new DNode(val);
        if (head == null) {
            head = tail = newNode;
            return;
        }
        newNode.prev = tail;
        tail.next = newNode;
        tail = newNode;
    }
}`,
    lineMap: { 7: 7, 15: 12, 18: 16 }
  },
  'circular-linked-list': {
    code: `class CNode {
    int val;
    CNode next;
    CNode(int val) { this.val = val; }
}

class CircularLinkedList {
    CNode head;
    void append(int val) {
        CNode newNode = new CNode(val);
        if (head == null) {
            head = newNode;
            newNode.next = head;
            return;
        }
        CNode curr = head;
        while (curr.next != head) curr = curr.next;
        curr.next = newNode;
        newNode.next = head;
    }
}`,
    lineMap: { 6: 7, 17: 17, 20: 19 }
  },
  'reverse-linked-list': {
    code: `public static ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while (curr != null) {
        ListNode nextTemp = curr.next; // Save next
        curr.next = prev;              // Reverse pointer
        prev = curr;                   // Move prev forward
        curr = nextTemp;               // Move curr forward
    }
    return prev; // New head of reversed list
}`,
    lineMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10 }
  },
  'stack-operations': {
    code: `class Stack<T> {
    private List<T> items = new ArrayList<>();

    public void push(T item) {
        items.add(item);
    }
    public T pop() {
        if (!isEmpty()) {
            return items.remove(items.size() - 1);
        }
        throw new EmptyStackException();
    }
    public T peek() {
        return isEmpty() ? null : items.get(items.size() - 1);
    }
    public boolean isEmpty() {
        return items.isEmpty();
    }
}`,
    lineMap: { 1: 1, 6: 5, 10: 9, 15: 14 }
  },
  'valid-parentheses': {
    code: `public static boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    Map<Character, Character> map = Map.of(')', '(', '}', '{', ']', '[');
    for (char ch : s.toCharArray()) {
        if (map.containsKey(ch)) {
            char top = stack.isEmpty() ? '#' : stack.pop();
            if (map.get(ch) != top) return false;
        } else {
            stack.push(ch);
        }
    }
    return stack.isEmpty();
}`,
    lineMap: { 1: 1, 6: 6, 10: 9, 11: 12 }
  },
  'queue-operations': {
    code: `class Queue<T> {
    private Deque<T> items = new ArrayDeque<>();

    public void enqueue(T item) {
        items.addLast(item);
    }
    public T dequeue() {
        if (!isEmpty()) {
            return items.removeFirst();
        }
        throw new NoSuchElementException();
    }
    public T peek() {
        return items.peekFirst();
    }
    public boolean isEmpty() {
        return items.isEmpty();
    }
}`,
    lineMap: { 3: 1, 8: 5, 12: 9, 17: 14 }
  },
  'circular-queue': {
    code: `class CircularQueue {
    int[] queue;
    int head = 0, tail = 0, size = 0, capacity;
    CircularQueue(int k) {
        capacity = k;
        queue = new int[k];
    }
    boolean enqueue(int value) {
        if (size == capacity) return false;
        queue[tail] = value;
        tail = (tail + 1) % capacity;
        size++;
        return true;
    }
    boolean dequeue() {
        if (size == 0) return false;
        head = (head + 1) % capacity;
        size--;
        return true;
    }
}`,
    lineMap: { 1: 1, 13: 11, 21: 17 }
  },
  'bst-search': {
    code: `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public static TreeNode searchBST(TreeNode root, int target) {
    TreeNode curr = root;
    while (curr != null) {
        if (curr.val == target) {
            return curr; // Found node
        } else if (target < curr.val) {
            curr = curr.left;
        } else {
            curr = curr.right;
        }
    }
    return null;
}`,
    lineMap: { 7: 7, 11: 11, 13: 13, 15: 15, 16: 18 }
  },
  'bst-insert': {
    code: `public static TreeNode insertBST(TreeNode root, int val) {
    if (root == null) {
        return new TreeNode(val);
    }
    if (val < root.val) {
        root.left = insertBST(root.left, val);
    } else if (val > root.val) {
        root.right = insertBST(root.right, val);
    }
    return root;
}`,
    lineMap: { 1: 1, 3: 3, 5: 6, 7: 8, 8: 10 }
  },
  'tree-inorder': {
    code: `public static List<Integer> inorderTraversal(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    traverse(root, result);
    return result;
}
static void traverse(TreeNode node, List<Integer> res) {
    if (node == null) return;
    traverse(node.left, res);
    res.add(node.val);
    traverse(node.right, res);
}`,
    lineMap: { 1: 1, 6: 8, 7: 9, 8: 10, 10: 4 }
  },
  'tree-preorder': {
    code: `public static List<Integer> preorderTraversal(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    traverse(root, result);
    return result;
}
static void traverse(TreeNode node, List<Integer> res) {
    if (node == null) return;
    res.add(node.val);
    traverse(node.left, res);
    traverse(node.right, res);
}`,
    lineMap: { 1: 1, 6: 8, 7: 9, 8: 10, 10: 4 }
  },
  'tree-postorder': {
    code: `public static List<Integer> postorderTraversal(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    traverse(root, result);
    return result;
}
static void traverse(TreeNode node, List<Integer> res) {
    if (node == null) return;
    traverse(node.left, res);
    traverse(node.right, res);
    res.add(node.val);
}`,
    lineMap: { 1: 1, 6: 8, 7: 9, 8: 10, 10: 4 }
  },
  'invert-binary-tree': {
    code: `public static TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode temp = root.left;
    root.left = root.right;
    root.right = temp;
    invertTree(root.left);
    invertTree(root.right);
    return root;
}`,
    lineMap: { 1: 1, 5: 4, 6: 6, 7: 7, 8: 8 }
  },
  'max-heap-ops': {
    code: `class MaxHeap {
    PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());

    public void push(int val) {
        pq.offer(val); // Sift-up internally
    }
    public Integer popMax() {
        return pq.poll(); // Sift-down internally
    }
    public Integer peekMax() {
        return pq.peek();
    }
}`,
    lineMap: { 1: 1, 6: 5, 17: 8, 22: 5 }
  },
  'min-heap-ops': {
    code: `class MinHeap {
    PriorityQueue<Integer> pq = new PriorityQueue<>();

    public void push(int val) {
        pq.offer(val);
    }
    public Integer popMin() {
        return pq.poll();
    }
    public Integer peekMin() {
        return pq.peek();
    }
}`,
    lineMap: { 3: 1, 8: 5, 12: 8, 16: 11 }
  },
  'graph-bfs': {
    code: `public static List<Integer> bfs(Map<Integer, List<Integer>> graph, int start) {
    Set<Integer> visited = new HashSet<>();
    Queue<Integer> queue = new ArrayDeque<>();
    List<Integer> order = new ArrayList<>();
    visited.add(start);
    queue.offer(start);
    while (!queue.isEmpty()) {
        int vertex = queue.poll();
        order.add(vertex);
        for (int neighbor : graph.get(vertex)) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.offer(neighbor);
            }
        }
    }
    return order;
}`,
    lineMap: { 3: 1, 5: 3, 8: 7, 9: 8, 10: 9, 12: 11, 14: 13, 16: 17 }
  },
  'graph-dfs': {
    code: `public static List<Integer> dfs(Map<Integer, List<Integer>> graph, int start) {
    Set<Integer> visited = new HashSet<>();
    List<Integer> order = new ArrayList<>();
    dfsHelper(graph, start, visited, order);
    return order;
}
static void dfsHelper(Map<Integer, List<Integer>> g, int v, Set<Integer> vis, List<Integer> ord) {
    vis.add(v);
    ord.add(v);
    for (int neighbor : g.get(v)) {
        if (!vis.contains(neighbor)) {
            dfsHelper(g, neighbor, vis, ord);
        }
    }
}`,
    lineMap: { 1: 1, 3: 3, 7: 9, 9: 11, 10: 12, 12: 4, 13: 5 }
  },
  'dijkstra': {
    code: `public static int[] dijkstra(List<List<int[]>> graph, int start, int n) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[start] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    pq.offer(new int[]{0, start});
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int d = curr[0], u = curr[1];
        if (d > dist[u]) continue;
        for (int[] edge : graph.get(u)) {
            int v = edge[0], w = edge[1];
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.offer(new int[]{dist[v], v});
            }
        }
    }
    return dist;
}`,
    lineMap: { 3: 1, 6: 5, 9: 8, 14: 13, 16: 15, 18: 19 }
  },
  'topological-sort': {
    code: `public static List<Integer> topologicalSort(int numCourses, int[][] prereq) {
    List<List<Integer>> adj = new ArrayList<>();
    int[] inDegree = new int[numCourses];
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    for (int[] p : prereq) { adj.get(p[1]).add(p[0]); inDegree[p[0]]++; }
    Queue<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.offer(i);
    List<Integer> order = new ArrayList<>();
    while (!q.isEmpty()) {
        int node = q.poll();
        order.add(node);
        for (int next : adj.get(node)) {
            if (--inDegree[next] == 0) q.offer(next);
        }
    }
    return order.size() == numCourses ? order : List.of();
}`,
    lineMap: { 3: 1, 10: 6, 15: 11, 17: 13, 19: 13, 21: 16 }
  },
  'hash-table': {
    code: `class HashTableChaining {
    private List<int[]>[] buckets;
    private int capacity = 8;
    public HashTableChaining() {
        buckets = new List[capacity];
        for (int i = 0; i < capacity; i++) buckets[i] = new LinkedList<>();
    }
    private int hash(int key) { return Math.abs(key) % capacity; }
    public void put(int key, int val) {
        List<int[]> bucket = buckets[hash(key)];
        for (int[] pair : bucket) {
            if (pair[0] == key) { pair[1] = val; return; }
        }
        bucket.add(new int[]{key, val});
    }
}`,
    lineMap: { 1: 1, 15: 14 }
  },
  'open-addressing': {
    code: `class HashTableOpenAddressing {
    private Integer[] keys;
    private int capacity;
    public HashTableOpenAddressing(int cap) {
        this.capacity = cap;
        this.keys = new Integer[cap];
    }
    public void put(int key) {
        int idx = Math.abs(key) % capacity;
        int start = idx;
        while (keys[idx] != null && keys[idx] != key) {
            idx = (idx + 1) % capacity;
            if (idx == start) throw new IllegalStateException("Full");
        }
        keys[idx] = key;
    }
}`,
    lineMap: { 1: 1, 14: 12, 17: 15 }
  },
  'two-sum-hash': {
    code: `public static int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (seen.containsKey(complement)) {
            return new int[]{seen.get(complement), i};
        }
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
    lineMap: { 1: 1, 6: 6, 7: 8, 8: 10 }
  },
  'n-queens': {
    code: `public static List<List<String>> solveNQueens(int n) {
    List<List<String>> solutions = new ArrayList<>();
    char[][] board = new char[n][n];
    for (char[] row : board) Arrays.fill(row, '.');
    backtrack(0, n, board, new HashSet<>(), new HashSet<>(), new HashSet<>(), solutions);
    return solutions;
}
static void backtrack(int r, int n, char[][] b, Set<Integer> cols, Set<Integer> d1, Set<Integer> d2, List<List<String>> res) {
    if (r == n) { /* record solution */ return; }
    for (int c = 0; c < n; c++) {
        if (cols.contains(c) || d1.contains(r - c) || d2.contains(r + c)) continue;
        cols.add(c); d1.add(r - c); d2.add(r + c); b[r][c] = 'Q';
        backtrack(r + 1, n, b, cols, d1, d2, res);
        cols.remove(c); d1.remove(r - c); d2.remove(r + c); b[r][c] = '.';
    }
}`,
    lineMap: { 1: 1, 8: 9, 16: 12, 26: 6 }
  },
  'sudoku-solver': {
    code: `public static boolean solveSudoku(char[][] board) {
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == '.') {
                for (char num = '1'; num <= '9'; num++) {
                    if (isValid(board, r, c, num)) {
                        board[r][c] = num;
                        if (solveSudoku(board)) return true;
                        board[r][c] = '.';
                    }
                }
                return false;
            }
        }
    }
    return true;
}`,
    lineMap: { 1: 1, 16: 7, 24: 16 }
  },
  'subset-generation': {
    code: `public static List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    backtrack(0, nums, new ArrayList<>(), result);
    return result;
}
static void backtrack(int i, int[] nums, List<Integer> sub, List<List<Integer>> res) {
    if (i == nums.length) {
        res.add(new ArrayList<>(sub));
        return;
    }
    sub.add(nums[i]);
    backtrack(i + 1, nums, sub, res);
    sub.remove(sub.size() - 1);
    backtrack(i + 1, nums, sub, res);
}`,
    lineMap: { 1: 1, 7: 8, 10: 11, 13: 13, 17: 4 }
  },
  'permutations': {
    code: `public static List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    backtrack(0, nums, result);
    return result;
}
static void backtrack(int start, int[] nums, List<List<Integer>> res) {
    if (start == nums.length) {
        res.add(Arrays.stream(nums).boxed().toList());
        return;
    }
    for (int i = start; i < nums.length; i++) {
        int tmp = nums[start]; nums[start] = nums[i]; nums[i] = tmp;
        backtrack(start + 1, nums, res);
        tmp = nums[start]; nums[start] = nums[i]; nums[i] = tmp;
    }
}`,
    lineMap: { 1: 1, 5: 8, 8: 12, 12: 4 }
  },
  'dp-fibonacci': {
    code: `public static int fibonacciDP(int n) {
    if (n <= 1) return n;
    int[] dp = new int[n + 1];
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}`,
    lineMap: { 1: 1, 5: 4, 7: 6, 8: 8 }
  },
  'dp-knapsack': {
    code: `public static int knapsack01(int[] weights, int[] values, int capacity) {
    int n = values.length;
    int[][] dp = new int[n + 1][capacity + 1];
    for (int i = 1; i <= n; i++) {
        for (int w = 1; w <= capacity; w++) {
            if (weights[i - 1] <= w) {
                dp[i][w] = Math.max(
                    values[i - 1] + dp[i - 1][w - weights[i - 1]],
                    dp[i - 1][w]
                );
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }
    return dp[n][capacity];
}`,
    lineMap: { 1: 1, 8: 7, 15: 16 }
  },
  'longest-common-subsequence': {
    code: `public static int longestCommonSubsequence(String t1, String t2) {
    int m = t1.length(), n = t2.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (t1.charAt(i - 1) == t2.charAt(j - 1)) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    return dp[m][n];
}`,
    lineMap: { 1: 1, 8: 7, 10: 9, 12: 13 }
  },
  'coin-change-dp': {
    code: `public static int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (a - c >= 0) {
                dp[a] = Math.min(dp[a], 1 + dp[a - c]);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
    lineMap: { 3: 4, 8: 8, 10: 12 }
  }
};
