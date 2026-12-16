# umsungjun 프로필 README

GitHub 프로필에 뜨는 README 를 만드는 저장소입니다. `README.md` 와 `dist/` 는 `npm start` 가 만드는 결과물이라 직접 고치지 않습니다.

## 구조

```
index.js            진입점. 데이터 수집 → SVG 34장(다크·라이트) → README.md
content/profile.js  인사말·패키지·채널·기여 PR 목록. 문구는 여기서 고친다
src/data/           npm 통계, 블로그 RSS 와 글별 OG 이미지
src/svg/core.js     글자 폭 측정(fontkit), 폰트 서브셋 주입(subset-font), data URI
src/svg/sections.js 인사말·섹션 제목·패키지·기여·블로그·채널 카드
src/svg/marks.js    YouTube·Instagram·npm·GitHub 로고, 링크 아이콘
src/svg/theme.js    블랙 모노 색(다크·라이트)
src/readme.js       SVG 를 <picture> 로 엮은 README
assets/             채널 배너·프로필, 조직 로고, 손 이모지, 사이트 아이콘
fonts/              Pretendard woff2 와 OFL
dist/{dark,light}/  생성된 SVG
```

## GitHub 렌더링 제약

- README 의 SVG 는 `<img>` 로만 보여서 SVG 안에서 외부 폰트·이미지를 못 불러온다. 폰트 서브셋과 이미지는 모두 data URI 로 넣는다
- `<picture><source media="(prefers-color-scheme: light)">` 로 GitHub 테마에 맞춰 다크·라이트 SVG 가 바뀐다
- README 본문 폭은 약 766px. 카드는 410 으로 그려 378 로 두 장씩 놓고, 섹션 제목은 내용 폭만큼만 잡아 모바일에서 작아지지 않게 한다
- 이미지 URL 의 `?v=` 는 SVG 내용 해시라서 바뀐 이미지만 GitHub 캐시를 새로 받는다

## 갱신

- `.github/workflows/script.yml` 이 매일 0시(UTC)와 main push 때 `npm start` 를 돌리고, 결과가 바뀌면 커밋한다
- npm·RSS 조회가 실패하면 빌드를 멈춰 이전 README 를 그대로 둔다. OG 이미지만 실패하면 그 카드에 사이트 아이콘을 넣는다
- 조직 로고는 `assets/orgs/{owner}.png` 가 있으면 쓰고, 없으면 이니셜로 그린다
- 외부 폰트·아이콘 출처는 `CREDITS.md`
