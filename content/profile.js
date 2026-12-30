// README 에 들어가는 내용. 기존 README 문구를 그대로 옮겼다
export const GREETING = ["안녕하세요,", "꾸준함을 강점으로 삼고 있는 프론트엔드 개발자 엄성준 입니다."];

export const SECTIONS = {
  projects: "My Open Source Projects",
  contrib: "Open Source Contribution",
  blog: "Latest Blog Posts",
  channels: "Managed Channels",
};

export const PACKAGES = [
  {
    name: "react-head-safe",
    desc: "A lightweight SEO optimization library that resolves meta tag duplication issues in react-helmet-async",
  },
  {
    name: "react-device-check",
    desc: "Lightweight React hooks for accurate device and OS detection — zero dependencies, works in both React and Next.js",
  },
  {
    name: "next-hydration",
    desc: "Finds the element behind hydration errors (Minified React error #418) in production Next.js apps, with the server and browser values",
  },
];

// asset 은 assets/channels 의 배너·프로필 이미지 이름
export const CHANNELS = [
  {
    name: "SUNGJUNN",
    asset: "music",
    desc: "게임·운동·드라이브할 때 듣는 EDM 음악 채널",
    youtube: "@sungjunnmusic",
  },
  {
    name: "인간서사",
    asset: "ingan",
    desc: "한 사람의 삶을 애니메이션으로 보여주는 인물 이야기 채널",
    youtube: "@inganseosa",
  },
  {
    name: "3초 개발 면접",
    asset: "dev",
    desc: "개발 면접 단골 질문을 3초 퀴즈로 풀어 보는 쇼츠 채널",
    youtube: "@3초개발면접",
    instagram: "3sec.dev.interview",
  },
  {
    name: "3초 경제 상식",
    asset: "econ",
    desc: "생활 속 돈 계산과 경제 상식을 공식 자료로 짚는 쇼츠 채널",
    youtube: "@3초경제상식",
    instagram: "3sec.econ.basics",
  },
];

// 기여 목록. ✨ 는 병합됨, 🌱 는 아직 열려 있거나 병합되지 않고 닫힘. 카드의 PR 수는 ✨ 만 센다
export const CONTRIBUTIONS = [
  {
    repo: "toss/es-toolkit",
    label: "toss / es-toolkit",
    open: true,
    prs: [
      ["✨", 1159, "<code>ary</code> 함수 벤치마크 추가"],
      ["✨", 1197, "<code>identity</code> 함수 벤치마크 추가"],
      ["✨", 1273, "<code>take</code> 함수 테스트 및 JSDoc 추가"],
      ["✨", 1695, "<code>map</code>·<code>set</code> 모듈의 누락된 <code>forEach</code>/<code>countBy</code> export 추가"],
    ],
  },
  {
    repo: "mdn/translated-content",
    label: "mdn / translated-content",
    prs: [
      ["✨", 29197, "MDN <code>Right shift (>>)</code> 신규 번역"],
      ["✨", 29279, "MDN <code>typeof</code> 문서를 영어 원문과 동기화"],
      ["🌱", 29314, "MDN <code>for...of</code> 문서 영어 원문과 동기화"],
      ["✨", 29417, "MDN <code>Set</code> 문서를 영어 원문과 동기화"],
      ["🌱", 29429, "MDN <code>matchmedia</code> 영어 원문과 동기화"],
      ["✨", 29457, "MDN <code>Fetch API</code> 영어 원문과 동기화"],
      ["✨", 29482, "MDN <code>::first-letter</code> 신규 번역"],
      ["✨", 29737, "MDN <code>Window: requestAnimationFrame() method</code> 영어 원문과 동기화"],
      ["✨", 29831, "MDN <code>Document: DOMContentLoaded</code> 이벤트 영어 원문과 동기화"],
      ["✨", 29895, "MDN <code>Document: Response: Response() constructor</code> 신규 번역"],
      ["✨", 29925, "MDN <code>Document: Response: headers property</code> 신규 번역"],
    ],
  },
  {
    repo: "toss/frontend-fundamentals",
    label: "toss / Frontend Fundamentals",
    prs: [
      ["🌱", 207, "이미지 예시를 코드 블록으로 변경, 설명 문구 개선"],
      ["✨", 211, "이미지 경로 수정으로 렌더링 문제 해결"],
      ["✨", 380, "이미지 파일 <code>import</code> 시 타입 에러 해결 방법 추가"],
    ],
  },
  {
    repo: "ssi02014/react-query-tutorial",
    label: "react-query-tutorial",
    prs: [["✨", 41, "문체 변경 및 <code>cacheTime</code> 초기화 내용 추가"]],
  },
  {
    repo: "daangn/stackflow",
    label: "daangn / stackflow",
    prs: [["✨", 603, "<code>ActivityComponentType</code>에 <code>import type</code> 적용으로 런타임 에러 방지"]],
  },
  {
    repo: "luciancah/nextjs-ko",
    label: "Nextjs 한글 문서",
    prs: [["✨", 158, "<code>ExternalImage</code>의 <code>baseUrl</code> 수정으로 이미지 출력 문제 해결"]],
  },
  {
    repo: "hamsurang/react-ko-form",
    label: "React Hook Form 한글 문서",
    prs: [["✨", 100, "중복된 <code>&lt;Component {...pageProps} /&gt;</code> 제거로 중복 렌더링 문제 해결"]],
  },
  {
    repo: "NaverPayDev/hidash",
    label: "NaverPayDev / hidash",
    prs: [
      ["✨", 250, "README의 CI 배지 URL 수정"],
      ["✨", 252, "<code>isArray</code> 함수 테스트 및 벤치마크 추가"],
      ["✨", 253, "<code>isFunction</code> 함수 벤치마크 추가"],
      ["✨", 254, "<code>before</code> 함수 벤치마크 추가"],
      ["✨", 262, "<code>first</code> 함수 벤치마크 추가"],
      ["✨", 265, "<code>isMap</code> 함수 테스트 및 벤치마크 추가"],
      ["✨", 268, "<code>last</code> 함수 벤치마크 추가"],
      ["✨", 270, "<code>isNumber</code> 함수 벤치마크 추가"],
      ["✨", 271, "<code>reverse</code> 함수 벤치마크 추가"],
      ["✨", 272, "<code>once</code> 함수 JSDoc 및 벤치마크 추가"],
      ["✨", 277, "<code>isError</code> 함수 JSDoc 및 벤치마크 추가"],
      ["✨", 283, "<code>isUndefined</code> 함수 테스트 및 벤치마크 추가"],
    ],
  },
];
