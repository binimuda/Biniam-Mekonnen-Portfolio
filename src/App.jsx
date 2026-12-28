import React from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProject from './components/FeaturedProject';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Approach from './components/Approach';
import Contact from './components/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <FeaturedProject />
        <Experience />
        <Skills />
        <Approach />
        <Contact />
      </main>
    </MotionConfig>
  );
}
