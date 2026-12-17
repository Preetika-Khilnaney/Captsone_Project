/**
 * Tiny pixel-art sprites rendered as crisp SVG rects.
 * Each sprite is a list of equal-length rows; '.' is transparent and every
 * other character maps to a colour in the sprite's palette.
 */

type Sprite = { rows: string[]; palette: Record<string, string> };

const INK = '#141210';

export const SPRITES = {
  camera: {
    rows: [
      '................',
      '.kkkkkkkkkkk....',
      'kwwwwwwwwwwgk...',
      'kwrwwwwwwwwgkkk.',
      'kwwwwwwwwwwgkbbk',
      'kwwwwwwwwwwgkbBk',
      'kgggggggggggkkk.',
      '.kkkkkkkkkkk....',
      '....kk..........',
      '....ks..........',
      '...kssk.........',
      '.kkssssk........',
      '.kkkkkkk........',
    ],
    palette: { k: INK, w: '#ffffff', g: '#c9c2b4', r: '#ff4d57', b: '#6c8cff', B: '#2f4bd6', s: '#5d5850' },
  },
  car: {
    rows: [
      '....kkkkkkk.....',
      '...kllkllllk....',
      '..kllklllllkk...',
      '.krrrrrrrrrrrrk.',
      'krrrrrrrrrrrrryk',
      'kRRRRRRRRRRRRRRk',
      'kkkkkkkkkkkkkkkk',
      '..kggk....kggk..',
      '..kkkk....kkkk..',
    ],
    palette: { k: INK, l: '#bfe6ff', r: '#ff7a45', R: '#e2562a', y: '#ffe066', g: '#9a9286' },
  },
  magnifier: {
    rows: [
      '...kkkkk......',
      '..kwwwwwk.....',
      '.kwbbwwwwk....',
      '.kwbwwwwwk....',
      '.kwwwwwwwk....',
      '.kwwwwwwwk....',
      '..kwwwwwk.....',
      '...kkkkkgk....',
      '........kgk...',
      '.........kgk..',
      '..........kgk.',
      '...........kk.',
    ],
    palette: { k: INK, w: '#e9fbff', b: '#ffffff', g: '#c48a3a' },
  },
  bolt: {
    rows: [
      '....kkkkk.',
      '...kyyyk..',
      '...kyyk...',
      '..kyyk....',
      '..kyykkkk.',
      '.kyyyyyyk.',
      '.kkkkyyk..',
      '....kyk...',
      '...kyk....',
      '...kk.....',
    ],
    palette: { k: INK, y: '#ffd43b' },
  },
} satisfies Record<string, Sprite>;

export type SpriteName = keyof typeof SPRITES;

export default function PixelArt({
  sprite,
  scale = 4,
  className,
  title,
}: {
  sprite: SpriteName;
  scale?: number;
  className?: string;
  title?: string;
}) {
  const { rows, palette } = SPRITES[sprite] as Sprite;
  const h = rows.length;
  const w = rows[0].length;
  const rects: React.ReactElement[] = [];
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = row[x];
      if (c === '.' || !palette[c]) continue;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={palette[c]} />);
    }
  });
  return (
    <svg
      className={className}
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {rects}
    </svg>
  );
}
