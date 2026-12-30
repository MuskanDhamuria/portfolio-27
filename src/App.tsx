import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Laptop,
  FolderOpen,
  IdCard,
  Wrench,
  Smartphone,
  RotateCcw,
} from 'lucide-react';
import { IcedCoffee } from './components/DeskDecor';
import { ToolsNote } from './components/ToolsNote';
import { IdBadge } from './components/IdBadge';
import { Phone } from './components/Phone';
import { PortfolioFolder, FolderNoteId } from './components/PortfolioFolder';
import { LaptopBrowser } from './components/LaptopBrowser';
import {
  playCardFlip,
  playLaptopClick,
  playPaperClick,
  playPhoneWake,
  setMuted,
} from './utils/sound';
import { PORTFOLIO_DATA } from './data/portfolioData';

type FocusTarget = 'desk' | 'folder' | 'laptop' | 'badge' | 'tools' | 'phone';

interface DeskDraggableProps {
  children: React.ReactNode;
  className?: string;
  baseRotate?: number;
  dragRotate?: number;
  disabled?: boolean;
  onDragMoved?: () => void;
  onTap?: () => void;
  style?: React.CSSProperties;
}

const DeskDraggable: React.FC<DeskDraggableProps> = ({
  children,
  className = '',
  baseRotate = 0,
  dragRotate = 2,
  disabled = false,
  onDragMoved,
  onTap,
  style,
}) => {
  const movedRef = useRef(false);

  return (
    <motion.div
      drag={!disabled}
      dragMomentum={false}
      dragElastic={0.08}
      onDragStart={() => {
        movedRef.current = false;
      }}
      onDrag={(_, info) => {
        if (Math.hypot(info.offset.x, info.offset.y) > 7) {
          movedRef.current = true;
        }
      }}
      onDragEnd={(_, info) => {
        if (Math.hypot(info.offset.x, info.offset.y) > 16) {
          onDragMoved?.();
        }
      }}
      onClickCapture={(e) => {
        if (movedRef.current) {
          e.stopPropagation();
          e.preventDefault();
          movedRef.current = false;
        }
      }}
      onClick={(e) => {
        if (!onTap) return;
        e.stopPropagation();
        if (!movedRef.current) onTap();
      }}
      whileDrag={{
        scale: 1.05,
        rotate: baseRotate + dragRotate,
        zIndex: 60,
        filter: 'drop-shadow(5px 8px 7px rgba(14,11,10,0.38))',
      }}
      className={`${className} ${disabled ? '' : 'cursor-grab active:cursor-grabbing'}`}
      style={{ rotate: baseRotate, ...style }}
    >
      {children}
    </motion.div>
  );
};

export function App() {
  const [focus, setFocus] = useState<FocusTarget>('desk');
  const [folderOpen, setFolderOpen] = useState(false);
  const [folderSpread, setFolderSpread] = useState(false);
  const [activeNote, setActiveNote] = useState<FolderNoteId>(null);
  const [badgeFlipped, setBadgeFlipped] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [stageScale, setStageScale] = useState(1);
  const [folderDragged, setFolderDragged] = useState(false);
  const [deskKey, setDeskKey] = useState(0);
  const folderWasDraggedRef = useRef(false);

  // Responsive scale so the 1200x760 3D desk canvas fits any screen cleanly
  useEffect(() => {
    const updateScale = () => {
      const sx = (window.innerWidth - 24) / 1180;
      const sy = (window.innerHeight - 60) / 720;
      setStageScale(Math.max(0.52, Math.min(1.06, Math.min(sx, sy))));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // Esc key goes back to desk
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        resetToDesk();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const resetToDesk = () => {
    setFocus('desk');
    setFolderOpen(false);
    setFolderSpread(false);
    setActiveNote(null);
    setBadgeFlipped(false);
  };

  const toggleMute = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    setMuted(next);
  };

  const openFolder = () => {
    setFocus('folder');
    setFolderOpen(true);
    setFolderSpread(false);
    setActiveNote(null);
  };

  const toggleFolder = () => {
    // If user just finished dragging the folder, don't immediately open it
    if (folderWasDraggedRef.current) {
      folderWasDraggedRef.current = false;
      return;
    }
    if (folderOpen) {
      resetToDesk();
    } else {
      openFolder();
    }
  };

  const openLaptop = () => {
    playLaptopClick();
    setFolderOpen(false);
    setFolderSpread(false);
    setActiveNote(null);
    setFocus('laptop');
  };

  const openBadge = () => {
    if (focus === 'badge') {
      playCardFlip();
      setBadgeFlipped((v) => !v);
    } else {
      playPaperClick();
      setFocus('badge');
      setBadgeFlipped(false);
    }
  };

  const openTools = () => {
    playPaperClick();
    setFocus(focus === 'tools' ? 'desk' : 'tools');
  };

  const openPhone = () => {
    playPhoneWake();
    setFolderOpen(false);
    setFolderSpread(false);
    setActiveNote(null);
    setFocus('phone');
  };

  // Subtle helper text matching the video's bottom captions
  const hintMessage = useMemo(() => {
    switch (focus) {
      case 'desk':
        return folderDragged
          ? 'Drag any item on the desk · click laptop, folder, ID, tools, or phone'
          : 'Everything is draggable — move items around or click to open them';
      case 'folder':
        return folderSpread
          ? 'Click any note to zoom in · Esc to go back'
          : 'Click "résumé & background →" to open the notes';
      case 'laptop':
        return 'Switch between 7 project tabs inside the laptop';
      case 'badge':
        return 'Click the ID card to flip it over';
      case 'tools':
        return 'Click outside or press Esc to put the note down';
      case 'phone':
        return 'Tap any notification to open my links';
    }
  }, [focus, folderSpread, folderDragged]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (focus !== 'desk') return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouseTilt({ x: nx, y: ny });
  };

  const isOverlayActive = focus === 'badge' || focus === 'tools' || focus === 'phone';

  return (
    <div
      className="relative w-full h-full desk-surface overflow-hidden flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onClick={() => {
        if (focus !== 'desk' && focus !== 'laptop') {
          resetToDesk();
        }
      }}
    >
      {/* Top-left subtle brand badge */}
      <div className="fixed top-4 left-4 z-40 flex items-center gap-2 bg-[#1c181a]/75 backdrop-blur-md text-white/90 px-3 py-1.5 rounded-full border border-white/10 shadow-lg pointer-events-auto">
        <span className="w-2 h-2 rounded-full bg-[#f49ab0] hint-pulse" />
        <span className="text-[12px] font-semibold tracking-tight">
          {PORTFOLIO_DATA.profile.fullName}
        </span>
        <span className="hidden sm:inline text-[11px] font-mono-tech text-white/55">
          · 3D desk
        </span>
      </div>

      {/* Top-right controls */}
      <div className="fixed top-4 right-4 z-40 flex items-center gap-2 pointer-events-auto">
        {focus !== 'desk' && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              resetToDesk();
            }}
            className="flex items-center gap-1.5 bg-[#1c181a]/80 hover:bg-black text-white/90 text-[12px] px-3 py-1.5 rounded-full border border-white/15 shadow-lg cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#f49ab0]" />
            <span>Back to desk</span>
          </button>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleMute();
          }}
          className="w-9 h-9 rounded-full bg-[#1c181a]/80 hover:bg-black text-white/90 flex items-center justify-center border border-white/15 shadow-lg cursor-pointer transition-colors"
          aria-label={soundMuted ? 'Unmute desk sounds' : 'Mute desk sounds'}
        >
          {soundMuted ? (
            <VolumeX className="w-4 h-4 text-neutral-400" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#f49ab0]" />
          )}
        </button>
      </div>

      {/* 3D Desk Stage */}
      <motion.div
        key={deskKey}
        className="relative preserve-3d shrink-0"
        style={{
          width: 1180,
          height: 700,
          perspective: 3000,
        }}
        animate={{
          scale: stageScale,
          rotateX: focus === 'desk' ? 12 - mouseTilt.y * 0.55 : 0,
          rotateY: focus === 'desk' ? mouseTilt.x * 0.65 : 0,
        }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        {/* LEFT: UNIFIED DRAGGABLE CLOSED-LOOP LANYARD + KITTY CHARM + ID BADGE */}
        <DeskDraggable
          className="absolute top-[322px] left-[108px] z-[31]"
          baseRotate={-16}
          dragRotate={4}
        >
          <motion.div
            whileHover={{ scale: 1.008, y: -1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <IdBadge
              isFocused={false}
              isFlipped={false}
              showAttachments
              onClick={openBadge}
            />
          </motion.div>
        </DeskDraggable>

        {/* CENTER: DRAGGABLE LAPTOP WITH STICKERS */}
        <DeskDraggable
          className="absolute left-[212px] top-[88px] w-[636px] h-[440px] z-10 desk-laptop-rest"
          baseRotate={-6}
          dragRotate={1.8}
          onTap={openLaptop}
        >
          <div
            className="w-full h-full relative"
            role="button"
            tabIndex={0}
            aria-label="Open laptop to view projects"
          >
            <img className="desk-laptop-photo" src={import.meta.env.BASE_URL + 'laptop-lid.png'}
              alt="" draggable={false} />

            {/* Hinge indentation at bottom */}

            {/* Subtle clickable pill peeking out from top of laptop */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1b1a1d]/90 text-white text-[11px] font-mono-tech px-3 py-1 rounded-full shadow-lg border border-white/15 pointer-events-none">
              drag to move · click for 7 projects →
            </div>
          </div>
        </DeskDraggable>

        {/* CENTER FOREGROUND: DRAGGABLE PINK PORT FOLIO FOLDER resting on top of the laptop */}
        <DeskDraggable
          className="absolute left-[251px] top-[146px] z-30 desk-folder-rest"
          baseRotate={-3.5}
          dragRotate={4}
          disabled={folderOpen}
          onDragMoved={() => setFolderDragged(true)}
        >
          <PortfolioFolder
            isOpen={folderOpen}
            onToggleOpen={toggleFolder}
            showSpread={folderSpread}
            onOpenSpread={() => setFolderSpread(true)}
            activeNote={activeNote}
            onSelectNote={setActiveNote}
            onPickUpPhone={openPhone}
          />
        </DeskDraggable>

        {/* TOP RIGHT: DRAGGABLE ICED COFFEE ON WOODEN COASTER */}
        <DeskDraggable
          className="absolute top-[30px] right-[83px] z-10"
          baseRotate={0}
          dragRotate={6}
        >
          <IcedCoffee />
        </DeskDraggable>

        {/* RIGHT: DRAGGABLE TOOLS LINED NOTEPAD */}
        <DeskDraggable
          className="absolute top-[202px] right-[26px] z-20"
          baseRotate={2.2}
          dragRotate={-4}
        >
          <ToolsNote isFocused={false} onClick={openTools} />
        </DeskDraggable>

        {/* RIGHT FOREGROUND: DRAGGABLE SMARTPHONE resting on bottom-right of tools note */}
        <DeskDraggable
          className="absolute top-[259px] right-[65px] z-30"
          baseRotate={4}
          dragRotate={-6}
        >
          <Phone isFocused={false} onClick={openPhone} />
        </DeskDraggable>
      </motion.div>

      {/* FOCUSED OVERLAYS: Badge / Tools / Phone */}
      <AnimatePresence>
        {isOverlayActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center p-6"
            style={{
              background: 'rgba(18, 16, 15, 0.62)',
              backdropFilter: 'blur(6px)',
            }}
            onClick={resetToDesk}
          >
            {focus === 'badge' && (
              <motion.div
                initial={{ scale: 0.72, y: 40, rotate: -8 }}
                animate={{ scale: Math.min(1.85, Math.max(1, stageScale * 3.7)), y: 0, rotate: -8 }}
                exit={{ scale: 0.72, y: 30, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                onClick={(e) => e.stopPropagation()}
              >
                <IdBadge
                  isFocused
                  isFlipped={badgeFlipped}
                  onClick={openBadge}
                />
              </motion.div>
            )}

            {focus === 'tools' && (
              <motion.div
                initial={{ scale: 0.72, y: 40, rotate: 4 }}
                animate={{ scale: 1.48, y: 0, rotate: -1 }}
                exit={{ scale: 0.72, y: 30, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                onClick={(e) => e.stopPropagation()}
              >
                <ToolsNote isFocused onClick={resetToDesk} />
              </motion.div>
            )}

            {focus === 'phone' && (
              <motion.div
                initial={{ scale: 0.68, y: 90, rotate: 6 }}
                animate={{ scale: 1.04, y: 0, rotate: 0 }}
                exit={{ scale: 0.72, y: 80, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 230, damping: 24 }}
                onClick={(e) => e.stopPropagation()}
              >
                <Phone isFocused onClick={() => {}} />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAPTOP 7-TAB BROWSER OVERLAY */}
      <LaptopBrowser isOpen={focus === 'laptop'} onClose={resetToDesk} />

      {/* Bottom-left Reset View pill (matches reference aesthetic) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          resetToDesk();
          setFolderDragged(false);
          setDeskKey((k) => k + 1);
        }}
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 bg-[#f5efe8]/95 hover:bg-white text-[#221d1b] text-[12px] font-semibold px-3.5 py-2 rounded-full shadow-[0_8px_22px_rgba(0,0,0,0.45)] border border-white/70 cursor-pointer transition-transform hover:scale-105"
      >
        <span className="w-2 h-2 rounded-full bg-[#f49ab0]" />
        <span>Reset view</span>
      </button>

      {/* Bottom Floating Caption + Quick Jump Dock */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#211d1c]/85 text-[#eee4dc] text-[11px] px-3 py-1 rounded-md text-center">
          {hintMessage}
        </div>

        {/* Quick object dock */}
        <div className="flex items-center gap-1 bg-[#1c181a]/80 p-1 rounded-md border border-white/12">
          {[
            { id: 'folder', label: 'Folder', icon: FolderOpen, action: openFolder },
            { id: 'laptop', label: 'Projects', icon: Laptop, action: openLaptop },
            { id: 'badge', label: 'ID Card', icon: IdCard, action: openBadge },
            { id: 'tools', label: 'Tools', icon: Wrench, action: openTools },
            { id: 'phone', label: 'Links', icon: Smartphone, action: openPhone },
          ].map((item) => {
            const Icon = item.icon;
            const active = focus === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#f49ab0] text-[#1f1116] shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
