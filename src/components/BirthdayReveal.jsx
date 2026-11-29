import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import {
  ButterflySVG,
  FloatingAmbientLayer,
  PressedFlowerSVG,
  SparkleStarSVG,
} from './ScrapbookDecorations';
import './BirthdayReveal.css';

const CONFETTI_PIECES = [
  { id: 1, left: '8%', top: '12%', w: 10, h: 6, bg: '#C6B2DF', delay: 0 },
  { id: 2, left: '18%', top: '26%', w: 7, h: 7, bg: '#D4AF7A', delay: 0.4 },
  { id: 3, left: '28%', top: '14%', w: 11, h: 5, bg: '#A5B9CC', delay: 0.8 },
  { id: 4, left: '72%', top: '15%', w: 9, h: 6, bg: '#9CB29A', delay: 0.3 },
  { id: 5, left: '84%', top: '24%', w: 8, h: 8, bg: '#C6B2DF', delay: 0.7 },
  { id: 6, left: '90%', top: '14%', w: 10, h: 5, bg: '#D4AF7A', delay: 1.1 },
  { id: 7, left: '14%', top: '76%', w: 9, h: 6, bg: '#D4AF7A', delay: 0.5 },
  { id: 8, left: '82%', top: '78%', w: 10, h: 6, bg: '#A5B9CC', delay: 0.9 },
];

export default function BirthdayReveal({ onCelebrateClick }) {
  return (
    <section className="reveal-section" aria-label="Birthday Reveal">
      <FloatingAmbientLayer />

      <div className="reveal-confetti-layer" aria-hidden="true">
        {CONFETTI_PIECES.map((c) => (
          <motion.span
            key={c.id}
            className="reveal-confetti-dot"
            style={{
              left: c.left,
              top: c.top,
              width: c.w,
              height: c.h,
              backgroundColor: c.bg,
            }}
            animate={{
              y: [0, -18, 0],
              rotate: [0, 180, 360],
              opacity: [0.45, 0.9, 0.45],
            }}
            transition={{
              duration: 5 + c.delay,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: c.delay,
            }}
          />
        ))}
      </div>

      <motion.div
        className="reveal-card paper-texture"
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="washi-tape washi-tape--gold" style={{ top: -12, left: '14%', transform: 'rotate(-8deg)' }} />
        <div className="washi-tape" style={{ top: -12, right: '14%', transform: 'rotate(7deg)' }} />

        <div className="reveal-corner-flower reveal-corner-flower--tl">
          <PressedFlowerSVG petalColor="#E0EADF" size={38} />
        </div>
        <div className="reveal-corner-flower reveal-corner-flower--br">
          <ButterflySVG color="#C6B2DF" size={38} />
        </div>

        <motion.div
          className="reveal-badge"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <SparkleStarSVG size={15} />
          <span>Best Friend Celebration</span>
        </motion.div>

        <motion.h1
          className="reveal-heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.7 }}
        >
          HAPPY BIRTHDAY, <span className="reveal-heading-accent">LITHANYA!</span> 🎂
        </motion.h1>

        <motion.p
          className="reveal-subheading"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
        >
          Today is all about you! A little collection of our memories, laughter, and unforgettable moments.
        </motion.p>

        <motion.button
          type="button"
          className="btn-scrapbook btn-lavender"
          onClick={onCelebrateClick}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.6 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>LET&apos;S CELEBRATE</span>
          <Sparkles size={18} />
        </motion.button>
      </motion.div>
    </section>
  );
}
