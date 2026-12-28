import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT } from '../data/portfolio';
import monolithImg from '../assets/emerald-monolith.jpg';

const viewportOpts = { once: true, amount: 0.2 };

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__grid">
          <div>
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {ABOUT.eyebrow}
            </motion.p>

            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {ABOUT.headlineLine1}
              <br />
              <em>{ABOUT.headlineAccent}</em>
            </motion.h2>

            <div className="about__text-block">
              {ABOUT.paragraphs.map((text, idx) => (
                <motion.p
                  key={idx}
                  className="about__paragraph"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOpts}
                  transition={{ duration: 0.75, delay: 0.16 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div
              className="about__highlights"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {ABOUT.highlights.map((item) => (
                <div key={item.label}>
                  <div className="about__stat-value">{item.value}</div>
                  <div className="about__stat-label">{item.label}</div>
                  <div className="about__stat-detail">{item.detail}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.figure
            className="about__visual"
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={viewportOpts}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about__image-frame">
              <img
                src={monolithImg}
                alt="Sculptural dark emerald basalt monolith illuminated by soft studio light and botanical shadow"
                className="about__image"
                loading="lazy"
              />
            </div>
            <figcaption className="about__caption">
              <span>Precision · Context · Clarity</span>
              <span>Addis Ababa</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
