import React from 'react';

export const IcedCoffee: React.FC = () => (
  <img className="desk-coffee" src={import.meta.env.BASE_URL + 'iced-latte-photo.png'}
    alt="Iced latte in a glass on a walnut coaster" draggable={false} />
);

export const CassetteTape: React.FC = () => {
  return (
    <div
      className="relative select-none pointer-events-none"
      style={{
        width: 112,
        height: 148,
        transform: 'rotate(-14deg)',
      }}
    >
      {/* Clear outer sleeve */}
      <div
        className="w-full h-full rounded-[6px] p-[9px] flex items-center justify-center relative overflow-hidden"
        style={{
          background: 'rgba(226, 230, 234, 0.24)',
          border: '1.5px solid rgba(255,255,255,0.35)',
          boxShadow: '0 14px 26px rgba(0,0,0,0.45)',
          backdropFilter: 'blur(2px)',
        }}
      >
        {/* Cassette body */}
        <div
          className="w-[74px] h-[116px] rounded-[5px] relative overflow-hidden flex flex-col justify-between p-[6px]"
          style={{
            background: '#e9e7e4',
            boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
          }}
        >
          {/* Top label */}
          <div className="text-[6px] font-mono-tech font-bold text-neutral-700 tracking-tighter text-center border-b border-neutral-400/50 pb-1">
            LO-FI · SIDE A
          </div>

          {/* Tape reels window */}
          <div
            className="w-full h-[56px] rounded-[4px] bg-[#2a2826] flex flex-col items-center justify-between py-2 relative"
            style={{ boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.7)' }}
          >
            <div className="w-[18px] h-[18px] rounded-full bg-[#e5e3e0] border-[3px] border-[#524d4a] flex items-center justify-center">
              <div className="w-[6px] h-[6px] rounded-full bg-[#2a2826]" />
            </div>
            <div className="w-[18px] h-[18px] rounded-full bg-[#e5e3e0] border-[3px] border-[#524d4a] flex items-center justify-center">
              <div className="w-[6px] h-[6px] rounded-full bg-[#2a2826]" />
            </div>
          </div>

          {/* Bottom bar */}
          <div className="h-[14px] rounded-[2px] bg-[#d3d0cc] border border-neutral-400/60 flex items-center justify-around px-1">
            <div className="w-[5px] h-[5px] rounded-full bg-neutral-700" />
            <div className="w-[8px] h-[4px] rounded-[1px] bg-neutral-700" />
            <div className="w-[5px] h-[5px] rounded-full bg-neutral-700" />
          </div>
        </div>

        {/* Plastic sheen */}
        <div className="absolute inset-0 plastic-sheen pointer-events-none" />
      </div>
    </div>
  );
};

export const BunnyKeychain: React.FC = () => {
  return (
    <div
      className="relative select-none pointer-events-none"
      style={{ width: 92, height: 92, transform: 'rotate(-20deg)' }}
    >
      <svg viewBox="0 0 110 110" className="w-full h-full drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]">
        {/* Metal keyring */}
        <circle cx="88" cy="30" r="10" fill="none" stroke="#cfd4da" strokeWidth="3.5" />
        {/* Ears */}
        <ellipse cx="38" cy="24" rx="11" ry="18" fill="#fbfaf8" stroke="#2c2827" strokeWidth="4" />
        <ellipse cx="70" cy="24" rx="11" ry="18" fill="#fbfaf8" stroke="#2c2827" strokeWidth="4" />
        {/* Head */}
        <ellipse cx="54" cy="56" rx="34" ry="30" fill="#fbfaf8" stroke="#2c2827" strokeWidth="4" />
        {/* Cute eyes */}
        <circle cx="42" cy="54" r="4.2" fill="#231f1e" />
        <circle cx="66" cy="54" r="4.2" fill="#231f1e" />
        <circle cx="40.5" cy="52.5" r="1.4" fill="#ffffff" />
        <circle cx="64.5" cy="52.5" r="1.4" fill="#ffffff" />
        {/* Pink blush */}
        <ellipse cx="32" cy="61" rx="6" ry="3.5" fill="#f7a8b8" opacity="0.75" />
        <ellipse cx="76" cy="61" rx="6" ry="3.5" fill="#f7a8b8" opacity="0.75" />
        {/* Tiny mouth */}
        <path
          d="M48 61 Q51 64 54 61 Q57 64 60 61"
          fill="none"
          stroke="#231f1e"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Little heart charm */}
        <path
          d="M84 48 C84 44, 90 44, 90 48 C90 44, 96 44, 96 48 C96 53, 90 57, 90 57 C90 57, 84 53, 84 48Z"
          fill="#222"
          stroke="#e4e4e7"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

export const LanyardRibbon: React.FC = () => {
  return (
    <div
      className="pointer-events-none select-none absolute -top-24 left-[88px] w-[28px] h-[270px] overflow-hidden rounded-b-[4px]"
      style={{
        transform: 'rotate(-20deg)',
        background: 'linear-gradient(90deg, #f4c2d1 0%, #fbd6e1 45%, #f0b5c7 100%)',
        borderLeft: '1.5px solid rgba(206, 118, 148, 0.45)',
        borderRight: '1.5px solid rgba(206, 118, 148, 0.45)',
        boxShadow: '8px 12px 22px rgba(0,0,0,0.45)',
      }}
    >
      <div className="flex flex-col items-center gap-3.5 pt-2 text-[14px] leading-none">
        {[true, false, true, false, true, false, true, false, true, false, true].map(
          (filled, i) => (
            <span
              key={i}
              style={{
                color: filled ? '#e85d88' : '#e04f7d',
                fontWeight: filled ? 900 : 400,
              }}
            >
              {filled ? '♥' : '♡'}
            </span>
          )
        )}
      </div>
    </div>
  );
};
