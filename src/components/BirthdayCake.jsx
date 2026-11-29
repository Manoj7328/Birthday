import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SparkleStarSVG } from './ScrapbookDecorations';
import './BirthdayCake.css';

const CONFETTI_BURST = [
  { id: 1, x: -160, y: -120, color: '#C6B2DF', w: 10, h: 6 },
  { id: 2, x: -115, y: -155, color: '#D4AF7A', w: 8, h: 8 },
  { id: 3, x: -60, y: -175, color: '#A5B9CC', w: 11, h: 5 },
  { id: 4, x: 0, y: -185, color: '#9CB29A', w: 9, h: 7 },
  { id: 5, x: 65, y: -170, color: '#C6B2DF', w: 10, h: 6 },
  { id: 6, x: 120, y: -150, color: '#D4AF7A', w: 8, h: 8 },
  { id: 7, x: 165, y: -115, color: '#A5B9CC', w: 10, h: 5 },
  { id: 8, x: -140, y: -45, color: '#D4AF7A', w: 9, h: 6 },
  { id: 9, x: 145, y: -50, color: '#9CB29A', w: 9, h: 6 },
  { id: 10, x: -85, y: -95, color: '#C99898', w: 7, h: 7 },
  { id: 11, x: 90, y: -95, color: '#C6B2DF', w: 8, h: 6 },
];

const WISH_POPUPS = [
  { id: 'p1', text: 'Make a Beautiful Wish! ✨', left: '8%', top: '20%', variant: 'lavender', delay: 0.1 },
  { id: 'p2', text: 'Happy Birthday, Lithanya! 🎂', right: '8%', top: '24%', variant: 'gold', delay: 0.35 },
  { id: 'p3', text: 'Keep Smiling! 🌸', left: '14%', bottom: '24%', variant: 'sage', delay: 0.6 },
  { id: 'p4', text: 'Shine Bright Always! 🌟', right: '12%', bottom: '20%', variant: 'blue', delay: 0.85 },
];

const WISH_BALLOONS = [
  { id: 'b1', left: '10%', color: '#D8C7EB', delay: 0, duration: 4.6 },
  { id: 'b2', left: '24%', color: '#F2E4C9', delay: 0.3, duration: 5.0 },
  { id: 'b3', left: '44%', color: '#DCE6EF', delay: 0.15, duration: 4.8 },
  { id: 'b4', left: '66%', color: '#E0EADF', delay: 0.4, duration: 5.2 },
  { id: 'b5', left: '82%', color: '#D8C7EB', delay: 0.2, duration: 4.7 },
  { id: 'b6', left: '92%', color: '#F0DFDF', delay: 0.5, duration: 5.1 },
];

const GLOBAL_CONFETTI = Array.from({ length: 24 }, (_, idx) => ({
  id: `gc-${idx}`,
  left: `${4 + idx * 4}%`,
  color: ['#C6B2DF', '#D4AF7A', '#A5B9CC', '#9CB29A', '#C99898'][idx % 5],
  w: idx % 2 === 0 ? 10 : 7,
  h: idx % 3 === 0 ? 10 : 6,
  delay: (idx % 6) * 0.18,
  duration: 3.2 + (idx % 4) * 0.45,
}));

const CELEBRATION_STARS = [
  { id: 'st1', left: '18%', top: '34%', size: 22, delay: 0.1 },
  { id: 'st2', left: '82%', top: '36%', size: 24, delay: 0.25 },
  { id: 'st3', left: '32%', top: '16%', size: 18, delay: 0.4 },
  { id: 'st4', left: '68%', top: '14%', size: 20, delay: 0.3 },
  { id: 'st5', left: '50%', top: '28%', size: 26, delay: 0.15 },
];

export default function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [showGrandCelebration, setShowGrandCelebration] = useState(false);

  useEffect(() => {
    if (!showGrandCelebration) return undefined;
    const timer = setTimeout(() => {
      setShowGrandCelebration(false);
    }, 5400);
    return () => clearTimeout(timer);
  }, [showGrandCelebration, burstKey]);

  const handleMakeWish = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setBurstKey((k) => k + 1);
    setShowGrandCelebration(true);
  };

  return (
    <section className="section-wrapper" aria-label="Interactive Birthday Cake">
      {/* Non-blocking Grand Celebration Overlay */}
      <AnimatePresence>
        {showGrandCelebration && (
          <div key={`grand-${burstKey}`} className="wish-celebration-overlay" aria-hidden="true">
            {/* Falling Confetti */}
            {GLOBAL_CONFETTI.map((c, idx) => (
              <motion.span
                key={c.id}
                className="wish-confetti-global"
                style={{
                  left: c.left,
                  width: c.w,
                  height: c.h,
                  backgroundColor: c.color,
                }}
                initial={{ y: -20, opacity: 1, rotate: 0 }}
                animate={{
                  y: '105vh',
                  x: idx % 2 === 0 ? [0, 24, -18, 12] : [0, -24, 18, -12],
                  opacity: [1, 1, 0.85, 0],
                  rotate: idx % 2 === 0 ? 380 : -380,
                }}
                transition={{ duration: c.duration, delay: c.delay, ease: 'easeIn' }}
              />
            ))}

            {/* Rising Balloons */}
            {WISH_BALLOONS.map((b) => (
              <motion.div
                key={b.id}
                className="wish-balloon"
                style={{ left: b.left, backgroundColor: b.color }}
                initial={{ y: 0, opacity: 0.95 }}
                animate={{ y: '-120vh', x: [0, 16, -14, 10], opacity: [0.95, 1, 0.9, 0] }}
                transition={{ duration: b.duration, delay: b.delay, ease: 'easeOut' }}
              />
            ))}

            {/* Twinkling Stars */}
            {CELEBRATION_STARS.map((st) => (
              <motion.div
                key={st.id}
                style={{ position: 'absolute', left: st.left, top: st.top }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.35, 0.9, 1.2, 0], opacity: [0, 1, 0.9, 1, 0], rotate: 120 }}
                transition={{ duration: 2.6, delay: st.delay }}
              >
                <SparkleStarSVG color="#D4AF7A" size={st.size} />
              </motion.div>
            ))}

            {/* Birthday-Themed Animated Popups */}
            {WISH_POPUPS.map((pop) => (
              <motion.div
                key={pop.id}
                className={`wish-popup-badge wish-popup-badge--${pop.variant}`}
                style={{
                  left: pop.left,
                  right: pop.right,
                  top: pop.top,
                  bottom: pop.bottom,
                }}
                initial={{ scale: 0.5, opacity: 0, y: 18 }}
                animate={{
                  scale: [0.5, 1.08, 1, 1, 0.92],
                  opacity: [0, 1, 1, 1, 0],
                  y: [18, -6, 0, -10, -24],
                }}
                transition={{ duration: 4.2, delay: pop.delay, ease: 'easeOut' }}
              >
                {pop.text}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="section-header">
        <span className="section-eyebrow">Birthday Wish</span>
        <h2 className="section-title">TIME TO MAKE A WISH! 🎂</h2>
        <p className="section-subtitle">
          Tap the button below to blow out the candles and send your birthday wish into the sky.
        </p>
      </div>

      <div className="cake-stage paper-texture">
        {/* Local Confetti Burst */}
        <AnimatePresence>
          {!candlesLit && (
            <div key={burstKey} className="cake-confetti-burst" aria-hidden="true">
              {CONFETTI_BURST.map((piece, idx) => (
                <motion.span
                  key={piece.id}
                  className="cake-confetti-piece"
                  style={{
                    width: piece.w,
                    height: piece.h,
                    backgroundColor: piece.color,
                  }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
                  animate={{
                    x: piece.x,
                    y: piece.y,
                    opacity: [1, 1, 0],
                    scale: 1.15,
                    rotate: idx % 2 === 0 ? 220 : -220,
                  }}
                  transition={{ duration: 1.4, ease: 'easeOut', delay: idx * 0.03 }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Cream, Lavender & Champagne-Gold Cake */}
        <div className="cake-container">
          <div className={`cake-glow ${!candlesLit ? 'cake-glow--dim' : ''}`} />

          <div className="cake-candles-row">
            {[0, 1, 2, 3, 4].map((candleIdx) => (
              <div key={candleIdx} className="cake-candle">
                <div className="cake-wick" />
                <AnimatePresence>
                  {candlesLit ? (
                    <motion.div
                      key="flame"
                      className="cake-flame animate-flame"
                      exit={{ scale: 0, opacity: 0, y: -6 }}
                      transition={{ duration: 0.35, delay: candleIdx * 0.05 }}
                    />
                  ) : (
                    <motion.div
                      key="smoke"
                      className="cake-smoke"
                      initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                      animate={{ opacity: 0, y: -28, scale: 2.2 }}
                      transition={{ duration: 1.1, delay: candleIdx * 0.05 }}
                    />
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="cake-tier-top">
            <div className="cake-icing-top" />
          </div>

          <div className="cake-tier-bottom">
            <div className="cake-icing-bottom" />
            <div className="cake-pearls" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, idx) => (
                <span key={idx} className="cake-pearl" />
              ))}
            </div>
          </div>

          <div className="cake-plate" />
        </div>

        <motion.button
          type="button"
          className="btn-scrapbook btn-lavender"
          onClick={handleMakeWish}
          disabled={!candlesLit}
          whileHover={candlesLit ? { scale: 1.04 } : {}}
          whileTap={candlesLit ? { scale: 0.97 } : {}}
        >
          <span>{candlesLit ? 'MAKE A WISH ✨' : 'Wish Sent! ✨'}</span>
          <Sparkles size={18} />
        </motion.button>

        <AnimatePresence>
          {!candlesLit && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="cake-wish-message">
                Close your eyes, make a wish, and let this new year bring you endless happiness!
              </p>
              <button
                type="button"
                className="cake-relight-btn"
                onClick={() => {
                  setCandlesLit(true);
                  setShowGrandCelebration(false);
                }}
              >
                Light candles again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
