import React, { useEffect, useState } from 'react';

export interface PondNPC {
  id: 'watering' | 'fishing';
  name: string;
  x: number; // % of viewport
  y: number; // % of viewport
  lines: string[];
}

export const POND_NPCS: PondNPC[] = [
  {
    id: 'watering',
    name: 'Carrot Farmer',
    x: 12,
    y: 52,
    lines: [
      'Watering these carrots! Check out Projects & about_me.pptx!',
      'Fresh carrots & fresh code—open Terminal for the Tech Stack!',
      'Keep walking with WASD or click any file on the left!',
    ],
  },
  {
    id: 'fishing',
    name: 'Pond Fisher',
    x: 46.5,
    y: 81,
    lines: [
      'Just chilling by the pond! Caught any cool projects yet?',
      'Open Contacts in the Dock for Email, LinkedIn & GitHub!',
      'Click Photos in the Dock to see pond memories!',
    ],
  },
];

interface PixelPondSceneProps {
  activeNpcId: string | null;
  npcMessage: string | null;
  onSelectNpc: (npc: PondNPC) => void;
}

const ASSET_BASE = `${import.meta.env.BASE_URL}assets/sunnyside`;

export const PixelPondScene: React.FC<PixelPondSceneProps> = ({
  activeNpcId,
  npcMessage,
  onSelectNpc,
}) => {
  const [waterFrame, setWaterFrame] = useState(0);
  const [fishFrame, setFishFrame] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setWaterFrame((f) => (f + 1) % 5);
      setFishFrame((f) => (f + 1) % 9);
    }, 180);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#6ec44a]">
      {/* Sunnyside World Background Image */}
      <img
        src={`${ASSET_BASE}/farm-pond.png`}
        alt="Sunnyside World pixel pond and farm background"
        className="h-full w-full object-fill"
        style={{ imageRendering: 'pixelated' }}
      />

      {/* Carrot-Watering Dude (animated 5-frame Sunnyside sprite) */}
      <button
        type="button"
        onClick={() => onSelectNpc(POND_NPCS[0])}
        title="Talk to Carrot Farmer"
        className="pointer-events-auto absolute h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
        style={{ left: `${POND_NPCS[0].x}%`, top: `${POND_NPCS[0].y}%` }}
      >
        {activeNpcId === 'watering' && npcMessage && (
          <div className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#0d3b4c]/30 bg-[#fdfaf3] px-3 py-1 text-[11px] font-semibold text-[#0d3b4c] shadow-md">
            {npcMessage}
          </div>
        )}
        <SpriteLayers
          frame={waterFrame}
          totalFrames={5}
          flipX
          scale={60 / 18}
          layers={[
            `${ASSET_BASE}/base_watering_strip5.png`,
            `${ASSET_BASE}/spikeyhair_watering_strip5.png`,
            `${ASSET_BASE}/tools_watering_strip5.png`,
          ]}
        />
      </button>

      {/* Fishing Dude (animated 9-frame Sunnyside sprite) */}
      <button
        type="button"
        onClick={() => onSelectNpc(POND_NPCS[1])}
        title="Talk to Pond Fisher"
        className="pointer-events-auto absolute h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
        style={{ left: `${POND_NPCS[1].x}%`, top: `${POND_NPCS[1].y}%` }}
      >
        {activeNpcId === 'fishing' && npcMessage && (
          <div className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#0d3b4c]/30 bg-[#fdfaf3] px-3 py-1 text-[11px] font-semibold text-[#0d3b4c] shadow-md">
            {npcMessage}
          </div>
        )}
        <SpriteLayers
          frame={fishFrame}
          totalFrames={9}
          scale={60 / 19}
          layers={[
            `${ASSET_BASE}/base_waiting_strip9.png`,
            `${ASSET_BASE}/longhair_waiting_strip9.png`,
            `${ASSET_BASE}/tools_waiting_strip9.png`,
          ]}
        />
      </button>
    </div>
  );
};

interface SpriteLayersProps {
  frame: number;
  totalFrames: number;
  layers: string[];
  flipX?: boolean;
  scale?: number;
}

const SpriteLayers: React.FC<SpriteLayersProps> = ({
  frame,
  totalFrames,
  layers,
  flipX = false,
  scale = 1,
}) => {
  const w = 96;
  const h = 64;

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 overflow-hidden"
      style={{
        width: w * scale,
        height: h * scale,
        transform: flipX ? 'translate(-50%, -50%) scaleX(-1)' : 'translate(-50%, -50%)',
      }}
    >
      {layers.map((src) => (
        <div
          key={src}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${w * totalFrames * scale}px ${h * scale}px`,
            backgroundPosition: `-${frame * w * scale}px 0px`,
            imageRendering: 'pixelated',
          }}
        />
      ))}
    </div>
  );
};
