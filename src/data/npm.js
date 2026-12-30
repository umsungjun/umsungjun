// 버전·라이선스·누적 다운로드. 실패하면 예외를 그대로 올려 빌드를 멈추고, 이전 README 를 그대로 둔다
export const fetchNpmStats = async (pkg) => {
  const res = await fetch(`https://registry.npmjs.org/${pkg}`);
  if (!res.ok) throw new Error(`npm registry ${pkg} ${res.status}`);
  const meta = await res.json();

  // 다운로드 API는 요청당 최대 18개월까지만 허용되어 패키지 생성일부터 기간을 나눠 합산한다.
  let downloads = 0;
  let start = new Date(meta.time.created);
  const today = new Date();
  while (start <= today) {
    const end = new Date(start);
    end.setMonth(end.getMonth() + 17);
    const rangeEnd = end > today ? today : end;
    const range = `${start.toISOString().slice(0, 10)}:${rangeEnd.toISOString().slice(0, 10)}`;
    const point = await fetch(`https://api.npmjs.org/downloads/point/${range}/${pkg}`);
    if (!point.ok) throw new Error(`npm downloads ${pkg} ${point.status}`);
    downloads += (await point.json()).downloads ?? 0;
    start = new Date(rangeEnd);
    start.setDate(start.getDate() + 1);
  }
  return { version: meta["dist-tags"].latest, license: meta.license ?? "", downloads };
};
