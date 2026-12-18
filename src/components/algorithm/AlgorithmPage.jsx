// =========================================================================
// VisualDSA - AlgorithmPage.jsx
// Interactive Algorithm Visualization, Trace, Complexity & Python Code
// =========================================================================
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { DSA_CATEGORIES } from '../../data/categories.js';
import { ALGORITHM_CATALOG } from '../../data/algorithms.js';
import { PYTHON_SNIPPETS } from '../../data/pythonSnippets.js';
import { JAVA_SNIPPETS } from '../../data/javaSnippets.js';
import { generateStepsForAlgorithm } from '../../algorithms/universalStepGenerator.js';
import { AnimationEngine } from '../../engine/AnimationEngine.js';
import { SoundEngine } from '../../engine/SoundEngine.js';

import { SectionVisualizer } from './SectionVisualizer.jsx';
import { SectionConsole } from './SectionConsole.jsx';
import { SectionControls } from './SectionControls.jsx';
import { SectionComplexityBar } from './SectionComplexityBar.jsx';
import { SectionCode } from './SectionCode.jsx';
import { SectionInputModal } from './SectionInputModal.jsx';
import { LeetCodeModal } from '../common/LeetCodeModal.jsx';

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

  // Optional Study Notes drawer (non-blocking)
  const [showNotes, setShowNotes] = useState(false);
  const [showLeetCode, setShowLeetCode] = useState(false);
  const [codeLang, setCodeLang] = useState('python');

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

  // Dynamically resolve Python & Java snippets
  const pythonSnippet = PYTHON_SNIPPETS[algorithm.id]
    || PYTHON_SNIPPETS[algorithmId]
    || PYTHON_SNIPPETS['bubble-sort'];
  const javaSnippet = JAVA_SNIPPETS[algorithm.id]
    || JAVA_SNIPPETS[algorithmId]
    || JAVA_SNIPPETS['bubble-sort'];

  // Reset notes toggle and custom target whenever algorithm changes
  useEffect(() => {
    setShowNotes(false);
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

  const keyNotes = [
    pythonSnippet?.properties?.adaptiveReason,
    pythonSnippet?.properties?.stableReason,
    pythonSnippet?.properties?.inPlaceReason
  ].filter(Boolean);

  const useCases = pythonSnippet?.useCases || [];

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        padding: '74px 18px 8px 18px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 10,
        userSelect: isDragging ? 'none' : 'auto'
      }}
    >
      {/* TOP BAR: NAVIGATION, NOTES & INPUT */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '6px',
        flexShrink: 0
      }}>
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
              background: '#FFFFFF',
              border: '1px solid #E2DDE8',
              borderRadius: '999px',
              padding: '5px 12px',
              color: '#1B1630',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif"
            }}
          >
            <span>← {category.title}</span>
          </button>

          {/* Algorithm Name */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            background: '#FFFFFF',
            border: '1px solid #E2DDE8',
            borderRadius: '999px',
            padding: '5px 12px'
          }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#5B3FD6' }} />
            <strong style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: '13px',
              fontWeight: 700,
              color: '#1B1630'
            }}>
              {algorithm.name}
            </strong>
          </div>

          {/* Study Notes Toggle */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              setShowNotes(prev => !prev);
            }}
            style={{
              background: showNotes ? '#1B1630' : '#EFEAF8',
              border: `1px solid ${showNotes ? '#1B1630' : '#E2DDE8'}`,
              color: showNotes ? '#FFFFFF' : '#1B1630',
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '11.5px',
              fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              cursor: 'pointer'
            }}
          >
            {showNotes ? 'Hide Notes' : 'Study Notes'}
          </button>

          {/* Custom Input & Target Modal Trigger */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              setShowInputModal(true);
            }}
            title="Edit input array or search target"
            style={{
              background: '#FFE1D0',
              border: '1px solid #E2DDE8',
              color: '#1B1630',
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '11.5px',
              fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              cursor: 'pointer'
            }}
          >
            Input Data{category.id === 'searching' && customTarget !== null ? ` (${customTarget})` : ''}
          </button>

          {/* Subtopic LeetCode Problems Button */}
          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              setShowLeetCode(true);
            }}
            title={`Practice ${algorithm.name} on LeetCode`}
            style={{
              background: showLeetCode ? '#1B1630' : '#FFFFFF',
              border: '1px solid #E2DDE8',
              color: showLeetCode ? '#FFFFFF' : '#1B1630',
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '11.5px',
              fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              cursor: 'pointer'
            }}
          >
            LeetCode
          </button>
        </div>

        {/* Sibling Algorithm Switcher */}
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
                  background: isActive ? '#1B1630' : '#FFFFFF',
                  border: isActive ? '1px solid #1B1630' : '1px solid #E2DDE8',
                  borderRadius: '999px',
                  padding: '4px 12px',
                  color: isActive ? '#FFFFFF' : '#4A4460',
                  fontSize: '11px',
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontFamily: "'DM Sans', sans-serif"
                }}
              >
                {a.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* STUDY NOTES DRAWER (ONLY WHEN TOGGLED) */}
      {showNotes && (
        <div style={{
          background: '#FFFFFF',
          border: '1px solid #E2DDE8',
          borderRadius: '18px',
          padding: '12px 16px',
          marginBottom: '6px',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '14px',
          boxShadow: '0 8px 24px rgba(27, 22, 48, 0.06)',
          flexShrink: 0
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            fontSize: '12.5px',
            lineHeight: '1.5',
            color: '#1B1630',
            fontFamily: "'DM Sans', sans-serif"
          }}>
            <div>
              <strong style={{ color: '#5B3FD6' }}>Idea: </strong>
              <span>{algorithm.summary}</span>
            </div>
            {keyNotes.length > 0 && (
              <div>
                <strong style={{ color: '#1B1630' }}>Properties: </strong>
                <span style={{ color: '#5C566E' }}>{keyNotes.join(' ')}</span>
              </div>
            )}
            {useCases.length > 0 && (
              <div>
                <strong style={{ color: '#22A06B' }}>Use Cases: </strong>
                <span style={{ color: '#5C566E' }}>{useCases.join(' · ')}</span>
              </div>
            )}
          </div>
          <button
            onClick={() => setShowNotes(false)}
            style={{
              background: '#F6F4F1',
              border: '1px solid #E2DDE8',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              color: '#5C566E',
              cursor: 'pointer',
              fontSize: '11px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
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
          overflowY: 'auto',
          overflowX: 'hidden',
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
            background: isDragging ? '#5B3FD6' : '#C9C3D6',
            boxShadow: isDragging ? '0 0 10px rgba(91, 63, 214, 0.35)' : 'none',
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
            javaCode={javaSnippet?.code || ''}
            javaLineMap={javaSnippet?.lineMap || null}
            activeLine={currentStep?.activeLine || 1}
            accent={category.accentColor}
            darkMode={false}
            filename={category.id === 'sorting' ? `${algorithm.id.replace(/-/g, '_')}.py` : 'Python Code'}
            javaFilename={`${algorithm.id.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}.java`}
            language={codeLang}
            onChangeLanguage={setCodeLang}
            variables={currentStep?.variables}
            dataArray={dataArray}
            customTarget={customTarget}
            algorithm={algorithm}
          />
        </div>
      </div>

      {/* CUSTOM INPUT & TARGET MODAL */}
      <SectionInputModal
        isOpen={showInputModal}
        onClose={() => setShowInputModal(false)}
        onApply={(newArr, newTarget) => {
          engineRef.current?.pause();
          setDataArray(newArr);
          if (newTarget !== null && newTarget !== undefined) {
            setCustomTarget(newTarget);
          } else {
            setCustomTarget(null);
          }
        }}
        currentArray={dataArray}
        currentTarget={customTarget}
        categoryId={category.id}
        algorithmId={algorithm.id}
        accent={category.accentColor}
      />

      {/* SUBTOPIC LEETCODE PROBLEMS MODAL */}
      <LeetCodeModal
        isOpen={showLeetCode}
        onClose={() => setShowLeetCode(false)}
        algorithmId={algorithm.id}
        algorithmName={algorithm.name}
        accent={category.accentColor}
      />
    </div>
  );
}
