import React from 'react';
import { motion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface IdBadgeProps {
  isFocused: boolean;
  isFlipped: boolean;
  onClick: () => void;
  showAttachments?: boolean;
}

export const IdBadge: React.FC<IdBadgeProps> = ({
  isFocused,
  isFlipped,
  onClick,
  showAttachments = false,
}) => {
  const { profile } = PORTFOLIO_DATA;

  return (
    <div
      className={`relative cursor-pointer select-none ${isFocused ? 'badge-inspection' : ''}`}
      style={{ perspective: 1200, width: 264, height: 184 }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      role="button"
      tabIndex={0}
      aria-label={isFocused ? 'Flip ID card' : 'Inspect ID card'}
    >
      {showAttachments && (
        <>
          <img className="badge-lanyard-photo" src={import.meta.env.BASE_URL + 'lanyard-repaired.png'}
            alt="" draggable={false} />
          <img className="badge-lanyard-photo badge-keychain-overlay"
            src={import.meta.env.BASE_URL + 'lanyard-repaired.png'} alt="" draggable={false} />
        </>
      )}

      {/* 3D flipping card wrapper */}
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="relative w-full h-full preserve-3d"
      >
        {/* FRONT SIDE — Matte black & hot-pink cyber-kawaii pass inside clear vinyl sleeve */}
        <div
          className="badge-sleeve absolute inset-0 backface-hidden rounded-[12px] p-[8px] pt-[24px] overflow-hidden"
          style={{
            background:
              'linear-gradient(155deg, rgba(255,255,255,0.24) 0%, rgba(220,225,232,0.14) 55%, rgba(255,255,255,0.22) 100%)',
            border: '2px solid rgba(255,255,255,0.52)',
            boxShadow: isFocused
              ? '0 28px 64px rgba(0,0,0,0.75), inset 0 0 0 1px rgba(255,255,255,0.25)'
              : '3px 5px 7px rgba(0,0,0,0.54), inset 0 0 0 1px rgba(255,255,255,0.22)',
          }}
        >
          {/* Clear vinyl top header bar with hole & slot */}
          {showAttachments ? (
            <span className="badge-slot badge-fastener-hole" aria-hidden="true" />
          ) : (
            <div className="absolute top-[5px] inset-x-[12px] flex items-center justify-between pointer-events-none">
              <div className="w-[8px] h-[8px] rounded-full bg-[#2a2726]/55 border border-white/40" />
              <div className="badge-slot w-[34px] h-[9px] rounded-full border border-white/45" />
              <div className="w-[8px]" />
            </div>
          )}
          {isFocused && <span className="badge-inspection-clasp" aria-hidden="true" />}
          <div className="absolute top-[19px] inset-x-[6px] h-[1px] bg-white/35 pointer-events-none" />

          {/* Matte Black & Hot-Pink ID Card */}
          <div className="w-full h-full rounded-[6px] bg-[#100f11] text-white overflow-hidden relative flex flex-col justify-between border border-[#f472a4]/45">
            <div className="flex-1 flex gap-2 px-2.5 pt-2 pb-1 min-h-0">
              {/* Left: Pink line-art anime portrait + ID number */}
              <div className="w-[74px] shrink-0 flex flex-col justify-between">
                <div className="w-full h-[84px] rounded-[4px] border border-[#f472a4]/80 bg-[#171215] flex items-center justify-center overflow-hidden p-0.5">
                  <svg viewBox="0 0 80 86" className="w-full h-full">
                    <path
                      d="M16 78 C12 52 14 22 40 16 C66 22 68 52 64 78"
                      fill="none"
                      stroke="#f79bb6"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M22 36 Q28 22 40 22 Q52 22 58 36 M24 38 L29 28 L34 39 L40 27 L46 39 L51 28 L56 38"
                      fill="none"
                      stroke="#f79bb6"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M26 42 Q26 60 40 64 Q54 60 54 42"
                      fill="none"
                      stroke="#f9a8c5"
                      strokeWidth="1.5"
                    />
                    <rect x="29" y="45" width="7" height="5" rx="1" fill="#f472a4" opacity="0.85" />
                    <rect x="44" y="45" width="7" height="5" rx="1" fill="#f472a4" opacity="0.85" />
                    <rect x="31" y="46.5" width="2" height="2" fill="#100f11" />
                    <rect x="46" y="46.5" width="2" height="2" fill="#100f11" />
                    <line x1="27" y1="53" x2="31" y2="53" stroke="#f472a4" strokeWidth="1" />
                    <line x1="49" y1="53" x2="53" y2="53" stroke="#f472a4" strokeWidth="1" />
                    <path d="M38 56 Q40 58 42 56" fill="none" stroke="#f9a8c5" strokeWidth="1.2" />
                    <path d="M18 82 Q24 68 40 68 Q56 68 62 82" fill="none" stroke="#f79bb6" strokeWidth="1.5" />
                    <path d="M46 66 Q50 59 54 65 L52 74" fill="none" stroke="#f9a8c5" strokeWidth="1.4" />
                    <path d="M22 48 L20 72 M58 48 L60 72" stroke="#f472a4" strokeWidth="1" opacity="0.65" />
                  </svg>
                </div>
                <div className="mt-1 leading-none">
                  <div className="font-mono-tech text-[8.5px] font-bold text-white tracking-wide">
                    {profile.idNumber}
                  </div>
                  <div className="font-mono-tech text-[5.2px] text-[#f9a8c5]/80 uppercase tracking-wider mt-[2px]">
                    {profile.orgSubtitle}
                  </div>
                </div>
              </div>

              {/* Right: Header, barcode, name bar, glitch matrix & ASCII bunny */}
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="badge-wordmark font-mono-tech font-black text-[15px] leading-none tracking-tight text-[#ff9abd] truncate"
                    style={{ textShadow: '0 0 8px rgba(244,114,164,0.35)' }}
                  >
                    {profile.orgTitle}
                  </span>
                  <span className="w-[8px] h-[8px] rounded-full border border-[#f9a8c5]/80 shrink-0" />
                </div>

                <div className="flex items-center justify-between gap-1.5 mt-0.5">
                  <span className="text-[6.2px] font-mono-tech text-neutral-300 truncate">
                    SMU · SG ✦✦
                  </span>
                  <div className="flex items-center gap-[1px] h-[9px] shrink-0">
                    {[2, 1, 1, 3, 1, 2, 1, 2, 1, 3, 1, 2, 1, 1, 2].map((w, i) => (
                      <div
                        key={i}
                        className="h-full bg-[#f472a4]"
                        style={{ width: w * 1.15 }}
                      />
                    ))}
                  </div>
                </div>

                <div className="border border-[#f472a4]/75 rounded-[2px] px-1.5 py-[2px] bg-[#1a1417] mt-0.5">
                  <div className="text-[8.5px] font-bold text-white leading-tight truncate">
                    {profile.fullName}
                  </div>
                </div>

                <div className="flex items-end justify-between gap-1.5 mt-1">
                  <div className="grid grid-cols-7 gap-[2px] flex-1">
                    {[
                      1, 0, 1, 1, 0, 1, 1,
                      0, 1, 1, 0, 1, 0, 1,
                      1, 1, 0, 1, 1, 1, 0,
                      1, 0, 1, 0, 1, 1, 1,
                    ].map((on, idx) => (
                      <div
                        key={idx}
                        className="h-[5px] rounded-[0.5px]"
                        style={{
                          background: on ? '#f472a4' : 'rgba(244,114,164,0.16)',
                          width: idx % 3 === 0 ? '100%' : '75%',
                        }}
                      />
                    ))}
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[4.5px] font-mono-tech text-[#f9a8c5] leading-none mb-0.5 border border-[#f472a4]/50 px-1 py-[1px] rounded-[1px]">
                      DEV / AI
                    </div>
                    <pre className="font-mono-tech text-[4.8px] leading-[1.05] text-[#f9a8c5] text-center">
{` /\\_/\\
( •.• )
 > ^ <`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[14px] bg-[#f48cb3] text-[#3a1222] px-2.5 flex items-center justify-between text-[7px] font-mono-tech">
              <span>✦ · ✧ · ◇ · ⊹ · ✦</span>
              <span>◇ · + · ✧</span>
            </div>

            <div className="h-[13px] bg-[#0b0a0c] px-2.5 flex items-center justify-between text-[5.8px] font-mono-tech text-neutral-300/90">
              <span>◄ {profile.badgeSubtitle}</span>
              <span className="text-[#f472a4]">{profile.handle}</span>
            </div>
          </div>

          <div className="absolute inset-0 plastic-sheen pointer-events-none rounded-[12px]" />
        </div>

        {/* BACK SIDE — Matching matte black & hot-pink aesthetic */}
        <div
          className="badge-sleeve absolute inset-0 backface-hidden rounded-[12px] p-[8px] pt-[24px] overflow-hidden"
          style={{
            transform: 'rotateY(180deg)',
            background:
              'linear-gradient(155deg, rgba(255,255,255,0.24) 0%, rgba(220,225,232,0.14) 55%, rgba(255,255,255,0.22) 100%)',
            border: '2px solid rgba(255,255,255,0.52)',
            boxShadow: isFocused
              ? '0 28px 64px rgba(0,0,0,0.75), inset 0 0 0 1px rgba(255,255,255,0.25)'
              : '0 16px 32px rgba(0,0,0,0.54), inset 0 0 0 1px rgba(255,255,255,0.22)',
            backdropFilter: 'blur(3px)',
          }}
        >
          <div className="absolute top-[5px] inset-x-[12px] flex items-center justify-between pointer-events-none">
            <div className="w-[8px] h-[8px] rounded-full bg-[#2a2726]/55 border border-white/40" />
            <div className="w-[34px] h-[9px] rounded-full bg-[#2a2726]/55 border border-white/45" />
            <div className="w-[8px]" />
          </div>
          <div className="absolute top-[19px] inset-x-[6px] h-[1px] bg-white/35 pointer-events-none" />

          <div className="w-full h-full rounded-[6px] bg-[#100f11] text-white p-2.5 flex flex-col justify-between border border-[#f472a4]/45">
            <div className="flex items-start gap-2.5">
              <pre className="font-mono-tech text-[7px] leading-[1.18] text-[#f9a8c5] bg-[#1a1417] rounded-[4px] px-2 py-1.5 border border-[#f472a4]/55 shrink-0">
{` /\\_/\\
( o.o )
 > ^ <
 (")(")`}
              </pre>
              <div className="min-w-0">
                <div className="text-[11.5px] font-bold leading-[1.15] text-white">
                  {profile.tagline}
                </div>
                <div className="text-[6.8px] font-mono-tech text-neutral-300 mt-1 space-y-0.5 leading-snug">
                  <div>
                    <span className="text-[#f472a4]">roles:</span> {profile.roles}
                  </div>
                  <div>
                    <span className="text-[#f472a4]">open to:</span> {profile.openTo}
                  </div>
                  <div>
                    <span className="text-[#f472a4]">avail:</span> {profile.availability}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#f472a4]/30">
              <div className="bg-[#f48cb3] text-[#1a1014] rounded-[4px] px-2 py-0.5 leading-tight">
                <div className="text-[8px] font-extrabold">{profile.statusTitle}</div>
                <div className="text-[6px] font-mono-tech">{profile.statusSubtitle}</div>
              </div>
              <div className="flex-1 text-center font-mono-tech text-[7px] text-[#f472a4] tracking-widest">
                ▐▌▌▐▐▌▌▐
              </div>
              <div className="text-[9px] font-bold text-white whitespace-nowrap">
                {profile.locationTag}
              </div>
            </div>
          </div>

          <div className="absolute inset-0 plastic-sheen pointer-events-none rounded-[12px]" />
        </div>
      </motion.div>

      {isFocused && (
        <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#1a1618]/90 text-[#fce7f3] text-[11px] font-mono-tech px-3 py-1 rounded-full whitespace-nowrap shadow-lg border border-white/15">
          <RotateCw className="w-3 h-3 text-[#f48cb3]" />
          click card to flip
        </div>
      )}
    </div>
  );
};
