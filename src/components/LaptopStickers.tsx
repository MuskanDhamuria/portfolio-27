import React from 'react';

const PearlDot: React.FC<{ cx: number; cy: number; r?: number }> = ({ cx, cy, r = 3.2 }) => (
  <circle cx={cx} cy={cy} r={r} fill="url(#pearlGrad)" stroke="rgba(160,148,140,0.45)" strokeWidth="0.6" />
);

const GemHeart: React.FC<{ className?: string; style?: React.CSSProperties; color?: 'pink' | 'silver' }> = ({
  className = '',
  style,
  color = 'pink',
}) => {
  const c1 = color === 'pink' ? '#ffd6e6' : '#f8fafc';
  const c2 = color === 'pink' ? '#ec4899' : '#cbd5e1';
  const c3 = color === 'pink' ? '#9d174d' : '#64748b';
  return (
    <svg viewBox="0 0 40 38" className={className} style={style}>
      <defs>
        <linearGradient id={`gem-${color}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="48%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </linearGradient>
      </defs>
      <path
        d="M20 35 C8 26 2 18 2 11 C2 5.5 6.5 2 11.5 2 C15 2 18 4 20 7.2 C22 4 25 2 28.5 2 C33.5 2 38 5.5 38 11 C38 18 32 26 20 35 Z"
        fill={`url(#gem-${color})`}
        stroke={c1}
        strokeWidth="1.1"
      />
      {/* Facet lines */}
      <polygon points="20,9 12,11 16,20 20,25 24,20 28,11" fill="rgba(255,255,255,0.22)" />
      <polygon points="12,11 5,10 9,19 16,20" fill="rgba(255,255,255,0.12)" />
      <polygon points="28,11 35,10 31,19 24,20" fill="rgba(0,0,0,0.08)" />
      <ellipse cx="13" cy="9" rx="3.2" ry="1.8" fill="rgba(255,255,255,0.75)" transform="rotate(-28 13 9)" />
    </svg>
  );
};

const Sparkle: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => (
  <svg viewBox="0 0 24 24" className={className} style={style}>
    <path
      d="M12 1 C12.8 7.5 16.5 11.2 23 12 C16.5 12.8 12.8 16.5 12 23 C11.2 16.5 7.5 12.8 1 12 C7.5 11.2 11.2 7.5 12 1 Z"
      fill="#f9a8c5"
      stroke="rgba(255,255,255,0.5)"
      strokeWidth="0.6"
    />
  </svg>
);

export const LaptopStickers: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[18px]">
      {/* Shared pearl gradient defs */}
      <svg className="absolute w-0 h-0">
        <defs>
          <radialGradient id="pearlGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f3ede7" />
            <stop offset="100%" stopColor="#cdc2ba" />
          </radialGradient>
        </defs>
      </svg>

      {/* Subtle center laptop V logo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-22">
        <svg width="56" height="56" viewBox="0 0 80 80">
          <path d="M16 20 L40 62 L64 20 L52 20 L40 42 L28 20 Z" fill="#18191c" />
          <path d="M36 20 L44 20 L40 28 Z" fill="#18191c" />
        </svg>
      </div>

      {/* 1. WINKING HELLO KITTY (top-center hero sticker) */}
      <div
        className="absolute top-[52px] left-[246px] drop-shadow-[0_6px_12px_rgba(0,0,0,0.42)]"
        style={{ transform: 'rotate(-4deg)' }}
      >
        <svg viewBox="0 0 132 108" className="w-[118px] h-[96px]">
          {/* White die-cut sticker border */}
          <g fill="none" stroke="#ffffff" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
            <path d="M26 42 Q18 16 40 22 L52 28 Q66 24 80 28 L94 20 Q114 18 106 44 Q118 68 96 86 Q66 98 36 86 Q14 68 26 42 Z" />
            <circle cx="50" cy="84" r="9" />
            <circle cx="80" cy="84" r="9" />
          </g>
          {/* Head */}
          <path
            d="M26 42 Q18 16 40 22 L52 28 Q66 24 80 28 L94 20 Q114 18 106 44 Q118 68 96 86 Q66 98 36 86 Q14 68 26 42 Z"
            fill="#ffffff"
            stroke="#272023"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Paws */}
          <circle cx="50" cy="84" r="9" fill="#ffffff" stroke="#272023" strokeWidth="3" />
          <circle cx="80" cy="84" r="9" fill="#ffffff" stroke="#272023" strokeWidth="3" />
          {/* Left eye (dot) & Right eye (wink) */}
          <ellipse cx="45" cy="58" rx="3.4" ry="4.5" fill="#272023" />
          <path d="M78 58 Q85 52 92 58" fill="none" stroke="#272023" strokeWidth="3.2" strokeLinecap="round" />
          {/* Yellow nose */}
          <ellipse cx="66" cy="64" rx="4.6" ry="3.2" fill="#facc15" stroke="#272023" strokeWidth="2.2" />
          {/* Whiskers */}
          <path d="M16 54 L31 56 M14 64 L30 63 M17 73 L32 70" stroke="#272023" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M116 54 L101 56 M118 64 L102 63 M115 73 L100 70" stroke="#272023" strokeWidth="2.8" strokeLinecap="round" />
          {/* Iconic red bow */}
          <g transform="translate(88, 30) rotate(24)">
            <ellipse cx="-12" cy="0" rx="12" ry="9" fill="#ef4444" stroke="#272023" strokeWidth="2.8" />
            <ellipse cx="12" cy="0" rx="12" ry="9" fill="#ef4444" stroke="#272023" strokeWidth="2.8" />
            <circle cx="0" cy="0" r="6" fill="#dc2626" stroke="#272023" strokeWidth="2.6" />
          </g>
        </svg>
        {/* Tiny pink motion ticks */}
        <svg viewBox="0 0 28 36" className="absolute -left-[22px] bottom-[10px] w-[22px] h-[28px]">
          <path d="M4 6 L20 12 M2 18 L20 18 M6 30 L21 24" stroke="#f472a4" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      {/* 2. GITHUB OCTOCAT CIRCLE (top-right) */}
      <div
        className="absolute top-[30px] right-[96px] w-[68px] h-[68px] rounded-full bg-white flex items-center justify-center shadow-[0_6px_12px_rgba(0,0,0,0.42)] border-2 border-white"
        style={{ transform: 'rotate(6deg)' }}
      >
        <svg viewBox="0 0 24 24" className="w-[58px] h-[58px] fill-[#1f2328]">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      </div>

      {/* 3. CUTE GODZILLA / PINK-SPIKE DINO (bottom-left) */}
      <div
        className="absolute bottom-[68px] left-[92px] drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
        style={{ transform: 'rotate(-2deg)' }}
      >
        <svg viewBox="0 0 150 132" className="w-[138px] h-[120px]">
          {/* White die-cut border */}
          <path
            d="M22 104 Q16 86 38 78 Q38 40 72 28 Q106 16 122 46 Q132 68 122 92 Q118 118 82 120 Q42 122 22 104 Z"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          {/* Pink dorsal spikes */}
          <g fill="#f9a8c5" stroke="#2f2a2d" strokeWidth="2.8" strokeLinejoin="round">
            <polygon points="62,32 54,18 72,26" />
            <polygon points="48,46 38,34 56,39" />
            <polygon points="40,64 28,54 46,56" />
            <polygon points="34,82 22,74 38,76" />
          </g>
          {/* Chubby dark body */}
          <path
            d="M22 104 Q16 86 38 78 Q38 40 72 28 Q106 16 122 46 Q132 68 122 92 Q118 118 82 120 Q42 122 22 104 Z"
            fill="#565458"
            stroke="#2f2a2d"
            strokeWidth="3.2"
          />
          {/* Happy face */}
          <path d="M92 48 Q96 42 100 48" fill="none" stroke="#231f20" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="114" cy="49" r="3" fill="#231f20" />
          <ellipse cx="86" cy="54" rx="4.5" ry="2.6" fill="#f48cb3" opacity="0.7" />
          {/* Open smile */}
          <path d="M100 54 Q112 66 120 55 Z" fill="#e15b6d" stroke="#231f20" strokeWidth="2.2" />
          {/* Cute arms */}
          <path d="M84 74 Q98 68 102 82 Q92 86 82 80" fill="#636166" stroke="#2f2a2d" strokeWidth="2.6" />
          {/* Tiny city buildings silhouette */}
          <g fill="#424146" stroke="#e5e7eb" strokeWidth="1.2">
            <rect x="44" y="96" width="12" height="22" />
            <rect x="56" y="88" width="14" height="30" />
            <rect x="70" y="98" width="10" height="20" />
          </g>
          {/* Yellow excitement ticks */}
          <path d="M114 14 L118 26 M126 18 L124 28 M136 28 L128 34" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* 4. CHEERFUL YELLOW SPONGE (middle-right) */}
      <div
        className="absolute top-[168px] right-[90px] drop-shadow-[0_6px_12px_rgba(0,0,0,0.44)]"
        style={{ transform: 'rotate(7deg)' }}
      >
        <svg viewBox="0 0 132 122" className="w-[108px] h-[98px]">
          {/* White sticker border */}
          <rect
            x="28"
            y="18"
            width="74"
            height="68"
            rx="8"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="12"
          />
          <rect x="30" y="80" width="70" height="24" rx="4" fill="#ffffff" stroke="#ffffff" strokeWidth="10" />
          {/* Arms up */}
          <path d="M28 56 L8 42" stroke="#272023" strokeWidth="6" strokeLinecap="round" />
          <path d="M28 56 L8 42" stroke="#fef08a" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M102 52 L120 34" stroke="#272023" strokeWidth="6" strokeLinecap="round" />
          <path d="M102 52 L120 34" stroke="#fef08a" strokeWidth="3.2" strokeLinecap="round" />
          {/* Yellow sponge body */}
          <rect x="28" y="18" width="74" height="68" rx="7" fill="#fde047" stroke="#272023" strokeWidth="3" />
          {/* Sponge pores */}
          <circle cx="38" cy="29" r="3.2" fill="#ca8a04" opacity="0.55" />
          <circle cx="92" cy="28" r="2.8" fill="#ca8a04" opacity="0.55" />
          <circle cx="36" cy="68" r="2.5" fill="#ca8a04" opacity="0.55" />
          <circle cx="93" cy="66" r="3" fill="#ca8a04" opacity="0.55" />
          {/* Big blue eyes */}
          <circle cx="53" cy="46" r="10.5" fill="#ffffff" stroke="#272023" strokeWidth="2.4" />
          <circle cx="77" cy="46" r="10.5" fill="#ffffff" stroke="#272023" strokeWidth="2.4" />
          <circle cx="54" cy="46" r="5" fill="#38bdf8" stroke="#272023" strokeWidth="1.6" />
          <circle cx="76" cy="46" r="5" fill="#38bdf8" stroke="#272023" strokeWidth="1.6" />
          <circle cx="54" cy="46" r="2.4" fill="#18181b" />
          <circle cx="76" cy="46" r="2.4" fill="#18181b" />
          {/* Happy mouth + buck teeth */}
          <path d="M46 62 Q65 82 84 62 Z" fill="#9f1239" stroke="#272023" strokeWidth="2.2" />
          <rect x="59" y="63" width="5.5" height="6" fill="#ffffff" stroke="#272023" strokeWidth="1.2" />
          <rect x="65.5" y="63" width="5.5" height="6" fill="#ffffff" stroke="#272023" strokeWidth="1.2" />
          {/* Shirt, pants & red tie */}
          <rect x="30" y="82" width="70" height="10" fill="#ffffff" stroke="#272023" strokeWidth="2.4" />
          <rect x="30" y="92" width="70" height="12" rx="2" fill="#92400e" stroke="#272023" strokeWidth="2.4" />
          <polygon points="62,82 68,82 69,92 65,97 61,92" fill="#dc2626" stroke="#272023" strokeWidth="1.5" />
          {/* Yellow joy ticks */}
          <path d="M108 16 L112 6 M118 22 L126 14" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* --- AIRY, UNCLUTTERED ACCENTS --- */}

      {/* Pearl bow (top right of Hello Kitty) */}
      <svg
        viewBox="0 0 64 46"
        className="absolute top-[28px] left-[368px] w-[52px] h-[38px] drop-shadow-[0_3px_5px_rgba(0,0,0,0.42)]"
        style={{ transform: 'rotate(12deg)' }}
      >
        <PearlDot cx={16} cy={12} />
        <PearlDot cx={10} cy={18} />
        <PearlDot cx={12} cy={26} />
        <PearlDot cx={20} cy={26} />
        <PearlDot cx={26} cy={20} />
        <PearlDot cx={32} cy={20} r={3.6} />
        <PearlDot cx={38} cy={14} />
        <PearlDot cx={46} cy={12} />
        <PearlDot cx={52} cy={18} />
        <PearlDot cx={46} cy={24} />
        <PearlDot cx={38} cy={24} />
        <PearlDot cx={26} cy={28} />
        <PearlDot cx={22} cy={35} />
        <PearlDot cx={38} cy={30} />
        <PearlDot cx={42} cy={37} />
      </svg>

      {/* Pearl heart (bottom-right corner) */}
      <svg
        viewBox="0 0 50 48"
        className="absolute bottom-[36px] right-[44px] w-[42px] h-[40px] drop-shadow-[0_3px_5px_rgba(0,0,0,0.42)]"
        style={{ transform: 'rotate(10deg)' }}
      >
        <PearlDot cx={25} cy={14} />
        <PearlDot cx={19} cy={9} />
        <PearlDot cx={12} cy={11} />
        <PearlDot cx={9} cy={18} />
        <PearlDot cx={12} cy={25} />
        <PearlDot cx={18} cy={32} />
        <PearlDot cx={25} cy={38} />
        <PearlDot cx={32} cy={32} />
        <PearlDot cx={38} cy={25} />
        <PearlDot cx={41} cy={18} />
        <PearlDot cx={38} cy={11} />
        <PearlDot cx={31} cy={9} />
      </svg>

      {/* Small pink bow below center logo */}
      <svg
        viewBox="0 0 46 32"
        className="absolute bottom-[148px] left-[332px] w-[40px] h-[28px] drop-shadow-[0_4px_7px_rgba(0,0,0,0.38)]"
        style={{ transform: 'rotate(16deg)' }}
      >
        <g stroke="#ffffff" strokeWidth="6" strokeLinejoin="round">
          <ellipse cx="14" cy="16" rx="10" ry="8" fill="#ffffff" />
          <ellipse cx="32" cy="16" rx="10" ry="8" fill="#ffffff" />
        </g>
        <ellipse cx="14" cy="16" rx="10" ry="8" fill="#f472a4" stroke="#272023" strokeWidth="2.4" />
        <ellipse cx="32" cy="16" rx="10" ry="8" fill="#f472a4" stroke="#272023" strokeWidth="2.4" />
        <circle cx="23" cy="16" r="4.6" fill="#f9a8d4" stroke="#272023" strokeWidth="2.2" />
      </svg>

      {/* Tiny yellow flower near bottom center */}
      <svg
        viewBox="0 0 42 42"
        className="absolute bottom-[82px] left-[256px] w-[32px] h-[32px] opacity-90"
        style={{ transform: 'rotate(-14deg)' }}
      >
        <path
          d="M21 5 C26 5 26 14 21 17 C27 12 36 14 34 20 C32 25 25 22 23 21 C29 26 27 36 21 35 C16 34 19 25 20 22 C14 28 6 24 8 18 C10 13 17 17 19 18 C15 12 16 5 21 5 Z"
          fill="none"
          stroke="#fde047"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Faceted gem hearts (just 2, balanced) */}
      <GemHeart
        color="pink"
        className="absolute top-[52px] left-[138px] w-[28px] h-[26px] drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
        style={{ transform: 'rotate(-14deg)' }}
      />
      <GemHeart
        color="pink"
        className="absolute bottom-[46px] right-[122px] w-[30px] h-[28px] drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
        style={{ transform: 'rotate(-10deg)' }}
      />

      {/* Tiny sparkles (just 3, airy) */}
      <Sparkle className="absolute top-[186px] left-[134px] w-[16px] h-[16px]" />
      <Sparkle className="absolute top-[28px] right-[48px] w-[15px] h-[15px]" />
      <Sparkle className="absolute bottom-[112px] right-[36px] w-[14px] h-[14px]" />
    </div>
  );
};
