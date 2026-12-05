/* Proprietary & Confidential — WRKFLW SaaS Platform
 * Ownership Code: SGSR14061977820DLVR | Proprietor: dtglbw@gmail.com
 * Professional Vector Logo Component with Glossy Figma styling.
 */

import React from 'react';

interface LogoMarkProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export default function LogoMark({
  className = '',
  size = 32,
  showText = true,
}: LogoMarkProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className="relative flex items-center justify-center rounded-xl shadow-md overflow-hidden shrink-0"
        style={{
          width: size,
          height: size,
          background: 'linear-gradient(135deg, #0e1b33 0%, #162744 50%, #dc2626 100%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25), 0 4px 12px rgba(14,27,51,0.25)',
        }}
      >
        {/* Gloss highlight overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/30 pointer-events-none"
          aria-hidden="true"
        />
        {/* Geometric W & Gear Vector Glyph */}
        <svg
          viewBox="0 0 24 24"
          width={size * 0.58}
          height={size * 0.58}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white relative z-10"
        >
          <path d="M3.5 6L8.5 18L12 12L15.5 18L20.5 6" />
          <circle cx="12" cy="12" r="2" fill="#dc2626" stroke="#ffffff" strokeWidth="1" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display font-extrabold tracking-tight text-base sm:text-lg">
            WRKFLW
          </span>
          <span
            className="text-[10px] font-mono font-medium tracking-wider uppercase opacity-75 mt-0.5"
            style={{ color: 'var(--tb-text-muted)' }}
          >
            SaaS GMS · India
          </span>
        </div>
      )}
    </div>
  );
}
