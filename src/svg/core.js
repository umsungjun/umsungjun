// SVG 한 장을 만드는 공통 도구. 글자는 폰트 실측 폭으로 배치하고, 쓰인 글자만 서브셋해 SVG 안에 심는다
// GitHub 는 README 의 SVG 를 <img> 로만 보여 줘서 외부 폰트·이미지를 못 불러오므로 모두 data URI 로 넣는다
import { readFileSync } from "node:fs";
import * as fontkit from "fontkit";
import subsetFont from "subset-font";

const ROOT = new URL("../../", import.meta.url);

const FONT_FILES = {
  "sans-r": "fonts/Pretendard-Regular.woff2",
  "sans-sb": "fonts/Pretendard-SemiBold.woff2",
  "sans-b": "fonts/Pretendard-Bold.woff2",
};
const FONTS = Object.fromEntries(
  Object.entries(FONT_FILES).map(([key, file]) => {
    const buffer = readFileSync(new URL(file, ROOT));
    return [key, { buffer, face: fontkit.create(buffer) }];
  }),
);
const FALLBACK = `'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif`;

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const measure = (str, font, size, tracking = 0) => {
  const { face } = FONTS[font];
  return [...String(str)].reduce(
    (w, ch) => w + (face.glyphForCodePoint(ch.codePointAt(0)).advanceWidth / face.unitsPerEm) * size + tracking,
    0,
  );
};

export const wrap = (str, font, size, maxWidth) => {
  const lines = [];
  let line = "";
  for (const word of String(str).split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && measure(next, font, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
};

// 폭에 맞을 때까지 글자 크기를 줄인다
export const fit = (str, font, size, max) => {
  while (measure(str, font, size) > max && size > 9) size -= 0.5;
  return size;
};

const DATA_URI = new Map();
// assets 폴더 이미지를 data URI 로
export const asset = (file) => {
  if (!DATA_URI.has(file)) {
    const mime = file.endsWith(".jpg") ? "image/jpeg" : "image/png";
    DATA_URI.set(file, `data:${mime};base64,${readFileSync(new URL(`assets/${file}`, ROOT)).toString("base64")}`);
  }
  return DATA_URI.get(file);
};

export const image = (href, x, y, w, h = w) =>
  `<image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;

// text()·spans() 로 쓴 글자를 폰트별로 모아 두었다가 finish() 에서 서브셋 대상으로 넘긴다
export const createDoc = () => {
  const used = new Map();
  const note = (font, str) => {
    if (!used.has(font)) used.set(font, new Set());
    for (const ch of String(str)) used.get(font).add(ch);
  };
  const family = (font) => `f-${font}, ${FALLBACK}`;

  const text = (x, y, str, { font, size, fill, anchor, tracking }) => {
    note(font, str);
    return `<text x="${x}" y="${y}" font-family="${family(font)}" font-size="${size}" fill="${fill}"${anchor ? ` text-anchor="${anchor}"` : ""}${tracking ? ` letter-spacing="${tracking}"` : ""}>${esc(str)}</text>`;
  };

  // 한 줄 안에서 폰트·색이 바뀌는 조각
  const spans = (x, y, parts, { size }) => {
    let cx = x;
    const out = parts.map(([str, font, fill]) => {
      note(font, str);
      const el = `<tspan x="${cx}" font-family="${family(font)}" fill="${fill}">${esc(str)}</tspan>`;
      cx += measure(str, font, size);
      return el;
    });
    return { svg: `<text y="${y}" font-size="${size}" xml:space="preserve">${out.join("")}</text>`, width: cx - x };
  };

  const finish = ({ width, height, title, body, css = "" }) => ({
    used,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>/*@fonts*/
${css}
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>
${body}
</svg>
`,
  });

  return { text, spans, finish };
};

// 다크·라이트 두 벌이 같은 글자를 쓰므로 같은 서브셋은 한 번만 만든다
const SUBSETS = new Map();
const subset = (font, chars) => {
  const text = [...chars].sort().join("");
  const key = `${font}:${text}`;
  if (!SUBSETS.has(key)) {
    SUBSETS.set(key, subsetFont(FONTS[font].buffer, text, { targetFormat: "woff2" }).then((b) => b.toString("base64")));
  }
  return SUBSETS.get(key);
};

export const embedFonts = async ({ svg, used }) => {
  const faces = await Promise.all(
    [...used.entries()].map(
      async ([font, chars]) =>
        `@font-face { font-family: "f-${font}"; src: url(data:font/woff2;base64,${await subset(font, chars)}) format("woff2"); }`,
    ),
  );
  return svg.replace("/*@fonts*/", faces.join("\n"));
};
