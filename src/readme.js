// dist 의 SVG 를 <picture> 로 엮어 README 를 만든다. GitHub 테마에 맞춰 다크·라이트 SVG 가 바뀐다
import { CHANNELS, CONTRIBUTIONS, GREETING, PACKAGES, SECTIONS } from "../content/profile.js";
import { esc } from "./svg/core.js";
import { CONTRIB_PARTS, headerWidth } from "./svg/sections.js";

const ASSET = "https://raw.githubusercontent.com/umsungjun/umsungjun/main/dist";
// 2열 카드는 README 본문 폭(약 766)의 절반
const HALF = 378;

// ?v= 는 내용이 바뀐 SVG 만 GitHub 이미지 캐시를 새로 받게 한다
const picture = (versions, name, alt, width) =>
  `<picture><source media="(prefers-color-scheme: light)" srcset="${ASSET}/light/${name}.svg?v=${versions[name]}"><img alt="${esc(alt)}" src="${ASSET}/dark/${name}.svg?v=${versions[name]}" width="${width}"></picture>`;

const link = (href, inner) => `<a href="${href}">${inner}</a>`;

const contributionDetails = () =>
  CONTRIBUTIONS.map(
    ({ repo, label, open, prs }) => `<details${open ? " open" : ""}>
<summary><b><a href="https://github.com/${repo}">${label}</a></b></summary>
<ul>
${prs.map(([emoji, no, desc]) => `  <li>${emoji} <a href="https://github.com/${repo}/pull/${no}">PR #${no}</a> - ${desc}</li>`).join("\n")}
</ul>
</details>`,
  ).join("\n\n");

export const buildReadme = (posts, versions) => {
  const pic = (name, alt, width) => picture(versions, name, alt, width);
  return (
    [
      link("https://umsungjun.com/about", pic("intro", GREETING.join(" "), 840)),
      pic("h-projects", SECTIONS.projects, headerWidth("projects")),
      PACKAGES.map((p, i) => link(`https://www.npmjs.com/package/${p.name}`, pic(`pj-${i + 1}`, p.name, HALF))).join(" "),
      pic("h-contrib", SECTIONS.contrib, headerWidth("contrib")),
      Array.from({ length: CONTRIB_PARTS }, (_, k) => pic(`contrib-${k + 1}`, "open source contribution", HALF)).join(" "),
      contributionDetails(),
      link("https://umsungjun.com/blog", pic("h-blog", SECTIONS.blog, headerWidth("blog"))),
      posts.map((p, i) => link(p.link, pic(`post-${i + 1}`, p.title, HALF))).join(" "),
      pic("h-channels", SECTIONS.channels, headerWidth("channels")),
      CHANNELS.map((ch, i) => link(`https://www.youtube.com/${ch.youtube}`, pic(`ch-${i + 1}`, ch.name, HALF))).join(" "),
      `Instagram&nbsp; ${CHANNELS.filter((ch) => ch.instagram).map((ch) => `[@${ch.instagram}](https://www.instagram.com/${ch.instagram}/)`).join("&nbsp;&nbsp;")}`,
    ].join("\n\n") + "\n"
  );
};
