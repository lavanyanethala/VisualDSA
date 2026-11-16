// =========================================================================
// VisualDSA Immersive - AnimationEngine.js
// Reusable Step-Based Animation Engine
// Decoupled from UI Rendering, Supporting Scrubbing, Stepping, and Playback
// =========================================================================

export class AnimationEngine {
  constructor(steps = [], onStepChange = null, onStateChange = null) {
    this.steps = steps;
    this.currentIndex = 0;
    this.status = 'idle'; // 'idle' | 'playing' | 'paused' | 'completed'
    this.speed = 450; // Delay in milliseconds per step
    this.timer = null;
    this.onStepChange = onStepChange;
    this.onStateChange = onStateChange;
  }

  setSteps(newSteps) {
    this.pause();
    this.steps = newSteps;
    this.currentIndex = 0;
    this.status = 'idle';
    this.notifyStep();
    this.notifyState();
  }

  getCurrentStep() {
    if (!this.steps || this.steps.length === 0) return null;
    return this.steps[this.currentIndex] || this.steps[0];
  }

  getTotalSteps() {
    return this.steps ? this.steps.length : 0;
  }

  play() {
    if (this.status === 'playing') return;
    if (this.currentIndex >= this.steps.length - 1) {
      this.currentIndex = 0;
    }
    this.status = 'playing';
    this.notifyState();
    this.scheduleNext();
  }

  pause() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.status === 'playing') {
      this.status = 'paused';
      this.notifyState();
    }
  }

  togglePlay() {
    if (this.status === 'playing') {
      this.pause();
    } else {
      this.play();
    }
  }

  reset() {
    this.pause();
    this.currentIndex = 0;
    this.status = 'idle';
    this.notifyStep();
    this.notifyState();
  }

  stepForward() {
    this.pause();
    if (this.currentIndex < this.steps.length - 1) {
      this.currentIndex++;
      if (this.currentIndex === this.steps.length - 1) {
        this.status = 'completed';
      }
      this.notifyStep();
      this.notifyState();
      return true;
    }
    return false;
  }

  stepBackward() {
    this.pause();
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.status = 'paused';
      this.notifyStep();
      this.notifyState();
      return true;
    }
    return false;
  }

  seek(targetIndex) {
    this.pause();
    const clamped = Math.max(0, Math.min(targetIndex, this.steps.length - 1));
    this.currentIndex = clamped;
    this.status = clamped === this.steps.length - 1 ? 'completed' : 'paused';
    this.notifyStep();
    this.notifyState();
  }

  setSpeed(ms) {
    this.speed = Math.max(50, Math.min(2000, ms));
  }

  scheduleNext() {
    if (this.status !== 'playing') return;
    this.timer = setTimeout(() => {
      if (this.currentIndex < this.steps.length - 1) {
        this.currentIndex++;
        this.notifyStep();
        if (this.currentIndex === this.steps.length - 1) {
          this.status = 'completed';
          this.notifyState();
          return;
        }
        this.scheduleNext();
      } else {
        this.status = 'completed';
        this.notifyState();
      }
    }, this.speed);
  }

  notifyStep() {
    if (typeof this.onStepChange === 'function') {
      this.onStepChange(this.getCurrentStep(), this.currentIndex);
    }
  }

  notifyState() {
    if (typeof this.onStateChange === 'function') {
      this.onStateChange({
        status: this.status,
        currentIndex: this.currentIndex,
        totalSteps: this.getTotalSteps(),
        speed: this.speed
      });
    }
  }

  destroy() {
    this.pause();
    this.onStepChange = null;
    this.onStateChange = null;
  }
}
