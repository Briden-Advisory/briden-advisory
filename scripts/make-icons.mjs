// Builds public/favicon.ico and public/apple-touch-icon.png from
// public/favicon.svg. Run with: node scripts/make-icons.mjs
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const svg = readFileSync("public/favicon.svg", "utf8");
// Apple applies its own rounded mask, so the touch icon uses a square,
// full-bleed background instead of the SVG's rounded corners.
const squareSvg = svg.replace(/ rx="\d+"/, "");

const sizes = [16, 32, 48];
const pngs = await Promise.all(
  sizes.map((size) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toBuffer())
);

// ICO container with PNG-encoded images.
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
const entries = [];
let offset = 6 + 16 * pngs.length;
pngs.forEach((png, i) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], 0);
  entry.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += png.length;
  entries.push(entry);
});
writeFileSync("public/favicon.ico", Buffer.concat([header, ...entries, ...pngs]));

await sharp(Buffer.from(squareSvg), { density: 600 })
  .resize(180, 180)
  .flatten({ background: "#16294d" })
  .png()
  .toFile("public/apple-touch-icon.png");

console.log("Wrote public/favicon.ico and public/apple-touch-icon.png");
