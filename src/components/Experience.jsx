import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolio';

const viewportOpts = { once: true, amount: 0.2 };

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="experience__header">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOpts}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {EXPERIENCE.eyebrow}
          </motion.p>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOpts}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {EXPERIENCE.headlineLine1}
            <br />
            <em>{EXPERIENCE.headlineAccent}</em>
          </motion.h2>
        </div>

        <div className="experience__list">
          {EXPERIENCE.roles.map((role) => (
            <motion.article
              key={role.organization}
              className="experience__item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div className="experience__period">{role.period}</div>
                <h3 className="experience__org">{role.organization}</h3>
                <p className="experience__context">{role.context}</p>
              </div>

              <div>
                <p className="experience__summary">{role.summary}</p>
                <ul className="experience__responsibilities">
                  {role.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
