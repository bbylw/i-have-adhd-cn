/**
 * 生成站内真正使用的图片变体。
 *
 * 源图放在 assets/images（不参与构建、不进 dist），
 * 产物写到 public/images/optimized，由 <ResponsiveImage /> 消费。
 *
 * 用法：bun run images
 */
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = 'assets/images';
const OUT_DIR = 'public/images/optimized';

/** 宽度按实际显示尺寸给，不放大源图。 */
const JOBS = [
  { file: 'signal-portrait.png', widths: [520, 864] },
  { file: 'signal-band.png', widths: [760, 1312] },
];

await mkdir(OUT_DIR, { recursive: true });

let total = 0;

for (const job of JOBS) {
  const input = path.join(SRC_DIR, job.file);
  const base = path.basename(job.file, path.extname(job.file));
  const meta = await sharp(input).metadata();

  for (const width of job.widths) {
    if (meta.width && width > meta.width) continue;

    const pipeline = () => sharp(input).resize({ width, withoutEnlargement: true });

    for (const [ext, encode] of [
      ['webp', (p) => p.webp({ quality: 76, effort: 6 })],
      ['jpg', (p) => p.jpeg({ quality: 80, mozjpeg: true })],
    ]) {
      const out = path.join(OUT_DIR, `${base}-${width}.${ext}`);
      const info = await encode(pipeline()).toFile(out);
      total += info.size;
      console.log(`${out}  ${(info.size / 1024).toFixed(1)} KB`);
    }
  }
}

const dirSize = async (dir) => {
  const names = await import('node:fs/promises').then((m) => m.readdir(dir));
  let sum = 0;
  for (const name of names) sum += (await stat(path.join(dir, name))).size;
  return sum;
};

console.log(`\n共 ${(await dirSize(OUT_DIR) / 1024).toFixed(1)} KB`);
