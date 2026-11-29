import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { ButterflySVG, PressedFlowerSVG } from './ScrapbookDecorations';
import './GrandFinale.css';

const FIREWORK_COLORS = ['#C6B2DF', '#D4AF7A', '#A5B9CC', '#9CB29A', '#E6CCA0', '#C99898'];

const BALLOONS = [
  { id: 1, left: '8%', color: '#D8C7EB', delay: 0, duration: 11 },
  { id: 2, left: '20%', color: '#F2E4C9', delay: 2.2, duration: 13 },
  { id: 3, left: '78%', color: '#DCE6EF', delay: 1.1, duration: 12 },
  { id: 4, left: '89%', color: '#E0EADF', delay: 3.4, duration: 14 },
];

export default function GrandFinale({ onReplay }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const createBurst = (x, y) => {
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const count = prefersReduced ? 14 : 34;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.6 + Math.random() * 3.6;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          radius: 1.8 + Math.random() * 2.2,
          color,
        });
      }
    };

    // Initial celebratory bursts
    createBurst(canvas.width * 0.25, canvas.height * 0.28);
    createBurst(canvas.width * 0.75, canvas.height * 0.25);

    const burstInterval = setInterval(
      () => {
        const rx = canvas.width * (0.15 + Math.random() * 0.7);
        const ry = canvas.height * (0.15 + Math.random() * 0.45);
        createBurst(rx, ry);
      },
      prefersReduced ? 2600 : 950
    );

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter((p) => p.alpha > 0.03);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035; // gentle gravity
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(burstInterval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="finale-section" aria-label="Grand Fireworks Celebration">
      <canvas ref={canvasRef} className="finale-canvas" aria-hidden="true" />

      <div className="finale-balloons" aria-hidden="true">
        {BALLOONS.map((b) => (
          <motion.div
            key={b.id}
            className="finale-balloon"
            style={{ left: b.left, backgroundColor: b.color }}
            animate={{ y: [0, -760], x: [0, 14, -12, 0] }}
            transition={{
              duration: b.duration,
              repeat: Infinity,
              delay: b.delay,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <motion.div
        className="finale-card paper-texture"
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
      >
        <div
          style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}
          aria-hidden="true"
        >
          <PressedFlowerSVG petalColor="#E0EADF" size={30} />
          <ButterflySVG color="#C6B2DF" size={30} />
          <PressedFlowerSVG petalColor="#DCE6EF" size={30} />
        </div>

        <h2 className="finale-heading">HAPPY BIRTHDAY, LITHANYA! 🎉</h2>

        <p className="finale-sub">
          Cheers to another year of happiness, laughter, adventures, and unforgettable BEST FRIEND memories!
        </p>

        <div className="finale-message-box">
          No matter how long we go, you will always be my Best Friend.
        </div>

        <motion.button
          type="button"
          className="btn-scrapbook"
          onClick={onReplay}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <RotateCcw size={18} />
          <span>REPLAY OUR MEMORIES ❤️</span>
        </motion.button>
      </motion.div>
    </section>
  );
}
