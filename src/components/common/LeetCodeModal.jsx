// =========================================================================
// VisualDSA - LeetCodeModal.jsx
// Clean Modal Showing Curated LeetCode Problems for the Selected Subtopic
// =========================================================================
import React, { useState } from 'react';
import { LEETCODE_BY_SUBTOPIC } from '../../data/leetcodeProblems.js';
import { SoundEngine } from '../../engine/SoundEngine.js';

export function LeetCodeModal({
  isOpen,
  onClose,
  algorithmId = 'bubble-sort',
  algorithmName = 'Bubble Sort',
  accent = '#5B3FD6'
}) {
  const [filter, setFilter] = useState('All');

  if (!isOpen) return null;

  const problems = LEETCODE_BY_SUBTOPIC[algorithmId] || [];
  const filtered = filter === 'All'
    ? problems
    : problems.filter(p => p.difficulty === filter);

  const diffColors = {
    Easy: { bg: '#ECFDF5', color: '#059669', border: '#A7F3D0' },
    Medium: { bg: '#FFFBEB', color: '#D97706', border: '#FDE68A' },
    Hard: { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA' }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1200,
        background: 'rgba(27, 22, 48, 0.42)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '580px',
          maxHeight: '80vh',
          background: '#FFFFFF',
          border: '1px solid #E2DDE8',
          borderRadius: '20px',
          boxShadow: '0 24px 60px rgba(27, 22, 48, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          fontFamily: "'DM Sans', sans-serif"
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            background: '#F6F4F1',
            borderBottom: '1px solid #E2DDE8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div>
            <div style={{
              fontSize: '10.5px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: accent,
              marginBottom: '2px'
            }}>
              LeetCode Problems
            </div>
            <h3 style={{
              margin: 0,
              fontSize: '18px',
              fontWeight: 700,
              color: '#1B1630',
              fontFamily: "'Bricolage Grotesque', sans-serif"
            }}>
              {algorithmName}
            </h3>
          </div>

          <button
            onClick={() => {
              SoundEngine.instance.playClick();
              onClose();
            }}
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '999px',
              border: '1px solid #E2DDE8',
              background: '#FFFFFF',
              color: '#1B1630',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>

        {/* Difficulty Filter Pills */}
        <div style={{
          padding: '10px 20px',
          borderBottom: '1px solid #F0ECF5',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap'
        }}>
          {['All', 'Easy', 'Medium', 'Hard'].map((lvl) => {
            const active = filter === lvl;
            return (
              <button
                key={lvl}
                onClick={() => {
                  SoundEngine.instance.playClick();
                  setFilter(lvl);
                }}
                style={{
                  border: active ? 'none' : '1px solid #E2DDE8',
                  borderRadius: '999px',
                  padding: '4px 12px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: active ? '#1B1630' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#5C566E'
                }}
              >
                {lvl}
              </button>
            );
          })}
          <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#6B6480', fontWeight: 600 }}>
            {filtered.length} problems
          </span>
        </div>

        {/* Problem List */}
        <div style={{
          padding: '14px 20px 18px 20px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: '#6B6480', fontSize: '13px' }}>
              No {filter} problems for this subtopic.
            </div>
          ) : filtered.map((prob) => {
            const badge = diffColors[prob.difficulty] || diffColors.Medium;
            return (
              <a
                key={prob.id}
                href={`https://leetcode.com/problems/${prob.slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '11px 14px',
                  borderRadius: '12px',
                  border: '1px solid #E2DDE8',
                  background: '#FFFFFF',
                  textDecoration: 'none',
                  color: '#1B1630'
                }}
              >
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#1B1630' }}>
                  #{prob.id}. {prob.title}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                  <span style={{
                    padding: '3px 9px',
                    borderRadius: '999px',
                    fontSize: '10.5px',
                    fontWeight: 700,
                    background: badge.bg,
                    color: badge.color,
                    border: `1px solid ${badge.border}`
                  }}>
                    {prob.difficulty}
                  </span>
                  <span style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: accent
                  }}>
                    Solve ↗
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
