/*
 * BR ACADEMY 검색 최적화 빌드 (Vercel 배포 때마다 자동 실행)
 *
 * index.html 안의 window.SITE 데이터를 읽어서 dist/ 폴더에 다음을 만듭니다.
 *  - 페이지별 index 사본 (제목·설명·대표 이미지·구조화 데이터·검색용 본문 포함)
 *      /                       홈
 *      /education/<트랙키>       교육 트랙 (홈에 노출되는 트랙만)
 *      /people/<강사 slug>       강사 상세
 *      /startup, /startup/global 창업패키지 (국내 · 해외)
 *  - sitemap.xml, robots.txt
 * 화면은 기존과 똑같이 자바스크립트가 그립니다. 여기서 넣는 본문은 검색로봇(네이버·구글)이 읽는 용도입니다.
 *
 * 외부 패키지 없이 Node 기본 모듈만 사용합니다.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// ── 설정 ─────────────────────────────────────────────
const ORIGIN = 'https://www.bracademy.co.kr';
// 검색 등록 후 받은 인증 코드를 넣으면 모든 페이지 <head>에 자동으로 들어갑니다.
const GOOGLE_VERIFY = 'hGNZe1Eg_GdIteYJ07pCfzky2xsxgA0Snwmwi-hS2x4'; // Google Search Console › HTML 태그 › content 값
const NAVER_VERIFY = 'cb5a8cfe7a6786784ec9fd582ea918f841308e89';  // 네이버 서치어드바이저 › HTML 태그 › content 값
const SITE_NAME = 'BR ACADEMY 비알아카데미';
// ────────────────────────────────────────────────────

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'dist');
// api/ (서버 함수)와 private/ (파트너 전용 가격·계약 정보)는 공개 파일로 내보내지 않음
const SKIP = new Set(['dist', 'scripts', 'node_modules', '.git', '.vercel', '.github', 'api', 'private']);

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const abs = u => !u ? '' : /^https?:/.test(u) ? u : ORIGIN + '/' + String(u).replace(/^\/+/, '').replace(/\?.*$/, '');
const clip = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trim() + '…' : s; };
const bareName = n => String(n || '').replace(/\s*(대표원장|원장)$/, '');
const priceNum = p => { const m = String(p || '').replace(/,/g, '').match(/^(\d+)원/); return m ? Number(m[1]) : null; };
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// 1) 원본 읽기
const tpl = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const m of ['<!--SEO:HEAD-->', '<!--/SEO:HEAD-->', '<!--SEO:BODY-->']) {
  if (!tpl.includes(m)) throw new Error('index.html에 ' + m + ' 표시가 없습니다.');
}
const sStart = tpl.indexOf('window.SITE = ');
const sEnd = tpl.indexOf('</script>', sStart);
const sandbox = { window: {} };
vm.runInNewContext(tpl.slice(sStart, sEnd), sandbox);
const S = sandbox.window.SITE;
if (!S || !Array.isArray(S.tracks)) throw new Error('window.SITE 데이터를 읽지 못했습니다.');

const tracks = S.tracks.filter(t => t.showOnHomepage !== false);
const people = [S.director, ...(S.faculty || [])].filter(p => p && p.slug);
const logo = abs(S.logoVertical || S.logoHorizontal);
const today = new Date().toISOString().slice(0, 10);

const ORG = {
  '@type': 'EducationalOrganization',
  '@id': ORIGIN + '/#org',
  name: 'BR ACADEMY',
  alternateName: ['비알아카데미', 'BR 아카데미', '비알 아카데미'],
  url: ORIGIN + '/',
  logo,
  description: '현직 에스테틱 원장들이 직접 가르치는 피부관리·산전산후 바디·엑소좀 전문가 교육 아카데미',
  sameAs: [S.contact && S.contact.kakaoUrl, ...((S.contact && S.contact.instagram) || []).filter(i => /academy/i.test(i.handle)).map(i => `https://www.instagram.com/${i.handle}/`)].filter(Boolean),
};

// 2) 공통 <head>
function head({ title, desc, url, image, type = 'website', jsonld = [] }) {
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="canonical" href="${esc(url)}">`,
    `<meta name="robots" content="index,follow,max-image-preview:large">`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}">`,
    `<meta property="og:locale" content="ko_KR">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${esc(image)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    GOOGLE_VERIFY && `<meta name="google-site-verification" content="${esc(GOOGLE_VERIFY)}">`,
    NAVER_VERIFY && `<meta name="naver-site-verification" content="${esc(NAVER_VERIFY)}">`,
    `<link rel="apple-touch-icon" href="/images/logo-vertical.png">`,
    ...jsonld.map(ld),
  ].filter(Boolean).join('\n') + '\n';
}

// 3) 검색로봇용 본문 (JS가 실행되면 실제 화면으로 바로 교체됨)
const box = inner => `<div class="wrap" style="padding:60px 20px;line-height:1.9">${inner}</div>`;
const nav = `<nav aria-label="사이트 메뉴"><a href="/">홈</a> · ${tracks.map(t => `<a href="/education/${esc(t.key)}">${esc(t.name)} ${esc(t.displayKr || '')}</a>`).join(' · ')} · ${people.map(p => `<a href="/people/${esc(p.slug)}">${esc(p.name)}</a>`).join(' · ')} · <a href="/startup">창업패키지</a> · <a href="/apply">교육 신청</a>${S.contact && S.contact.kakaoChat ? ` · <a href="${esc(S.contact.kakaoChat)}">카카오톡 상담(비알아카데미)</a>` : ''}</nav>`;

function courseList(t) {
  return `<ol>${(t.courses || []).map(c => `<li><h3>${esc(t.name)} ${esc(c.lv || '')} · ${esc(c.kr || '')}${c.en ? ` (${esc(c.en)})` : ''}</h3>${c.goal ? `<p>${esc(c.goal)}</p>` : ''}${c.target ? `<p>추천 대상: ${esc(c.target)}</p>` : ''}${(c.mods || []).length ? `<p>커리큘럼: ${c.mods.map(esc).join(', ')}</p>` : ''}${priceNum(c.price) ? `<p>수강료: ${esc(c.price)}${c.priceNote ? ` (${esc(c.priceNote)})` : ''}</p>` : (/free/i.test(c.price || '') ? '<p>수강료: 무료</p>' : '')}</li>`).join('')}</ol>`;
}
function scheduleList(filter) {
  const list = (S.schedule || []).filter(x => x.published !== false && x.date >= today && (!filter || filter(x)));
  if (!list.length) return '';
  return `<h2>모집 중인 교육 일정</h2><ul>${list.map(x => `<li>${esc(x.date)} ${esc(x.time || '')} · ${esc(x.courseTitle || x.course)} · ${esc(x.instructor || '')} · ${esc(x.place || '')} · ${esc(x.status || '')}</li>`).join('')}</ul>`;
}
function storeBlock(st) {
  if (!st || !st.address) return '';
  return `<h2>매장: ${esc(st.kr || st.name)}</h2><p>${esc(st.desc || '')}</p><address>${esc(st.address)}${st.phone ? ` · 전화 ${esc(st.phone)}` : ''}${st.directions ? ` · ${esc(st.directions)}` : ''}</address>`;
}
function journalList(filter, n = 12) {
  const list = (S.journal || []).filter(j => !filter || filter(j)).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, n);
  if (!list.length) return '';
  return `<h2>매거진 · 칼럼</h2><ul>${list.map(j => `<li>${esc(j.date || '')} ${j.mag ? `[${esc(j.mag)}] ` : ''}${esc(j.title)}${j.lead ? ` — ${esc(j.lead)}` : ''}</li>`).join('')}</ul>`;
}

// 4) 스토어 → LocalBusiness 구조화 데이터
function storeLD(st) {
  if (!st || !st.address) return null;
  return {
    '@type': ['HealthAndBeautyBusiness', 'DaySpa'],
    name: st.kr ? `${st.kr} (${st.name})` : st.name,
    description: st.desc || undefined,
    telephone: st.phone || undefined,
    address: { '@type': 'PostalAddress', streetAddress: st.address, addressCountry: 'KR' },
    hasMap: st.mapUrl || undefined,
    url: st.bookingUrl || st.instagram || undefined,
  };
}

// 5) 페이지 정의
const pages = [];

pages.push({
  file: 'index.html', url: ORIGIN + '/',
  title: 'BR ACADEMY 비알아카데미 | 피부관리·산전산후·엑소좀 에스테틱 전문가 교육',
  desc: clip(`현직 피부관리실 원장이 직접 가르치는 에스테틱 전문가 교육. ${tracks.map(t => `${t.name}(${t.tagline})`).join(', ')} 과정의 커리큘럼·수강료·모집 일정을 확인하세요.`, 155),
  image: abs(S.hero && (S.hero.img || S.hero.image) || 'images/hero.jpg'),
  jsonld: [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'BR ACADEMY', alternateName: '비알아카데미', url: ORIGIN + '/', inLanguage: 'ko-KR' },
    { '@context': 'https://schema.org', ...ORG, founder: { '@type': 'Person', name: bareName(S.director && S.director.name) }, employee: people.map(p => ({ '@type': 'Person', name: bareName(p.name), url: `${ORIGIN}/people/${p.slug}` })) },
  ],
  body: box(`<h1>BR ACADEMY 비알아카데미 — 현직 원장이 가르치는 에스테틱 전문가 교육</h1>${S.about ? `<p><strong>${esc(S.about.title)}</strong> ${esc(S.about.text)}</p>${S.about.statsIntro ? `<p>${esc(S.about.statsIntro)}</p>` : ''}` : ''}${nav}${scheduleList()}<h2>교육과정</h2>${tracks.map(t => `<section><h2><a href="/education/${esc(t.key)}">${esc(t.name)} · ${esc(t.displayKr || t.label)} 교육과정</a></h2><p>${esc(t.tagline)} — ${esc(t.partner || '')}</p>${courseList(t)}</section>`).join('')}<h2>강사진</h2><ul>${people.map(p => `<li><a href="/people/${esc(p.slug)}">${esc(p.name)}</a> — ${esc(p.role || (p.titles || []).join(', '))}${p.topAward ? ` · ${esc(p.topAward)}` : ''}</li>`).join('')}</ul>${journalList()}`),
});

for (const t of tracks) {
  const url = `${ORIGIN}/education/${t.key}`;
  const names = (t.courses || []).map(c => c.kr).filter(Boolean);
  pages.push({
    file: `education/${t.key}.html`, url,
    title: `${t.name} ${t.displayKr || ''} 교육과정 | BR ACADEMY 비알아카데미`.replace(/\s+/g, ' '),
    desc: clip(`${t.tagline}. ${t.name} 과정(${names.join(' · ')})의 커리큘럼, 수강료, 추천 대상, 모집 일정을 확인하고 상담을 신청하세요.`, 155),
    image: abs(t.img || 'images/hero.jpg'),
    jsonld: [
      {
        '@context': 'https://schema.org', '@type': 'ItemList', name: `${t.name} 교육과정`,
        itemListElement: (t.courses || []).map((c, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: {
            '@type': 'Course', name: `${t.name} ${c.kr}`, description: c.goal || t.tagline, url: `${url}#${c.id}`,
            inLanguage: 'ko', provider: { '@type': 'EducationalOrganization', name: 'BR ACADEMY', url: ORIGIN + '/' },
            ...(priceNum(c.price) ? { offers: { '@type': 'Offer', category: 'Paid', price: priceNum(c.price), priceCurrency: 'KRW' } } : /free/i.test(c.price || '') ? { offers: { '@type': 'Offer', category: 'Free', price: 0, priceCurrency: 'KRW' } } : {}),
          },
        })),
      },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'BR ACADEMY', item: ORIGIN + '/' }, { '@type': 'ListItem', position: 2, name: `${t.name} 교육과정`, item: url }] },
    ],
    body: box(`<h1>${esc(t.name)} ${esc(t.displayKr || '')} 교육과정</h1><p>${esc(t.tagline)}</p><p>${esc(t.partner || '')}</p>${courseList(t)}${scheduleList(x => x.track === t.key)}${nav}`),
  });
}

for (const p of people) {
  const url = `${ORIGIN}/people/${p.slug}`;
  const role = p.role || (p.titles || []).join(', ');
  const creds = (p.highlights || p.creds || []);
  const st = storeLD(p.store);
  pages.push({
    file: `people/${p.slug}.html`, url, type: 'profile',
    title: `${p.name} | ${role.split(',')[0]} · BR ACADEMY 비알아카데미`,
    desc: clip(`${p.name}(${p.en || ''}) — ${role}. ${p.topAward ? p.topAward + '. ' : ''}${creds.slice(0, 4).join(', ')}. BR ACADEMY 강사 프로필, 매거진 칼럼, 교육 일정.`, 155),
    image: abs(p.img),
    jsonld: [
      {
        '@context': 'https://schema.org', '@type': 'ProfilePage', url,
        mainEntity: {
          '@type': 'Person', name: bareName(p.name), alternateName: p.en || undefined, jobTitle: role, image: abs(p.img), url,
          description: creds.slice(0, 6).join(', '), award: p.topAward || undefined,
          sameAs: p.personalInstagram ? [`https://www.instagram.com/${p.personalInstagram}/`] : undefined,
          affiliation: { '@type': 'EducationalOrganization', name: 'BR ACADEMY', url: ORIGIN + '/' },
          ...(st ? { worksFor: st } : {}),
        },
      },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'BR ACADEMY', item: ORIGIN + '/' }, { '@type': 'ListItem', position: 2, name: '강사 소개', item: ORIGIN + '/#/people' }, { '@type': 'ListItem', position: 3, name: p.name, item: url }] },
    ],
    body: box(`<h1>${esc(p.name)} ${p.en ? `(${esc(p.en)})` : ''}</h1><p>${esc(role)}</p>${p.topAward ? `<p>${esc(p.topAward)}</p>` : ''}<h2>주요 경력</h2><ul>${(p.creds || creds).map(c => `<li>${esc(c)}</li>`).join('')}</ul>${storeBlock(p.store)}${scheduleList(x => x.instructor === p.name)}${journalList(j => p === S.director ? !j.author || j.author === p.name : j.author === p.name, 20)}${nav}`),
  });
}

// 창업패키지 (국내 · 해외)
for (const r of ((S.startup && S.startup.regions) || [])) {
  const slug = r.key === 'kr' ? 'startup' : `startup/${r.key}`;
  const url = `${ORIGIN}/${slug}`;
  const where = r.key === 'kr' ? '국내' : '해외';
  pages.push({
    file: `${slug}.html`, url,
    title: `${where} 에스테틱·스파 창업패키지 | BR ACADEMY 비알아카데미`,
    desc: clip(`${r.title.join(' ')}. ${r.lead} ${r.packages.map(p => `${p.k} ${p.name}`).join(' · ')}.`, 155),
    image: abs('images/hero.jpg'),
    jsonld: [
      {
        '@context': 'https://schema.org', '@type': 'Service', name: `BR ACADEMY ${where} 창업패키지`, serviceType: '에스테틱·스파 창업 교육 및 컨설팅',
        provider: { '@type': 'EducationalOrganization', name: 'BR ACADEMY', url: ORIGIN + '/' }, areaServed: r.key === 'kr' ? 'KR' : 'Worldwide', url,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: `${where} 창업패키지`, itemListElement: r.packages.map(p => ({ '@type': 'Offer', name: `${p.k} ${p.name}`, description: p.items.join(', '), ...(/^USD ([\d,]+)/.test(p.price) ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: Number(p.price.match(/^USD ([\d,]+)/)[1].replace(/,/g, '')), priceCurrency: 'USD' } } : {}) })) },
      },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'BR ACADEMY', item: ORIGIN + '/' }, { '@type': 'ListItem', position: 2, name: `${where} 창업패키지`, item: url }] },
    ],
    body: box(`<h1>${esc(r.title.join(' '))}</h1><p>${esc(r.lead)}</p>${r.packages.map(p => `<section><h2>${esc(p.k)} ${esc(p.name)} — ${esc(p.who)}</h2><ul>${p.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul><p>${esc(p.price)} · ${esc(p.sub)}</p></section>`).join('')}<p>${esc(r.note)}</p><h2>수행 사례: ${esc(r.case.title.join(' '))}</h2>${r.case.paras.map(t => `<p>${esc(t)}</p>`).join('')}${nav}`),
  });
}

// 6) 출력
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const name of fs.readdirSync(ROOT)) {
  if (SKIP.has(name) || name.startsWith('.')) continue;
  fs.cpSync(path.join(ROOT, name), path.join(OUT, name), { recursive: true });
}

const hA = tpl.indexOf('<!--SEO:HEAD-->');
const hB = tpl.indexOf('<!--/SEO:HEAD-->') + '<!--/SEO:HEAD-->'.length;
for (const pg of pages) {
  let html = tpl.slice(0, hA) + head(pg) + tpl.slice(hB);
  if (pg.file !== 'index.html') html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">');
  html = html.replace('<!--SEO:BODY-->', pg.body);
  const dest = path.join(OUT, pg.file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
}

fs.writeFileSync(path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  [...pages.map(p => p.url), ORIGIN + '/apply'] /* /global-partnership 은 링크로만 공개 (사이트맵 제외) */.map((u, i) => `  <url><loc>${esc(u)}</loc><lastmod>${today}</lastmod><priority>${i === 0 ? '1.0' : '0.8'}</priority></url>`).join('\n') +
  `\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /partners/\nDisallow: /global-partnership\nDisallow: /api/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

console.log(`SEO build: ${pages.length} pages → dist/ (${pages.map(p => '/' + p.file.replace(/(index)?\.html$/, '')).join(', ')})`);
