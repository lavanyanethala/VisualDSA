// =========================================================================
// VisualDSA Immersive - stepGeneratorInterface.js
// Standard Step Contract for True Step-Based Animation Engine
// =========================================================================

/**
 * @typedef {Object} StepHighlights
 * @property {number[]} [comparing] - Indices being actively compared (amber/gold)
 * @property {number[]} [swapping]  - Indices being swapped/written (crimson/rose)
 * @property {number[]} [sorted]    - Indices permanently in final sorted position (emerald)
 * @property {number[]} [active]    - Working pivot or current window elements (cyan/sky)
 * @property {number[]} [auxiliary] - Indices in auxiliary buffer/counts (purple)
 * @property {number[]} [dimmed]    - Inactive or excluded elements (slate)
 */

/**
 * @typedef {Object} VisualStep
 * @property {number} stepIndex - Sequential 0-based index of this step
 * @property {number} totalSteps - Total steps in this simulation run
 * @property {Array} state - Immutable snapshot of data structure state
 * @property {number} activeLine - 1-based line number of synchronized Python code
 * @property {string} description - Primary headline explanation
 * @property {string} [subDescription] - Detailed secondary pedagogical reasoning
 * @property {Record<string, number|string|null>} [pointers] - Dynamic pointer badges (i, j, pivot, low, high, min)
 * @property {StepHighlights} highlights - Color-coded visual states
 * @property {Object} [metrics] - Real-time metrics (comparisons, swaps, operations, sortedPercent)
 * @property {Object} [custom] - Algorithm-specific state data (auxiliary buffers, recursion depth, etc.)
 */

export const STEP_SCHEMA_VERSION = '2.0.0';
