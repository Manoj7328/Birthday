import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ButterflySVG,
  FloatingAmbientLayer,
  PressedFlowerSVG,
  SparkleStarSVG,
} from './ScrapbookDecorations';
import './GiftOpening.css';

const BURST_PARTICLES = [
  { id: 1, x: -110, y: -130, type: 'star', color: '#D4AF7A', size: 22 },
  { id: 2, x: 105, y: -120, type: 'butterfly', color: '#C6B2DF', size: 32 },
  { id: 3, x: -65, y: -165, type: 'flower', color: '#DCE6EF', size: 26 },
  { id: 4, x: 70, y: -160, type: 'star', color: '#D4AF7A', size: 18 },
  { id: 5, x: -135, y: -60, type: 'butterfly', color: '#A5B9CC', size: 28 },
  { id: 6, x: 135, y: -65, type: 'flower', color: '#E0EADF', size: 26 },
  { id: 7, x: 0, y: -185, type: 'star', color: '#C6B2DF', size: 24 },
  { id: 8, x: -30, y: -115, type: 'star', color: '#D4AF7A', size: 16 },
  { id: 9, x: 35, y: -110, type: 'star', color: '#D4AF7A', size: 16 },
];

export default function GiftOpening({ onStartMusic, onOpenComplete }) {
  // stages: 'idle' -> 'untying' -> 'opening' -> 'done'
  const [stage, setStage] = useState('idle');

  const handleOpenGift = () => {
    if (stage !== 'idle') return;
    // Start Tamil background music immediately on user click
    if (onStartMusic) onStartMusic();

    setStage('untying');

    setTimeout(() => {
      setStage('opening');
    }, 1050);

    setTimeout(() => {
      setStage('done');
      if (onOpenComplete) onOpenComplete();
    }, 2650);
  };

  const isUntying = stage === 'untying' || stage === 'opening' || stage === 'done';
  const isOpening = stage === 'opening' || stage === 'done';

  return (
    <motion.section
      className="gift-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: stage === 'done' ? 0 : 1 }}
      transition={{ duration: 0.7 }}
      aria-label="Interactive Birthday Gift"
    >
      <FloatingAmbientLayer />

      <div className="gift-content">
        <motion.p
          className="gift-intro-text"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          A little surprise for someone very special...
        </motion.p>

        {/* 3D Gift Box */}
        <motion.div
          className="gift-box-scene"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="gift-floor-shadow" />

          {/* Warm inner glow when box opens */}
          <AnimatePresence>
            {isOpening && (
              <motion.div
                className="gift-glow-aura"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1.35 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
              />
            )}
          </AnimatePresence>

          {/* Sparkling particles & floating elements bursting out */}
          <AnimatePresence>
            {isOpening &&
              BURST_PARTICLES.map((p, idx) => (
                <motion.div
                  key={p.id}
                  className="gift-sparkle-particle"
                  initial={{ x: 0, y: 0, scale: 0.2, opacity: 0, rotate: 0 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    scale: 1,
                    opacity: [0, 1, 0.95, 0],
                    rotate: idx % 2 === 0 ? 25 : -25,
                  }}
                  transition={{
                    duration: 1.5,
                    delay: idx * 0.05,
                    ease: 'easeOut',
                  }}
                >
                  {p.type === 'star' && <SparkleStarSVG color={p.color} size={p.size} />}
                  {p.type === 'butterfly' && <ButterflySVG color={p.color} size={p.size} />}
                  {p.type === 'flower' && <PressedFlowerSVG petalColor={p.color} size={p.size} />}
                </motion.div>
              ))}
          </AnimatePresence>

          {/* Gift Box Lid + Lavender Bow */}
          <motion.div
            className="gift-box-lid"
            animate={
              isOpening
                ? {
                    y: -78,
                    x: -24,
                    rotate: -28,
                    opacity: 0.15,
                  }
                : { y: 0, x: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Lid Ribbon */}
            <motion.div
              className="gift-lid-ribbon"
              animate={
                isUntying
                  ? { y: 120, opacity: 0, scaleY: 0.7 }
                  : { y: 0, opacity: 1, scaleY: 1 }
              }
              transition={{ duration: 0.85, delay: 0.25, ease: 'easeIn' }}
            />

            {/* Soft Lavender Bow */}
            <motion.div
              className="gift-bow-wrapper"
              animate={
                isUntying
                  ? {
                      y: -26,
                      scale: 0.75,
                      opacity: 0,
                      rotate: 16,
                    }
                  : { y: 0, scale: 1, opacity: 1, rotate: 0 }
              }
              transition={{ duration: 0.85, ease: 'easeInOut' }}
            >
              <motion.div
                className="bow-loop bow-loop--left"
                animate={isUntying ? { rotate: -55, scaleX: 0.6 } : { rotate: -18, scaleX: 1 }}
                transition={{ duration: 0.6 }}
              />
              <motion.div
                className="bow-loop bow-loop--right"
                animate={isUntying ? { rotate: 55, scaleX: 0.6 } : { rotate: 18, scaleX: 1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="bow-tail bow-tail--left" />
              <div className="bow-tail bow-tail--right" />
              <div className="bow-knot" />
            </motion.div>
          </motion.div>

          {/* Gift Box Base */}
          <motion.div
            className="gift-box-base"
            animate={
              stage === 'idle'
                ? { y: [0, -4, 0] }
                : isOpening
                ? { scale: 1.03 }
                : { y: 0 }
            }
            transition={
              stage === 'idle'
                ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.6 }
            }
          >
            {/* Horizontal ribbon */}
            <motion.div
              className="gift-ribbon-horizontal"
              animate={
                isUntying
                  ? { y: 95, opacity: 0, rotate: -6 }
                  : { y: 0, opacity: 1, rotate: 0 }
              }
              transition={{ duration: 0.9, delay: 0.15, ease: 'easeIn' }}
            />
            {/* Vertical ribbon */}
            <motion.div
              className="gift-ribbon-vertical"
              animate={
                isUntying
                  ? { y: 140, opacity: 0, rotate: 8 }
                  : { y: 0, opacity: 1, rotate: 0 }
              }
              transition={{ duration: 0.95, delay: 0.22, ease: 'easeIn' }}
            />
          </motion.div>
        </motion.div>

        <motion.p
          className="gift-ready-label"
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === 'idle' ? 1 : 0.35 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          READY TO OPEN YOUR SURPRISE?
        </motion.p>

        <motion.button
          type="button"
          className="btn-scrapbook gift-open-btn animate-glow-pulse"
          onClick={handleOpenGift}
          disabled={stage !== 'idle'}
          whileHover={stage === 'idle' ? { scale: 1.04 } : {}}
          whileTap={stage === 'idle' ? { scale: 0.97 } : {}}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          {stage === 'idle'
            ? 'OPEN YOUR GIFT 🎀'
            : stage === 'untying'
            ? 'Untying the ribbon...'
            : 'Opening your surprise... ✨'}
        </motion.button>
      </div>
    </motion.section>
  );
}
