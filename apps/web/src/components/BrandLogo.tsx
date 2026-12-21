import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * @fitinclub.serdivan profil logosundan uyarlanan yüksek çözünürlüklü vektör logo:
 * Siyah daire zemin + neon yeşil (#8EFF00) ters üçgen + FIT in CLUB tipografisi.
 */
export function BrandLogo({ compact = false, className = '' }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#090A0B] ring-1 ring-white/15 shadow-[0_0_24px_rgba(142,255,0,0.2)]">
        <svg
          viewBox="0 0 64 64"
          className="h-9 w-9"
          role="img"
          aria-label="FIT in CLUB Logo"
        >
          {/* Neon lime downward triangle */}
          <polygon
            points="9,15 55,15 32,56"
            fill="#8EFF00"
          />
          {/* FIT */}
          <text
            x="32"
            y="28"
            textAnchor="middle"
            fill="#090A0B"
            fontSize="14"
            fontWeight="900"
            fontFamily="var(--font-display), sans-serif"
            letterSpacing="0.8"
          >
            FIT
          </text>
          {/* italic in */}
          <text
            x="32"
            y="38.5"
            textAnchor="middle"
            fill="#090A0B"
            fontSize="11"
            fontStyle="italic"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            in
          </text>
          {/* CLUB */}
          <text
            x="32"
            y="49"
            textAnchor="middle"
            fill="#F7F8FA"
            stroke="#090A0B"
            strokeWidth="2.4"
            paintOrder="stroke"
            fontSize="10.5"
            fontWeight="900"
            fontFamily="var(--font-display), sans-serif"
            letterSpacing="0.9"
          >
            CLUB
          </text>
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-2xl font-extrabold tracking-wide text-white">
            FIT <span className="italic text-[#8EFF00] font-bold lowercase">in</span> CLUB
          </span>
          <span className="mt-0.5 text-[10px] font-semibold tracking-[0.22em] text-[#A1A8B3] uppercase">
            SERDİVAN · SAKARYA
          </span>
        </div>
      )}
    </div>
  );
}
