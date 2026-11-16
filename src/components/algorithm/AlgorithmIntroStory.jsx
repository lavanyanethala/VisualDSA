// =========================================================================
// VisualDSA Immersive - AlgorithmIntroStory.jsx
// Center-Stage Animated Onboarding Sequence:
// Line 1: What is this algorithm?
// Line 2: How does it work?
// Line 3: Where is it useful?
// Animated one-by-one in the center, then transitions into the left-top studio
// =========================================================================
import React, { useState, useEffect } from 'react';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function AlgorithmIntroStory({ algorithm, category, pythonSnippet, onProceed }) {
  const [activeStep, setActiveStep] = useState(0); // 0: What, 1: How, 2: Where

  // Sound cue on step advance
  useEffect(() => {
    SoundEngine.instance.playClick();
  }, [activeStep]);

  const whatText = algorithm.summary
    || 'A foundational computational technique engineered to process, order, or traverse data structures with provable asymptotic efficiency.';

  const howText = pythonSnippet?.properties?.adaptiveReason
    ? `Operates deterministically through systematic operations: ${pythonSnippet.properties.adaptiveReason}. It inspects states, updates memory conduits, and enforces data structure invariants with mathematical rigor.`
    : `Executes through structured iterative passes. It systematically inspects memory elements, evaluates ordering predicates, and mutates pointers or node positions until the target state is reached.`;

  const whereList = pythonSnippet?.useCases || [
    'Core foundational component in operating systems and high-throughput systems.',
    'Essential optimization for database indexing, caching buffers, and lookup pipelines.'
  ];

  const handleNext = () => {
    if (activeStep < 2) {
      setActiveStep(prev => prev + 1);
    } else {
      SoundEngine.instance.playSuccessChime();
      onProceed();
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(3, 7, 18, 0.94)',
        backdropFilter: 'blur(24px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        boxSizing: 'border-box'
      }}
    >
      {/* Background Volumetric Ambient Radial Glow */}
      <div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${category.accentColor}18 0%, transparent 70%)`,
          pointerEvents: 'none'
        }}
      />

      {/* Top Header Card */}
      <div style={{
        maxWidth: '720px',
        width: '100%',
        textAlign: 'center',
        marginBottom: '28px',
        position: 'relative'
      }}>
        {/* Skip button in top right */}
        <button
          onClick={() => {
            SoundEngine.instance.playClick();
            onProceed();
          }}
          style={{
            position: 'absolute',
            top: '-10px',
            right: 0,
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '999px',
            padding: '5px 14px',
            color: '#94a3b8',
            fontSize: '11px',
            fontFamily: "'JetBrains Mono', monospace",
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          Skip to Studio ✕
        </button>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          color: category.accentColor,
          fontWeight: 800,
          letterSpacing: '1px',
          marginBottom: '8px'
        }}>
          <span>✦ CURRICULUM BRIEFING</span>
          <span style={{ color: '#475569' }}>//</span>
          <span>{category.title.toUpperCase()}</span>
        </div>

        <h1 style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 'clamp(28px, 4vw, 42px)',
          fontWeight: 900,
          color: '#ffffff',
          margin: '0 0 8px 0',
          letterSpacing: '0.02em',
          textShadow: `0 4px 20px rgba(0,0,0,0.8), 0 0 30px ${category.accentColor}33`
        }}>
          {algorithm.name}
        </h1>

        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '13px',
          color: '#94a3b8',
          margin: 0
        }}>
          Three essential architectural insights before opening the interactive execution studio.
        </p>
      </div>

      {/* THREE ANIMATED CARDS IN CENTER */}
      <div style={{
        maxWidth: '720px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        marginBottom: '28px'
      }}>
        {/* LINE 1: WHAT IS THIS ALGORITHM? */}
        <div
          style={{
            background: activeStep >= 0 ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
            border: activeStep >= 0 ? `1.5px solid ${category.accentColor}` : '1.5px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '16px 20px',
            boxShadow: activeStep === 0 ? `0 0 24px ${category.accentColor}25` : 'none',
            opacity: activeStep >= 0 ? 1 : 0.25,
            transform: activeStep >= 0 ? 'translateY(0)' : 'translateY(12px)',
            transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              background: category.accentColor,
              color: '#030712',
              fontSize: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 900,
              padding: '2px 8px',
              borderRadius: '4px'
            }}>
              01 // CONCEPT
            </span>
            <strong style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              color: '#f8fafc'
            }}>
              What is {algorithm.name}?
            </strong>
          </div>
          <p style={{
            margin: 0,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '14px',
            lineHeight: '1.55',
            color: activeStep >= 0 ? '#e2e8f0' : '#64748b'
          }}>
            {whatText}
          </p>
        </div>

        {/* LINE 2: HOW DOES IT WORK? */}
        <div
          style={{
            background: activeStep >= 1 ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
            border: activeStep >= 1 ? `1.5px solid ${category.accentColor}` : '1.5px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '16px 20px',
            boxShadow: activeStep === 1 ? `0 0 24px ${category.accentColor}25` : 'none',
            opacity: activeStep >= 1 ? 1 : 0.25,
            transform: activeStep >= 1 ? 'translateY(0)' : 'translateY(12px)',
            transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              background: activeStep >= 1 ? '#38bdf8' : 'rgba(255,255,255,0.1)',
              color: '#030712',
              fontSize: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 900,
              padding: '2px 8px',
              borderRadius: '4px'
            }}>
              02 // MECHANICS
            </span>
            <strong style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              color: '#f8fafc'
            }}>
              How does it execute?
            </strong>
          </div>
          <p style={{
            margin: 0,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '14px',
            lineHeight: '1.55',
            color: activeStep >= 1 ? '#e2e8f0' : '#64748b'
          }}>
            {howText}
          </p>
        </div>

        {/* LINE 3: WHERE IS IT USEFUL? */}
        <div
          style={{
            background: activeStep >= 2 ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
            border: activeStep >= 2 ? `1.5px solid ${category.accentColor}` : '1.5px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '16px 20px',
            boxShadow: activeStep === 2 ? `0 0 24px ${category.accentColor}25` : 'none',
            opacity: activeStep >= 2 ? 1 : 0.25,
            transform: activeStep >= 2 ? 'translateY(0)' : 'translateY(12px)',
            transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              background: activeStep >= 2 ? '#10b981' : 'rgba(255,255,255,0.1)',
              color: '#030712',
              fontSize: '10px',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 900,
              padding: '2px 8px',
              borderRadius: '4px'
            }}>
              03 // APPLICATIONS
            </span>
            <strong style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              color: '#f8fafc'
            }}>
              Where is it applied in software engineering?
            </strong>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {whereList.map((useCase, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ color: '#10b981', fontSize: '11px' }}>✦</span>
                <span style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '13.5px',
                  color: activeStep >= 2 ? '#cbd5e1' : '#64748b'
                }}>
                  {useCase}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ACTION NAVIGATION CONTROLS */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        {activeStep < 2 ? (
          <button
            onClick={handleNext}
            style={{
              background: category.accentColor,
              color: '#030712',
              border: 'none',
              borderRadius: '999px',
              padding: '12px 32px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: `0 8px 24px ${category.accentColor}44`,
              transition: 'all 0.15s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <span>Next Insight ({activeStep + 1}/3)</span>
            <span>→</span>
          </button>
        ) : (
          <button
            onClick={() => {
              SoundEngine.instance.playSuccessChime();
              onProceed();
            }}
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              color: '#ffffff',
              border: '1px solid #6ee7b7',
              borderRadius: '999px',
              padding: '14px 38px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px',
              fontWeight: 900,
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(16, 185, 129, 0.45)',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <span>Open Interactive Studio & Code</span>
            <span style={{ fontSize: '16px' }}>➔</span>
          </button>
        )}
      </div>
    </div>
  );
}
