import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import ErrorBoundary from './ErrorBoundary';
import HeroScene from './HeroScene';

const fallbackArt = (
  <div className="hero__fallback" aria-hidden="true">
    <div className="hero__fallback-ring" />
  </div>
);

export default function Hero() {
  const sectionRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    observer.observe(el);

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
      scrollProgressRef.current = progress;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const reveal = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="top" ref={sectionRef} className="hero">
      <div className="hero__canvas-layer" aria-hidden="true">
        <ErrorBoundary fallback={fallbackArt}>
          <HeroScene scrollProgressRef={scrollProgressRef} inView={inView} />
        </ErrorBoundary>
      </div>

      <div className="hero__vignette" aria-hidden="true" />

      <div className="hero__legend" aria-hidden="true">
        <span className="hero__legend-item">Afaan Oromo · Native</span>
        <span className="hero__legend-item">Amharic · Working</span>
        <span className="hero__legend-item">English · Working</span>
      </div>

      <div className="hero__content">
        <div className="hero__copy">
          <motion.p className="hero__meta" {...reveal(0.1)}>
            <span className="hero__meta-rule" aria-hidden="true" />
            <span>
              Portfolio · {PROFILE.year}
              <span className="hero__meta-dot"> · </span>
              <span className="hero__meta-name">{PROFILE.fullName}</span>
            </span>
          </motion.p>

          <motion.h1 className="hero__title" {...reveal(0.22)}>
            AI Data
            <br />
            Annotation &amp;
            <span className="hero__title-accent">Language.</span>
          </motion.h1>

          <motion.p className="hero__subtitle" {...reveal(0.36)}>
            {PROFILE.heroDisciplines.join(' · ')}
          </motion.p>

          <motion.div className="hero__actions" {...reveal(0.48)}>
            <a id="hero-explore-project" href="#project" className="btn btn--primary">
              Explore Project <ArrowRight size={14} />
            </a>
            <a id="hero-contact-link" href="#contact" className="btn btn--ghost">
              Start a Conversation
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div className="hero__footer" {...reveal(0.6)}>
        <div className="hero__footer-left">
          <span>Based in {PROFILE.location}</span>
          <span className="hero__footer-sep" aria-hidden="true">·</span>
          <span>{PROFILE.globalNote}</span>
        </div>
        <div className="hero__footer-right">
          <a id="hero-scroll-cue" href="#about" className="hero__scroll-cue">
            Scroll to explore <ArrowDownRight size={14} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
