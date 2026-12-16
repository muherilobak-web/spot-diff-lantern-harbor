// Entry builder: copies the game and screenshots to the output folder and
// writes the deterministic dossier the make.fun gate checks.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, chmodSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const entryRoot: string = dirname(fileURLToPath(import.meta.url));
const outputRoot: string = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

if (outputRoot === entryRoot || outputRoot === sep) {
  throw new Error(`Refusing to use unsafe output directory: ${outputRoot}`);
}

function copyTreeDeterministically(sourceDir: string, targetDir: string): number {
  let copiedFiles = 0;
  mkdirSync(targetDir, { recursive: true });
  const entries = readdirSync(sourceDir, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const sourcePath = join(sourceDir, entry.name);
    const targetPath = join(targetDir, entry.name);
    if (entry.isDirectory()) {
      copiedFiles += copyTreeDeterministically(sourcePath, targetPath);
    } else if (entry.isFile()) {
      cpSync(sourcePath, targetPath);
      chmodSync(targetPath, 0o644);
      copiedFiles += 1;
    }
  }
  return copiedFiles;
}

function prepareOutputFolder(): void {
  mkdirSync(outputRoot, { recursive: true });
  for (const staleName of ['game', 'screenshots', 'dossier.json']) {
    const stalePath = join(outputRoot, staleName);
    if (existsSync(stalePath)) {
      rmSync(stalePath, { recursive: true, force: true });
    }
  }
}

prepareOutputFolder();
const gameFiles = copyTreeDeterministically(join(entryRoot, 'game'), join(outputRoot, 'game'));
const screenshotFiles = copyTreeDeterministically(
  join(entryRoot, 'screenshots'),
  join(outputRoot, 'screenshots'),
);

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};
const dossierBytes: Uint8Array = buildDossier(outputRoot, dossierCaps);
const dossierPath = join(outputRoot, 'dossier.json');
writeFileSync(dossierPath, dossierBytes);
chmodSync(dossierPath, 0o644);

const dossierSize = statSync(dossierPath).size;
console.log(
  `Lantern Harbor entry built: ${gameFiles} game files, ` +
  `${screenshotFiles} screenshots, dossier.json ${dossierSize} bytes -> ${outputRoot}`,
);
