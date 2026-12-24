import { readFileSync } from "node:fs";
import path from "node:path";

export interface ImageDimensions {
  width: number;
  height: number;
}

const cache = new Map<string, ImageDimensions | null>();

function png(buf: Buffer): ImageDimensions | null {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function gif(buf: Buffer): ImageDimensions | null {
  if (buf.length < 10 || buf.toString("ascii", 0, 3) !== "GIF") return null;
  return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
}

function jpeg(buf: Buffer): ImageDimensions | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const length = buf.readUInt16BE(offset + 2);
    const isSof =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isSof) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
  return null;
}

function webp(buf: Buffer): ImageDimensions | null {
  if (buf.length < 30 || buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP")
    return null;
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  }
  if (chunk === "VP8L") {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === "VP8 ") {
    return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  }
  return null;
}

function svgLength(value: string | undefined): number | null {
  if (!value) return null;
  const m = value.trim().match(/^([\d.]+)(px)?$/);
  return m ? Number(m[1]) : null;
}

function svg(buf: Buffer): ImageDimensions | null {
  const text = buf.toString("utf8", 0, Math.min(buf.length, 4096));
  const tag = text.match(/<svg\b[^>]*>/);
  if (!tag) return null;
  const attr = (name: string) => tag[0].match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']+)["']`))?.[1];
  const width = svgLength(attr("width"));
  const height = svgLength(attr("height"));
  if (width && height) return { width, height };
  const viewBox = attr("viewBox")?.trim().split(/[\s,]+/).map(Number);
  if (viewBox && viewBox.length === 4 && viewBox[2] > 0 && viewBox[3] > 0) {
    return { width: viewBox[2], height: viewBox[3] };
  }
  return null;
}

/** public/ 아래 로컬 이미지의 원본 크기를 읽는다. 외부 URL이나 읽지 못한 파일은 null */
export function getLocalImageDimensions(src: string): ImageDimensions | null {
  if (!src || /^(https?:)?\/\//.test(src) || src.startsWith("data:")) return null;
  const clean = decodeURIComponent(src.split(/[?#]/)[0]).replace(/^\//, "");
  if (cache.has(clean)) return cache.get(clean) ?? null;
  let result: ImageDimensions | null;
  try {
    const buf = readFileSync(path.join(process.cwd(), "public", clean));
    result = png(buf) ?? gif(buf) ?? webp(buf) ?? jpeg(buf) ?? svg(buf);
    if (result && (!(result.width > 0) || !(result.height > 0))) result = null;
  } catch {
    result = null;
  }
  cache.set(clean, result);
  return result;
}
