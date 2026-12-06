// News-image entry for 6 December 2026 (Node 22, standard library only):
// the image is the entry.png beside this file. The program validates it
// thoroughly — PNG signature, IHDR chunk CRC, bit depth 8, colour type
// RGB (2) or RGBA (6), exactly 1024 by 1024 pixels, at most 1 MiB, a
// full chunk walk that checks every chunk's CRC, requires an IDAT chunk
// and ends exactly on a trailing IEND chunk, and the expected sha256 —
// then copies it byte-for-byte to /output/entry.png and prints its sha256.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = new URL('./entry.png', import.meta.url);
const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');
// sha256 of entry.png as recorded in DOSSIER.md §4 — the file must match.
const EXPECTED_SHA256 =
  'ba1926f40b3323840c35dedf6803e60f777c2b6d78e8ec240c1c05547c0b1a5c';

const bytes = readFileSync(ENTRY);

// CRC-32 (IEEE 802.3, polynomial 0xedb88320), table-driven, no deps.
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

const problems: string[] = [];

// 1. PNG signature.
const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (bytes.length < 8 || !PNG_SIG.every((v, i) => bytes[i] === v)) {
  console.error('main.ts: entry.png is not a PNG file');
  process.exit(1);
}

// 2. IHDR chunk: length 13, type 'IHDR', CRC over type + data.
if (bytes.length < 33) {
  problems.push('entry.png is too short for an IHDR chunk');
} else {
  const ihdrLen = bytes.readUInt32BE(8);
  const ihdrType = bytes.subarray(12, 16).toString('ascii');
  const ihdrCrc = bytes.readUInt32BE(29);
  if (ihdrLen !== 13) problems.push(`IHDR length is ${ihdrLen} (must be 13)`);
  if (ihdrType !== 'IHDR') {
    problems.push(`first chunk is ${ihdrType} (must be IHDR)`);
  }
  if (crc32(bytes.subarray(12, 29)) !== ihdrCrc) {
    problems.push('IHDR CRC mismatch — file is corrupt');
  }
  // 3. Bit depth (offset 24) and colour type (offset 25) from IHDR data.
  const bitDepth = bytes[24];
  const colorType = bytes[25];
  if (bitDepth !== 8) problems.push(`bit depth is ${bitDepth} (must be 8)`);
  if (colorType !== 2 && colorType !== 6) {
    problems.push(`colour type is ${colorType} (must be 2 RGB or 6 RGBA)`);
  }
}

// 4. Size and dimensions.
const width = bytes.length >= 24 ? bytes.readUInt32BE(16) : 0;
const height = bytes.length >= 24 ? bytes.readUInt32BE(20) : 0;
if (bytes.length > 1048576) {
  problems.push(`entry.png is ${bytes.length} bytes (max 1048576)`);
}
if (width !== 1024 || height !== 1024) {
  problems.push(`entry.png is ${width}x${height} pixels (must be 1024x1024)`);
}

// 5. Walk every PNG chunk: each chunk's CRC must match, at least one
// IDAT chunk must carry image data, and the walk must end exactly on a
// trailing IEND chunk (length 0, CRC 0xae426082) — so a truncated or
// corrupted file is refused even when its tail happens to look right.
if (bytes.length >= 8) {
  let pos = 8;
  let idatCount = 0;
  let walkedToIend = false;
  while (pos + 8 <= bytes.length) {
    const len = bytes.readUInt32BE(pos);
    const type = bytes.subarray(pos + 4, pos + 8).toString('ascii');
    if (pos + 12 + len > bytes.length) {
      problems.push(`chunk ${type} at offset ${pos} runs past end of file`);
      break;
    }
    const stored = bytes.readUInt32BE(pos + 8 + len);
    if (crc32(bytes.subarray(pos + 4, pos + 8 + len)) !== stored) {
      problems.push(`chunk ${type} at offset ${pos} has a CRC mismatch`);
    }
    if (type === 'IDAT') idatCount++;
    pos += 12 + len;
    if (type === 'IEND') {
      walkedToIend = true;
      if (len !== 0 || stored !== 0xae426082) {
        problems.push('IEND chunk is malformed');
      }
      break;
    }
  }
  if (!walkedToIend) {
    problems.push('chunk walk did not end on an IEND chunk');
  } else if (pos !== bytes.length) {
    problems.push(`trailing bytes after IEND chunk (${bytes.length - pos})`);
  }
  if (idatCount === 0) problems.push('entry.png has no IDAT chunk');
}

// 6. Expected sha256.
const sha256 = createHash('sha256').update(bytes).digest('hex');
if (sha256 !== EXPECTED_SHA256) {
  problems.push(`sha256 ${sha256} does not match expected ${EXPECTED_SHA256}`);
}

if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: gate refuses it: ${p}`);
  process.exit(1);
}
copyFileSync(ENTRY, OUT);
console.error(
  `main.ts: copied entry.png (${bytes.length} bytes, ${width}x${height}, sha256 ${sha256})`,
);
