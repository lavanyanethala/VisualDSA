// =========================================================================
// VisualDSA Immersive - AlgorithmPage.jsx
// Dedicated Individual Algorithm Experience (Sections A through G)
// Flow:
// 1. Center Animated Intro Sequence ("What is it?", "How does it work?", "Where to use?")
// 2. Transition by moving lines to LEFT TOP (compact docked summary)
// 3. Side-by-Side Zero-Scroll Studio:
//    Left: Visualizer + Real-time Execution Console + Controls + Complexity Bar at bottom
//    Right: Python Code Editor with active line execution
// =========================================================================
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { DSA_CATEGORIES } from '../../data/categories.js';
import { ALGORITHM_CATALOG } from '../../data/algorithms.js';
import { PYTHON_SNIPPETS } from '../../data/pythonSnippets.js';
import { generateStepsForAlgorithm } from '../../algorithms/universalStepGenerator.js';
import { AnimationEngine } from '../../engine/AnimationEngine.js';
import { SoundEngine } from '../../engine/SoundEngine.js';

import { AlgorithmIntroStory } from './AlgorithmIntroStory.jsx';
import { SectionVisualizer } from './SectionVisualizer.jsx';
import { SectionConsole } from './SectionConsole.jsx';
import { SectionControls } from './SectionControls.jsx';
import { SectionComplexityBar } from './SectionComplexityBar.jsx';
import { SectionCode } from './SectionCode.jsx';
import { SectionInputModal } from './SectionInputModal.jsx';

const DEFAULT_ARRAY = [45, 12, 85, 32, 89, 39, 69, 22];

export function AlgorithmPage({
  categoryId = 'sorting',
  algorithmId = 'bubble-sort',
  onBackToCollection,
  onSelectAlgorithm
}) {
  const [dataArray, setDataArray] = useState(DEFAULT_ARRAY);
  const [customTarget, setCustomTarget] = useState(null);
  const [showInputModal, setShowInputModal] = useState(false);
  const [splitRatio, setSplitRatio] = useState(58);
  const [isDragging, setIsDragging] = useState(false);

  const [currentStep, setCurrentStep] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(450);

  // Flow State: Animated Center Intro vs Studio Mode
  const [showIntro, setShowIntro] = useState(true);
  const [activeIntroTab, setActiveIntroTab] = useState(null); // 'what' | 'how' | 'where' | null

  const engineRef = useRef(null);
  const studioContainerRef = useRef(null);

  // Dynamically resolve category
  const category = DSA_CATEGORIES.find(c => c.id === categoryId)
    || DSA_CATEGORIES.find(c => (ALGORITHM_CATALOG[c.id] || []).some(a => a.id === algorithmId))
    || DSA_CATEGORIES[0];

  // Dynamically resolve algorithm
  const categoryAlgos = ALGORITHM_CATALOG[category.id] || [];
  const algorithm = categoryAlgos.find(a => a.id === algorithmId)
    || Object.values(ALGORITHM_CATALOG).flat().find(a => a.id === algorithmId)
    || categoryAlgos[0]
    || ALGORITHM_CATALOG['sorting'][0];

  // Dynamically resolve Python snippet
  const pythonSnippet = PYTHON_SNIPPETS[algorithm.id]
    || PYTHON_SNIPPETS[algorithmId]
    || PYTHON_SNIPPETS['bubble-sort'];

  // Whenever algorithm changes, show the animated intro briefing and reset custom target
  useEffect(() => {
    setShowIntro(true);
    setActiveIntroTab(null);
    setCustomTarget(null);
  }, [algorithm.id]);

  // Dynamically generate steps based on active algorithm & custom target
  const steps = useMemo(() => {
    return generateStepsForAlgorithm(algorithm.id, dataArray, customTarget);
  }, [algorithm.id, dataArray, customTarget]);

  // Initialize and update AnimationEngine
  useEffect(() => {
    const engine = new AnimationEngine(
      steps,
      (newStep, newIndex) => {
        setCurrentStep(newStep);
        setStepIndex(newIndex);

        // Sound Feedback
        if (!newStep) return;
        if (newIndex === steps.length - 1) {
          SoundEngine.instance.playSuccessChime();
        } else if (newStep.highlights?.swapping?.length > 0) {
          const idx = newStep.highlights.swapping[0];
          SoundEngine.instance.playSwapTone(newStep.state[idx] || 50, 100);
        } else if (newStep.highlights?.comparing?.length > 0) {
          const idx = newStep.highlights.comparing[0];
          SoundEngine.instance.playComparisonTone(newStep.state[idx] || 50, 100);
        }
      },
      (state) => {
        setIsPlaying(state.status === 'playing');
        setSpeed(state.speed);
      }
    );

    engineRef.current = engine;
    setCurrentStep(steps[0]);
    setStepIndex(0);

    return () => {
      engine.destroy();
    };
  }, [steps]);

  // Drag splitter between visualizer and code
  const handleMouseDownSplitter = (e) => {
    e.preventDefault();
    setIsDragging(true);
    SoundEngine.instance.playClick();

    const onMouseMove = (moveEvent) => {
      if (!studioContainerRef.current) return;
      const rect = studioContainerRef.current.getBoundingClientRect();
      const newRatio = ((moveEvent.clientX - rect.left) / rect.width) * 100;
      setSplitRatio(Math.max(28, Math.min(74, newRatio)));
    };

    const onMouseUp = () => {
      setIsDragging(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (!engineRef.current) return;

      if (e.code === 'Space') {
        e.preventDefault();
        SoundEngine.instance.playClick();
        engineRef.current.togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        SoundEngine.instance.playClick();
        engineRef.current.stepForward();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        SoundEngine.instance.playClick();
        engineRef.current.stepBackward();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        SoundEngine.instance.playClick();
        engineRef.current.reset();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const whatText = algorithm.summary
    || 'A foundational computational technique engineered to process, order, or traverse data structures with provable asymptotic efficiency.';

  const howText = pythonSnippet?.properties?.adaptiveReason
    ? `Operates deterministically through systematic operations: ${pythonSnippet.properties.adaptiveReason}. It inspects states, updates memory conduits, and enforces data structure invariants with mathematical rigor.`
    : `Executes through structured iterative passes. It systematically inspects memory elements, evaluates ordering predicates, and mutates pointers or node positions until the target state is reached.`;

  const whereText = (pythonSnippet?.useCases || []).join(' • ')
    || 'Core foundational algorithm for technical systems, operating systems, and memory optimizations.';

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        padding: '76px 18px 8px 18px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 10,
        userSelect: isDragging ? 'none' : 'auto'
      }}
    >
      {/* 1. CENTER ANIMATED INTRO STORY (IF ACTIVE) */}
      {showIntro && (
        <AlgorithmIntroStory
          algorithm={algorithm}
          category={category}
          pythonSnippet={pythonSnippet}
          onProceed={() => setShowIntro(false)}
        />
      )}

      {/* 2. DOCKED TOP BAR: LEFT TOP CONTAINS THE MOVED INTRO LINES + BACK BUTTON */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '6px',
        flexShrink: 0
      }}>
        {/* LEFT TOP DOCKED BRIEFING (MOVED FROM CENTER TO LEFT TOP AS REQUESTED) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              onBackToCollection();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '7px',
              padding: '4px 10px',
              color: '#cbd5e1',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: "'Plus Jakarta Sans', sans-serif"
            }}
          >
            <span>← {category.title}</span>
          </button>

          {/* Algorithm Name Stamp */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: `1px solid ${category.accentColor}44`,
            borderRadius: '7px',
            padding: '3px 9px'
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: category.accentColor }} />
            <strong style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '11.5px',
              color: '#ffffff'
            }}>
              {algorithm.name}
            </strong>
          </div>

          {/* DOCKED INTRO PILLS (WHAT / HOW / WHERE / REPLAY) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <button
              onClick={() => {
                SoundEngine.instance.playClick();
                setActiveIntroTab(activeIntroTab === 'what' ? null : 'what');
              }}
              style={{
                background: activeIntroTab === 'what' ? category.accentColor : 'rgba(255, 255, 255, 0.04)',
                border: `1px solid ${activeIntroTab === 'what' ? category.accentColor : 'rgba(255, 255, 255, 0.1)'}`,
                color: activeIntroTab === 'what' ? '#030712' : '#cbd5e1',
                padding: '3px 8px',
                borderRadius: '6px',
                fontSize: '10px',
                fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
                cursor: 'pointer'
              }}
            >
              ℹ What
            </button>

            <button
              onClick={() => {
                SoundEngine.instance.playClick();
                setActiveIntroTab(activeIntroTab === 'how' ? null : 'how');
              }}
              style={{
                background: activeIntroTab === 'how' ? category.accentColor : 'rgba(255, 255, 255, 0.04)',
                border: `1px solid ${activeIntroTab === 'how' ? category.accentColor : 'rgba(255, 255, 255, 0.1)'}`,
                color: activeIntroTab === 'how' ? '#030712' : '#cbd5e1',
                padding: '3px 8px',
                borderRadius: '6px',
                fontSize: '10px',
                fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
                cursor: 'pointer'
              }}
            >
              ⚙ How
            </button>

            <button
              onClick={() => {
                SoundEngine.instance.playClick();
                setActiveIntroTab(activeIntroTab === 'where' ? null : 'where');
              }}
              style={{
                background: activeIntroTab === 'where' ? category.accentColor : 'rgba(255, 255, 255, 0.04)',
                border: `1px solid ${activeIntroTab === 'where' ? category.accentColor : 'rgba(255, 255, 255, 0.1)'}`,
                color: activeIntroTab === 'where' ? '#030712' : '#cbd5e1',
                padding: '3px 8px',
                borderRadius: '6px',
                fontSize: '10px',
                fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
                cursor: 'pointer'
              }}
            >
              🚀 Where
            </button>

            <button
              onClick={() => {
                SoundEngine.instance.playClick();
                setShowIntro(true);
              }}
              title="Replay Center Animated Intro Story"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#94a3b8',
                padding: '3px 8px',
                borderRadius: '6px',
                fontSize: '10px',
                fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
                cursor: 'pointer'
              }}
            >
              ↺ Story
            </button>

            {/* Custom Input & Target Modal Trigger Button */}
            <button
              onClick={() => {
                SoundEngine.instance.playClick();
                setShowInputModal(true);
              }}
              title="Customize input array or search/insert targets"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: `1px solid ${category.accentColor}77`,
                color: category.accentColor,
                padding: '3px 9px',
                borderRadius: '6px',
                fontSize: '10px',
                fontWeight: 800,
                fontFamily: "'JetBrains Mono', monospace",
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>⚙</span>
              <span>Input Data {category.id === 'searching' && customTarget !== null ? `(${customTarget})` : ''}</span>
            </button>
          </div>
        </div>

        {/* RIGHT TOP SESSION ALGORITHMS SWITCHER STRIP */}
        <div
          className="custom-scrollbar"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            overflowX: 'auto',
            maxWidth: '46vw'
          }}
        >
          {categoryAlgos.map((a) => {
            const isActive = a.id === algorithm.id;
            return (
              <button
                key={a.id}
                onClick={() => {
                  SoundEngine.instance.playClick();
                  if (onSelectAlgorithm) onSelectAlgorithm(a.id);
                }}
                style={{
                  background: isActive ? category.accentColor : 'rgba(255, 255, 255, 0.04)',
                  border: isActive ? `1px solid ${category.accentColor}` : '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '999px',
                  padding: '3px 9px',
                  color: isActive ? '#030712' : '#cbd5e1',
                  fontSize: '9.5px',
                  fontWeight: isActive ? 800 : 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}
              >
                {a.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* DOCKED BRIEFING POPOVER (IF ANY PILL CLICKED) */}
      {activeIntroTab && (
        <div style={{
          background: 'rgba(15, 23, 42, 0.98)',
          border: `1.5px solid ${category.accentColor}`,
          borderRadius: '8px',
          padding: '8px 14px',
          marginBottom: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          animation: 'fadeIn 0.2s ease',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', fontSize: '12px', color: '#e2e8f0', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <strong style={{ color: category.accentColor, fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase' }}>
              {activeIntroTab === 'what' ? '01 // What is it?' : activeIntroTab === 'how' ? '02 // How does it work?' : '03 // Where to use?'}
            </strong>
            <span>
              {activeIntroTab === 'what' ? whatText : activeIntroTab === 'how' ? howText : whereText}
            </span>
          </div>
          <button
            onClick={() => setActiveIntroTab(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              fontSize: '13px'
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* 3. SIDE-BY-SIDE ZERO-SCROLL STUDIO (DRAGGABLE SPLIT) */}
      <div
        ref={studioContainerRef}
        style={{
          display: 'flex',
          flex: 1,
          minHeight: 0,
          overflow: 'hidden',
          gap: '0',
          position: 'relative'
        }}
      >
        {/* LEFT COLUMN: VISUALIZER + EXECUTION CONSOLE + CONTROLS + BOTTOM COMPLEXITY */}
        <div style={{
          width: `${splitRatio}%`,
          minWidth: '320px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          height: '100%',
          minHeight: 0,
          overflow: 'hidden',
          paddingRight: '6px',
          boxSizing: 'border-box'
        }}>
          {/* SECTION B: SPECIALIZED INTERACTIVE VISUALIZER */}
          <SectionVisualizer
            step={currentStep}
            categoryId={category.id}
            algorithmId={algorithm.id}
            accent={category.accentColor}
          />

          {/* REAL-TIME EXECUTION CONSOLE & VARIABLE INSPECTOR */}
          <SectionConsole
            step={currentStep}
            accent={category.accentColor}
          />

          {/* SECTION D: ANIMATION CONTROLS */}
          <SectionControls
            isPlaying={isPlaying}
            currentStep={stepIndex}
            totalSteps={steps.length}
            speed={speed}
            onPlay={() => engineRef.current?.play()}
            onPause={() => engineRef.current?.pause()}
            onReset={() => engineRef.current?.reset()}
            onNextStep={() => engineRef.current?.stepForward()}
            onPrevStep={() => engineRef.current?.stepBackward()}
            onChangeSpeed={(newSpeed) => {
              engineRef.current?.setSpeed(newSpeed);
              setSpeed(newSpeed);
            }}
            onGenerateNewInput={() => {
              const rand = Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 12);
              setDataArray(rand);
            }}
            onSeekStep={(idx) => engineRef.current?.seek(idx)}
            accent={category.accentColor}
          />

          {/* BOTTOM COMPLEXITY ANALYSIS (POSITIONED DIRECTLY BELOW VISUALIZER AS REQUESTED) */}
          <SectionComplexityBar
            complexity={pythonSnippet.complexity}
            properties={pythonSnippet.properties}
            accent={category.accentColor}
            isCompleted={stepIndex === steps.length - 1}
            totalSteps={steps.length}
          />
        </div>

        {/* DRAGGABLE VERTICAL SPLITTER BAR */}
        <div
          onMouseDown={handleMouseDownSplitter}
          title="Drag horizontally to adjust visualizer and code pane widths"
          style={{
            width: '10px',
            cursor: 'col-resize',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 40,
            flexShrink: 0,
            background: isDragging ? `${category.accentColor}33` : 'transparent',
            transition: 'background 0.15s ease',
            margin: '0 2px'
          }}
        >
          <div style={{
            width: '4px',
            height: '48px',
            borderRadius: '999px',
            background: isDragging ? category.accentColor : 'rgba(255, 255, 255, 0.25)',
            boxShadow: isDragging ? `0 0 14px ${category.accentColor}` : 'none',
            transition: 'all 0.15s ease'
          }} />
        </div>

        {/* RIGHT COLUMN: SYNCHRONIZED PYTHON CODE */}
        <div style={{
          flex: 1,
          minWidth: '260px',
          height: '100%',
          minHeight: 0,
          overflow: 'hidden',
          paddingLeft: '6px',
          boxSizing: 'border-box'
        }}>
          <SectionCode
            code={pythonSnippet.code}
            activeLine={currentStep?.activeLine || 1}
            accent={category.accentColor}
          />
        </div>
      </div>

      {/* CUSTOM INPUT & TARGET MODAL */}
      <SectionInputModal
        isOpen={showInputModal}
        onClose={() => setShowInputModal(false)}
        onApply={(newArr, newTarget) => {
          setDataArray(newArr);
          if (newTarget !== null && newTarget !== undefined) {
            setCustomTarget(newTarget);
          }
        }}
        currentArray={dataArray}
        currentTarget={customTarget}
        categoryId={category.id}
        algorithmId={algorithm.id}
        accent={category.accentColor}
      />
    </div>
  );
}
