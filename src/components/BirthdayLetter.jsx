import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { BIRTHDAY_LETTER } from '../data/messages';
import { ButterflySVG, PressedFlowerSVG } from './ScrapbookDecorations';
import './BirthdayLetter.css';

export default function BirthdayLetter({ onLetterOpened }) {
  const [envelopeState, setEnvelopeState] = useState('closed'); // 'closed' | 'opening' | 'opened'
  const [typedCount, setTypedCount] = useState(0);

  const fullLetterText = useMemo(() => {
    return [
      BIRTHDAY_LETTER.salutation,
      '',
      ...BIRTHDAY_LETTER.paragraphs.flatMap((p) => [p, '']),
      BIRTHDAY_LETTER.signOff,
    ].join('\n');
  }, []);

  // Typing reveal effect after letter emerges
  useEffect(() => {
    if (envelopeState !== 'opened') return undefined;
    if (typedCount >= fullLetterText.length) return undefined;

    const timer = setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 2, fullLetterText.length));
    }, 24);

    return () => clearTimeout(timer);
  }, [envelopeState, typedCount, fullLetterText]);

  const handleOpenEnvelope = () => {
    if (envelopeState !== 'closed') return;
    setEnvelopeState('opening');

    // Trigger transition to Nanbiye.mp3 when the visitor opens the letter
    if (onLetterOpened) {
      onLetterOpened();
    }

    setTimeout(() => {
      setEnvelopeState('opened');
    }, 850);
  };

  const isFinishedTyping = typedCount >= fullLetterText.length;

  return (
    <section
      id="letter-section"
      className="section-wrapper letter-section"
      aria-label="Personalized Birthday Letter"
    >
      <div className="section-header">
        <span className="section-eyebrow">From Your Best Friend</span>
        <h2 className="section-title">{BIRTHDAY_LETTER.heading}</h2>
        <p className="section-subtitle">
          A heartfelt note written just for you, Lithanya.
        </p>
      </div>

      <div className="envelope-stage">
        <AnimatePresence mode="wait">
          {envelopeState !== 'opened' ? (
            <motion.div
              key="envelope"
              className="envelope-wrapper"
              onClick={handleOpenEnvelope}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenEnvelope();
                }
              }}
              aria-label="Open birthday letter envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.5 }}
              whileHover={envelopeState === 'closed' ? { y: -4 } : {}}
            >
              <div className="envelope-body paper-texture">
                <motion.div
                  className="envelope-flap"
                  animate={
                    envelopeState === 'opening'
                      ? { rotateX: 165, opacity: 0.4 }
                      : { rotateX: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.75, ease: 'easeInOut' }}
                />

                <motion.div
                  className="envelope-seal"
                  animate={
                    envelopeState === 'opening'
                      ? { scale: 0.5, opacity: 0 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.4 }}
                >
                  <MailOpen size={22} />
                </motion.div>

                <div className="envelope-pocket-left" />
                <div className="envelope-pocket-right" />

                <p className="envelope-label">For Lithanya</p>
                <p className="envelope-tap-hint">
                  {envelopeState === 'closed' ? 'Click to open envelope' : 'Opening letter...'}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.article
              key="letter-sheet"
              className="letter-sheet paper-texture"
              initial={{ opacity: 0, y: 42, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="washi-tape washi-tape--gold"
                style={{ top: -12, left: '12%', transform: 'rotate(-6deg)' }}
              />
              <div
                className="washi-tape washi-tape--sage"
                style={{ top: -12, right: '12%', transform: 'rotate(6deg)' }}
              />

              <div className="letter-sheet-header">
                <span className="letter-sheet-title">To My Favourite Best Friend</span>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} aria-hidden="true">
                  <PressedFlowerSVG petalColor="#E5DCF0" size={28} />
                  <ButterflySVG color="#A5B9CC" size={28} />
                </div>
              </div>

              <div className="letter-body-text">
                {fullLetterText.slice(0, typedCount)}
                {!isFinishedTyping && <span className="typing-cursor" aria-hidden="true" />}
              </div>

              <div className="letter-actions">
                {!isFinishedTyping ? (
                  <button
                    type="button"
                    className="letter-skip-btn"
                    onClick={() => setTypedCount(fullLetterText.length)}
                  >
                    Show full letter
                  </button>
                ) : (
                  <button
                    type="button"
                    className="letter-skip-btn"
                    onClick={() => setTypedCount(0)}
                  >
                    Replay typing
                  </button>
                )}
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
