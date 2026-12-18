# VisualDSA

**VisualDSA** is an interactive web application for learning Python & Java Data Structures and Algorithms (DSA) through live visual execution. Instead of reading static code or textbook diagrams, learners can watch arrays, linked lists, trees, heaps, graphs, hash tables, and dynamic programming tables update step by step in sync with Python and Java code.

---

## How to Use

1. **Explore the Home Page**:
   - Click **Browse Topics** (or **Get started**) to open the topic selector, or click any phase on the **7-Phase ROADMAP** (Arrays & Lists → Linked Lists → Stacks & Queues → Trees & BST → Graphs → Greedy Algorithms → Dynamic Programming) to jump directly to a category.
2. **Choose a Topic & Subtopic**:
   - Select one topic from **DSA Topics** (e.g., *Sorting Algorithms*, *Searching Algorithms*, *Trees*, *Graphs*, *Dynamic Programming*) and click **Open Topic →**.
   - Filter or pick a specific algorithm from the subtopics list and click **Visualize →**.
3. **Control & Inspect Execution in the Workspace**:
   - **Playback Controls**: Use **Play / Pause**, **Prev**, **Next**, **Reset**, and the **Speed** slider (`0.1x`–`2.0x`) to step through execution at your own pace.
   - **Custom Input & Randomize**: Click **Input Data** to enter your own array or search target (or choose presets like *Sorted*, *Reverse*, *Duplicates*), or click **New Array** for a random dataset.
   - **Step Trace & Variables**: Watch live variable values (`VARS:`) and step descriptions update at every step.
   - **Synchronized Python & Java Code**: Switch between **Python** and **Java**, follow the highlighted active line (`Line X`) as the visualization runs, and view your active input (`arr`, `target`) live at the bottom of the code panel.
   - **Practice Mode (Write Your Own Code)**: Click **Practice** in the Code panel to write and test your own Python or Java approach with **Check Code** (instant local structure check or optional Gemini AI review via **AI Key**).
   - **Subtopic LeetCode Problems**: Click **LeetCode** in the workspace header to view curated Easy, Medium, and Hard LeetCode problems tailored to the active subtopic.
   - **Time & Space Complexity + Study Notes**: Review Best/Average/Worst time, auxiliary space, stability/in-place properties, and key takeaways directly in the workspace.

---

## Advantages & Benefits

- **Visual Intuition**: See every pointer movement, swap, recursion frame, and graph traversal live instead of guessing from static code.
- **Line-by-Line Code Synchronization**: Connects what happens visually on screen directly to the exact Python or Java line being executed.
- **Practice & LeetCode Integration**: Write your own solution approaches in **Practice** mode and jump directly to curated **LeetCode** problems for every subtopic.
- **Consistent Clean Workspace**: Unified white-themed visualizers, step trace, controls, and code editor across all 10 DSA categories.
- **Complexity & Memory Clarity**: Helps learners compare `O(N)`, `O(N log N)`, and `O(N^2)` algorithms and understand space trade-offs (`IN-PLACE` vs `OUT-OF-PLACE`).
- **Interview & CS Readiness**: Covers 45 core algorithms across 10 fundamental DSA categories commonly tested in technical interviews.
- **Zero-Setup & Instant**: Runs directly in any modern browser with no build step or backend required.

---

## Technologies Used

- **React 18** (UI components and state management)
- **Babel Standalone** (in-browser JSX compilation)
- **JavaScript (ES6+)** (custom deterministic step-generation engines for 45+ algorithms)
- **HTML5 & CSS3** (custom animations, responsive 3-pane workspace, SVG visualizations)
- **Tailwind CSS** (utility styling)
- **Font Awesome 6** (UI icons)
- **AOS (Animate On Scroll)** (smooth section reveal transitions)
- **Google Fonts** (`DM Sans`, `JetBrains Mono`, `Poiret One`, `Instrument Serif`, `Fira Sans`, `Meddon`)
- **Backend / Architecture**: **100% Client-Side (No Backend Server Required)** — all 45+ algorithm step engines (`generateStepsForAlgorithm`), `PlaybackEngine`, and Web Audio `SoundEngine` execute directly in the browser for instant zero-latency playback, with Python (`build_immersive.py`, `verify_immersive.py`) used for static bundling and verification.

---

## Covered Topics (45 Algorithms)

- **Sorting**: Bubble, Selection, Insertion, Merge, Quick, Heap, Counting, Radix, Bucket
- **Searching**: Linear, Binary, Jump, Ternary
- **Linked Lists**: Singly, Doubly, Circular, Reverse
- **Stacks & Queues**: Stack, Valid Parentheses, Queue, Circular Queue
- **Trees & Heaps**: BST Search, BST Insert, Inorder, Preorder, Postorder, Invert Tree, Max Heap, Min Heap
- **Graphs**: BFS, DFS, Topological Sort, Dijkstra
- **Hashing**: Hash Table, Open Addressing, Two Sum
- **Recursion & Backtracking**: N-Queens, Sudoku Solver, Subsets, Permutations
- **Dynamic Programming**: Fibonacci, 0/1 Knapsack, Longest Common Subsequence, Coin Change

---

## Credits

© 2026 — Developed by **Nandini & Lavanya**
