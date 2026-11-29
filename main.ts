// News image entry: validates entry.png and copies it to /output/entry.png.
// The image itself is the entry; the program only delivers it. The gate reads
// only /output/entry.png, so the copy must be byte-identical to the source.
import fs from "node:fs";
import path from "node:path";

const src = path.join(import.meta.dirname, "entry.png");
const outDir = "/output";
const buf = fs.readFileSync(src);
if (buf.length > 1048576) throw new Error("entry.png exceeds 1 MiB");
const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
if (!isPng && !isJpeg) throw new Error("entry.png is neither PNG nor JPEG");
if (isPng) {
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  if (w > 1024 || h > 1024) throw new Error("entry.png exceeds 1024x1024");
  console.log(`PNG ${w}x${h}, ${buf.length} bytes`);
}
fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, path.join(outDir, "entry.png"));
console.log("wrote /output/entry.png");
