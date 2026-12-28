import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { APPROACH } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const viewportOpts = { once: true, amount: 0.2 };

export default function Approach() {
  const listRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !listRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="approach" className="approach">
      <div className="container">
        <div className="approach__grid">
          <div className="approach__sticky">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {APPROACH.eyebrow}
            </motion.p>

            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {APPROACH.headlineLine1}
              <br />
              <em>{APPROACH.headlineAccent}</em>
            </motion.h2>

            <motion.p
              className="approach__note"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              Every annotation task and policy decision benefits from calm structure,
              linguistic awareness, and repeatable quality checks.
            </motion.p>
          </div>

          <div ref={listRef} className="process-list">
            {APPROACH.steps.map((step) => (
              <article key={step.number} className="process-step">
                <span className="process-step__num">{step.number}</span>
                <div>
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__desc">{step.description}</p>
                  <p className="process-step__detail">{step.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
