import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const viewportOpts = { once: true, amount: 0.18 };

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__top">
          <div>
            <motion.p
              className="eyebrow eyebrow--light"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              06 — Let&apos;s Connect
            </motion.p>

            <motion.h2
              className="contact__heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Have a project
              <br />
              <em>in mind?</em>
            </motion.h2>
          </div>

          <motion.p
            className="contact__intro"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOpts}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            I am open to remote opportunities, freelance projects and collaborations
            in AI data, language and customer support.
          </motion.p>
        </div>

        <motion.div
          className="contact__grid"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOpts}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact__row contact__row--interactive">
            <a
              id="contact-email-link"
              href={`mailto:${PROFILE.email}`}
              className="contact__row-left contact__row-link"
            >
              <span className="contact__icon" aria-hidden="true">
                <Mail size={16} />
              </span>
              <div>
                <span className="contact__label">Email</span>
                <span className="contact__value">{PROFILE.email}</span>
              </div>
            </a>

            <button
              id="contact-copy-email"
              type="button"
              className="contact__copy-btn"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email address copied' : 'Copy email address'}
            >
              {copied ? (
                <>
                  <Check size={12} aria-hidden="true" /> Copied
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" /> Copy
                </>
              )}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>

          <a
            id="contact-phone-link"
            href={`tel:${PROFILE.phoneHref}`}
            className="contact__row contact__row--interactive"
          >
            <div className="contact__row-left">
              <span className="contact__icon" aria-hidden="true">
                <Phone size={16} />
              </span>
              <div>
                <span className="contact__label">Phone</span>
                <span className="contact__value">{PROFILE.phone}</span>
              </div>
            </div>
            <ArrowUpRight size={18} opacity={0.55} />
          </a>

          <a
            id="contact-linkedin-link"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__row contact__row--interactive"
          >
            <div className="contact__row-left">
              <span className="contact__icon" aria-hidden="true" style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>
                in
              </span>
              <div>
                <span className="contact__label">LinkedIn</span>
                <span className="contact__value">Connect with me</span>
              </div>
            </div>
            <ArrowUpRight size={18} opacity={0.55} />
          </a>

          <div className="contact__row">
            <div className="contact__row-left">
              <span className="contact__icon" aria-hidden="true">
                <MapPin size={16} />
              </span>
              <div>
                <span className="contact__label">Location</span>
                <span className="contact__value">{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <footer className="footer">
          <span className="footer__brand">
            {PROFILE.monogram}
            <span>.</span>
          </span>
          <p className="footer__note">Thank you for viewing my portfolio.</p>
          <small className="footer__copy">
            © {PROFILE.year} · {PROFILE.fullName}
          </small>
        </footer>
      </div>
    </section>
  );
}
