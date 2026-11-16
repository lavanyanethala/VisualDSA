// =========================================================================
// VisualDSA Immersive - SectionIntro.jsx
// SECTION A – INTRODUCTION
// Editorial Typography & Photographic Algorithm Showcase Banner
// Compact box layout with high-contrast display serif typography
// Fully dynamic across all 44 algorithms
// =========================================================================
import React, { useState, useEffect } from 'react';
import { ConceptIllustration } from '../common/ConceptIllustration.jsx';

export function SectionIntro({ algorithm, category, pythonSnippet }) {
  const [imageFailed, setImageFailed] = useState(false);

  // Reset image error state whenever algorithm changes
  useEffect(() => {
    setImageFailed(false);
  }, [algorithm?.id]);

  if (!algorithm) return null;

  const heroQuote = algorithm.heroQuote || 'Through systematic computational discipline, complex inputs yield to deterministic order.';
  const useCases = pythonSnippet?.useCases || [
    'Core foundational algorithmic pattern in software engineering.',
    'Optimizing lookup times and storage complexity.'
  ];
  const properties = pythonSnippet?.properties || {
    stable: algorithm.stable ?? true,
    inPlace: algorithm.inPlace ?? true,
    adaptive: algorithm.adaptive ?? false
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '18px 22px',
        marginBottom: '14px',
        position: 'relative'
      }}
    >
      {/* Category Micro Stamp */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '10px'
      }}>
        <span className="editorial-mono-label" style={{
          background: `${category.accentColor}18`,
          border: `1px solid ${category.accentColor}44`,
          borderRadius: '999px',
          padding: '2px 10px',
          fontSize: '9.5px',
          color: category.accentColor
        }}>
          ✦ SECTION A // CURRICULUM
        </span>
        <span style={{ color: '#475569', fontSize: '11px' }}>/</span>
        <span className="editorial-mono-label" style={{ color: '#94a3b8', fontSize: '9.5px' }}>
          {category.title}
        </span>
      </div>

      {/* Main Algorithm Title with High-Contrast Editorial Display Typography */}
      <h1
        className="editorial-display"
        style={{
          fontSize: 'clamp(24px, 3.2vw, 36px)',
          margin: '0 0 6px 0',
          color: '#f8fafc',
          textShadow: '0 2px 16px rgba(0, 0, 0, 0.6)'
        }}
      >
        {algorithm.name}
      </h1>

      {/* Editorial Philosophical Lead Quote */}
      <blockquote
        className="editorial-quote"
        style={{
          margin: '0 0 14px 0',
          padding: '2px 0 2px 14px',
          borderLeft: `2.5px solid ${category.accentColor}`,
          maxWidth: '840px',
          fontSize: '15px',
          lineHeight: '1.45',
          color: '#e2e8f0'
        }}
      >
        "{heroQuote}"
      </blockquote>

      {/* ATTRACTIVE ALGORITHM MEDIA SHOWCASE BANNER (Compact Widescreen) */}
      <div
        className="card-media-wrapper"
        style={{
          position: 'relative',
          width: '100%',
          height: '140px',
          marginBottom: '14px',
          borderRadius: '12px',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: `0 14px 36px rgba(0,0,0,0.7), 0 0 24px ${category.accentColor}14`
        }}
      >
        <ConceptIllustration topicId={algorithm.id} category={category.id} accent={category.accentColor} />

        {/* Floating Architectural Badge on Top of Image */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '16px',
          right: '16px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          zIndex: 10
        }}>
          <div>
            <div className="editorial-mono-label" style={{
              color: category.accentColor,
              marginBottom: '2px',
              fontSize: '9px',
              textShadow: '0 2px 8px rgba(0,0,0,0.9)'
            }}>
              VISUAL DSA SHOWROOM
            </div>
            <div style={{
              fontFamily: "'Cinzel', serif",
              fontSize: '16px',
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '0.04em',
              textShadow: '0 2px 10px rgba(0,0,0,0.95)'
            }}>
              {algorithm.name} // Architectural Spectrum
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(3, 7, 18, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            padding: '3px 8px',
            borderRadius: '6px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#cbd5e1',
            backdropFilter: 'blur(10px)'
          }}>
            <span>PARADIGM:</span>
            <strong style={{ color: category.accentColor }}>{algorithm.tagline || 'In-Place'}</strong>
          </div>
        </div>
      </div>

      {/* 3 IN-DEPTH EDITORIAL READING SECTIONS */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '12px'
      }}>
        {/* I. THEORETICAL FOUNDATION */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.025)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '8px'
            }}>
              <span className="editorial-roman" style={{ fontSize: '12px', color: category.accentColor }}>
                I.
              </span>
              <h3 className="editorial-roman" style={{ fontSize: '11.5px', color: '#f8fafc', margin: 0 }}>
                WHAT IS THIS ALGORITHM?
              </h3>
            </div>

            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '14.5px',
              lineHeight: '1.5',
              color: '#cbd5e1',
              margin: 0
            }}>
              {algorithm.summary}
            </p>
          </div>

          <div style={{
            marginTop: '10px',
            paddingTop: '8px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#64748b'
          }}>
            ALGORITHM: <strong style={{ color: category.accentColor }}>{algorithm.name}</strong>
          </div>
        </div>

        {/* II. OPERATIONAL MECHANICS */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.025)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '8px'
            }}>
              <span className="editorial-roman" style={{ fontSize: '12px', color: '#38bdf8' }}>
                II.
              </span>
              <h3 className="editorial-roman" style={{ fontSize: '11.5px', color: '#f8fafc', margin: 0 }}>
                HOW DOES IT WORK?
              </h3>
            </div>

            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '14.5px',
              lineHeight: '1.5',
              color: '#cbd5e1',
              margin: 0
            }}>
              {algorithm.tagline ? `${algorithm.tagline}. ` : ''}
              {algorithm.summary}
              {pythonSnippet?.complexity?.average ? ` On average, runtime is bounded by ${pythonSnippet.complexity.average}.` : ''}
            </p>
          </div>

          <div style={{
            marginTop: '10px',
            paddingTop: '8px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#64748b'
          }}>
            PARADIGM: <strong style={{ color: '#cbd5e1' }}>{algorithm.tagline || 'Structural Algorithm'}</strong>
          </div>
        </div>

        {/* III. PRACTICAL APPLICATIONS & CHARACTERISTICS */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.025)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '14px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '8px'
            }}>
              <span className="editorial-roman" style={{ fontSize: '12px', color: '#10b981' }}>
                III.
              </span>
              <h3 className="editorial-roman" style={{ fontSize: '11.5px', color: '#f8fafc', margin: 0 }}>
                WHERE IS IT USEFUL?
              </h3>
            </div>

            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '14.5px',
              lineHeight: '1.5',
              color: '#cbd5e1',
              margin: 0
            }}>
              {useCases.join(' ')}
            </p>
          </div>

          <div style={{
            marginTop: '10px',
            paddingTop: '8px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#64748b'
          }}>
            PROPERTIES: <strong style={{ color: properties.stable ? '#10b981' : '#f43f5e' }}>{properties.stable ? 'Stable' : 'Unstable'}</strong> • <strong style={{ color: properties.inPlace ? '#00f2fe' : '#c084fc' }}>{properties.inPlace ? 'In-Place' : 'Auxiliary'}</strong> • <strong style={{ color: '#38bdf8' }}>{category.title}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
