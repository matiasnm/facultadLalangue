import fs from 'node:fs';
import path from 'node:path';

type Dims = { width: number; height: number };
const cache = new Map<string, Dims>();

function readDims(filePath: string): Dims | null {
  try {
    const b = fs.readFileSync(filePath);
    // WEBP
    if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const vp = b.toString('ascii', 12, 16);
      if (vp === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      if (vp === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      if (vp === 'VP8L') {
        const bits = b.readUInt32LE(21);
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      }
    }
    // PNG
    if (b.length > 24 && b[0] === 0x89 && b.toString('ascii', 1, 4) === 'PNG') {
      return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    }
    // JPEG
    if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const marker = b[i + 1];
        const len = b.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xc2) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
        i += 2 + len;
      }
    }
    // GIF
    if (b.toString('ascii', 0, 3) === 'GIF') {
      return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
    }
  } catch {
    return null;
  }
  return null;
}

/** Resolve width/height for a public-root path like `/images/foo.webp` or an absolute URL-less src. */
export function dimsForPublic(src: string): Dims | null {
  if (!src || /^https?:\/\//.test(src) || src.startsWith('data:')) return null;
  const clean = src.split('?')[0].split('#')[0];
  const rel = clean.replace(/^\//, '');
  const file = path.resolve(process.cwd(), 'public', rel);
  const cached = cache.get(file);
  if (cached) return cached;
  const d = readDims(file);
  if (d) cache.set(file, d);
  return d;
}
