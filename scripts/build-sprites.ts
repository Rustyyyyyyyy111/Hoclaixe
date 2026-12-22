import fs from 'node:fs';
import path from 'node:path';
import { SPRITE_META, buildSpriteSvg } from './spriteSvgBuilder';
import type { SpriteId } from '../src/types/storyboard';

const OUT_DIR = path.resolve('public/sprites');
fs.mkdirSync(OUT_DIR, { recursive: true });

const ids = Object.keys(SPRITE_META) as SpriteId[];
let count = 0;

for (const id of ids) {
  const svg = buildSpriteSvg(id);
  const outPath = path.join(OUT_DIR, `${id}.svg`);
  fs.writeFileSync(outPath, svg, 'utf8');
  count++;
}

console.log(`Generated ${count} uniform SVG sprites in ${OUT_DIR}`);
