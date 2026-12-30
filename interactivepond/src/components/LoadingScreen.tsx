import React, { useEffect, useState } from 'react';
import { DUCK_ROTATION_ORDER, PixelDuck } from './PixelDuck';

interface LoadingScreenProps {
  label?: string;
  durationMs?: number;
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  label = 'LOADING',
  durationMs = 1150,
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;
    let done = false;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Slight ease-out so it feels lively like the video
      const eased = 1 - Math.pow(1 - t, 1.4);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!done) {
        done = true;
        setTimeout(onComplete, 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [durationMs, onComplete]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % DUCK_ROTATION_ORDER.length);
    }, 105);
    return () => clearInterval(interval);
  }, []);

  const direction = DUCK_ROTATION_ORDER[frameIndex];

  return (
    <div
      data-pond-ui="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f4fbff] text-[#0c1836] select-none"
      style={{
        backgroundImage:
          'radial-gradient(#cbd5e1 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="flex flex-col items-center gap-3 px-6">
        <p className="font-pixel text-xl tracking-[0.22em] text-[#0c1836] sm:text-2xl">
          {label}
        </p>

        {/* Pixel-bordered progress bar matching the video */}
        <div className="h-4 w-64 border-[3px] border-[#0c1836] bg-[#0c1836] p-[2px] shadow-[3px_3px_0_rgba(12,24,54,0.18)] sm:w-80">
          <div
            className="h-full bg-[#fb923c] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="font-pixel text-sm font-bold text-[#0c1836]">
          {progress}%
        </p>

        {/* Rotating pixelated duck */}
        <div className="mt-4 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <PixelDuck direction={direction} size={136} />
          </div>
          <div className="mt-1 h-2.5 w-20 rounded-full bg-[#0c1836]/15 blur-[1px]" />
        </div>
      </div>
    </div>
  );
};
