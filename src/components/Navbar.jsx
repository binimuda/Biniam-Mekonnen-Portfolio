import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Single-source-of-truth rAF scroll-spy prevents double-active indicator lag
  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.querySelector(item.href)).filter(Boolean);
    let ticking = false;

    const updateNav = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const probe = y + window.innerHeight * 0.3;
      const docBottom = document.documentElement.scrollHeight - window.innerHeight;

      if (docBottom > 0 && y >= docBottom - 24) {
        setActiveId('#contact');
      } else {
        let current = '';
        for (const section of sections) {
          if (section.offsetTop <= probe) {
            current = `#${section.id}`;
          }
        }
        setActiveId(current);
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNav);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateNav();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    if (menuOpen) {
      const onKeyDown = (event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false);
        }
      };
      window.addEventListener('keydown', onKeyDown);
      window.requestAnimationFrame(() => closeBtnRef.current?.focus());
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleCloseMenu = () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => toggleBtnRef.current?.focus());
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          <a id="nav-brand" href="#top" className="navbar__brand" aria-label="Biniam Mekonnen Home">
            {PROFILE.monogram}
            <span>.</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    id={`nav-link-${link.label.toLowerCase()}`}
                    href={link.href}
                    aria-current={activeId === link.href ? 'location' : undefined}
                    className={`navbar__link ${activeId === link.href ? 'navbar__link--active' : ''}`}
                    onClick={() => setActiveId(link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <span className="navbar__status">{PROFILE.availability}</span>

          <button
            ref={toggleBtnRef}
            id="nav-mobile-toggle"
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu__top">
              <span className="navbar__brand">
                {PROFILE.monogram}
                <span>.</span>
              </span>
              <button
                ref={closeBtnRef}
                id="nav-mobile-close"
                type="button"
                className="navbar__toggle"
                style={{ display: 'inline-flex' }}
                onClick={handleCloseMenu}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-menu__nav" aria-label="Mobile links">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-menu__item"
                  onClick={() => {
                    setActiveId(link.href);
                    setMenuOpen(false);
                  }}
                >
                  <span>{link.index}</span>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mobile-menu__footer">
              <span>{PROFILE.availability}</span>
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
