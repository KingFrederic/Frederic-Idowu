import sharp from "sharp";
import { readFileSync } from "node:fs";

const iconSvg = readFileSync("scripts/icon-master.svg");
const ogSvg = readFileSync("scripts/og-master.svg");

const jobs = [
  [iconSvg, 192, "public/icon-192.png"],
  [iconSvg, 512, "public/icon-512.png"],
  [iconSvg, 512, "public/icon-maskable-512.png"],
  [iconSvg, 180, "public/apple-touch-icon.png"],
];

for (const [svg, size, out] of jobs) {
  await sharp(svg, { density: 300 }).resize(size, size).png().toFile(out);
  console.log("wrote", out);
}

await sharp(ogSvg, { density: 200 }).resize(1200, 630).png().toFile("public/og.png");
console.log("wrote public/og.png");
