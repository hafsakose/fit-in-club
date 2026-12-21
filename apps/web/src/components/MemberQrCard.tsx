import React from 'react';

/**
 * Üye kodundan deterministik görsel QR matrisi oluşturan turnike geçiş kartı bileşeni.
 */
export function MemberQrCard({ memberCode, fullName }: { memberCode: string; fullName: string }) {
  const size = 11;
  const cells: boolean[] = [];
  let hash = 2166136261;
  for (let i = 0; i < memberCode.length; i++) {
    hash ^= memberCode.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
      if (isCorner) {
        const isEdge =
          r === 0 ||
          r === 2 ||
          r === size - 1 ||
          r === size - 3 ||
          c === 0 ||
          c === 2 ||
          c === size - 1 ||
          c === size - 3;
        cells.push(isEdge || (r === 1 && c === 1) || (r === 1 && c === size - 2) || (r === size - 2 && c === 1));
      } else {
        const bit = ((hash >>> ((r * size + c) % 24)) ^ (r * 7 + c * 13)) & 1;
        cells.push(bit === 1);
      }
    }
  }

  return (
    <div className="flex flex-col items-center rounded-2xl border border-[#8EFF00]/35 bg-[#090A0B] p-5 text-center">
      <div className="rounded-2xl bg-white p-3 shadow-[0_0_24px_rgba(142,255,0,0.2)]">
        <svg viewBox={`0 0 ${size * 10} ${size * 10}`} className="h-32 w-32" role="img" aria-label={`QR Kod ${memberCode}`}>
          {cells.map((filled, idx) => {
            if (!filled) return null;
            const r = Math.floor(idx / size);
            const c = idx % size;
            return (
              <rect
                key={idx}
                x={c * 10}
                y={r * 10}
                width={9}
                height={9}
                rx={1.5}
                fill="#090A0B"
              />
            );
          })}
        </svg>
      </div>
      <p className="mt-3 font-mono text-xs font-bold tracking-widest text-[#8EFF00]">
        {memberCode}
      </p>
      <p className="mt-0.5 text-[11px] text-[#A1A8B3]">{fullName} · Turnike QR Girişi</p>
    </div>
  );
}
