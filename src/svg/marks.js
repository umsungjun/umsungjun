// 서비스 로고는 공식 모양 그대로 그린다. 경로 출처는 CREDITS.md
import { readFileSync } from "node:fs";

const PATHS = JSON.parse(readFileSync(new URL("../../assets/simple-icons.json", import.meta.url), "utf8"));

const brand = (slug, x, y, size, fill) =>
  `<path transform="translate(${x} ${y}) scale(${size / 24})" fill="${fill}" d="${PATHS[slug]}"/>`;

export const ytMark = (x, y, h) => {
  const w = h * 1.42;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * 0.28}" fill="#FF0000"/><path d="M${x + w * 0.4} ${y + h * 0.3}v${h * 0.4}l${w * 0.25} -${h * 0.2}z" fill="#ffffff"/>`;
};

// 그라데이션 id 는 SVG 한 장 안에서만 겹치지 않으면 된다
export const igMark = (x, y, s, id) =>
  `<radialGradient id="${id}" cx="0.3" cy="1.07" r="1.3"><stop offset="0" stop-color="#FFDD55"/><stop offset=".1" stop-color="#FFDD55"/><stop offset=".5" stop-color="#FF543E"/><stop offset="1" stop-color="#C837AB"/></radialGradient>${brand("instagram", x, y, s, `url(#${id})`)}`;

export const npmMark = (x, y, s) =>
  `<rect x="${x + s * 0.1}" y="${y + s * 0.1}" width="${s * 0.8}" height="${s * 0.8}" fill="#ffffff"/>${brand("npm", x, y, s, "#CB3837")}`;

export const ghMark = (x, y, s, fill) => brand("github", x, y, s, fill);

// Lucide link 아이콘
export const linkIcon = (x, y, s, stroke) =>
  `<g transform="translate(${x} ${y}) scale(${s / 24})" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></g>`;
