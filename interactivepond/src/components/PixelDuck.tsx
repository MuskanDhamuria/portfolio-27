import React from 'react';

export type DuckDirection =
  | 'front'
  | 'front-right'
  | 'right'
  | 'back-right'
  | 'back'
  | 'back-left'
  | 'left'
  | 'front-left';

export const DUCK_ROTATION_ORDER: DuckDirection[] = [
  'front',
  'front-right',
  'right',
  'back-right',
  'back',
  'back-left',
  'left',
  'front-left',
];

/**
 * Palette characters for the 16x16 pixel-art duck:
 * '.' = transparent
 * 'K' = dark navy/black outline (#0c1836)
 * 'W' = cream/white body (#fffdf5)
 * 'S' = soft lavender-blue body shadow (#dbeafe)
 * 'Y' = warm golden-yellow highlight (#fde047)
 * 'G' = golden-amber wing/shade (#f59e0b)
 * 'O' = bright orange beak & feet (#f97316)
 * 'D' = deep orange beak shadow (#ea580c)
 * 'E' = eye (#0c1836)
 * 'H' = eye sparkle (#ffffff)
 */
const PALETTE: Record<string, string> = {
  K: '#0c1836',
  W: '#fffdf5',
  S: '#cfe3ff',
  Y: '#fde68a',
  G: '#f59e0b',
  O: '#fb923c',
  D: '#ea580c',
  E: '#0c1836',
  H: '#ffffff',
};

// 16x16 grids for 5 canonical angles (the other 3 are horizontally mirrored)
const GRIDS: Record<'front' | 'front-right' | 'right' | 'back-right' | 'back', string[]> = {
  front: [
    '......KKKK......',
    '....KKWWWWKK....',
    '...KWWWWWWWWK...',
    '..KWWWWWWWWWWK..',
    '..KWWKEWWKEWWK..',
    '..KWWKHWWKHWWK..',
    '..KWWWOOOOOWWK..',
    '...KWWDDDDWWK...',
    '....KKWWWWKK....',
    '..KKWWWWWWWWKK..',
    '.KWSWWWWWWWWWSK.',
    '.KWSWWWWWWWWWSK.',
    '..KSSWWWWWWSSK..',
    '...KKSSSSSSKK...',
    '....KOOK.KOOK...',
    '....KKKK.KKKK...',
  ],
  'front-right': [
    '.....KKKK.......',
    '...KKWWWWKK.....',
    '..KWWWWWWWWK....',
    '..KWWWWWWWWWK...',
    '..KWWWWWKEWWK...',
    '..KWWWWWKHWWKOO.',
    '..KWWWWWWOOOOODK',
    '...KWWWWWWDDDK..',
    '....KKWWWWKK....',
    '..KKWWWWWWWWKK..',
    '.KWSWWYYYYWWWSK.',
    '.KSSWWGGGGWWWSK.',
    '..KSSSWWWWWSSK..',
    '...KKSSSSSSKK...',
    '....KOOK.KOOK...',
    '....KKKK.KKKK...',
  ],
  right: [
    '.....KKKKK......',
    '...KKWWWWWKK....',
    '..KWWWWWWWWWK...',
    '..KWWWWWWKEWWK..',
    '..KWWWWWWKHWWK..',
    '..KWWWWWWWWWWKOO',
    '..KWWWWWWWWWWODK',
    '...KWWWWWWWWWKK.',
    '.KK.KKWWWWKK....',
    'KWSKKWWWWWWWKK..',
    'KSSWWYYYYYWWWWK.',
    '.KSSWGGGGGGWWWK.',
    '..KSSSWWWWWSSK..',
    '...KKSSSSSSKK...',
    '.....KOOK.KOOK..',
    '.....KKKK.KKKK..',
  ],
  'back-right': [
    '.....KKKKK......',
    '...KKWWWWWK.....',
    '..KWWWWWWWWK....',
    '..KWWWWWWWWWK...',
    '..KWWWWWWWKEK...',
    '..KWWWWWWWWWWKO.',
    '..KWWWWWWWWWWKDK',
    '...KWWWWWWWWKK..',
    '.KK.KKWWWWKK....',
    'KWSKKWWWWWWWKK..',
    'KSSWWWWYYYYWWWK.',
    '.KSSWWWGGGGWWK..',
    '..KSSSWWWWWSSK..',
    '...KKSSSSSSKK...',
    '....KOOK.KOOK...',
    '....KKKK.KKKK...',
  ],
  back: [
    '......KKKK......',
    '....KKWWWWKK....',
    '...KWWWWWWWWK...',
    '..KWWWWWWWWWWK..',
    '..KWWWWWWWWWWK..',
    '..KWWWWWWWWWWK..',
    '..KWWWWWWWWWWK..',
    '...KWWSSSSWWK...',
    '....KKWWWWKK....',
    '..KKWWWWWWWWKK..',
    '.KWSWWWWWWWWWSK.',
    '.KSSWWSSSSWWSSK.',
    '..KSSSWWWWSWSK..',
    '...KKSSSSSSKK...',
    '....KOOK.KOOK...',
    '....KKKK.KKKK...',
  ],
};

function getGrid(direction: DuckDirection): { rows: string[]; flip: boolean } {
  switch (direction) {
    case 'front':
    case 'front-right':
    case 'right':
    case 'back-right':
    case 'back':
      return { rows: GRIDS[direction], flip: false };
    case 'back-left':
      return { rows: GRIDS['back-right'], flip: true };
    case 'left':
      return { rows: GRIDS.right, flip: true };
    case 'front-left':
      return { rows: GRIDS['front-right'], flip: true };
  }
}

interface PixelDuckProps {
  direction?: DuckDirection;
  size?: number;
  bob?: boolean;
  className?: string;
}

export const PixelDuck: React.FC<PixelDuckProps> = ({
  direction = 'front',
  size = 96,
  bob = false,
  className = '',
}) => {
  const { rows, flip } = getGrid(direction);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`${bob ? 'animate-bounce' : ''} ${className}`}
      style={{
        imageRendering: 'pixelated',
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      {rows.map((row, y) =>
        Array.from(row).map((ch, x) => {
          const fill = PALETTE[ch];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
};
