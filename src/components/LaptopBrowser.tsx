import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Lock,
  ExternalLink,
  X,
  Plus,
  Search,
  Wifi,
  Volume2,
  BatteryFull,
} from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';
import { playSoftPop } from '../utils/sound';

interface LaptopBrowserProps {
  isOpen: boolean;
  onClose: () => void;
}

const getThemeStyles = (theme: ProjectItem['theme']) => {
  switch (theme) {
    case 'burgundy':
      return {
        bg: 'linear-gradient(180deg, #4b0d09 0%, #6f160e 52%, #3a0906 100%)',
        text: '#fef2f2',
        subtext: 'rgba(254, 226, 226, 0.78)',
        cardBg: 'rgba(255,255,255,0.08)',
        btnBg: '#fef2f2',
        btnText: '#4b0d09',
        titleClass: 'font-serif-display italic',
      };
    case 'violet':
      return {
        bg: 'linear-gradient(180deg, #2e2968 0%, #4a43a3 55%, #27225c 100%)',
        text: '#ffffff',
        subtext: 'rgba(224, 231, 255, 0.8)',
        cardBg: 'rgba(255,255,255,0.12)',
        btnBg: '#f5f3ff',
        btnText: '#2e2968',
        titleClass: 'font-sans font-bold tracking-tight',
      };
    case 'mint':
      return {
        bg: 'linear-gradient(180deg, #f1faf5 0%, #e1f5eb 60%, #f8fffb 100%)',
        text: '#0d2b1f',
        subtext: '#2d5a46',
        cardBg: 'rgba(5, 150, 105, 0.08)',
        btnBg: '#065f46',
        btnText: '#ffffff',
        titleClass: 'font-serif-display font-semibold',
      };
    case 'blush':
      return {
        bg: 'linear-gradient(180deg, #fff1f5 0%, #ffe4ec 58%, #fff8fa 100%)',
        text: '#3b0f21',
        subtext: '#7f3551',
        cardBg: 'rgba(219, 39, 119, 0.07)',
        btnBg: '#831843',
        btnText: '#ffffff',
        titleClass: 'font-serif-display italic',
      };
    case 'retroBlue':
      return {
        bg: 'linear-gradient(180deg, #6894e6 0%, #8eb3f4 60%, #5c88db 100%)',
        text: '#ffffff',
        subtext: 'rgba(255, 255, 255, 0.9)',
        cardBg: 'rgba(255, 255, 255, 0.18)',
        btnBg: '#e5e7eb',
        btnText: '#111827',
        titleClass: 'font-retro text-[18px] md:text-[21px] leading-[1.35]',
      };
    case 'emerald':
      return {
        bg: 'linear-gradient(180deg, #07382e 0%, #0d5c4c 58%, #062b24 100%)',
        text: '#ecfdf5',
        subtext: 'rgba(209, 250, 229, 0.8)',
        cardBg: 'rgba(255,255,255,0.1)',
        btnBg: '#facc15',
        btnText: '#1f2937',
        titleClass: 'font-sans font-extrabold tracking-tight',
      };
    case 'midnight':
      return {
        bg: 'linear-gradient(180deg, #0d1022 0%, #191d3d 60%, #090b18 100%)',
        text: '#f8fafc',
        subtext: 'rgba(203, 213, 225, 0.82)',
        cardBg: 'rgba(99, 102, 241, 0.14)',
        btnBg: '#818cf8',
        btnText: '#0f172a',
        titleClass: 'font-sans font-bold tracking-tight',
      };
  }
};

const KEY_ROWS = [
  14, // fn row
  14, // number row
  13, // qwerty row
  12, // asdf row
  11, // zxcv row
];

export const LaptopBrowser: React.FC<LaptopBrowserProps> = ({ isOpen, onClose }) => {
  const [activeId, setActiveId] = useState(PORTFOLIO_DATA.projects[0].id);
  const activeProject =
    PORTFOLIO_DATA.projects.find((p) => p.id === activeId) || PORTFOLIO_DATA.projects[0];
  const style = getThemeStyles(activeProject.theme);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(42,38,36,0.62) 0%, rgba(16,14,13,0.84) 100%)',
            backdropFilter: 'blur(7px)',
          }}
          onClick={onClose}
        >
          {/* Realistic 3D laptop assembly */}
          <motion.div
            initial={{ scale: 0.84, y: 34, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.86, y: 28, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col items-center w-full"
            style={{
              maxWidth: 'min(92vw, 900px)',
              perspective: 1400,
            }}
          >
            {/* SCREEN LID — crisp 16:10 proportions with thin aluminum edge & slim dark bezel */}
            <motion.div
              initial={{ rotateX: -32 }}
              animate={{ rotateX: 0 }}
              exit={{ rotateX: -24 }}
              transition={{ type: 'spring', stiffness: 185, damping: 24 }}
              className="relative w-full aspect-[16/10] rounded-t-[16px] rounded-b-[4px] p-[7px] md:p-[9px] origin-bottom"
              style={{
                background:
                  'linear-gradient(180deg, #1b1c20 0%, #101114 75%, #0c0d10 100%)',
                boxShadow:
                  '0 0 0 1.5px rgba(190, 195, 205, 0.28), 0 -10px 40px rgba(0,0,0,0.45), 0 18px 46px rgba(0,0,0,0.72)',
              }}
            >
              {/* Camera dot + ambient light sensor */}
              <div className="absolute top-[3.5px] left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 pointer-events-none">
                <div className="w-[3px] h-[3px] rounded-full bg-emerald-400/50" />
                <div className="w-[5px] h-[5px] rounded-full bg-[#2a2f3a] ring-1 ring-white/10" />
              </div>

              {/* Inner Display Viewport */}
              <div className="w-full h-full rounded-[5px] overflow-hidden flex flex-col bg-[#1e1f22] shadow-inner ring-1 ring-black/60">
                {/* Browser Tab Strip */}
                <div className="flex items-center justify-between bg-[#2a2c31] px-2 pt-1.5 gap-1 border-b border-black/35 shrink-0">
                  <div className="flex items-center gap-1 overflow-x-auto no-scrollbar flex-1 min-w-0">
                    {PORTFOLIO_DATA.projects.map((proj) => {
                      const active = proj.id === activeId;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => {
                            playSoftPop(520);
                            setActiveId(proj.id);
                          }}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-t-[7px] text-[10.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#3c3f45] text-white shadow-sm'
                              : 'text-neutral-300/75 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ background: proj.accentColor }}
                          />
                          <span>{proj.tabTitle}</span>
                        </button>
                      );
                    })}
                    <span className="p-1 text-neutral-400/80">
                      <Plus className="w-3 h-3" />
                    </span>
                  </div>

                  {/* Close window button */}
                  <button
                    type="button"
                    onClick={onClose}
                    className="p-1 mb-1 rounded-[5px] text-neutral-300 hover:bg-red-500/85 hover:text-white transition-colors cursor-pointer shrink-0"
                    aria-label="Close laptop"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Address Bar */}
                <div className="flex items-center gap-2 bg-[#3c3f45] px-2.5 py-1 border-b border-black/25 text-neutral-300 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <ArrowLeft className="w-3 h-3 opacity-70" />
                    <ArrowRight className="w-3 h-3 opacity-40" />
                    <RotateCw className="w-2.5 h-2.5 opacity-70" />
                  </div>
                  <div className="flex-1 flex items-center gap-1.5 bg-[#232529] rounded-full px-2.5 py-0.5 text-[10.5px] font-mono-tech text-neutral-200 truncate">
                    <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{activeProject.domain}</span>
                  </div>
                  <a
                    href={activeProject.ctaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>

                {/* Scrollable Project Webpage */}
                <div
                  className="flex-1 overflow-y-auto browser-scroll relative"
                  style={{ background: style.bg, color: style.text }}
                >
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="min-h-full flex flex-col justify-between px-6 py-5 md:px-10 md:py-7"
                  >
                    {/* Top micro nav */}
                    <div className="flex items-center justify-between text-[11px] opacity-90">
                      <span className="font-bold tracking-tight text-[14px]">
                        {activeProject.tabTitle}
                      </span>
                      <a
                        href={activeProject.codeUrl || activeProject.ctaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[10.5px] underline underline-offset-4 opacity-85 hover:opacity-100"
                      >
                        See the code <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>

                    {/* Hero */}
                    <div className="my-5 md:my-7 text-center max-w-[600px] mx-auto">
                      {activeProject.eyebrow && (
                        <div
                          className="inline-block text-[9.5px] font-mono-tech uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full mb-3"
                          style={{ background: style.cardBg }}
                        >
                          {activeProject.eyebrow}
                        </div>
                      )}

                      <h1
                        className={`${style.titleClass} ${
                          activeProject.theme === 'retroBlue'
                            ? ''
                            : 'text-[34px] md:text-[46px] leading-[1.04]'
                        } whitespace-pre-line mb-3`}
                      >
                        {activeProject.headline}
                      </h1>

                      <p
                        className="text-[13px] md:text-[14.5px] max-w-[460px] mx-auto leading-relaxed mb-5"
                        style={{ color: style.subtext }}
                      >
                        {activeProject.subheadline}
                      </p>

                      <a
                        href={activeProject.ctaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold shadow-lg transition-transform hover:scale-105"
                        style={{
                          background: style.btnBg,
                          color: style.btnText,
                        }}
                      >
                        {activeProject.ctaLabel}
                      </a>

                      {/* Metrics strip */}
                      <div className="grid grid-cols-3 gap-2.5 md:gap-4 mt-6">
                        {activeProject.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-[10px] p-2.5 md:p-3.5 backdrop-blur-sm border border-current/10"
                            style={{ background: style.cardBg }}
                          >
                            <div className="text-[18px] md:text-[22px] font-bold leading-none">
                              {m.value}
                            </div>
                            <div
                              className="text-[9.5px] md:text-[10.5px] mt-1"
                              style={{ color: style.subtext }}
                            >
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Lower detail section */}
                    <div
                      className="rounded-[12px] p-4 md:p-5 border border-current/10 max-w-[660px] mx-auto w-full mb-2"
                      style={{ background: style.cardBg }}
                    >
                      <div className="text-[15px] font-semibold mb-1.5">
                        {activeProject.sectionTitle}
                      </div>
                      <p
                        className="text-[12px] leading-relaxed mb-3"
                        style={{ color: style.subtext }}
                      >
                        {activeProject.sectionBody}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono-tech px-2 py-0.5 rounded-full border border-current/15"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Windows 11 style Taskbar */}
                <div className="h-[30px] bg-[#1a1c20] border-t border-white/10 px-3 flex items-center justify-between text-neutral-300 text-[9.5px] shrink-0">
                  <div className="flex items-center gap-2 opacity-75">
                    <span>28°C · SG</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-3.5 h-3.5 grid grid-cols-2 gap-[1px]">
                      <div className="bg-sky-400 rounded-[0.5px]" />
                      <div className="bg-sky-400 rounded-[0.5px]" />
                      <div className="bg-sky-400 rounded-[0.5px]" />
                      <div className="bg-sky-400 rounded-[0.5px]" />
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-[1px] text-[9.5px] text-neutral-300">
                      <Search className="w-2.5 h-2.5" />
                      <span>Search projects...</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-80">
                    <Wifi className="w-2.5 h-2.5" />
                    <Volume2 className="w-2.5 h-2.5" />
                    <BatteryFull className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* REALISTIC HINGE BAR */}
            <div
              className="w-[74%] h-[8px] rounded-b-[4px] -mt-[1px] z-10"
              style={{
                background: 'linear-gradient(180deg, #17181b 0%, #2d2f34 65%, #16171a 100%)',
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.12)',
              }}
            />

            {/* REALISTIC 3D KEYBOARD DECK (properly proportioned in perspective!) */}
            <div
              className="relative w-full h-[142px] md:h-[168px] -mt-[2px] origin-top rounded-b-[16px] px-[6%] pt-3 pb-2.5 flex flex-col justify-between"
              style={{
                transform: 'rotateX(56deg)',
                background:
                  'linear-gradient(180deg, #868990 0%, #73767d 28%, #5e6167 75%, #494c51 100%)',
                boxShadow:
                  'inset 0 2px 3px rgba(255,255,255,0.34), inset 0 -4px 8px rgba(0,0,0,0.42), 0 28px 48px rgba(0,0,0,0.75)',
              }}
            >
              {/* Subtle side speaker grilles + keybed */}
              <div className="w-full flex items-stretch gap-3 flex-1">
                {/* Left speaker grille */}
                <div className="w-[5%] rounded-[4px] opacity-35" style={{
                  backgroundImage: 'radial-gradient(#111 1px, transparent 1px)',
                  backgroundSize: '4px 4px',
                }} />

                {/* Recessed dark keyboard tray */}
                <div
                  className="flex-1 rounded-[6px] p-1.5 flex flex-col gap-[3.5px]"
                  style={{
                    background: '#1c1d20',
                    boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.8)',
                  }}
                >
                  {KEY_ROWS.map((count, rIdx) => (
                    <div key={rIdx} className="flex gap-[3.5px] flex-1">
                      {Array.from({ length: count }).map((_, kIdx) => (
                        <div
                          key={kIdx}
                          className="flex-1 rounded-[2.5px]"
                          style={{
                            background: 'linear-gradient(180deg, #32343a 0%, #24262b 100%)',
                            boxShadow: '0 1px 0 rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.08)',
                          }}
                        />
                      ))}
                    </div>
                  ))}
                  {/* Spacebar row */}
                  <div className="flex gap-[3.5px] h-[15px]">
                    <div className="w-[10%] rounded-[2.5px] bg-[#2a2c31]" />
                    <div className="w-[8%] rounded-[2.5px] bg-[#2a2c31]" />
                    <div className="w-[10%] rounded-[2.5px] bg-[#2a2c31]" />
                    <div className="flex-1 rounded-[2.5px] bg-[#2e3036]" />
                    <div className="w-[10%] rounded-[2.5px] bg-[#2a2c31]" />
                    <div className="w-[8%] rounded-[2.5px] bg-[#2a2c31]" />
                    <div className="w-[12%] rounded-[2.5px] bg-[#2a2c31]" />
                  </div>
                </div>

                {/* Right speaker grille */}
                <div className="w-[5%] rounded-[4px] opacity-35" style={{
                  backgroundImage: 'radial-gradient(#111 1px, transparent 1px)',
                  backgroundSize: '4px 4px',
                }} />
              </div>

              {/* Centered glass trackpad */}
              <div
                className="mx-auto mt-2 w-[34%] h-[34%] rounded-[7px]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.12), rgba(0,0,0,0.08))',
                  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.38), 0 1px 0 rgba(255,255,255,0.22)',
                }}
              />
            </div>

            {/* Metallic front edge lip with thumb notch */}
            <div
              className="w-[93%] h-[9px] rounded-b-[10px] -mt-[56px] md:-mt-[66px] z-20 flex justify-center shadow-[0_14px_30px_rgba(0,0,0,0.68)]"
              style={{
                background:
                  'linear-gradient(180deg, #a7aab0 0%, #6d7077 52%, #3a3c42 100%)',
              }}
            >
              <div className="w-[96px] h-[4px] rounded-b-[6px] bg-[#36383e]" />
            </div>

            {/* Desk shadow under laptop */}
            <div
              className="w-[88%] h-[18px] rounded-full -mt-1 pointer-events-none"
              style={{
                background: 'rgba(0,0,0,0.65)',
                filter: 'blur(16px)',
              }}
            />

            <button
              type="button"
              onClick={onClose}
              className="mt-4 text-[11.5px] font-mono-tech text-neutral-200/90 hover:text-white bg-black/60 hover:bg-black/80 px-4 py-1.5 rounded-full border border-white/15 cursor-pointer transition-colors"
            >
              Close laptop (Esc)
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
