import React from 'react';
import { motion } from 'framer-motion';

export function ButterflySVG({ color = '#C6B2DF', accent = '#D4AF7A', size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M31 32C24 20 10 14 8 24C6 33 17 37 28 35"
        fill={color}
        fillOpacity="0.82"
        stroke={accent}
        strokeWidth="1.4"
      />
      <path
        d="M33 32C40 20 54 14 56 24C58 33 47 37 36 35"
        fill={color}
        fillOpacity="0.82"
        stroke={accent}
        strokeWidth="1.4"
      />
      <path
        d="M30 35C22 36 14 45 19 50C24 55 30 46 31 37"
        fill={color}
        fillOpacity="0.68"
        stroke={accent}
        strokeWidth="1.2"
      />
      <path
        d="M34 35C42 36 50 45 45 50C40 55 34 46 33 37"
        fill={color}
        fillOpacity="0.68"
        stroke={accent}
        strokeWidth="1.2"
      />
      <rect x="30.5" y="23" width="3" height="20" rx="1.5" fill="#62586D" />
      <path
        d="M31.5 23C29 18 26 17 24 18M32.5 23C35 18 38 17 40 18"
        stroke="#62586D"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PressedFlowerSVG({ petalColor = '#DCE6EF', centerColor = '#D4AF7A', size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="32"
          cy="17"
          rx="6.5"
          ry="12"
          fill={petalColor}
          fillOpacity="0.9"
          stroke="#9CB29A"
          strokeWidth="0.9"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="6" fill={centerColor} />
      <circle cx="32" cy="32" r="2.5" fill="#FFFDF9" fillOpacity="0.8" />
    </svg>
  );
}

export function SparkleStarSVG({ color = '#D4AF7A', size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 2L19.2 12.8L30 16L19.2 19.2L16 30L12.8 19.2L2 16L12.8 12.8L16 2Z"
        fill={color}
        fillOpacity="0.88"
      />
    </svg>
  );
}

const AMBIENT_ITEMS = [
  { id: 'b1', type: 'butterfly', top: '12%', left: '8%', size: 34, delay: 0, color: '#C6B2DF' },
  { id: 'f1', type: 'flower', top: '20%', right: '10%', size: 30, delay: 1.2, color: '#E0EADF' },
  { id: 's1', type: 'star', top: '16%', left: '24%', size: 18, delay: 0.6 },
  { id: 's2', type: 'star', top: '28%', right: '22%', size: 22, delay: 1.8 },
  { id: 'b2', type: 'butterfly', bottom: '18%', right: '9%', size: 38, delay: 2.1, color: '#A5B9CC' },
  { id: 'f2', type: 'flower', bottom: '15%', left: '9%', size: 28, delay: 0.9, color: '#E5DCF0' },
  { id: 's3', type: 'star', bottom: '28%', left: '19%', size: 16, delay: 1.4 },
  { id: 's4', type: 'star', top: '48%', right: '6%', size: 17, delay: 2.5 },
];

export function FloatingAmbientLayer() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
      }}
      aria-hidden="true"
    >
      {AMBIENT_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          style={{
            position: 'absolute',
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
            opacity: 0.72,
          }}
          animate={{
            y: [0, -14, 0],
            rotate: item.type === 'butterfly' ? [-4, 5, -4] : [0, 8, 0],
          }}
          transition={{
            duration: 5.5 + item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: item.delay * 0.4,
          }}
        >
          {item.type === 'butterfly' && <ButterflySVG color={item.color} size={item.size} />}
          {item.type === 'flower' && <PressedFlowerSVG petalColor={item.color} size={item.size} />}
          {item.type === 'star' && <SparkleStarSVG size={item.size} />}
        </motion.div>
      ))}
    </div>
  );
}
