import fs from 'fs';
import zlib from 'zlib';

const buf = fs.readFileSync('public/images/ramani-fernando-logo.png');

const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
console.log('Image dimensions:', width, 'x', height);

// Concatenate all IDAT chunks
let idatChunks = [];
let offset = 8;
while (offset < buf.length) {
  const len = buf.readUInt32BE(offset);
  const type = buf.toString('ascii', offset + 4, offset + 8);
  if (type === 'IDAT') {
    idatChunks.push(buf.subarray(offset + 8, offset + 8 + len));
  }
  offset += 12 + len;
}
const compressed = Buffer.concat(idatChunks);
const decompressed = zlib.inflateSync(compressed);

const bpp = 4; // RGBA
const stride = 1 + width * bpp;
console.log('Decompressed length:', decompressed.length, 'expected:', height * stride);

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

// Unfilter scanlines into raw RGBA buffer
const raw = Buffer.alloc(width * height * 4);

for (let y = 0; y < height; y++) {
  const lineStart = y * stride;
  const filterType = decompressed[lineStart];
  
  for (let x = 0; x < width * bpp; x++) {
    const rawIndex = y * width * bpp + x;
    const current = decompressed[lineStart + 1 + x];
    const left = x >= bpp ? raw[rawIndex - bpp] : 0;
    const up = y > 0 ? raw[rawIndex - width * bpp] : 0;
    const upLeft = (x >= bpp && y > 0) ? raw[rawIndex - width * bpp - bpp] : 0;
    
    let uncompressedVal = current;
    if (filterType === 1) { // Sub
      uncompressedVal = (current + left) & 0xff;
    } else if (filterType === 2) { // Up
      uncompressedVal = (current + up) & 0xff;
    } else if (filterType === 3) { // Average
      uncompressedVal = (current + Math.floor((left + up) / 2)) & 0xff;
    } else if (filterType === 4) { // Paeth
      uncompressedVal = (current + paethPredictor(left, up, upLeft)) & 0xff;
    }
    raw[rawIndex] = uncompressedVal;
  }
}

function createPng(colorMode) {
  // colorMode: 'white' or 'black'
  const outLines = Buffer.alloc(height * stride);
  
  for (let y = 0; y < height; y++) {
    const lineOffset = y * stride;
    outLines[lineOffset] = 0; // Filter None
    
    for (let x = 0; x < width; x++) {
      const rawOffset = (y * width + x) * 4;
      const r = raw[rawOffset];
      const g = raw[rawOffset + 1];
      const b = raw[rawOffset + 2];
      
      // Calculate luminance
      const lum = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      
      const outOffset = lineOffset + 1 + x * 4;
      if (colorMode === 'white') {
        outLines[outOffset] = 255;
        outLines[outOffset + 1] = 255;
        outLines[outOffset + 2] = 255;
      } else {
        outLines[outOffset] = 13;   // #0D0D0D
        outLines[outOffset + 1] = 13;
        outLines[outOffset + 2] = 13;
      }
      
      // Smooth alpha curve with threshold
      let alpha = 0;
      if (lum > 20) {
        // Boost midtones so thin lines/serifs remain crisp
        alpha = Math.min(255, Math.round(Math.pow(lum / 255, 0.85) * 255));
      }
      outLines[outOffset + 3] = alpha;
    }
  }
  
  const deflated = zlib.deflateSync(outLines, { level: 9 });
  
  // Build PNG chunks
  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const typeBuf = Buffer.from(type, 'ascii');
    const crc = crc32(Buffer.concat([typeBuf, data]));
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }
  
  // CRC-32 table
  function crc32(buf) {
    let table = [];
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c;
    }
    let crc = 0 ^ (-1);
    for (let i = 0; i < buf.length; i++) {
      crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xFF];
    }
    return (crc ^ (-1)) >>> 0;
  }
  
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type: RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace
  
  const pngHeader = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  const ihdrChunk = makeChunk('IHDR', ihdr);
  const idatChunk = makeChunk('IDAT', deflated);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));
  
  return Buffer.concat([pngHeader, ihdrChunk, idatChunk, iendChunk]);
}

const whitePng = createPng('white');
fs.writeFileSync('public/images/logo-white.png', whitePng);
console.log('Saved public/images/logo-white.png (size:', whitePng.length, ')');

const blackPng = createPng('black');
fs.writeFileSync('public/images/logo-black.png', blackPng);
console.log('Saved public/images/logo-black.png (size:', blackPng.length, ')');
