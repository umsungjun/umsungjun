// README 에 들어가는 SVG 한 장씩. c 는 theme.js 의 다크·라이트 색
import { existsSync } from "node:fs";
import { CONTRIBUTIONS, GREETING, SECTIONS } from "../../content/profile.js";
import { asset, createDoc, fit, image, measure, wrap } from "./core.js";
import { ghMark, igMark, linkIcon, npmMark, ytMark } from "./marks.js";

// 인사말은 README 폭(840)에 맞추고, 카드는 2열로 놓이도록 410 으로 그린다
const INTRO_W = 840;
const CARD_W = 410;

// 손 이모지는 처음 한 번만 흔든다
const WAVE = `.w { transform-box: fill-box; transform-origin: 70% 85%; animation: wave 1.4s ease-in-out .4s 1 both; }
@keyframes wave { 0%,100% { transform: rotate(0); } 15% { transform: rotate(14deg); } 30% { transform: rotate(-8deg); } 45% { transform: rotate(14deg); } 60% { transform: rotate(-4deg); } 75% { transform: rotate(10deg); } }`;

// 맨 위 인사말 한 줄, 오른쪽에 소개 페이지 링크
export const intro = (c) => {
  const d = createDoc();
  const tx = 44;
  const line = d.spans(tx, 35, [[`${GREETING[0]} `, "sans-sb", c.muted], [GREETING[1], "sans-sb", c.ink]], { size: 20 });
  const url = "umsungjun.com";
  const ux = INTRO_W - measure(url, "sans-sb", 17);
  if (tx + line.width > ux - 60) throw new Error("인사말이 링크와 겹칩니다");
  const body = [
    `<g class="w">${image(asset("wave.png"), 4, 12, 32)}</g>`,
    line.svg,
    linkIcon(ux - 28, 19, 20, c.link),
    d.text(INTRO_W, 35, url, { font: "sans-sb", size: 17, fill: c.link, anchor: "end" }),
  ].join("\n");
  return d.finish({ width: INTRO_W, height: 56, title: GREETING.join(" "), body, css: WAVE });
};

// 섹션 제목: 서비스 로고 + 제목 + 밑줄. 폭을 내용만큼만 잡아 모바일에서 작아지지 않게 한다
const MARK = {
  projects: () => npmMark(0, 10, 24),
  contrib: (c) => ghMark(0, 10, 24, c.ink),
  blog: () => `<clipPath id="si"><circle cx="12" cy="22" r="12"/></clipPath><g clip-path="url(#si)">${image(asset("site.png"), 0, 10, 24)}</g>`,
  channels: () => ytMark(0, 13, 18),
};
const H_SIZE = 21;
const titleX = (key) => (key === "channels" ? 36 : 34);
export const headerWidth = (key) => Math.ceil(titleX(key) + measure(SECTIONS[key], "sans-b", H_SIZE, -0.3) + 4);

export const header = (c, key) => {
  const d = createDoc();
  const w = headerWidth(key);
  const body = [
    MARK[key](c),
    d.text(titleX(key), 30, SECTIONS[key], { font: "sans-b", size: H_SIZE, fill: c.ink, tracking: -0.3 }),
    `<rect x="0" y="44" width="${w - 4}" height="3" rx="1.5" fill="${c.accent}"/>`,
  ].join("\n");
  return d.finish({ width: w, height: 50, title: SECTIONS[key], body });
};

const cardFrame = (c, H) => `<rect x=".5" y=".5" width="${CARD_W - 1}" height="${H - 1}" rx="11.5" fill="none" stroke="${c.border}"/>`;

// 위쪽 이미지(배너·썸네일)를 카드 모서리에 맞춰 자른다
const cardTop = (c, H, top, topH) =>
  `<clipPath id="card"><rect width="${CARD_W}" height="${H}" rx="12"/></clipPath><g clip-path="url(#card)"><rect width="${CARD_W}" height="${H}" fill="${c.surface}"/>${top}</g><path d="M0 ${topH}H${CARD_W}" stroke="${c.border}"/>`;

export const projectCard = (c, pkg, stats) => {
  const d = createDoc();
  const H = 214;
  const lines = wrap(pkg.desc, "sans-r", 13.5, CARD_W - 40).slice(0, 3);
  const n = stats.downloads.toLocaleString("en-US");
  const nw = measure(n, "sans-b", 22, -0.5);
  const ver = `v${stats.version}`;
  const vw = measure(ver, "sans-sb", 12) + 16;
  const body = [
    `<rect x=".5" y=".5" width="${CARD_W - 1}" height="${H - 1}" rx="11.5" fill="${c.surface}" stroke="${c.border}"/>`,
    npmMark(20, 20, 24),
    d.text(54, 38, pkg.name, { font: "sans-b", size: 17, fill: c.ink, tracking: -0.2 }),
    `<rect x="${CARD_W - 20 - vw}" y="22" width="${vw}" height="22" rx="6" fill="${c.accentSoft}"/>`,
    d.text(CARD_W - 20 - vw / 2, 37, ver, { font: "sans-sb", size: 12, fill: c.accent, anchor: "middle" }),
    ...lines.map((l, k) => d.text(20, 74 + k * 20, l, { font: "sans-r", size: 13.5, fill: c.body })),
    `<path d="M20 ${H - 52.5}H${CARD_W - 20}" stroke="${c.border}"/>`,
    d.text(20, H - 20, n, { font: "sans-b", size: 22, fill: c.accent, tracking: -0.5 }),
    d.text(20 + nw + 6, H - 20, "downloads", { font: "sans-r", size: 13, fill: c.muted }),
    d.text(CARD_W - 20, H - 20, `${stats.license} License`, { font: "sans-r", size: 13, fill: c.muted, anchor: "end" }),
  ].join("\n");
  return d.finish({ width: CARD_W, height: H, title: `${pkg.name} ${pkg.desc}`, body });
};

// assets/orgs 에 로고가 있는 조직은 로고를, 없으면 이니셜을 둔다
const repoAvatar = (d, c, owner, x, y, s, id) => {
  const r = s * 0.22;
  if (existsSync(new URL(`../../assets/orgs/${owner}.png`, import.meta.url))) {
    return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${r}"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#ffffff"/>${image(asset(`orgs/${owner}.png`), x, y, s)}</g><rect x="${x + 0.5}" y="${y + 0.5}" width="${s - 1}" height="${s - 1}" rx="${r}" fill="none" stroke="${c.border}"/>`;
  }
  return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s / 2}" fill="${c.chip}"/>${d.text(x + s / 2, y + s / 2 + s * 0.17, owner[0].toUpperCase(), { font: "sans-b", size: s * 0.46, fill: c.muted, anchor: "middle" })}`;
};

// 레포 로고를 PR 많은 순으로 4개씩 두 장. 데스크톱에선 한 줄로 붙고 모바일에선 두 줄로 내려간다
export const CONTRIB_PARTS = 2;
export const contribLogos = (c, part) => {
  const d = createDoc();
  const merged = ({ prs }) => prs.filter(([emoji]) => emoji === "✨").length;
  const rows = [...CONTRIBUTIONS].sort((a, b) => merged(b) - merged(a)).slice(part * 4, part * 4 + 4);
  const step = CARD_W / 4;
  const S = 56;
  const items = rows.map((row, i) => {
    const cx = step * i + step / 2;
    const [owner, name] = row.repo.split("/");
    return [
      i ? `<path d="M${step * i} 18V128" stroke="${c.border}"/>` : "",
      repoAvatar(d, c, owner, cx - S / 2, 14, S, `l${i}`),
      d.text(cx, 96, name, { font: "sans-sb", size: fit(name, "sans-sb", 13, step - 10), fill: c.ink, anchor: "middle" }),
      d.text(cx, 113, owner, { font: "sans-r", size: 11, fill: c.muted, anchor: "middle" }),
      d.text(cx, 140, `${merged(row)} PR`, { font: "sans-b", size: 14, fill: c.accent, anchor: "middle" }),
    ].join("");
  });
  return d.finish({ width: CARD_W, height: 150, title: rows.map((r) => r.repo).join(", "), body: items.join("\n") });
};

// 최근 글: 위에 OG 이미지(1.9:1), 아래에 제목 두 줄과 날짜
export const postCard = (c, post) => {
  const d = createDoc();
  const th = Math.round(CARD_W / 1.905);
  const H = th + 112;
  const lines = wrap(post.title, "sans-sb", 16, CARD_W - 40).slice(0, 2);
  const thumb = post.image
    ? image(post.image, 0, 0, CARD_W, th)
    : `<rect width="${CARD_W}" height="${th}" fill="${c.chip}"/>${image(asset("site.png"), CARD_W / 2 - 24, th / 2 - 24, 48)}`;
  const body = [
    cardTop(c, H, thumb, th),
    cardFrame(c, H),
    ...lines.map((l, k) => d.text(20, th + 34 + k * 24, l, { font: "sans-sb", size: 16, fill: c.ink, tracking: -0.2 })),
    d.text(20, H - 20, post.date, { font: "sans-r", size: 13, fill: c.muted }),
  ].join("\n");
  return d.finish({ width: CARD_W, height: H, title: post.title, body });
};

// 채널: 위에 YouTube 배너(3.4:1 로 잘라 둔 것), 배너 아래 경계에 프로필 이미지를 걸친다
const BANNER_H = CARD_W / (820 / 240);
export const channelCard = (c, ch) => {
  const d = createDoc();
  const H = Math.round(BANNER_H + 170);
  const lines = wrap(ch.desc, "sans-r", 13.5, CARD_W - 40).slice(0, 2);
  const handles = [["yt", ch.youtube], ...(ch.instagram ? [["ig", `@${ch.instagram}`]] : [])];
  let x = 20;
  const links = handles.map(([kind, label]) => {
    const iw = kind === "yt" ? 19 : 16;
    const mark = kind === "yt" ? ytMark(x, H - 34, 13) : igMark(x, H - 35.5, 16, "ig");
    const t = d.text(x + iw + 6, H - 23.5, label, { font: "sans-r", size: 12.5, fill: c.muted });
    x += iw + 6 + measure(label, "sans-r", 12.5) + 18;
    return mark + t;
  });
  const body = [
    cardTop(c, H, image(asset(`channels/${ch.asset}-banner.jpg`), 0, 0, CARD_W, BANNER_H), BANNER_H),
    cardFrame(c, H),
    `<circle cx="50" cy="${BANNER_H}" r="33" fill="${c.surface}"/>`,
    `<clipPath id="av"><circle cx="50" cy="${BANNER_H}" r="30"/></clipPath><g clip-path="url(#av)">${image(asset(`channels/${ch.asset}-avatar.jpg`), 20, BANNER_H - 30, 60)}</g>`,
    d.text(20, BANNER_H + 60, ch.name, { font: "sans-b", size: 17, fill: c.ink, tracking: -0.2 }),
    ...lines.map((l, k) => d.text(20, BANNER_H + 86 + k * 20, l, { font: "sans-r", size: 13.5, fill: c.body })),
    `<path d="M20 ${H - 52.5}H${CARD_W - 20}" stroke="${c.border}"/>`,
    ...links,
  ].join("\n");
  return d.finish({ width: CARD_W, height: H, title: `${ch.name} ${ch.desc}`, body });
};
