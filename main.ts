// Twin Postcards — entry packager. Copies game/ and screenshots/ beside this file into the
// output directory and writes dossier.json there. Node standard library only, deterministic,
// writes only under the output directory.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

mkdirSync(out, { recursive: true });
for (const part of ['game', 'screenshots']) {
  const from = join(here, part);
  if (!existsSync(from)) throw new Error(`missing ${part}/ beside main.ts`);
  cpSync(from, join(out, part), { recursive: true, force: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`Twin Postcards: dossier.json written (${dossier.length} bytes) to ${out}`);
