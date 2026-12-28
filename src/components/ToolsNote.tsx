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
      whileHover={isFocused ? undefined : { y: -1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="relative text-left cursor-pointer focus:outline-none group"
      style={{ width: 224, minHeight: 332 }}
      aria-label="Open tools note"
    >
      <div className="relative isolate min-h-[332px] px-4 pt-4 pb-5">
        <img className="tools-paper-photo" src={import.meta.env.BASE_URL + 'tools-paper-photo.png'}
          alt="" draggable={false} />

        {/* Title */}
        <div className="font-hand text-[34px] leading-none text-[#281b1e] mb-2 border-b border-[#b97788]/30 pb-1">
          tools
        </div>

        {/* Skill categories */}
        <div className="space-y-[7px]">
          {PORTFOLIO_DATA.tools.map((cat) => (
            <div key={cat.title}>
              <div className="font-hand text-[11px] tracking-[0.035em] text-[#714551] leading-tight">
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
