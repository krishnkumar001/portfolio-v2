import { useState } from 'react';
import { ArrowRight, Bot, BrainCircuit, CheckCircle2, Cpu, Smartphone, Sparkles } from 'lucide-react';
import { CURRENT_LEARNING } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { LearningTrackItem } from '../types/portfolio';
import { SectionAnim } from './SectionAnim';

const PIPELINE_STEPS = [
  { step: '01', label: 'Prompt Architecture' },
  { step: '02', label: 'Agentic Tool Use' },
  { step: '03', label: 'Mobile AI Stream' },
  { step: '04', label: 'Verified UX' },
];

function TrackIcon({ id }: { id: LearningTrackItem['id'] }) {
  if (id === 'ai-ml') return <BrainCircuit size={20} />;
  if (id === 'mobile-ai') return <Smartphone size={20} />;
  return <Bot size={20} />;
}

export function CurrentLearning() {
  const { ref, isVisible } = useScrollReveal();
  const [activeId, setActiveId] = useState<LearningTrackItem['id']>('mobile-ai');
  const activeTrack = CURRENT_LEARNING.find((t) => t.id === activeId) ?? CURRENT_LEARNING[0];

  return (
    <section id="learning" className="section learning-section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">
              <SectionAnim kind="learning" />
              Current Learning &amp; AI Lab
            </span>
            <h2 className="section-title">Exploring AI, ML &amp; Agentic Mobile Engineering</h2>
            <p className="section-subtitle">
              Continuously leveling up beyond traditional mobile apps - integrating Machine Learning,
              streaming LLM interfaces, and Agentic AI workflows into modern React Native products.
            </p>
          </div>

          <div className="learning-live-pill">
            <span className="learning-live-dot" />
            <span>Active Focus · 2026</span>
          </div>
        </div>

        <div className="learning-tracks-grid" role="tablist" aria-label="Current learning tracks">
          {CURRENT_LEARNING.map((track) => {
            const isSelected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(track.id)}
                className={`learning-track-card ${isSelected ? 'is-active' : ''}`}
              >
                <div className="learning-track-top">
                  <span
                    className="learning-track-icon"
                    style={{ color: track.accent, borderColor: track.accent }}
                  >
                    <TrackIcon id={track.id} />
                  </span>
                  <span className="learning-status-chip">{track.status}</span>
                </div>

                <span className="learning-track-badge">{track.badge}</span>
                <h3 className="learning-track-title">{track.title}</h3>
                <p className="learning-track-sub">{track.subtitle}</p>

                <span className="learning-track-cta">
                  <span>{isSelected ? 'Viewing blueprint' : 'Inspect focus'}</span>
                  <ArrowRight size={14} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="learning-spotlight" aria-live="polite">
          <div className="learning-spotlight-left">
            <div className="learning-spotlight-head">
              <span className="learning-spotlight-kicker" style={{ color: activeTrack.accent }}>
                <Cpu size={14} />
                {activeTrack.badge}
              </span>
              <h3>{activeTrack.title}</h3>
              <p>{activeTrack.summary}</p>
            </div>

            <ul className="learning-pillars-list">
              {activeTrack.pillars.map((pillar, idx) => (
                <li key={pillar}>
                  <span className="learning-pillar-num">0{idx + 1}</span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="learning-spotlight-right">
            <div className="learning-lab-card">
              <div className="learning-lab-header">
                <Sparkles size={16} />
                <span>Hands-On Exploration</span>
              </div>
              <p className="learning-lab-text">{activeTrack.buildingNow}</p>
              <div className="learning-lab-tags">
                {activeTrack.stack.map((tech) => (
                  <span key={tech} className="learning-stack-chip">
                    <CheckCircle2 size={12} />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="agentic-pipeline-card">
              <span className="agentic-pipeline-title">AI-Native Mobile Pipeline</span>
              <div className="agentic-pipeline-steps">
                {PIPELINE_STEPS.map((item) => (
                  <div key={item.step} className="pipeline-node">
                    <span className="pipeline-step-num">{item.step}</span>
                    <span className="pipeline-step-lbl">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
