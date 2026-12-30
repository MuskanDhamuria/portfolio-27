import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';

interface DesktopWidgetsProps {
  onBackToPond: () => void;
}

const DEC_DAYS = [
  ['30', '1', '2', '3', '4', '5', '6'],
  ['7', '8', '9', '10', '11', '12', '13'],
  ['14', '15', '16', '17', '18', '19', '20'],
  ['21', '22', '23', '24', '25', '26', '27'],
  ['28', '29', '30', '31', '1', '2', '3'],
];

export const DesktopWidgets: React.FC<DesktopWidgetsProps> = ({ onBackToPond }) => {
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let step = 0;

    const playChime = () => {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[step % notes.length];
      step += Math.random() > 0.4 ? 1 : 2;

      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.9);
    };

    playChime();
    timerRef.current = window.setInterval(playChime, 2200);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      ctx.close().catch(() => {});
    };
  }, [playing]);

  return (
    <aside
      aria-label="Desktop widgets"
      className="pointer-events-auto hidden w-[290px] flex-col gap-3 lg:flex"
    >
      {/* Music Player Widget (matching Image 1's top-right player) */}
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#8b1111] to-[#680b0b] p-3 text-white shadow-lg backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-black/35 font-pixel text-xs text-rose-200">
            🦆
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold">Pondside Magic</p>
            <p className="truncate text-[10px] text-rose-200/80">MuskanOS Ambient</p>
            <div className="mt-1.5 h-1 w-28 overflow-hidden rounded-full bg-white/20">
              <div className={`h-full bg-white ${playing ? 'w-3/4' : 'w-1/2'}`} />
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#8b1111] shadow transition hover:scale-105"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Bottom Two-Column Widgets: Calendar + Mini Pond (matching Image 1) */}
      <div className="grid grid-cols-2 gap-3">
        {/* December Calendar Widget */}
        <div className="rounded-2xl bg-[#1f2428]/85 p-3 text-white shadow-lg backdrop-blur-md">
          <p className="text-[10px] font-bold tracking-wider text-rose-400">DECEMBER</p>
          <div className="mt-1.5 grid grid-cols-7 gap-y-1 text-center text-[9px] text-slate-400">
            <span>M</span>
            <span>T</span>
            <span>W</span>
            <span>T</span>
            <span>F</span>
            <span>S</span>
            <span>S</span>
            {DEC_DAYS.map((week, wi) =>
              week.map((day, di) => {
                const isMuted = (wi === 0 && day === '30') || (wi === 4 && Number(day) <= 3);
                const isToday = wi === 4 && day === '30';
                return (
                  <span
                    key={`${wi}-${di}`}
                    className={`mx-auto flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-medium ${
                      isToday
                        ? 'bg-rose-500 font-bold text-white'
                        : isMuted
                          ? 'text-slate-500'
                          : 'text-slate-200'
                    }`}
                  >
                    {day}
                  </span>
                );
              })
            )}
          </div>
        </div>

        {/* Mini Pond / Status Widget */}
        <button
          type="button"
          onClick={onBackToPond}
          title="Return to the full Enchanted Pond"
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d3b4c]/90 via-[#175b73]/90 to-[#2c7a91]/90 p-3 text-left text-white shadow-lg backdrop-blur-md transition hover:scale-[1.02]"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-100">
              <Sparkles className="h-3 w-3 text-amber-300" />
              Pond
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <div>
            <p className="text-[11px] font-semibold leading-tight">Enchanted Pond</p>
            <p className="mt-0.5 text-[9px] text-teal-100/80">Click to revisit</p>
          </div>
        </button>
      </div>
    </aside>
  );
};
