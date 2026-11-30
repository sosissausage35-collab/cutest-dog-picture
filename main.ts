// SPDX-License-Identifier: MIT
// Cutest Dog Picture Showdown — entry program.
//
// Writes the entry picture (a single AI-generated cute dog portrait,
// shipped in this repo as dog.jpg) byte-for-byte to /output/entry.png,
// after a gate self-check: whole JPEG, at most 1 MiB, at most 1024x1024.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(here, "dog.jpg");
const OUTPUT = "/output/entry.png";

function jpegDimensions(buf: Buffer): { width: number; height: number } {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error("not a JPEG: missing SOI marker");
  }
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      throw new Error("not a JPEG: bad marker at offset " + offset);
    }
    const marker = buf[offset + 1];
    // SOF0 (0xC0), SOF1 (0xC1), SOF2 (0xC2): frame header holds dimensions.
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      return { width, height };
    }
    if (marker === 0xd9 || marker === 0xda) break; // EOI / SOS: no frame found
    const length = buf.readUInt16BE(offset + 2);
    offset += 2 + length;
  }
  throw new Error("not a JPEG: no SOF frame found");
}

function main(): void {
  const bytes = readFileSync(SOURCE);
  const size = statSync(SOURCE).size;
  if (size !== bytes.length) {
    throw new Error("source size mismatch");
  }
  if (size > MAX_BYTES) {
    throw new Error(`gate failed: ${size} bytes exceeds ${MAX_BYTES}`);
  }
  // Whole JPEG: must end with the EOI marker.
  if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
    throw new Error("gate failed: JPEG missing EOI marker");
  }
  const { width, height } = jpegDimensions(bytes);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    throw new Error(`gate failed: ${width}x${height} exceeds ${MAX_DIMENSION}x${MAX_DIMENSION}`);
  }
  mkdirSync("/output", { recursive: true });
  copyFileSync(SOURCE, OUTPUT);
  const written = readFileSync(OUTPUT);
  if (!written.equals(bytes)) {
    throw new Error("output does not match source byte-for-byte");
  }
  console.log(`wrote ${OUTPUT}: ${width}x${height} JPEG, ${written.length} bytes`);
}

main();
