'use client';

/**
 * Glossy, ink-sketched spot illustrations for the dashboard.
 *
 * Style: soft pastel gradients + specular highlights (glossy sticker look),
 * a confident ink outline with a looser offset "sketch" line, and floating
 * petals/sparkles. Each piece is split into depth layers (`data-depth`) so a
 * parent can drive a pointer parallax via the CSS vars --px / --py (-1..1).
 */

import { useId } from 'react';

export type IllustrationName = 'camera' | 'car' | 'bolt' | 'magnifier';

const INK = '#2b2340';

function useUid() {
  return useId().replace(/[^a-zA-Z0-9_-]/g, '');
}

/** depth layer: moves with pointer by `d` px per unit of --px/--py */
function Layer({ d, children }: { d: number; children: React.ReactNode }) {
  return (
    <g data-depth="" style={{ ['--d' as string]: d }}>
      {children}
    </g>
  );
}

function Sparkle({ x, y, s = 1, fill = '#fff6c9' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14 Z"
      fill={fill}
      stroke={INK}
      strokeWidth={1.6 / s}
      strokeLinejoin="round"
    />
  );
}

function Petal({ x, y, r = 0, s = 1, fill = '#cfe0ff' }: { x: number; y: number; r?: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 -12 C9 -8 10 6 0 12 C-10 6 -9 -8 0 -12 Z" fill={fill} stroke={INK} strokeWidth={1.4 / s} />
      <path d="M0 -8 C1 -2 1 4 0 8" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.6 / s} fill="none" strokeLinecap="round" />
    </g>
  );
}


/** Glossy magnolia sprig (Fleur-style), drawn around its own origin. */
function Magnolia({ x, y, r = 0, s = 1, uid }: { x: number; y: number; r?: number; s?: number; uid: string }) {
  const petal = 'M0 0 C-17 -18 -15 -56 0 -66 C15 -56 17 -18 0 0 Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <defs>
        <linearGradient id={`${uid}mp`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#b9cff5" />
          <stop offset="0.45" stopColor="#eef4ff" />
          <stop offset="1" stopColor="#fffaf5" />
        </linearGradient>
        <linearGradient id={`${uid}mb`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#93b2e6" />
          <stop offset="1" stopColor="#dbe7fb" />
        </linearGradient>
        <linearGradient id={`${uid}lf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c7dca0" />
          <stop offset="1" stopColor="#6f9a52" />
        </linearGradient>
      </defs>
      {/* branch + leaves */}
      <path d="M-96 58 Q-50 40 -6 6" stroke="#6b4e3d" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M-96 58 Q-50 40 -6 6" stroke={INK} strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
      <path d="M-58 40 C-70 14 -50 -4 -30 -6 C-34 14 -42 30 -58 40 Z" fill={`url(#${uid}lf)`} stroke={INK} strokeWidth="1.6" />
      <path d="M-58 40 Q-44 18 -32 -4" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.4" fill="none" />
      <path d="M-74 50 C-96 40 -104 18 -96 4 C-80 12 -72 30 -74 50 Z" fill={`url(#${uid}lf)`} stroke={INK} strokeWidth="1.6" />
      {/* back petals */}
      {[-62, 62].map((a) => (
        <path key={a} d={petal} transform={`rotate(${a})`} fill={`url(#${uid}mb)`} stroke={INK} strokeWidth="1.8" />
      ))}
      {/* front petals */}
      {[-30, 30, 0].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={petal} fill={`url(#${uid}mp)`} stroke={INK} strokeWidth="1.8" />
          <path d="M-4 -12 C-8 -30 -6 -46 0 -56" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />
          <path d="M5 -8 C8 -24 7 -38 3 -48" stroke={INK} strokeOpacity="0.2" strokeWidth="1" fill="none" />
        </g>
      ))}
      <ellipse cx="0" cy="-6" rx="7" ry="10" fill="#e7d27a" stroke={INK} strokeWidth="1.4" />
      {/* bud */}
      <g transform="translate(-40 22) rotate(-50)">
        <path d="M0 0 C-8 -10 -6 -26 0 -32 C6 -26 8 -10 0 0 Z" fill={`url(#${uid}mb)`} stroke={INK} strokeWidth="1.5" />
        <path d="M-2 -8 C-3 -16 -2 -22 0 -26" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}

/** Fine grey botanical line-art (Fleur-style background sketch). */
export function BotanicalSketch({ className, flip }: { className?: string; flip?: boolean }) {
  const line = { stroke: '#a8b6cf', strokeWidth: 1.2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 260 220" className={className} aria-hidden style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M20 210 C70 170 110 120 150 60" {...line} />
      <path d="M62 178 C40 160 34 132 46 116 C64 128 70 156 62 178 Z" {...line} />
      <path d="M62 178 Q52 150 48 120" {...line} />
      <path d="M98 140 C112 116 136 108 156 114 C146 136 122 146 98 140 Z" {...line} />
      <path d="M98 140 Q126 124 152 116" {...line} />
      <path d="M126 96 C102 86 92 64 98 48 C118 56 128 76 126 96 Z" {...line} />
      {/* flower */}
      <g transform="translate(160 52)">
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 0 C-12 -12 -10 -36 0 -44 C10 -36 12 -12 0 0 Z" {...line} />
        ))}
        {[36, 108, 180, 252, 324].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 -6 L0 -18" {...line} />
        ))}
        <circle r="5" {...line} />
      </g>
      <path d="M200 120 C214 104 236 104 248 114 C236 130 214 132 200 120 Z" {...line} />
      <path d="M188 128 Q220 114 246 116" {...line} />
    </svg>
  );
}

/* ─────────────────────────── CCTV camera ─────────────────────────── */
function Camera({ icon }: { icon?: boolean }) {
  const u = useUid();
  return (
    <svg viewBox="0 0 420 360" className="illo" aria-hidden>
      <defs>
        <radialGradient id={`${u}halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#e3eeff" />
          <stop offset="0.6" stopColor="#d9dcff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#d9dcff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${u}body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#efedff" />
          <stop offset="1" stopColor="#b9b3ee" />
        </linearGradient>
        <linearGradient id={`${u}hood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d8d4fb" />
        </linearGradient>
        <linearGradient id={`${u}bezel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4280" />
          <stop offset="1" stopColor="#15122b" />
        </linearGradient>
        <radialGradient id={`${u}glass`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#c8f1ff" />
          <stop offset="0.35" stopColor="#6fa8ff" />
          <stop offset="0.75" stopColor="#3d4fe0" />
          <stop offset="1" stopColor="#1a1760" />
        </radialGradient>
        <linearGradient id={`${u}gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${u}beam`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9cc2ff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#9cc2ff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${u}glow`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`${u}shadow`} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#2a4fb8" floodOpacity="0.25" />
        </filter>
      </defs>

      {!icon && (
        <Layer d={-5}>
          <circle cx="235" cy="185" r="150" fill={`url(#${u}halo)`} />
          <path d="M335 214 L420 330 L300 360 Z" fill={`url(#${u}beam)`} />
        </Layer>
      )}

      <Layer d={6}>
        <g filter={icon ? undefined : `url(#${u}shadow)`}>
          {/* wall mount + arm */}
          <rect x="62" y="34" width="120" height="28" rx="14" fill={`url(#${u}hood)`} stroke={INK} strokeWidth="3" />
          <path d="M66 41 Q120 36 176 41" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M108 60 L140 60 L166 146 L134 150 Z" fill={`url(#${u}body)`} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M116 64 L132 64" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="150" cy="150" r="20" fill={`url(#${u}hood)`} stroke={INK} strokeWidth="3" />
          <circle cx="150" cy="150" r="7" fill="#c9c3f2" stroke={INK} strokeWidth="2" />

          {/* camera body, tilted */}
          <g transform="rotate(-9 230 190)">
            <rect x="108" y="146" width="238" height="100" rx="42" fill={`url(#${u}body)`} stroke={INK} strokeWidth="3.2" />
            {/* sketchy double line */}
            <path d="M126 252 Q230 262 338 244" stroke={INK} strokeOpacity="0.35" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            {/* hood */}
            <rect x="96" y="128" width="282" height="34" rx="17" fill={`url(#${u}hood)`} stroke={INK} strokeWidth="3.2" />
            <path d="M114 137 Q230 129 362 136" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* body gloss */}
            <path d="M132 174 Q228 160 326 170 L324 184 Q228 175 134 190 Z" fill={`url(#${u}gloss)`} />
            {/* vents */}
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${196 + i * 26} 224 l18 0`} stroke={INK} strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
            ))}
            {/* rec light */}
            <circle cx="150" cy="200" r="16" fill="#ff4d6d" opacity="0.55" filter={`url(#${u}glow)`} />
            <circle cx="150" cy="200" r="9" fill="#ff4d6d" stroke={INK} strokeWidth="2.4" />
            <circle cx="147" cy="197" r="3" fill="#fff" />
            {/* lens */}
            <circle cx="344" cy="196" r="56" fill={`url(#${u}bezel)`} stroke={INK} strokeWidth="3.2" />
            <circle cx="344" cy="196" r="42" fill={`url(#${u}glass)`} stroke={INK} strokeWidth="2.4" />
            <circle cx="344" cy="196" r="17" fill="#0e1145" />
            <circle cx="344" cy="196" r="26" fill="none" stroke="#a9c8ff" strokeOpacity="0.5" strokeWidth="2" />
            <ellipse cx="328" cy="176" rx="14" ry="8" fill="#fff" opacity="0.95" transform="rotate(-32 328 176)" />
            <circle cx="360" cy="214" r="4.5" fill="#fff" opacity="0.7" />
            <path d="M306 206 A40 40 0 0 0 330 234" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        </g>
      </Layer>

      {!icon && (
        <Layer d={14}>
          <Sparkle x={392} y={78} s={1.25} />
          <Sparkle x={58} y={262} s={0.9} fill="#d8fff1" />
          <Sparkle x={250} y={58} s={0.6} />
          <Magnolia x={108} y={272} r={-14} s={0.9} uid={u} />
          <Petal x={70} y={110} r={-30} s={1.1} />
          <Petal x={404} y={176} r={70} s={0.8} />
        </Layer>
      )}
    </svg>
  );
}

/* ─────────────────────────── Car ─────────────────────────── */
function Car() {
  const u = useUid();
  const wheel = (cx: number) => (
    <g key={cx}>
      <path d={`M${cx - 38} 186 A38 38 0 0 1 ${cx + 38} 186`} fill="#1c2f6e" stroke={INK} strokeWidth="3" />
      <circle cx={cx} cy="192" r="30" fill="#2b2340" stroke={INK} strokeWidth="3" />
      <circle cx={cx} cy="192" r="17" fill={`url(#${u}rim)`} stroke={INK} strokeWidth="2.4" />
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={`M${cx} 192 l0 -14`} transform={`rotate(${a} ${cx} 192)`} stroke={INK} strokeOpacity="0.5" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      <circle cx={cx} cy="192" r="5" fill="#fff" stroke={INK} strokeWidth="2" />
      <path d={`M${cx - 22} 178 A26 26 0 0 1 ${cx - 4} 167`} stroke="#fff" strokeOpacity="0.5" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 430 260" className="illo" aria-hidden>
      <defs>
        <linearGradient id={`${u}paint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcd6ff" />
          <stop offset="0.45" stopColor="#4f8bff" />
          <stop offset="1" stopColor="#2a55d6" />
        </linearGradient>
        <linearGradient id={`${u}sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2fbff" />
          <stop offset="0.5" stopColor="#a9dcff" />
          <stop offset="1" stopColor="#7a9dff" />
        </linearGradient>
        <linearGradient id={`${u}rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bdb8d6" />
        </linearGradient>
        <linearGradient id={`${u}gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${u}win`}>
          <path d="M136 128 Q160 96 200 93 L240 93 L240 128 Z M252 93 L282 93 Q312 96 334 128 L252 128 Z" />
        </clipPath>
        <filter id={`${u}glow`} x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <Layer d={-4}>
        <ellipse cx="220" cy="226" rx="190" ry="16" fill="#e8b88a" opacity="0.35" />
      </Layer>

      <Layer d={7}>
        <path
          d="M40 172 Q40 142 72 136 L122 129 Q152 86 202 81 L282 81 Q322 83 348 126 L378 133 Q400 139 400 166 L400 180 Q400 193 386 193 L54 193 Q40 193 40 180 Z"
          fill={`url(#${u}paint)`}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* windows + reflections */}
        <path d="M136 128 Q160 96 200 93 L240 93 L240 128 Z" fill={`url(#${u}sky)`} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M252 93 L282 93 Q312 96 334 128 L252 128 Z" fill={`url(#${u}sky)`} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <g clipPath={`url(#${u}win)`}>
          <path d="M170 140 L220 80 L236 80 L186 140 Z" fill="#fff" opacity="0.7" />
          <path d="M272 140 L318 80 L326 80 L280 140 Z" fill="#fff" opacity="0.55" />
        </g>
        {/* gloss */}
        <path d="M62 146 Q210 126 384 142 L382 152 Q210 138 64 158 Z" fill={`url(#${u}gloss)`} />
        <path d="M150 96 Q200 84 280 86" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8" />
        {/* door + handle + sketch hatching */}
        <path d="M246 130 L246 186" stroke={INK} strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="256" y="146" width="22" height="6" rx="3" fill="#fff" stroke={INK} strokeWidth="1.8" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${160 + i * 12} 184 l10 -10`} stroke={INK} strokeOpacity="0.25" strokeWidth="1.6" strokeLinecap="round" />
        ))}
        <path d="M48 186 Q220 198 392 186" stroke={INK} strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
        {/* lights */}
        <ellipse cx="392" cy="154" rx="16" ry="12" fill="#fff3a6" opacity="0.8" filter={`url(#${u}glow)`} />
        <ellipse cx="389" cy="154" rx="8" ry="7" fill="#fff6c2" stroke={INK} strokeWidth="2.2" />
        <rect x="40" y="148" width="10" height="14" rx="4" fill="#ff4d6d" stroke={INK} strokeWidth="2" />
        {wheel(118)}
        {wheel(322)}
      </Layer>

      <Layer d={15}>
        {/* speed lines */}
        <path d="M6 120 l26 0" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M0 150 l18 0" stroke="#4f8bff" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M12 176 l14 0" stroke={INK} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
        <Sparkle x={300} y={60} s={0.9} />
        <Sparkle x={410} y={104} s={0.6} fill="#d8fff1" />
        <Petal x={92} y={70} r={-20} s={0.9} />
      </Layer>
    </svg>
  );
}

/* ─────────────────────────── Lightning bolt ─────────────────────────── */
function Bolt() {
  const u = useUid();
  const bolt = 'M178 18 L74 192 L146 192 L108 344 L242 148 L166 148 L216 18 Z';
  return (
    <svg viewBox="0 0 310 360" className="illo" aria-hidden>
      <defs>
        <linearGradient id={`${u}fill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff8c4" />
          <stop offset="0.45" stopColor="#ffd43b" />
          <stop offset="1" stopColor="#ff8a3d" />
        </linearGradient>
        <radialGradient id={`${u}halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#eef5ff" />
          <stop offset="0.6" stopColor="#dbe8ff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#dbe8ff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${u}glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <Layer d={-5}>
        <circle cx="160" cy="180" r="140" fill={`url(#${u}halo)`} />
        <ellipse cx="160" cy="186" rx="118" ry="32" fill="none" stroke={INK} strokeOpacity="0.18" strokeWidth="1.6" transform="rotate(-18 160 186)" strokeDasharray="4 8" />
      </Layer>

      <Layer d={8}>
        <path d={bolt} fill="#ff9f45" opacity="0.6" filter={`url(#${u}glow)`} />
        <path d={bolt} fill={`url(#${u}fill)`} stroke={INK} strokeWidth="3.6" strokeLinejoin="round" />
        {/* facets */}
        <path d="M178 18 L120 116 L170 116 Z" fill="#fff" opacity="0.55" />
        <path d="M74 192 L146 192 L120 116 Z" fill="#fff" opacity="0.28" />
        <path d="M166 148 L242 148 L176 244 Z" fill="#e8601c" opacity="0.3" />
        <path d="M146 192 L108 344 L150 218 Z" fill="#ffb347" opacity="0.5" />
        <path d="M120 116 L170 116 M146 192 L150 218" stroke={INK} strokeOpacity="0.35" strokeWidth="1.6" />
        {/* sketch offset line */}
        <path d="M186 28 L90 186" stroke={INK} strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M192 34 L150 104" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </Layer>

      <Layer d={16}>
        <Sparkle x={260} y={70} s={1.3} />
        <Sparkle x={48} y={98} s={0.8} fill="#e3eeff" />
        <Sparkle x={240} y={278} s={0.7} />
        <Magnolia x={236} y={300} r={24} s={0.75} uid={u} />
        <Petal x={56} y={250} r={-40} s={1} />
      </Layer>
    </svg>
  );
}

/* ─────────────────────────── Magnifier ─────────────────────────── */
function Magnifier() {
  const u = useUid();
  return (
    <svg viewBox="0 0 300 300" className="illo" aria-hidden>
      <defs>
        <linearGradient id={`${u}rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset="0.5" stopColor="#f6c453" />
          <stop offset="1" stopColor="#d48a2a" />
        </linearGradient>
        <radialGradient id={`${u}glass`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#e3f0ff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#9cc2ff" stopOpacity="0.85" />
        </radialGradient>
        <linearGradient id={`${u}handle`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a9c8ff" />
          <stop offset="0.5" stopColor="#4f8bff" />
          <stop offset="1" stopColor="#2a55d6" />
        </linearGradient>
        <filter id={`${u}shadow`} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#2a55d6" floodOpacity="0.25" />
        </filter>
      </defs>
      <Layer d={7}>
        <g filter={`url(#${u}shadow)`}>
          <g transform="rotate(45 230 230)">
            <rect x="208" y="186" width="44" height="108" rx="22" fill={`url(#${u}handle)`} stroke={INK} strokeWidth="3" />
            <path d="M218 200 L218 280" stroke="#fff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
            <rect x="202" y="172" width="56" height="26" rx="10" fill={`url(#${u}rim)`} stroke={INK} strokeWidth="3" />
          </g>
          <circle cx="122" cy="122" r="92" fill={`url(#${u}rim)`} stroke={INK} strokeWidth="3.2" />
          <circle cx="122" cy="122" r="70" fill={`url(#${u}glass)`} stroke={INK} strokeWidth="3" />
          {/* magnified mini car silhouette */}
          <g opacity="0.85">
            <path d="M80 140 Q82 126 96 124 L106 112 Q114 104 128 104 L142 104 Q154 106 160 122 L166 124 Q172 128 172 138 L172 142 L80 142 Z" fill="#4f8bff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="100" cy="144" r="8" fill={INK} />
            <circle cx="152" cy="144" r="8" fill={INK} />
            <path d="M112 120 L122 110 L136 110 L136 120 Z" fill="#cfeeff" stroke={INK} strokeWidth="1.8" />
          </g>
          <path d="M70 100 A58 58 0 0 1 112 62" stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M66 124 A58 58 0 0 1 68 112" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M56 186 A92 92 0 0 1 34 140" stroke="#fff" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      </Layer>
      <Layer d={14}>
        <Sparkle x={222} y={46} s={1.1} />
        <Sparkle x={34} y={232} s={0.7} fill="#fff" />
      </Layer>
    </svg>
  );
}

export default function Illustration({
  name,
  className,
  icon,
}: {
  name: IllustrationName;
  className?: string;
  icon?: boolean;
}) {
  return (
    <span className={className} aria-hidden>
      {name === 'camera' && <Camera icon={icon} />}
      {name === 'car' && <Car />}
      {name === 'bolt' && <Bolt />}
      {name === 'magnifier' && <Magnifier />}
    </span>
  );
}
