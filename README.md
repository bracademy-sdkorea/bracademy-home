# BR ACADEMY 공식 홈페이지

- 도메인: https://bracademy.co.kr
- 구성: 정적 사이트 (index.html + images/) · Vercel 자동 배포
- 수정: index.html 안의 `window.SITE` 데이터(일정, 과정, 칼럼 등)를 고치면 됩니다.

## 검색 최적화 (2026-12)
- 배포 때 Vercel이 `node scripts/build-seo.js`를 자동 실행해 `dist/`에 페이지별 검색용 HTML, `sitemap.xml`, `robots.txt`를 만듭니다. (`dist/`는 GitHub에 올리지 않음)
- 검색에 잡히는 주소: `/`, `/education/skin|parc|exo`, `/people/kim-sujin|lee-jeonghwa|chung-jinju`
- 구글·네이버 사이트 인증 코드는 `scripts/build-seo.js` 상단 `GOOGLE_VERIFY`, `NAVER_VERIFY`에 넣으면 됩니다.
- index.html의 `<!--SEO:HEAD-->`, `<!--SEO:BODY-->` 표시는 지우지 마세요.

## 글로벌 파트너십 (2026-12)
- 링크로만 공개하는 페이지(홈·메뉴·검색·사이트맵에 안 나옴, noindex): `/global-partnership` → `global-partnership.html` (문구: `partnership/content.js`, 디자인: `partnership/partnership.css`, 한국어·영어·베트남어)
- 홈 섹션: index.html `partnershipHomeHTML()` (창업패키지 소개 바로 아래), 하단 바로가기 '글로벌 파트너십'
- 파트너 전용 비공개 페이지: `/partners/momora` → 서버 함수 `api/partner.js`가 접속 코드 확인 후 `private/partners/momora.js` 내용을 보여 줌
  - 접속 코드: Vercel 환경변수 `PARTNER_PASS_MOMORA` (없으면 페이지가 잠김). 코드를 바꾸면 기존 접속은 모두 풀림
  - `api/`, `private/`는 공개 파일(dist/)로 복사하지 않음. 검색 제외(noindex, robots.txt)
  - 새 파트너: `private/partners/<이름>.js` 추가 → `api/partner.js`의 `PARTNERS`에 한 줄 → 환경변수 `PARTNER_PASS_<이름>`
