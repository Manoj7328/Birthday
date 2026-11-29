import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { FRIENDSHIP_PHOTOS } from '../data/photos';
import { ButterflySVG, PressedFlowerSVG } from './ScrapbookDecorations';
import './PhotoSlideshow.css';

export default function PhotoSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState(1);
  const [failedImages, setFailedImages] = useState({});

  const total = FRIENDSHIP_PHOTOS.length;
  const currentPhoto = FRIENDSHIP_PHOTOS[currentIndex];

  useEffect(() => {
    if (!isPlaying || total <= 1) return undefined;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPlaying, total]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx) => {
    setDirection(idx >= currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="slideshow-section" className="section-wrapper slideshow-section" aria-label="Friendship Photo Slideshow">
      <div className="section-header">
        <span className="section-eyebrow">Her Special Moments</span>
        <h2 className="section-title">A Little Journey Through Your Memories</h2>
        <p className="section-subtitle">
          Celebrating your childhood smiles, cherished family moments, friendships, and every chapter that made you shine.
        </p>
      </div>

      <div className="slideshow-stage paper-texture">
        <div
          className="washi-tape washi-tape--sage"
          style={{ top: -12, left: '10%', transform: 'rotate(-6deg)' }}
        />
        <div
          className="washi-tape washi-tape--gold"
          style={{ top: -12, right: '10%', transform: 'rotate(5deg)' }}
        />

        <div
          style={{ position: 'absolute', bottom: 16, left: 16, opacity: 0.75, pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <PressedFlowerSVG petalColor="#DCE6EF" size={32} />
        </div>
        <div
          style={{ position: 'absolute', top: 18, right: 18, opacity: 0.8, pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <ButterflySVG color="#C6B2DF" size={32} />
        </div>

        <div className="polaroid-frame">
          <div className="polaroid-viewport">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPhoto.id}
                custom={direction}
                className="polaroid-slide-inner"
                initial={{ opacity: 0, x: direction > 0 ? 36 : -36, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction > 0 ? -36 : 36, scale: 0.98 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {failedImages[currentPhoto.id] ? (
                  <div className="polaroid-placeholder">
                    <div className="polaroid-placeholder-icon">
                      <Camera size={26} />
                    </div>
                    <p className="polaroid-placeholder-title">
                      Lithanya&apos;s Memory #{currentPhoto.id}
                    </p>
                    <p className="polaroid-placeholder-hint">
                      Add <code>photo{currentPhoto.id}.jpeg</code> to{' '}
                      <code>public/assets/photos/</code>
                    </p>
                  </div>
                ) : (
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.caption}
                    className="polaroid-photo polaroid-photo-zoom"
                    onError={() => handleImageError(currentPhoto.id)}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="polaroid-meta">
            <span>{currentPhoto.date}</span>
            <span className="polaroid-tag">{currentPhoto.tag}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={currentPhoto.id}
              className="polaroid-caption"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              &ldquo;{currentPhoto.caption}&rdquo;
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="slideshow-controls">
          <button
            type="button"
            className="slide-ctrl-btn"
            onClick={handlePrev}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={18} />
            <span>Prev</span>
          </button>

          <button
            type="button"
            className="slide-ctrl-btn slide-ctrl-btn--primary"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause slideshow' : 'Resume slideshow'}
          >
            {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            <span>{isPlaying ? 'Pause' : 'Resume'}</span>
          </button>

          <button
            type="button"
            className="slide-ctrl-btn"
            onClick={handleNext}
            aria-label="Next photograph"
          >
            <span>Next</span>
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="slideshow-dots" role="tablist" aria-label="Choose photograph">
          {FRIENDSHIP_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className={`slideshow-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => handleSelect(index)}
              aria-label={`View photo ${index + 1}`}
              aria-selected={index === currentIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
