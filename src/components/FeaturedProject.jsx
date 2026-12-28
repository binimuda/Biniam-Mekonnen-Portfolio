import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolio';

const viewportOpts = { once: true, amount: 0.18 };

function renderSpecimenText(specimen) {
  if (!specimen.entities || !specimen.entities.length) {
    return specimen.sourceText;
  }

  let parts = [specimen.sourceText];

  specimen.entities.forEach((entity) => {
    const nextParts = [];
    parts.forEach((part, pIdx) => {
      if (typeof part !== 'string') {
        nextParts.push(part);
        return;
      }
      const segments = part.split(entity.text);
      segments.forEach((segment, sIdx) => {
        if (segment) nextParts.push(segment);
        if (sIdx < segments.length - 1) {
          nextParts.push(
            <span
              key={`${entity.text}-${pIdx}-${sIdx}`}
              className="entity-token"
              title={entity.meaning}
            >
              {entity.text}
              <sup>{entity.type}</sup>
            </span>
          );
        }
      });
    });
    parts = nextParts;
  });

  return parts;
}

export default function FeaturedProject() {
  const [activeId, setActiveId] = useState(FEATURED_PROJECT.specimens[0].id);
  const activeSpecimen =
    FEATURED_PROJECT.specimens.find((s) => s.id === activeId) || FEATURED_PROJECT.specimens[0];

  const handleTabKeyDown = (event, currentIndex) => {
    const items = FEATURED_PROJECT.specimens;
    let nextIndex = null;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % items.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = items.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextId = items[nextIndex].id;
      setActiveId(nextId);
      document.getElementById(`specimen-tab-${nextId}`)?.focus();
    }
  };

  return (
    <section id="project" className="project">
      <div className="project__bg-num" aria-hidden="true">
        02
      </div>

      <div className="container">
        <div className="project__header">
          <motion.p
            className="eyebrow eyebrow--light"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOpts}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {FEATURED_PROJECT.eyebrow}
          </motion.p>

          <motion.h2
            className="section-heading section-heading--light"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOpts}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {FEATURED_PROJECT.titleLine1}
            <br />
            <em>{FEATURED_PROJECT.titleLine2}</em>
          </motion.h2>

          <motion.p
            className="project__intro"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOpts}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {FEATURED_PROJECT.intro}
          </motion.p>
        </div>

        <motion.div
          className="project__meta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOpts}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {FEATURED_PROJECT.meta.map((item) => (
            <div key={item.label}>
              <span className="project__meta-label">{item.label}</span>
              <strong className="project__meta-value">
                {item.label === 'Focus' ? activeSpecimen.task : item.value}
              </strong>
            </div>
          ))}
        </motion.div>

        <div className="project__lab-grid">
          <div className="project__objective">
            <h3>{FEATURED_PROJECT.objectiveTitle}</h3>
            <p>{FEATURED_PROJECT.objectiveCopy}</p>

            <div className="project__task-tabs" role="tablist" aria-label="Annotation practice samples">
              {FEATURED_PROJECT.specimens.map((specimen, idx) => {
                const isActive = specimen.id === activeId;
                return (
                  <button
                    key={specimen.id}
                    id={`specimen-tab-${specimen.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isActive}
                    aria-controls={`specimen-panel-${specimen.id}`}
                    className={`project__task-tab ${isActive ? 'project__task-tab--active' : ''}`}
                    onClick={() => setActiveId(specimen.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  >
                    <span className="project__task-tab-left">
                      <span className="project__task-code">{specimen.code}</span>
                      <span className="project__task-name">{specimen.task}</span>
                    </span>
                    <ArrowUpRight size={16} opacity={isActive ? 1 : 0.45} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`specimen-panel-${activeSpecimen.id}`}
            role="tabpanel"
            aria-labelledby={`specimen-tab-${activeSpecimen.id}`}
            className="specimen"
          >
            <div className="specimen__topbar">
              <span>{activeSpecimen.code} · {activeSpecimen.language}</span>
              <span>Practice Sample</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpecimen.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="specimen__source-block">
                  <span className="specimen__field-label">Original Text · Qubee Script</span>
                  <p className="specimen__text">{renderSpecimenText(activeSpecimen)}</p>
                  <p className="specimen__gloss">&ldquo;{activeSpecimen.englishGloss}&rdquo;</p>
                </div>

                <div className="specimen__result">
                  <div>
                    <span className="specimen__field-label">Assigned Annotation</span>
                    <div className="specimen__label-value">{activeSpecimen.label}</div>
                  </div>
                  <div>
                    <span className="specimen__field-label">Quality Check</span>
                    <div className="specimen__consistency">{activeSpecimen.confidence}</div>
                  </div>
                </div>

                <p className="specimen__rationale">{activeSpecimen.rationale}</p>

                <div className="specimen__tags">
                  {activeSpecimen.tags.map((tag) => (
                    <span key={tag} className="specimen__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
