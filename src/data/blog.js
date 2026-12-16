import Parser from "rss-parser";

const parser = new Parser({
  headers: {
    Accept: "application/rss+xml, application/xml, text/xml; q=0.1",
  },
});

// 글마다 og:image 를 받아 카드 썸네일로 쓴다. 이미지를 못 받으면 null 로 두고 카드는 사이트 아이콘으로 채운다
const fetchOgImage = async (link) => {
  try {
    const html = await (await fetch(link)).text();
    const src = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/)?.[1];
    if (!src) return null;
    const res = await fetch(new URL(src.replace(/&amp;/g, "&"), link));
    const mime = res.headers.get("content-type")?.split(";")[0] ?? "";
    if (!res.ok || !mime.startsWith("image/")) return null;
    return `data:${mime};base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
  } catch (e) {
    console.warn(`${link} 썸네일 조회 실패:`, e.message);
    return null;
  }
};

// pubDate 는 GMT 라서 KST 로 옮겨 날짜만 남긴다
const kstDate = (iso) => new Date(new Date(iso).getTime() + 9 * 3600e3).toISOString().slice(0, 10).replace(/-/g, ".");

// 블로그를 umsungjun.com 으로 옮겨 티스토리 글은 비공개로 돌렸다
export const fetchLatestPosts = async (limit) => {
  const feed = await parser.parseURL("https://umsungjun.com/rss.xml");
  return Promise.all(
    feed.items.slice(0, limit).map(async ({ title, link, isoDate }) => ({
      title,
      link,
      date: kstDate(isoDate),
      image: await fetchOgImage(link),
    })),
  );
};
