import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Github,
  Linkedin,
  Mail,
  Search,
  Trash2,
  Wifi,
} from 'lucide-react';
import { DESKTOP_ITEMS, portfolioContent } from '../data/portfolioData';
import { DuckDirection, PixelDuck } from './PixelDuck';
import { PixelFolder } from './PixelFolder';
import { AppWindowId, MacWindow } from './MacWindow';
import { DesktopWidgets } from './DesktopWidgets';
import { PixelPondScene, POND_NPCS, PondNPC } from './PixelPondScene';

interface DesktopOSProps {
  onBackToPond: () => void;
}

interface OpenWindowState {
  id: AppWindowId;
  zIndex: number;
  minimized: boolean;
  offset: { x: number; y: number };
}

const DUCK_TIPS = [
  'Quack! Walk me over to the Fisher or Carrot Farmer!',
  'Check out about_me.pptx & resume.pdf on the left!',
  'Open Terminal in the Dock to see my Tech Stack!',
  'Open Contacts in the Dock for Email, LinkedIn & GitHub!',
];

function vectorToDirection(dx: number, dy: number): DuckDirection {
  if (dx === 0 && dy === 0) return 'front';
  const angle = Math.atan2(dy, dx);
  const deg = (angle * 180) / Math.PI;
  if (deg >= -22.5 && deg < 22.5) return 'right';
  if (deg >= 22.5 && deg < 67.5) return 'front-right';
  if (deg >= 67.5 && deg < 112.5) return 'front';
  if (deg >= 112.5 && deg < 157.5) return 'front-left';
  if (deg >= 157.5 || deg < -157.5) return 'left';
  if (deg >= -157.5 && deg < -112.5) return 'back-left';
  if (deg >= -112.5 && deg < -67.5) return 'back';
  return 'back-right';
}

export const DesktopOS: React.FC<DesktopOSProps> = ({ onBackToPond }) => {
  const desktopRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Duck position in percentage of desktop container (0..100)
  const duckPosRef = useRef({ x: 46, y: 60 });
  const [duckPos, setDuckPos] = useState({ x: 46, y: 60 });
  const [duckDir, setDuckDir] = useState<DuckDirection>('front-right');
  const [isMoving, setIsMoving] = useState(false);
  const [isSleeping, setIsSleeping] = useState(false);
  const [speech, setSpeech] = useState<string | null>('Welcome to Muskan’s Pond OS! 🦆');
  const [tipIndex, setTipIndex] = useState(0);
  const lastActivityRef = useRef(Date.now());
  const [highlightedItem, setHighlightedItem] = useState<AppWindowId | null>(null);
  const keysRef = useRef<Set<string>>(new Set());

  // Pond NPC interaction
  const [activeNpcId, setActiveNpcId] = useState<string | null>(null);
  const [npcMessage, setNpcMessage] = useState<string | null>(null);

  // Windows & UI state
  const [windows, setWindows] = useState<OpenWindowState[]>([]);
  const [showWidgets, setShowWidgets] = useState(true);
  const topZRef = useRef(30);

  // Spotlight search
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState('');

  // Clock
  const [dateTime, setDateTime] = useState(() => {
    const now = new Date();
    const day = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return `${day}  ${time}`;
  });

  useEffect(() => {
    const t = setInterval(() => {
      const now = new Date();
      const day = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setDateTime(`${day}  ${time}`);
    }, 15000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setSpeech(null), 3500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      if (Date.now() - lastActivityRef.current > 8500 && !isMoving) {
        setIsSleeping(true);
      }
    }, 1000);
    return () => clearInterval(t);
  }, [isMoving]);

  const wakeDuck = useCallback(() => {
    lastActivityRef.current = Date.now();
    setIsSleeping(false);
  }, []);

  const handleDuckClick = () => {
    wakeDuck();
    const msg = DUCK_TIPS[tipIndex % DUCK_TIPS.length];
    setTipIndex((i) => i + 1);
    setSpeech(msg);
    setTimeout(() => {
      setSpeech((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleSelectNpc = useCallback((npc: PondNPC) => {
    const line = npc.lines[Math.floor(Math.random() * npc.lines.length)];
    setActiveNpcId(npc.id);
    setNpcMessage(line);
  }, []);

  const openWindowDirect = useCallback((id: AppWindowId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        return prev.map((w) =>
          w.id === id ? { ...w, minimized: false, zIndex: nextZ } : w
        );
      }
      const cascade = (prev.length % 5) * 16 - 20;
      return [
        ...prev,
        { id, zIndex: nextZ, minimized: false, offset: { x: cascade, y: cascade } },
      ];
    });
  }, []);

  const focusWindow = (id: AppWindowId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w)));
  };

  const closeWindow = (id: AppWindowId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  };

  const minimizeWindow = (id: AppWindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  };

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((s) => !s);
        return;
      }

      if (e.key === 'Escape') {
        if (spotlightOpen) {
          setSpotlightOpen(false);
          return;
        }
        const visible = windows.filter((w) => !w.minimized);
        if (visible.length > 0) {
          const top = visible.reduce((a, b) => (a.zIndex > b.zIndex ? a : b));
          closeWindow(top.id);
          return;
        }
      }

      if (isTyping || spotlightOpen) return;

      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault();
        wakeDuck();
        keysRef.current.add(k);
      }

      if ((e.key === 'Enter' || e.key === ' ') && highlightedItem) {
        e.preventDefault();
        wakeDuck();
        openWindowDirect(highlightedItem);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [highlightedItem, openWindowDirect, spotlightOpen, wakeDuck, windows]);

  // 60fps duck movement + folder & NPC proximity detection
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();
    let lastNearNpc: string | null = null;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const keys = keysRef.current;
      let dx = 0;
      let dy = 0;
      if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
      if (keys.has('d') || keys.has('arrowright')) dx += 1;
      if (keys.has('w') || keys.has('arrowup')) dy -= 1;
      if (keys.has('s') || keys.has('arrowdown')) dy += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        const vx = dx / len;
        const vy = dy / len;
        const speed = 26;

        const nextX = Math.max(4, Math.min(96, duckPosRef.current.x + vx * speed * dt));
        const nextY = Math.max(8, Math.min(86, duckPosRef.current.y + vy * speed * dt));
        duckPosRef.current = { x: nextX, y: nextY };
        setDuckPos({ x: nextX, y: nextY });
        setDuckDir(vectorToDirection(vx, vy));
        setIsMoving(true);
      } else {
        setIsMoving(false);
      }

      // Check overlap with desktop items
      const desk = desktopRef.current;
      if (desk) {
        const rect = desk.getBoundingClientRect();
        const duckPxX = rect.left + (duckPosRef.current.x / 100) * rect.width;
        const duckPxY = rect.top + (duckPosRef.current.y / 100) * rect.height;

        let hit: AppWindowId | null = null;
        for (const item of DESKTOP_ITEMS) {
          const el = itemRefs.current[item.id];
          if (!el) continue;
          const fRect = el.getBoundingClientRect();
          if (
            duckPxX >= fRect.left - 8 &&
            duckPxX <= fRect.right + 8 &&
            duckPxY >= fRect.top - 8 &&
            duckPxY <= fRect.bottom + 8
          ) {
            hit = item.id;
            break;
          }
        }
        setHighlightedItem(hit);
      }

      // Check proximity to pond NPCs
      let nearNpc: PondNPC | null = null;
      for (const npc of POND_NPCS) {
        const dist = Math.hypot(duckPosRef.current.x - npc.x, duckPosRef.current.y - npc.y);
        if (dist < 8.5) {
          nearNpc = npc;
          break;
        }
      }
      if (nearNpc && nearNpc.id !== lastNearNpc) {
        lastNearNpc = nearNpc.id;
        setActiveNpcId(nearNpc.id);
        setNpcMessage(nearNpc.lines[0]);
      } else if (!nearNpc && lastNearNpc) {
        lastNearNpc = null;
        setActiveNpcId(null);
        setNpcMessage(null);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const spotlightResults = [
    ...DESKTOP_ITEMS.map((f) => ({ id: f.id as AppWindowId, label: f.label, sub: f.subtitle })),
    { id: 'finder' as AppWindowId, label: 'Finder', sub: 'Browse all files & folders' },
    { id: 'terminal' as AppWindowId, label: 'Terminal', sub: 'Tech Stack & CLI' },
    { id: 'contacts' as AppWindowId, label: 'Contacts', sub: 'Email, LinkedIn & GitHub' },
    { id: 'photos' as AppWindowId, label: 'Photos', sub: 'Pond & Hackathon gallery' },
    { id: 'chrome' as AppWindowId, label: 'Chrome', sub: 'Web browser & bookmarks' },
    { id: 'notes' as AppWindowId, label: 'Notes', sub: 'MuskanOS guide' },
  ].filter(
    (item) =>
      item.label.toLowerCase().includes(spotlightQuery.toLowerCase()) ||
      item.sub.toLowerCase().includes(spotlightQuery.toLowerCase())
  );

  const duckBubble = isSleeping
    ? 'zZz...'
    : highlightedItem
      ? `Open ${DESKTOP_ITEMS.find((f) => f.id === highlightedItem)?.label}?`
      : speech;

  return (
    <div
      data-pond-ui="true"
      className="fixed inset-0 z-30 flex flex-col overflow-hidden select-none"
    >
      {/* Pixelated Pond, Grass, Picnic & Interactive NPCs Background */}
      <PixelPondScene
        activeNpcId={activeNpcId}
        npcMessage={npcMessage}
        onSelectNpc={handleSelectNpc}
      />

      {/* macOS Top Menu Bar (matching Image 1) */}
      <header className="relative z-40 flex h-7 shrink-0 items-center justify-between bg-black/30 px-3 text-xs text-white backdrop-blur-md sm:px-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => openWindowDirect('finder')}
            className="flex items-center gap-1.5 font-bold hover:opacity-80"
          >
            <PixelDuck direction="front" size={15} />
            <span>Muskan’s Portfolio</span>
          </button>
          <nav className="hidden items-center gap-3 text-[11px] font-medium text-white/90 md:flex">
            <button type="button" onClick={() => openWindowDirect('finder')} className="hover:text-white">
              File
            </button>
            <button type="button" onClick={() => openWindowDirect('about_pptx')} className="hover:text-white">
              Edit
            </button>
            <button type="button" onClick={() => setShowWidgets((w) => !w)} className="hover:text-white">
              View
            </button>
            <button type="button" onClick={() => setSpotlightOpen(true)} className="hover:text-white">
              Go
            </button>
            <button type="button" onClick={() => openWindowDirect('projects')} className="hover:text-white">
              Window
            </button>
            <button type="button" onClick={() => openWindowDirect('notes')} className="hover:text-white">
              Help
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-3 text-[11px] font-medium text-white/95">
          <button
            type="button"
            onClick={onBackToPond}
            className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 text-[10px] font-semibold hover:bg-white/25"
          >
            <ArrowLeft className="h-3 w-3" />
            Pond
          </button>
          <Wifi className="hidden h-3.5 w-3.5 sm:block" />
          <button
            type="button"
            onClick={() => setSpotlightOpen(true)}
            className="hover:opacity-80"
            title="Spotlight Search (⌘K)"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
          <span className="hidden items-center gap-1 sm:inline-flex">
            76%
            <BatteryCharging className="h-3.5 w-3.5" />
          </span>
          <span>{dateTime}</span>
        </div>
      </header>

      {/* Desktop Workspace */}
      <div ref={desktopRef} className="relative flex flex-1 justify-between overflow-hidden p-4 pb-20 sm:px-5">
        {/* Left-Aligned Desktop Folders & Files (matching Image 1) */}
        <div className="z-10 grid max-h-full grid-flow-col grid-rows-4 content-start gap-2 sm:grid-rows-5">
          {DESKTOP_ITEMS.map((item) => {
            const isOpen = windows.some((w) => w.id === item.id);
            return (
              <div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
              >
                <PixelFolder
                  id={item.id}
                  label={item.label}
                  kind={item.kind}
                  color={item.color}
                  accent={item.accent}
                  isHighlighted={highlightedItem === item.id}
                  isOpen={isOpen}
                  onClick={() => openWindowDirect(item.id)}
                />
              </div>
            );
          })}
        </div>

        {/* Right-Side Widgets (matching Image 1) */}
        {showWidgets && (
          <div className="z-10">
            <DesktopWidgets onBackToPond={onBackToPond} />
          </div>
        )}

        {/* Walkable Pixel Duck Companion */}
        <button
          type="button"
          onClick={handleDuckClick}
          aria-label="Interactive pixel duck companion"
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-75 focus:outline-none"
          style={{
            left: `${duckPos.x}%`,
            top: `${duckPos.y}%`,
          }}
        >
          {duckBubble && (
            <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#0d3b4c]/30 bg-[#fdfaf3] px-3 py-1 text-[11px] font-medium text-[#0d3b4c] shadow-md">
              {duckBubble}
            </div>
          )}
          <div className="flex flex-col items-center">
            <PixelDuck
              direction={isSleeping ? 'front' : duckDir}
              size={60}
              bob={isMoving}
              className={isSleeping ? 'opacity-85 scale-y-95' : ''}
            />
            <div className="h-2 w-9 rounded-full bg-black/25 blur-[1px]" />
          </div>
        </button>

        {/* Bottom-left subtle control hint */}
        <div className="pointer-events-none fixed bottom-20 left-4 z-10 hidden sm:block">
          <p className="rounded-full bg-black/30 px-3 py-1 text-[10px] font-medium text-white/90 backdrop-blur-xs">
            WASD / Arrows to walk duck · Click pond friends to chat
          </p>
        </div>

        {/* Open macOS Windows */}
        {windows
          .filter((w) => !w.minimized)
          .map((win) => (
            <MacWindow
              key={win.id}
              id={win.id}
              zIndex={win.zIndex}
              initialOffset={win.offset}
              onFocus={() => focusWindow(win.id)}
              onClose={() => closeWindow(win.id)}
              onMinimize={() => minimizeWindow(win.id)}
              onOpenApp={(nextId) => openWindowDirect(nextId)}
            />
          ))}
      </div>

      {/* macOS Bottom Dock (matching Image 1) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-2.5 z-40 flex justify-center px-3">
        <div className="desktop-dock pointer-events-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/25 bg-black/40 px-2.5 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:gap-2">
          {/* Finder */}
          <DockButton
            label="Finder"
            active={windows.some((w) => w.id === 'finder')}
            onClick={() => openWindowDirect('finder')}
          />

          {/* Chrome */}
          <DockButton
            label="Chrome"
            active={windows.some((w) => w.id === 'chrome')}
            onClick={() => openWindowDirect('chrome')}
          />

          {/* Photos */}
          <DockButton
            label="Photos"
            active={windows.some((w) => w.id === 'photos')}
            onClick={() => openWindowDirect('photos')}
          />

          {/* Notes */}
          <DockButton
            label="Notes"
            active={windows.some((w) => w.id === 'notes')}
            onClick={() => openWindowDirect('notes')}
          />

          {/* Contacts */}
          <DockButton
            label="Contacts"
            active={windows.some((w) => w.id === 'contacts')}
            onClick={() => openWindowDirect('contacts')}
          />

          {/* Terminal (Tech Stack) */}
          <DockButton
            label="Terminal (Tech Stack)"
            active={windows.some((w) => w.id === 'terminal')}
            onClick={() => openWindowDirect('terminal')}
          />

          <div className="mx-0.5 h-7 w-px bg-white/25" />

          {/* External GitHub, LinkedIn, Mail */}
          <a
            href={portfolioContent.contact.github}
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-800 text-white shadow transition hover:-translate-y-1.5"
          >
            <Github className="h-5 w-5" />
          </a>

          <a
            href={portfolioContent.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0a66c2] text-white shadow transition hover:-translate-y-1.5"
          >
            <Linkedin className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={() => openWindowDirect('contacts')}
            title="Mail / Contact Card"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white shadow transition hover:-translate-y-1.5"
          >
            <Mail className="h-5 w-5" />
          </button>

          <div className="mx-0.5 h-7 w-px bg-white/25" />

          {/* Back to Pond / Trash */}
          <button
            type="button"
            onClick={onBackToPond}
            title="Back to Enchanted Pond"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white shadow transition hover:-translate-y-1.5"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Spotlight Search Modal */}
      {spotlightOpen && (
        <div
          onClick={() => setSpotlightOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 pt-20 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[90vw] max-w-md overflow-hidden rounded-2xl border border-white/20 bg-white/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={spotlightQuery}
                onChange={(e) => setSpotlightQuery(e.target.value)}
                placeholder="Search apps, folders, files..."
                className="flex-1 bg-transparent text-sm text-slate-800 focus:outline-none"
                autoFocus
              />
            </div>
            <div className="max-h-64 overflow-y-auto p-2">
              {spotlightResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSpotlightOpen(false);
                    setSpotlightQuery('');
                    openWindowDirect(item.id);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-sky-50"
                >
                  <span className="text-xs font-bold text-slate-800">{item.label}</span>
                  <span className="text-xs text-slate-500">{item.sub}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DockButton: React.FC<{
  label: string;
  active: boolean;
  onClick: () => void;

}> = ({ label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    title={label}
    className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow transition hover:-translate-y-1.5`}
  >
    <svg aria-hidden="true" viewBox="0 0 60 60" className="h-full w-full rounded-[inherit]">
      {label === 'Finder' && <>
        <rect width="60" height="60" fill="#ecf1f5"/>
        <path fill="#16a8fb" d="M0 0H33Q25 17 26 34H35Q34 48 40 60H0Z"/>
        <path d="M16 18V23M44 18V23M11 39Q30 53 49 39" fill="none" stroke="#102239" strokeWidth="2.5" strokeLinecap="round"/>
      </>}
      {label === 'Chrome' && <>
        <path fill="#ed4335" d="M8 18A25 25 0 0 1 52 18H30L20 36Z"/>
        <path fill="#fabc05" d="M52 18A25 25 0 0 1 30 55L18 35L30 18Z"/>
        <path fill="#26ad60" d="M30 55A25 25 0 0 1 8 18L20 36L40 36Z"/>
        <circle cx="30" cy="30" r="11" fill="#2785f6" stroke="white" strokeWidth="2"/>
      </>}
      {label === 'Photos' && ['#ffad00','#ff6630','#ff2345','#dd359c','#8355cd','#269aff','#2fc880','#bad500'].map((fill,i)=>
        <ellipse key={fill} cx="30" cy="17" rx="7.5" ry="13" fill={fill} opacity=".82" transform={'rotate('+i*45+' 30 30)'}/>)}
      {label === 'Notes' && <>
        <path fill="#ffcf26" d="M0 0H60V16H0Z"/>
        <path d="M0 19H60M0 29H60M0 39H60M0 49H60" stroke="#d7d4cf"/>
      </>}
      {label === 'Contacts' && <>
        <rect width="60" height="60" fill="#b6a392"/>
        <circle cx="27" cy="22" r="11" fill="#fffcf3"/>
        <path fill="#fffcf3" d="M8 49Q8 34 27 34T46 49Z"/>
        {['#ed4840','#ffaf28','#52c469','#3185ef'].map((fill,i)=><rect key={fill} x="53" y={15*i} width="7" height="15" fill={fill}/>)}
      </>}
      {label.startsWith('Terminal') && <>
        <rect width="60" height="60" fill="#888"/>
        <rect x="2" y="2" width="56" height="56" rx="11" fill="#101113"/>
        <path d="M10 12L19 18L10 24M22 25H34" stroke="white" strokeWidth="2.5" fill="none"/>
      </>}
    </svg>
    {active && <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-white" />}
  </button>
);
