import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ToolsNoteProps {
  isFocused: boolean;
  onClick: () => void;
}

export const ToolsNote: React.FC<ToolsNoteProps> = ({ isFocused, onClick }) => {
  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      whileHover={isFocused ? undefined : { scale: 1.03, y: -4 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="relative text-left cursor-pointer focus:outline-none group"
      style={{ width: 224, minHeight: 332 }}
      aria-label="Open tools note"
    >
      {/* Directional cast shadow */}
      <div
        className="absolute inset-0 rounded-[4px]"
        style={{
          background: 'rgba(0,0,0,0.44)',
          filter: 'blur(4px)',
          transform: 'translate(3px, 5px)',
        }}
      />

      {/* Crumpled thin lined paper sheet */}
      <div
        className="relative lined-paper rounded-[2px] px-4 pt-4 pb-5 border border-[#a8798e]/45"
        style={{
          clipPath:
            'polygon(0% 0.6%, 18% 0%, 42% 0.8%, 74% 0%, 100% 0.5%, 99.6% 24%, 100% 56%, 99.5% 84%, 100% 100%, 72% 99.3%, 36% 100%, 8% 99.4%, 0% 99.8%, 0.5% 68%, 0% 34%)',
          boxShadow: isFocused
            ? '0 28px 64px rgba(0,0,0,0.72)'
            : '0 10px 24px rgba(0,0,0,0.42)',
        }}
      >
        {/* Tiny pencil resting on top-right corner */}
        <div
          className="absolute -top-[10px] right-[14px] flex items-center pointer-events-none"
          style={{ transform: 'rotate(-8deg)' }}
        >
          <div className="w-[10px] h-[9px] rounded-l-[3px] bg-[#f49ab0] border border-[#c26d82]" />
          <div className="w-[6px] h-[9px] bg-[#b8b8be]" />
          <div className="w-[54px] h-[9px] bg-[#f0c05a] border-y border-[#b5872a]" />
          <div
            className="w-0 h-0"
            style={{
              borderTop: '4.5px solid transparent',
              borderBottom: '4.5px solid transparent',
              borderLeft: '11px solid #e7c697',
            }}
          />
        </div>

        {/* Title */}
        <div className="font-hand text-[34px] leading-none text-[#281b1e] mb-2 border-b border-[#b97788]/30 pb-1">
          tools
        </div>

        {/* Skill categories */}
        <div className="space-y-[7px]">
          {PORTFOLIO_DATA.tools.map((cat) => (
            <div key={cat.title}>
              <div className="text-[8px] font-semibold uppercase tracking-[0.12em] text-[#7a4b57] leading-tight">
                {cat.title}
              </div>
              <div className="font-hand text-[14.5px] leading-[1.15] text-[#22171a]">
                {cat.items}
              </div>
            </div>
          ))}
        </div>

        {/* Subtle hover badge when not focused */}
        {!isFocused && (
          <div className="mt-2 flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-[10px] font-mono-tech font-medium bg-[#2a1f22]/85 text-[#fce7f3] px-2 py-0.5 rounded-full">
              click to zoom
            </span>
          </div>
        )}
      </div>
    </motion.button>
  );
};
