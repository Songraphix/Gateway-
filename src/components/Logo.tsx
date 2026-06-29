import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  lightText?: boolean;
}

export default function Logo({ className = "h-10", showText = true, lightText = false }: LogoProps) {
  return (
    <div className={`flex items-center space-x-2 sm:space-x-3 select-none ${className}`}>
      {/* 1. Globe, Plane & Ship Vector Logo */}
      <svg
        viewBox="0 0 100 100"
        className="h-10 w-10 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Globe Grid Tiles (curved shapes representing a sphere) */}
        {/* Left column tiles */}
        <path d="M 20 40 Q 15 50 20 60 Q 23 50 20 40 Z" fill="url(#globeGrad1)" />
        <path d="M 23 30 Q 18 35 21 40 Q 25 35 23 30 Z" fill="url(#globeGrad1)" />
        <path d="M 21 60 Q 18 65 23 70 Q 25 65 21 60 Z" fill="url(#globeGrad2)" />

        {/* Center-left column tiles */}
        <path d="M 25 28 C 30 25 34 25 38 28 C 34 33 29 33 25 28 Z" fill="url(#globeGrad1)" />
        <path d="M 25 32 C 30 37 31 43 27 50 C 22 45 22 37 25 32 Z" fill="url(#globeGrad1)" />
        <path d="M 28 53 C 32 47 38 46 43 51 C 39 58 33 59 28 53 Z" fill="url(#globeGrad2)" />
        <path d="M 24 72 C 28 66 33 65 37 70 C 33 77 28 78 24 72 Z" fill="url(#globeGrad2)" />

        {/* Center column tiles */}
        <path d="M 40 20 C 46 17 54 17 60 20 C 56 25 48 25 40 20 Z" fill="url(#globeGrad1)" />
        <path d="M 42 26 C 50 29 52 35 48 42 C 40 38 38 32 42 26 Z" fill="url(#globeGrad1)" />
        <path d="M 47 45 C 53 40 60 41 64 47 C 58 53 51 51 47 45 Z" fill="url(#globeGrad2)" />
        <path d="M 41 68 C 47 62 54 62 58 68 C 54 74 47 74 41 68 Z" fill="url(#globeGrad2)" />

        {/* Right column tiles */}
        <path d="M 64 22 C 70 25 74 30 78 36 C 72 40 66 36 64 22 Z" fill="url(#globeGrad1)" />
        <path d="M 70 41 C 76 43 78 48 76 54 C 70 52 68 47 70 41 Z" fill="url(#globeGrad2)" />

        {/* 2. Dotted Trail representing transit / connection */}
        <path
          d="M 50 82 C 46 70 45 55 58 45 C 65 40 70 35 78 36"
          stroke="url(#trailGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="1 3"
          fill="none"
        />

        {/* 3. Airplane soaring to the top-right */}
        <g transform="translate(68, 25) rotate(-15) scale(0.35)">
          <path
            d="M 50 5 L 60 30 L 35 25 L 15 25 L 35 35 L 30 48 L 40 45 L 45 40 L 65 43 L 80 45 L 85 45 L 75 35 L 78 15 Z"
            fill="#001F54"
          />
          <path
            d="M 50 5 L 60 30 L 35 25 L 15 25 L 35 35 L 30 48 L 40 45 L 45 40 L 65 43 L 80 45 L 85 45 L 75 35 L 78 15 Z"
            fill="url(#planeGrad)"
          />
        </g>

        {/* 4. Container/Cargo Ship at the bottom base of the globe */}
        <g transform="translate(18, 72) scale(0.65)">
          {/* Ship Hull */}
          <path
            d="M 10 22 L 80 22 L 72 32 C 60 35 30 35 18 32 Z"
            fill="#001F54"
          />
          <path
            d="M 10 22 L 80 22 L 72 32 C 60 35 30 35 18 32 Z"
            fill="url(#shipGrad)"
          />
          {/* Bridge / Cabin superstructure */}
          <rect x="58" y="10" width="14" height="12" fill="url(#shipGrad)" rx="1" />
          <rect x="62" y="6" width="8" height="4" fill="#009BE2" rx="0.5" />
          {/* Containers stacked on deck */}
          <rect x="18" y="14" width="10" height="8" fill="#ff9224" rx="0.5" />
          <rect x="29" y="14" width="12" height="8" fill="#009BE2" rx="0.5" />
          <rect x="42" y="14" width="12" height="8" fill="#E24A00" rx="0.5" />
          <rect x="22" y="6" width="12" height="8" fill="#009BE2" rx="0.5" />
          <rect x="35" y="6" width="14" height="8" fill="#ff9224" rx="0.5" />
        </g>

        {/* Gradients definitions */}
        <defs>
          <linearGradient id="globeGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#009BE2" />
            <stop offset="100%" stopColor="#005B9E" />
          </linearGradient>
          <linearGradient id="globeGrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#005B9E" />
            <stop offset="100%" stopColor="#001F54" />
          </linearGradient>
          <linearGradient id="planeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#009BE2" />
            <stop offset="100%" stopColor="#001F54" />
          </linearGradient>
          <linearGradient id="shipGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#005B9E" />
            <stop offset="100%" stopColor="#001F54" />
          </linearGradient>
          <linearGradient id="trailGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff9224" />
            <stop offset="100%" stopColor="#009BE2" />
          </linearGradient>
        </defs>
      </svg>

      {/* Brand typography */}
      {showText && (
        <div className="hidden sm:flex flex-col">
          <span className={`font-display font-black text-lg sm:text-2xl tracking-tight leading-none lowercase ${
            lightText ? 'text-white' : 'text-[#001030]'
          }`}>
            gateway
          </span>
          <span className={`font-sans text-[7px] sm:text-[8px] font-extrabold tracking-wider uppercase mt-1 ${
            lightText ? 'text-brand-cyan' : 'text-[#001030]'
          }`}>
            LOGISTICS & SERVICES (SL) LTD
          </span>
        </div>
      )}
    </div>
  );
}
