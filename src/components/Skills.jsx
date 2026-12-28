import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../data/portfolio';

const viewportOpts = { once: true, amount: 0.18 };

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOpts}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {SKILLS.eyebrow}
        </motion.p>

        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOpts}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {SKILLS.headlineLine1}
          <br />
          <em>{SKILLS.headlineAccent}</em>
        </motion.h2>

        <div className="skills__grid">
          {SKILLS.categories.map((category, idx) => (
            <motion.article
              key={category.number}
              className="skill-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.75, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <span className="skill-card__index">{category.number}</span>
                <h3 className="skill-card__title">{category.title}</h3>
              </div>

              <div className="skill-card__list">
                {category.items.map((item) => (
                  <div key={item.name} className="skill-row">
                    <div className="skill-row__head">
                      <span className="skill-row__name">{item.name}</span>
                      <span className="skill-row__level">{item.level}</span>
                    </div>
                    {typeof item.score === 'number' && (
                      <div className="skill-bar" aria-hidden="true">
                        <motion.div
                          className="skill-bar__fill"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: item.score / 100 }}
                          viewport={viewportOpts}
                          transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
