# BR ACADEMY 공식 홈페이지

- 도메인: https://bracademy.co.kr
- 구성: 정적 사이트 (index.html + images/) · Vercel 자동 배포
- 수정: index.html 안의 `window.SITE` 데이터(일정, 과정, 칼럼 등)를 고치면 됩니다.

## 검색 최적화 (2026-12)
- 배포 때 Vercel이 `node scripts/build-seo.js`를 자동 실행해 `dist/`에 페이지별 검색용 HTML, `sitemap.xml`, `robots.txt`를 만듭니다. (`dist/`는 GitHub에 올리지 않음)
- 검색에 잡히는 주소: `/`, `/education/skin|parc|exo`, `/people/kim-sujin|lee-jeonghwa|chung-jinju`
- 구글·네이버 사이트 인증 코드는 `scripts/build-seo.js` 상단 `GOOGLE_VERIFY`, `NAVER_VERIFY`에 넣으면 됩니다.
- index.html의 `<!--SEO:HEAD-->`, `<!--SEO:BODY-->` 표시는 지우지 마세요.
