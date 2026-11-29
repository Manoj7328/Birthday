import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import {
  BIRTHDAY_NOTES,
  FAVOURITE_REASONS,
  HIDDEN_SURPRISE,
} from '../data/messages';
import { ButterflySVG, PressedFlowerSVG, SparkleStarSVG } from './ScrapbookDecorations';
import './BirthdayNotes.css';

const FLYING_BUTTERFLIES = [
  { id: 1, startX: '-8vw', startY: '72vh', endX: '108vw', endY: '18vh', size: 38, color: '#C6B2DF', duration: 3.8, delay: 0 },
  { id: 2, startX: '108vw', startY: '68vh', endX: '-10vw', endY: '22vh', size: 34, color: '#A5B9CC', duration: 4.1, delay: 0.15 },
  { id: 3, startX: '12vw', startY: '104vh', endX: '84vw', endY: '-10vh', size: 42, color: '#D4AF7A', duration: 3.9, delay: 0.08 },
  { id: 4, startX: '86vw', startY: '104vh', endX: '18vw', endY: '-12vh', size: 32, color: '#9CB29A', duration: 4.3, delay: 0.25 },
  { id: 5, startX: '-6vw', startY: '42vh', endX: '106vw', endY: '58vh', size: 30, color: '#E5DCF0', duration: 3.5, delay: 0.2 },
  { id: 6, startX: '106vw', startY: '36vh', endX: '-8vw', endY: '64vh', size: 36, color: '#D4AF7A', duration: 4.0, delay: 0.35 },
  { id: 7, startX: '36vw', startY: '106vh', endX: '64vw', endY: '-10vh', size: 35, color: '#C6B2DF', duration: 3.7, delay: 0.12 },
  { id: 8, startX: '62vw', startY: '106vh', endX: '28vw', endY: '-12vh', size: 28, color: '#A5B9CC', duration: 4.2, delay: 0.3 },
  { id: 9, startX: '-8vw', startY: '84vh', endX: '92vw', endY: '8vh', size: 33, color: '#C99898', duration: 4.4, delay: 0.4 },
  { id: 10, startX: '108vw', startY: '82vh', endX: '10vw', endY: '12vh', size: 31, color: '#9CB29A', duration: 3.9, delay: 0.28 },
];

const FLIGHT_SPARKLES = [
  { id: 's1', x: '22vw', y: '34vh', size: 18, delay: 0.1 },
  { id: 's2', x: '48vw', y: '24vh', size: 22, delay: 0.25 },
  { id: 's3', x: '74vw', y: '38vh', size: 16, delay: 0.4 },
  { id: 's4', x: '35vw', y: '62vh', size: 20, delay: 0.2 },
  { id: 's5', x: '64vw', y: '56vh', size: 18, delay: 0.35 },
  { id: 's6', x: '50vw', y: '46vh', size: 24, delay: 0.15 },
];

export default function BirthdayNotes() {
  const [revealedCards, setRevealedCards] = useState({});
  const [showHiddenNote, setShowHiddenNote] = useState(false);
  const [flightBurstId, setFlightBurstId] = useState(0);
  const [isFlying, setIsFlying] = useState(false);

  const toggleReason = (id) => {
    setRevealedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (!isFlying) return undefined;
    const timer = setTimeout(() => {
      setIsFlying(false);
    }, 4600);
    return () => clearTimeout(timer);
  }, [isFlying, flightBurstId]);

  const handleButterflyTap = () => {
    setFlightBurstId((prev) => prev + 1);
    setIsFlying(true);
    if (!showHiddenNote) {
      setTimeout(() => {
        setShowHiddenNote(true);
      }, 420);
    }
  };

  return (
    <section className="section-wrapper" aria-label="Birthday Wish Notes">
      {/* Flying Butterflies & Sparkles Overlay */}
      <AnimatePresence>
        {isFlying && (
          <div key={flightBurstId} className="butterfly-flight-overlay" aria-hidden="true">
            {FLYING_BUTTERFLIES.map((b, idx) => (
              <motion.div
                key={b.id}
                className="flying-butterfly-item"
                initial={{
                  x: b.startX,
                  y: b.startY,
                  scale: 0.45,
                  opacity: 0,
                  rotate: idx % 2 === 0 ? -18 : 18,
                }}
                animate={{
                  x: b.endX,
                  y: b.endY,
                  scale: [0.5, 1.1, 0.95, 1.05],
                  opacity: [0, 1, 1, 0],
                  rotate: idx % 2 === 0 ? [0, 14, -10, 12] : [0, -14, 10, -12],
                }}
                transition={{
                  duration: b.duration,
                  delay: b.delay,
                  ease: 'easeInOut',
                }}
              >
                <ButterflySVG color={b.color} size={b.size} />
              </motion.div>
            ))}

            {FLIGHT_SPARKLES.map((sp) => (
              <motion.div
                key={sp.id}
                className="flying-sparkle-item"
                style={{ left: sp.x, top: sp.y }}
                initial={{ scale: 0, opacity: 0, rotate: 0 }}
                animate={{
                  scale: [0, 1.3, 0.8, 0],
                  opacity: [0, 1, 0.9, 0],
                  rotate: 90,
                }}
                transition={{ duration: 2.1, delay: sp.delay, ease: 'easeOut' }}
              >
                <SparkleStarSVG color="#D4AF7A" size={sp.size} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="section-header">
        <span className="section-eyebrow">Scrapbook Wishes</span>
        <h2 className="section-title">Little Notes for You</h2>
        <p className="section-subtitle">
          Handpicked birthday wishes pinned onto cream paper, lavender notes, and pressed flowers.
        </p>
      </div>

      <div className="notes-grid">
        {BIRTHDAY_NOTES.map((note, idx) => (
          <motion.article
            key={note.id}
            className={`scrap-note paper-texture scrap-note--${note.variant}`}
            style={{ transform: `rotate(${note.rotate}deg)` }}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
          >
            {note.variant !== 'lavender' && (
              <div
                className={`washi-tape ${idx % 2 === 0 ? 'washi-tape--gold' : ''}`}
                style={{ top: -11, left: '50%', transform: 'translateX(-50%) rotate(-2deg)' }}
              />
            )}

            {note.variant === 'polaroid' ? (
              <div>
                <div className="scrap-note--polaroid-inner">
                  <span className="scrap-note-tag">{note.tag}</span>
                  <p className="scrap-note-text">{note.message}</p>
                </div>
                <div className="scrap-note-footer">
                  <SparkleStarSVG size={18} />
                </div>
              </div>
            ) : (
              <>
                <div>
                  <div className="scrap-note-tag">{note.tag}</div>
                  <p className="scrap-note-text">{note.message}</p>
                </div>
                <div className="scrap-note-footer">
                  {idx % 2 === 0 ? (
                    <PressedFlowerSVG petalColor="#DCE6EF" size={26} />
                  ) : (
                    <ButterflySVG color="#C6B2DF" size={26} />
                  )}
                </div>
              </>
            )}
          </motion.article>
        ))}
      </div>

      {/* Interactive Reasons Why You Are My Favourite Best Friend */}
      <div className="reasons-block">
        <h3 className="reasons-subheading">Why You Are My Favourite Best Friend</h3>
        <p className="reasons-hint">Tap any scrapbook card to reveal a note</p>

        <div className="reasons-grid">
          {FAVOURITE_REASONS.map((reason) => {
            const isOpen = !!revealedCards[reason.id];
            return (
              <motion.button
                key={reason.id}
                type="button"
                className={`reason-card reason-card--${reason.color}`}
                onClick={() => toggleReason(reason.id)}
                whileTap={{ scale: 0.97 }}
                aria-expanded={isOpen}
              >
                <AnimatePresence mode="wait">
                  {!isOpen ? (
                    <motion.div
                      key="front"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="reason-front-title">{reason.frontTitle}</div>
                      <span className="reason-tap-pill">Tap to open</span>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="back"
                      className="reason-back-text"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      {reason.backMessage}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        {/* Hidden Butterfly Surprise Trigger */}
        <div style={{ textAlign: 'center' }}>
          <motion.button
            type="button"
            className="hidden-surprise-trigger"
            onClick={handleButterflyTap}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            aria-expanded={showHiddenNote}
          >
            <Sparkles size={15} />
            <span>
              {showHiddenNote
                ? 'Tap again for more butterflies!'
                : 'Psst... tap the little butterfly'}
            </span>
            <ButterflySVG color="#D4AF7A" size={20} />
          </motion.button>

          <AnimatePresence>
            {showHiddenNote && (
              <motion.div
                className="hidden-surprise-box"
                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <h4 className="hidden-surprise-title">{HIDDEN_SURPRISE.title}</h4>
                <p className="hidden-surprise-msg">{HIDDEN_SURPRISE.message}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
