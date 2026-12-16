// 프로필 README 생성: 데이터 수집 → 다크·라이트 SVG → 폰트 서브셋 주입 → README.md
import { createHash } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { CHANNELS, PACKAGES } from "./content/profile.js";
import { fetchLatestPosts } from "./src/data/blog.js";
import { fetchNpmStats } from "./src/data/npm.js";
import { buildReadme } from "./src/readme.js";
import { embedFonts } from "./src/svg/core.js";
import {
  CONTRIB_PARTS,
  channelCard,
  contribLogos,
  header,
  intro,
  postCard,
  projectCard,
} from "./src/svg/sections.js";
import { THEMES } from "./src/svg/theme.js";

// 블로그 카드는 2열이라 짝수로 둔다
const POSTS = 4;

const [npm, posts] = await Promise.all([
  Promise.all(PACKAGES.map((p) => fetchNpmStats(p.name))),
  fetchLatestPosts(POSTS),
]);

const files = {
  intro,
  "h-projects": (c) => header(c, "projects"),
  ...Object.fromEntries(PACKAGES.map((p, i) => [`pj-${i + 1}`, (c) => projectCard(c, p, npm[i])])),
  "h-contrib": (c) => header(c, "contrib"),
  ...Object.fromEntries(Array.from({ length: CONTRIB_PARTS }, (_, k) => [`contrib-${k + 1}`, (c) => contribLogos(c, k)])),
  "h-blog": (c) => header(c, "blog"),
  ...Object.fromEntries(posts.map((p, i) => [`post-${i + 1}`, (c) => postCard(c, p)])),
  "h-channels": (c) => header(c, "channels"),
  ...Object.fromEntries(CHANNELS.map((ch, i) => [`ch-${i + 1}`, (c) => channelCard(c, ch)])),
};

// 지난 빌드에만 있던 SVG 가 남지 않도록 dist 를 비우고 다시 쓴다
rmSync("dist", { recursive: true, force: true });
const versions = {};
await Promise.all(
  Object.entries(files).map(async ([name, render]) => {
    const hash = createHash("sha1");
    for (const theme of Object.keys(THEMES)) {
      const svg = await embedFonts(render(THEMES[theme]));
      mkdirSync(`dist/${theme}`, { recursive: true });
      writeFileSync(`dist/${theme}/${name}.svg`, svg);
      hash.update(svg);
    }
    versions[name] = hash.digest("hex").slice(0, 8);
  }),
);

writeFileSync("README.md", buildReadme(posts, versions));
console.log(`README.md 와 SVG ${Object.keys(files).length * 2}장 생성`);
