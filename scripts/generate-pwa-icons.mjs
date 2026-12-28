/**
 * Generate simple branded PNG icons for the web app manifest.
 * Run: node scripts/generate-pwa-icons.mjs
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "icons");
mkdirSync(outDir, { recursive: true });

const INK = [0x1a, 0x1f, 0x2c, 255];
const TEAL = [0x0d, 0x73, 0x77, 255];
const AMBER = [0xb8, 0x87, 0x0f, 255];
const PAPER = [0xf3, 0xf4, 0xf6, 255];

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePng(size, paint) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1);
    raw[row] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b, a] = paint(x, y, size);
      const i = row + 1 + x * 4;
      raw[i] = r;
      raw[i + 1] = g;
      raw[i + 2] = b;
      raw[i + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function inRoundRect(x, y, left, top, right, bottom, radius) {
  if (x < left || x > right || y < top || y > bottom) return false;
  const cx = x < left + radius ? left + radius : x > right - radius ? right - radius : x;
  const cy = y < top + radius ? top + radius : y > bottom - radius ? bottom - radius : y;
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= radius * radius;
}

function paintIcon(x, y, size, maskable) {
  const pad = maskable ? Math.round(size * 0.18) : Math.round(size * 0.08);
  const inner = size - pad * 2;
  if (!inRoundRect(x, y, pad, pad, size - pad - 1, size - pad - 1, Math.round(inner * 0.18))) {
    return maskable ? INK : [0, 0, 0, 0];
  }
  const nx = (x - pad) / inner;
  const ny = (y - pad) / inner;
  const bars = [
    { x0: 0.18, x1: 0.32, top: 0.52 },
    { x0: 0.4, x1: 0.54, top: 0.28 },
    { x0: 0.62, x1: 0.76, top: 0.4 },
  ];
  for (const bar of bars) {
    if (nx >= bar.x0 && nx <= bar.x1 && ny >= bar.top && ny <= 0.78) {
      return ny < bar.top + 0.06 ? AMBER : TEAL;
    }
  }
  if (ny > 0.8 && ny < 0.86 && nx > 0.16 && nx < 0.84) return PAPER;
  return INK;
}

for (const size of [180, 192, 512]) {
  writeFileSync(join(outDir, `icon-${size}.png`), encodePng(size, (x, y, s) => paintIcon(x, y, s, false)));
}
writeFileSync(
  join(outDir, "icon-512-maskable.png"),
  encodePng(512, (x, y, s) => paintIcon(x, y, s, true)),
);
console.log("Wrote PWA icons to public/icons");
