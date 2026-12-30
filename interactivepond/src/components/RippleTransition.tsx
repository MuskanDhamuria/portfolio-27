import React, { useEffect, useState } from 'react';
import { DUCK_ROTATION_ORDER, PixelDuck } from './PixelDuck';

interface RippleTransitionProps {
  onComplete: () => void;
}

export const RippleTransition: React.FC<RippleTransitionProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState(0); // 0 -> 100
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const t = setTimeout(onComplete, 120);
      return () => clearTimeout(t);
    }

    const duration = 1050;
    const start = performance.now();
    let rafId = 0;
    let done = false;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setPhase(Math.round(t * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!done) {
        done = true;
        setTimeout(onComplete, 100);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % DUCK_ROTATION_ORDER.length);
    }, 115);
    return () => clearInterval(interval);
  }, []);

  const opacity = Math.min(0.96, 0.18 + (phase / 100) * 0.8);

  return (
    <div
      data-pond-ui="true"
      onClick={onComplete}
      role="status"
      aria-label="Entering MuskanOS"
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden select-none"
      style={{
        background: `radial-gradient(circle at 50% 50%, rgba(226, 243, 250, ${opacity}) 0%, rgba(212, 234, 246, ${opacity}) 45%, rgba(235, 228, 248, ${opacity * 0.96}) 100%)`,
        backdropFilter: `blur(${Math.round((phase / 100) * 10)}px)`,
      }}
    >
      {/* Concentric expanding water ripples */}
      <div
        className="animate-ripple-ring pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 rounded-full border-2 border-[#7ab8cf]/65 shadow-[0_0_24px_rgba(122,184,207,0.35)]"
      />
      <div
        className="animate-ripple-ring pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 rounded-full border-2 border-[#c4b5fd]/55"
        style={{ animationDelay: '180ms' }}
      />
      <div
        className="animate-ripple-ring pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 rounded-full border border-[#f9a8d4]/50"
        style={{ animationDelay: '340ms' }}
      />

      {/* Pixel Duck emerging from the ripple */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="rounded-full border-2 border-[#0d3b4c]/20 bg-[#fdfaf3]/75 p-4 shadow-[0_8px_32px_rgba(13,59,76,0.16)] backdrop-blur-md">
          <PixelDuck direction={DUCK_ROTATION_ORDER[frameIndex]} size={104} />
        </div>
        <p className="font-pixel text-xs tracking-[0.2em] text-[#0d3b4c] sm:text-sm">
          ENTERING MUSKAN OS
        </p>
        <p className="text-[11px] font-medium text-[#0d3b4c]/65">
          click anywhere to skip
        </p>
      </div>
    </div>
  );
};
