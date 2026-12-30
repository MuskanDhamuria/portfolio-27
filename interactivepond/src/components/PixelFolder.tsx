import React from 'react';
import { FolderId } from '../data/portfolioData';

interface PixelFolderProps {
  id: FolderId;
  label: string;
  kind?: 'folder' | 'pptx' | 'pdf';
  color: string;
  accent: string;
  isHighlighted?: boolean;
  isOpen?: boolean;
  onClick: () => void;
}

export const PixelFolder: React.FC<PixelFolderProps> = ({
  id,
  label,
  kind = 'folder',

  isHighlighted = false,
  isOpen = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex w-[104px] flex-col items-center gap-1 rounded-xl px-1.5 py-1 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        isHighlighted
          ? 'scale-105 bg-white/30 ring-2 ring-white/80 backdrop-blur-xs'
          : 'hover:bg-white/20'
      }`}
    >
      {isHighlighted && (
        <span className="pointer-events-none absolute -top-5 z-20 whitespace-nowrap rounded bg-[#0d3b4c] px-1.5 py-0.5 font-pixel text-[8px] text-white shadow">
          ENTER
        </span>
      )}

      <svg aria-hidden="true" viewBox="0 0 88 80" className="h-[clamp(38px,8dvh,76px)] drop-shadow-[0_2px_2px_#0005] transition-transform group-hover:scale-105">
        <defs>
          <linearGradient id={id+'face'} x2="0" y2="1">
            <stop stopColor="#83dfff"/><stop offset="1" stopColor="#38a9df"/>
          </linearGradient>
          <linearGradient id={id+'paper'} x2="0" y2="1">
            <stop stopColor="#fff"/><stop offset="1" stopColor="#e8e9ec"/>
          </linearGradient>
        </defs>
        {kind === 'folder' ? <>
          <path fill="#38ace1" d="M3 68V14Q3 8 9 8H27Q30 8 33 12L36 15H79Q85 15 85 21V68Z"/>
          <rect x="6" y="17" width="76" height="46" rx="4" fill="white"/>
          <rect x="3" y="21" width="82" height="52" rx="5" fill={'url(#'+id+'face)'} stroke="#256f9f" strokeOpacity=".25"/>
          <path d="M7 22H81" stroke="#c5f5ff"/>
        </> : <>
          <path fill={'url(#'+id+'paper)'} d="M15 5Q15 1 19 1H52L73 22V75Q73 79 69 79H19Q15 79 15 75Z"/>
          <path d="M52 1V20Q52 24 56 24H73V22Z" fill="#aeb5be"/>
          <path d="M52 1V18Q52 22 56 22H73Z" fill="#dce0e5"/>
          <rect x="27" y="26" width="34" height="33" rx="7" fill={kind==='pdf'?'#ec4843':'#ff8c2b'}/>
          {kind==='pdf' ? <path d="M34 51Q50 29 43 31T54 48Q55 42 37 47T34 51Z" stroke="white" strokeWidth="2" fill="none"/> :
            <path fill="white" d="M34 34H54V47H34ZM43 47H45V51H50V53H38V51H43Z"/>}
          <text x="44" y="73" textAnchor="middle" fontSize="11" fill="#61616a">{kind.toUpperCase()}</text>
        </>}
      </svg>

      <span className="max-w-full truncate rounded px-1 text-center text-xs font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
        {label}
      </span>

      {isOpen && <span className="h-1 w-1 rounded-full bg-white shadow" />}
    </button>
  );
};
