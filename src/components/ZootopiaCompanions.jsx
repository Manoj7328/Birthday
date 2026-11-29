import React from 'react';
import { motion } from 'framer-motion';
import './ZootopiaCompanions.css';

function FoxCompanionSVG() {
  return (
    <svg
      width="112"
      height="136"
      viewBox="0 0 112 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Fluffy Tail */}
      <path
        d="M84 114C102 108 109 91 102 77C96 67 84 74 79 90"
        fill="#D98A54"
        stroke="#B76D3C"
        strokeWidth="1.5"
      />
      <path d="M98 78C103 82 103 89 96 93C94 87 95 82 98 78Z" fill="#FAF2E6" />

      {/* Sage Green Shirt Body */}
      <path
        d="M34 80C34 72 72 72 72 80L76 118C76 122 30 122 30 118L34 80Z"
        fill="#8FA98D"
        stroke="#6B8569"
        strokeWidth="1.5"
      />
      {/* Shirt Collar & Dark Tie */}
      <path d="M44 74L53 84L62 74" fill="#A9C0A7" stroke="#6B8569" strokeWidth="1.2" />
      <path d="M51 82H55L57 104L53 109L49 104L51 82Z" fill="#4F5D73" />

      {/* Waving Paw */}
      <g className="companion-paw-wave">
        <path
          d="M32 86C22 80 18 70 22 63C26 57 34 62 36 74"
          fill="#D98A54"
          stroke="#B76D3C"
          strokeWidth="1.4"
        />
      </g>

      {/* Fox Ears */}
      <path d="M30 40L22 14L44 28Z" fill="#D98A54" stroke="#B76D3C" strokeWidth="1.4" />
      <path d="M31 35L26 19L40 28Z" fill="#FAF2E6" />
      <path d="M76 40L84 14L62 28Z" fill="#D98A54" stroke="#B76D3C" strokeWidth="1.4" />
      <path d="M75 35L80 19L66 28Z" fill="#FAF2E6" />

      {/* Fox Head */}
      <ellipse cx="53" cy="50" rx="26" ry="23" fill="#D98A54" stroke="#B76D3C" strokeWidth="1.4" />
      {/* Cream Cheeks & Muzzle */}
      <path
        d="M28 52C34 49 44 53 53 53C62 53 72 49 78 52C76 66 66 73 53 73C40 73 30 66 28 52Z"
        fill="#FAF2E6"
      />
      {/* Relaxed Friendly Eyes */}
      <ellipse cx="43" cy="46" rx="3.4" ry="4" fill="#3B3344" className="companion-eye" />
      <ellipse cx="63" cy="46" rx="3.4" ry="4" fill="#3B3344" className="companion-eye" />
      <circle cx="44.2" cy="44.6" r="1.2" fill="#FFFDF9" />
      <circle cx="64.2" cy="44.6" r="1.2" fill="#FFFDF9" />
      {/* Nose & Smile */}
      <ellipse cx="53" cy="56" rx="4.2" ry="3" fill="#3B3344" />
      <path d="M47 62C50 65 56 65 59 62" stroke="#3B3344" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BunnyCompanionSVG() {
  return (
    <svg
      width="106"
      height="142"
      viewBox="0 0 106 142"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Cotton Tail */}
      <circle cx="24" cy="112" r="9" fill="#FFFDF9" stroke="#C5BFD1" strokeWidth="1.3" />

      {/* Dusty Blue Vest Body */}
      <path
        d="M34 84C34 76 72 76 72 84L76 122C76 126 30 126 30 122L34 84Z"
        fill="#7F9AB3"
        stroke="#5D7A94"
        strokeWidth="1.5"
      />
      {/* Tiny Gold Star Badge */}
      <path
        d="M62 93L63.5 96.5L67 97L64.3 99.3L65 103L62 101L59 103L59.7 99.3L57 97L60.5 96.5L62 93Z"
        fill="#D4AF7A"
      />

      {/* Waving Paw */}
      <g className="companion-paw-wave">
        <path
          d="M72 90C82 84 86 74 82 67C78 61 70 66 68 78"
          fill="#C5BFD1"
          stroke="#9E97AE"
          strokeWidth="1.4"
        />
      </g>

      {/* Tall Bunny Ears */}
      <ellipse
        cx="41"
        cy="26"
        rx="7.5"
        ry="22"
        transform="rotate(-8 41 26)"
        fill="#C5BFD1"
        stroke="#9E97AE"
        strokeWidth="1.4"
      />
      <ellipse
        cx="41"
        cy="27"
        rx="3.8"
        ry="15"
        transform="rotate(-8 41 27)"
        fill="#DFB8BE"
      />
      <ellipse
        cx="65"
        cy="26"
        rx="7.5"
        ry="22"
        transform="rotate(8 65 26)"
        fill="#C5BFD1"
        stroke="#9E97AE"
        strokeWidth="1.4"
      />
      <ellipse
        cx="65"
        cy="27"
        rx="3.8"
        ry="15"
        transform="rotate(8 65 27)"
        fill="#DFB8BE"
      />

      {/* Bunny Head */}
      <ellipse cx="53" cy="56" rx="24" ry="22" fill="#C5BFD1" stroke="#9E97AE" strokeWidth="1.4" />
      <ellipse cx="53" cy="64" rx="14" ry="10" fill="#F6F2F9" />

      {/* Bright Eyes */}
      <ellipse cx="44" cy="52" rx="4" ry="4.6" fill="#6F5B8E" className="companion-eye" />
      <ellipse cx="62" cy="52" rx="4" ry="4.6" fill="#6F5B8E" className="companion-eye" />
      <circle cx="45.3" cy="50.3" r="1.4" fill="#FFFDF9" />
      <circle cx="63.3" cy="50.3" r="1.4" fill="#FFFDF9" />

      {/* Cute Nose & Smile */}
      <ellipse cx="53" cy="60" rx="3.2" ry="2.4" fill="#C99898" />
      <path d="M48 65C50.5 67.5 55.5 67.5 58 65" stroke="#3B3344" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function ZootopiaCompanions() {
  return (
    <div className="zootopia-bg-layer" aria-hidden="true">
      <motion.div
        className="zootopia-companion zootopia-companion--bunny"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BunnyCompanionSVG />
      </motion.div>

      <motion.div
        className="zootopia-companion zootopia-companion--fox"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      >
        <FoxCompanionSVG />
      </motion.div>
    </div>
  );
}
