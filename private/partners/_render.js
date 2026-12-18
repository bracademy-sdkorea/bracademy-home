/* 파트너 전용 페이지 화면 만들기 (서버에서만 실행) */
const GP = require('../../partnership/content.js');
const esc = GP.esc;

const LOGIN = {
  en: { eyebrow: 'PARTNER ACCESS', title: 'Partner Access', p: 'This page is prepared privately for BR ACADEMY partners. Please enter the access code you received.', field: 'Access code', btn: 'Enter', wrong: 'The access code is incorrect.', notSet: 'Access for this page has not been set up yet. Please contact BR ACADEMY.', home: 'BR ACADEMY Home' },
  vi: { eyebrow: 'PARTNER ACCESS', title: 'Truy cập dành cho đối tác', p: 'Trang này được chuẩn bị riêng cho đối tác của BR ACADEMY. Vui lòng nhập mã truy cập bạn đã nhận.', field: 'Mã truy cập', btn: 'Vào trang', wrong: 'Mã truy cập không đúng.', notSet: 'Trang này chưa được thiết lập quyền truy cập. Vui lòng liên hệ BR ACADEMY.', home: 'Trang chủ BR ACADEMY' },
  ko: { eyebrow: 'PARTNER ACCESS', title: '파트너 전용 페이지', p: 'BR ACADEMY 파트너사를 위해 따로 준비한 페이지입니다. 전달받은 접속 코드를 입력해 주세요.', field: '접속 코드', btn: '들어가기', wrong: '접속 코드가 맞지 않습니다.', notSet: '아직 접속 설정이 되지 않은 페이지입니다. BR ACADEMY로 문의해 주세요.', home: 'BR ACADEMY 홈' }
};
const LANG_LABEL = { en: 'EN', vi: 'VI', ko: 'KO' };

const PAGE_CSS = `
.pp-top{font:500 10.5px/1.5 var(--en);letter-spacing:.2em;color:var(--muted);display:flex;gap:10px;align-items:center}
.pp-top:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--accent)}
.pp-cover{padding:70px 0 80px;border-bottom:1px solid var(--line)}
.pp-cover h1{font:300 clamp(34px,5vw,64px)/1.12 var(--disp);letter-spacing:.05em;margin:26px 0 12px;color:var(--deep)}
.pp-cover .local{font:400 clamp(18px,1.8vw,22px)/1.6 var(--serif);color:var(--sub)}
.pp-prep{display:flex;flex-wrap:wrap;gap:8px 28px;margin:30px 0 0;padding-top:22px;border-top:1px solid var(--line);font-size:14px}
.pp-prep b{font:400 clamp(18px,1.8vw,22px)/1.4 var(--disp);font-style:italic;color:var(--accent);font-weight:400}
.pp-prep span{color:var(--muted);align-self:flex-end}
.pp-intro{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:56px;margin-top:44px}
.pp-intro p{font-size:16px;line-height:2;color:var(--sub)}
.pp-status{font-size:13px;line-height:1.85;color:var(--muted);border-left:2px solid var(--gold);padding:4px 0 4px 18px;align-self:start}
.pp-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;border:1px solid var(--line);background:var(--paper)}
.pp-plan{padding:34px 30px 32px;display:flex;flex-direction:column}
.pp-plan+.pp-plan{border-left:1px solid var(--line)}
.pp-plan.rec{background:#faf6f0;box-shadow:inset 0 2px 0 var(--accent)}
.pp-plan .pn{font:500 11px var(--en);letter-spacing:.2em;color:var(--accent)}
.pp-plan .pt{font:400 20px/1.45 var(--serif);margin:10px 0 22px;min-height:58px}
.pp-plan .amt{font:300 clamp(30px,3.2vw,42px)/1 var(--disp);color:var(--deep);letter-spacing:.01em}
.pp-plan .amt small{font:400 14px var(--sans);color:var(--muted);margin-left:6px;letter-spacing:0}
.pp-plan .mo{font-size:13px;color:var(--muted);margin-top:10px;min-height:22px}
.pp-plan ul{margin-top:22px;border-top:1px solid var(--line)}
.pp-plan li{font-size:14px;line-height:1.7;padding:11px 0;border-bottom:1px solid var(--line)}
.pp-plan li:before{content:"—";color:var(--gold);margin-right:10px}
.pp-rec{font:500 10px var(--en);letter-spacing:.18em;color:var(--accent);margin-left:10px;border-bottom:1px solid var(--accent);padding-bottom:2px}
.pp-h3{font:400 clamp(20px,2vw,25px)/1.5 var(--serif);margin:64px 0 22px}
.pp-addboxes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.pp-addbox{background:var(--paper);border:1px solid var(--line);padding:34px 32px 30px;display:flex;flex-direction:column}
.pp-addbox h3{font:500 12px/1.5 var(--en);letter-spacing:.2em;color:var(--accent);margin:0 0 18px;padding-bottom:16px;border-bottom:1px solid var(--ink)}
.pp-addbox li{display:flex;justify-content:space-between;gap:14px;padding:14px 0;border-bottom:1px solid var(--line);font:400 clamp(16px,1.5vw,18px)/1.5 var(--serif)}
.pp-addbox li:before{content:"—";color:var(--gold);margin-right:12px}
.pp-addbox li span{flex:1}
.pp-addbox li b{font:400 15px/1.5 var(--disp);color:var(--deep);white-space:nowrap}
.pp-addbox-p{margin-top:auto;padding-top:20px;font-size:13px;color:var(--muted)}
@media(max-width:760px){.pp-addboxes{grid-template-columns:1fr}.pp-addbox{padding:26px 22px}}
.pp-add{border-top:1px solid var(--ink)}
.pp-add li{display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:18px 4px;border-bottom:1px solid var(--line)}
.pp-add li span{font-size:15px}
.pp-add li.pp-add-g{display:block;padding:26px 4px 10px;font:500 11px/1.5 var(--en);letter-spacing:.2em;text-transform:uppercase;color:var(--accent);border-bottom:1px solid var(--line)}
.pp-add li.pp-add-g:first-child{padding-top:16px}
.pp-add li em{font-style:normal;font-size:12.5px;color:var(--muted);white-space:nowrap}
.pp-add li b{font:400 clamp(16px,1.6vw,19px)/1.4 var(--disp);color:var(--deep);text-align:right;white-space:nowrap}
.pp-cond li,.pp-terms li{font-size:14px;line-height:1.85;color:var(--sub);padding:10px 0 10px 22px;position:relative}
.pp-cond li:before,.pp-terms li:before{content:"";position:absolute;left:2px;top:21px;width:8px;height:1px;background:var(--gold)}
.pp-terms{counter-reset:t;border-top:1px solid var(--line)}
.pp-terms li{border-bottom:1px solid var(--line);padding:16px 0 16px 40px;font-size:14.5px}
.pp-terms li:before{counter-increment:t;content:"0" counter(t);background:none;width:auto;height:auto;top:16px;font:400 12px/1.85 var(--en);color:var(--gold)}
.pp-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px}
.pp-next .gp-actions{margin-top:28px}
.pp-private{font-size:12px;color:var(--muted);margin-top:22px}
.pp-out{font:500 11px/1 var(--en);letter-spacing:.12em;color:var(--muted);padding:11px 4px;white-space:nowrap}
.pp-out:hover{color:var(--accent)}
.pp-reports{border-top:1px solid var(--ink)}
.pp-reports a{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 4px;border-bottom:1px solid var(--line);transition:padding .2s,color .2s}
.pp-reports a:hover{padding-left:12px;color:var(--accent)}
.pp-reports b{display:block;font:400 clamp(18px,1.8vw,22px)/1.4 var(--serif)}
.pp-reports small{display:block;font-size:13px;color:var(--muted);margin-top:4px}
.pp-reports em{font-style:normal;font-size:14px;font-weight:500;white-space:nowrap}
/* login */
.pp-login{min-height:calc(100vh - var(--header-h) - 120px);display:flex;align-items:center;padding:60px 0}
.pp-login-box{max-width:460px;width:100%;margin:0 auto;background:var(--paper);border:1px solid var(--line);padding:46px 42px}
.pp-login-box h1{font:400 28px/1.4 var(--serif);margin:14px 0 12px}
.pp-login-box p{font-size:14px;color:var(--sub);line-height:1.85}
.pp-login-box label{display:block;font-size:12px;color:var(--muted);margin:26px 0 8px}
.pp-login-box input{width:100%;height:52px;border:1px solid var(--line);background:#fff;padding:0 14px;font:400 17px var(--sans);letter-spacing:.06em;border-radius:0;-webkit-appearance:none}
.pp-login-box input:focus{outline:2px solid var(--accent);outline-offset:1px}
.pp-login-box button{width:100%;margin-top:14px;justify-content:center}
.pp-err{color:#b2483a;font-size:13px;margin-top:12px}
@media(max-width:900px){.pp-plans{grid-template-columns:1fr}.pp-plan+.pp-plan{border-left:0;border-top:1px solid var(--line)}.pp-plan .pt{min-height:0}.pp-intro,.pp-two{grid-template-columns:1fr;gap:28px}}
@media(max-width:640px){.pp-cover{padding:44px 0 56px}.pp-add li{flex-direction:column;gap:4px}.pp-add li b{text-align:left;white-space:normal}.pp-login-box{padding:34px 24px}}
`;

function shell({ lang, title, body, langs, base, extraNav = '' }) {
  const L = GP.T[lang];
  const sw = langs.map(l => `<a href="${base}?lang=${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${LANG_LABEL[l]}</a>`).join('');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="referrer" content="no-referrer">
<title>${esc(title)}</title>
<link rel="icon" href="/images/logo-vertical.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&family=Noto+Serif+KR:wght@300;400;500&family=Noto+Sans+KR:wght@300;400;500&family=Noto+Serif:ital,wght@0,300;0,400;0,500;1,400&family=Noto+Sans:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/partnership/partnership.css?v=20261216m">
<style>${PAGE_CSS}${DAY_CSS}${BIG_CSS}</style>
</head>
<body>
<header class="gp-header"><div class="wrap">
  <a class="gp-brand" href="/global-partnership?lang=${lang}"><img src="/images/logo-horizontal.png" alt="BR ACADEMY"></a>
  <nav class="gp-nav" aria-label="menu"><a href="/global-partnership?lang=${lang}">GLOBAL PARTNERSHIP</a></nav>
  <div class="gp-lang" role="group" aria-label="Language"${extraNav ? '' : ' style="margin-left:auto"'}>${sw}</div>
  ${extraNav}
</div></header>
${body}
<footer class="gp-footer"><div class="wrap"><span>BR ACADEMY · PROFESSIONAL AESTHETIC EDUCATION · © ${new Date().getFullYear()}</span><nav><a href="/global-partnership?lang=${lang}">Global Partnership</a></nav></div></footer>
</body>
</html>`;
}

function loginPage({ lang, langs, base, error, notSet }) {
  const T = LOGIN[lang] || LOGIN.en;
  const body = `<main class="pp-login"><div class="wrap"><form class="pp-login-box" method="post" action="${base}?lang=${lang}" autocomplete="off">
<div class="eyebrow">${esc(T.eyebrow)}</div><h1>${esc(T.title)}</h1><p>${esc(notSet ? T.notSet : T.p)}</p>
${notSet ? '' : `<label for="code">${esc(T.field)}</label><input id="code" name="code" type="password" required autofocus autocapitalize="off" autocorrect="off" spellcheck="false">
${error ? `<p class="pp-err" role="alert">${esc(T.wrong)}</p>` : ''}
<button class="gp-btn solid" type="submit">${esc(T.btn)}</button>`}
</form></div></main>`;
  return shell({ lang, title: 'Partner Access · BR ACADEMY', body, langs, base });
}

// 상단 '교육 리포트 DAY 1 · DAY 2' 버튼 (제안 페이지 머리글과 리포트 위쪽 줄에서 함께 사용)
function dayButtons(D, lang, base, current) {
  if (!D.reports || !D.reports.length) return '';
  const R = (D.reportText || {})[lang] || D.reportText.en;
  const hash = lang === 'ko' ? '#ko' : '#vi';
  const btns = D.reports.map((r, i) => {
    const label = `DAY ${i + 1}`;
    if (!r.html) return `<span class="pp-day off" title="${esc(R.soon)}">${label}<small>${esc(R.soon)}</small></span>`;
    return `<a class="pp-day${current === r.id ? ' on' : ''}" href="${base}/${r.id}?lang=${lang}${hash}"${current === r.id ? ' aria-current="page"' : ''}>${label}<small>${esc(r.date[lang] || r.date.en)}</small></a>`;
  }).join('');
  return `<nav class="pp-days" aria-label="${esc(R.nav)}"><span class="pp-days-lb">${esc(R.nav)}</span>${btns}</nav>`;
}
const DAY_CSS = `.pp-days{display:flex;align-items:center;gap:6px;margin-left:auto}
.pp-days-lb{font:500 10.5px/1.2 var(--en,'Jost',sans-serif);letter-spacing:.16em;color:var(--muted,#71645b);margin-right:6px;white-space:nowrap}
.pp-day{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:74px;min-height:46px;padding:6px 12px;border:1px solid var(--ink,#29211e);font:500 13px/1.1 var(--en,'Jost',sans-serif);letter-spacing:.12em;color:var(--ink,#29211e);text-decoration:none;background:transparent;transition:background .2s,color .2s}
.pp-day small{font:400 10px/1.2 var(--sans,sans-serif);letter-spacing:0;opacity:.7;margin-top:3px}
.pp-day:hover,.pp-day.on{background:var(--ink,#29211e);color:#fff}
.pp-day.off{border-style:dashed;color:var(--muted,#71645b);border-color:var(--line,#dbd3c9);cursor:default}
@media(max-width:900px){.gp-header .wrap{flex-wrap:wrap;height:auto;padding-top:12px;padding-bottom:12px;row-gap:10px}.pp-days{order:10;width:100%;margin-left:0}.pp-days-lb{margin-right:auto}}`;

// 첫 화면의 큰 DAY 버튼 (제목 크기)
function bigDays(D, lang, base) {
  if (!D.reports || !D.reports.length) return '';
  const R = (D.reportText || {})[lang] || D.reportText.en;
  const hash = lang === 'ko' ? '#ko' : '#vi';
  const tiles = D.reports.map((r, i) => {
    const inner = `<b lang="en">DAY ${i + 1}</b><span>${esc(r.title[lang] || r.title.en).replace(/^[^·]*·\s*/, '')}<small>${esc(r.date[lang] || r.date.en)}</small></span><em>${r.html ? '→' : esc(R.soon)}</em>`;
    return r.html ? `<a class="pp-big" href="${base}/${r.id}?lang=${lang}${hash}">${inner}</a>` : `<span class="pp-big off">${inner}</span>`;
  }).join('');
  return `<div class="pp-bigdays" id="reports"><div class="pp-bigdays-lb">${esc(R.nav)}</div><div class="pp-bigdays-row">${tiles}</div></div>`;
}
const BIG_CSS = `.pp-bigdays{margin:34px 0 6px}
.pp-bigdays-lb{font:500 11px/1.5 var(--en);letter-spacing:.22em;color:var(--accent);margin-bottom:14px}
.pp-bigdays-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.pp-big{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:22px;padding:24px 28px;border:1px solid var(--ink);background:var(--paper);color:var(--ink);text-decoration:none;transition:background .2s,color .2s}
.pp-big b{font:300 clamp(34px,4.4vw,56px)/1 var(--disp);letter-spacing:.04em;color:var(--deep)}
.pp-big span{font-size:15px;line-height:1.5}
.pp-big small{display:block;font-size:12.5px;color:var(--muted);margin-top:4px}
.pp-big em{font-style:normal;font-size:24px}
a.pp-big:hover{background:var(--ink);color:#fff}a.pp-big:hover b,a.pp-big:hover small{color:#fff}
.pp-big.off{border-style:dashed;border-color:var(--gold);background:transparent;color:var(--muted)}
.pp-big.off b{color:#b7aba0}.pp-big.off em{font-size:12px;letter-spacing:.04em}
@media(max-width:640px){.pp-big{padding:18px 20px;gap:16px}}`;

function reportsHTML(D, lang, base) {
  if (!D.reports || !D.reports.length) return '';
  const R = (D.reportText || {})[lang] || D.reportText.en;
  const hash = lang === 'ko' ? '#ko' : '#vi';
  const items = D.reports.map(r => r.html
    ? `<li><a href="${base}/${r.id}?lang=${lang}${hash}"><span><b>${esc(r.title[lang] || r.title.en)}</b><small>${esc(r.date[lang] || r.date.en)}</small></span><em>${esc(R.btn)} →</em></a></li>`
    : `<li><a class="soon" aria-disabled="true"><span><b>${esc(r.title[lang] || r.title.en)}</b><small>${esc(r.date[lang] || r.date.en)}</small></span><em>${esc(R.soon)}</em></a></li>`).join('');
  return `<section class="gp-sec paper" id="reports"><div class="wrap">
  <div class="gp-head"><div><div class="eyebrow">${esc(R.eyebrow)}</div><h2>${esc(R.title)}</h2></div><p>${esc(R.desc)}</p></div>
  <ul class="pp-reports">${items}</ul>
</div></section>`;
}

function partnerPage({ lang, partner: D, base, viaLink }) {
  const L = GP.T[lang];
  const X = D.text[lang];
  const names = L.plans.names;
  const plans = names.map((n, i) => {
    const p = D.prices[i];
    const rec = D.recommend != null && D.recommend === i;
    return `<article class="pp-plan${rec ? ' rec' : ''}"><div class="pn">PLAN 0${i + 1} · ${esc(n[0])}${rec ? `<span class="pp-rec">${esc(X.rec)}</span>` : ''}</div><div class="pt">${esc(n[1])}</div>
<div class="amt">${esc(p.amount)}<small>${esc(X.perYear)}</small></div><div class="mo">${p.monthly ? esc(X.monthly.replace('{x}', p.monthly)) : ''}</div>
<ul>${X.planBullets[i].map(b => `<li>${esc(b)}</li>`).join('')}</ul></article>`;
  }).join('');
  const table = GP.planTable(L, { prices: D.prices.map(p => [p.amount, X.perYear.replace(/^\/\s*/, '/ ')]), priceLabel: X.feeLabel });
  // 추가 전문 서비스: 그룹(현지 출장 교육 / 온라인) — 가격이 정해지면 항목을 { n: '이름', p: '가격' } 형태로 바꾸면 표시됨
  const addOns = X.addOnGroups.map(g => {
    const rows = g.items.map(it => {
      const n = typeof it === 'string' ? it : it.n, pr = typeof it === 'string' ? '' : it.p;
      return `<li><span>${esc(n)}</span>${pr ? `<b>${esc(pr)}</b>` : ''}</li>`;
    }).join('');
    const anyPrice = g.items.some(it => typeof it !== 'string' && it.p);
    return `<div class="pp-addbox"><h3>${esc(g.t)}</h3><ul>${rows}</ul>${anyPrice ? '' : `<p class="pp-addbox-p">${esc(X.addOnPrice)}</p>`}</div>`;
  }).join('');
  const C = GP.CONTACT;
  const msg = encodeURIComponent(`[BR ACADEMY × ${D.partner}] ${X.title}`);
  const body = `<main>
<section class="pp-cover"><div class="wrap">
  <div class="pp-top">${esc(X.topline)}</div>
  <h1 lang="en">${esc(X.title)}</h1>${X.local ? `<p class="local">${esc(X.local)}</p>` : ''}
  ${bigDays(D, lang, base)}
  <div class="pp-prep"><b>${esc(X.prepared)}</b><span>${esc(X.meta)}</span></div>
  <div class="pp-intro"><p>${esc(X.intro)}</p><p class="pp-status">${esc(X.status)}</p></div>
</div></section>
<section class="gp-sec stone" id="services"><div class="wrap">
  <div class="gp-head"><div><div class="eyebrow">${esc(X.addEyebrow)}</div><h2>${esc(X.addTitle)}</h2></div><p>${esc(X.addDesc).replace(/\n/g, '<br>')}</p></div>
  <div class="pp-addboxes">${addOns}</div>
  <h3 class="pp-h3">${esc(X.condTitle)}</h3>
  <ul class="pp-cond">${X.conditions.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
</div></section>
${D.showPlans === false ? '' : `<section class="gp-sec paper" id="plans"><div class="wrap">
  <div class="gp-head"><div><div class="eyebrow">${esc(X.plansEyebrow)}</div><h2>${esc(X.plansTitle)}</h2></div><p>${esc(X.plansNote || L.plans.note)}</p></div>
  <div class="pp-plans">${plans}</div>
  <h3 class="pp-h3">${esc(X.compareTitle)}</h3>
  ${table}
</div></section>`}
<section class="gp-sec" id="terms"><div class="wrap pp-two">
  <div><div class="eyebrow">${esc(X.termsEyebrow)}</div><h2 class="pp-h3" style="margin-top:14px">${esc(X.termsTitle)}</h2></div>
  <ol class="pp-terms">${X.terms.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
</div></section>
<section class="gp-sec linen pp-next" id="next"><div class="wrap pp-two">
  <div><div class="eyebrow">${esc(X.nextEyebrow)}</div><h2 class="pp-h3" style="margin-top:14px;font-size:clamp(26px,3vw,38px)">${esc(X.nextTitle)}</h2><p style="color:var(--sub);line-height:1.95">${esc(X.next)}</p>
  <div class="gp-actions"><a class="gp-btn line" href="/global-partnership?lang=${lang}#services">${esc(X.details)} <span aria-hidden="true">↗</span></a></div>
  <p class="pp-private">${esc(X.privateNote)}</p></div>
  <div class="gp-msgs">
    <a href="https://wa.me/${C.whatsapp}?text=${msg}" target="_blank" rel="noopener"><b>WhatsApp</b><small>+82 10-5431-9782 ↗</small></a>
    <a href="https://line.me/R/oaMessage/${encodeURIComponent(C.line)}/?${msg}" target="_blank" rel="noopener"><b>LINE</b><small>${esc(C.line)} ↗</small></a>
    <a href="mailto:${C.email}?subject=${msg}"><b>Email</b><small>${esc(C.email)} ↗</small></a>
  </div>
</div></section>
</main>`;
  const out = (viaLink ? '' : `<a class="pp-out" href="${base}?logout=1&lang=${lang}">${esc(X.logout)}</a>`);
  return shell({ lang, title: `${X.title} · BR ACADEMY`, body, langs: D.langs, base, extraNav: out });
}

// 리포트 페이지 맨 위 줄: ← 2027 제안 | 교육 리포트 DAY 1 · DAY 2
function reportBar(D, lang, base, current) {
  const R = (D.reportText || {})[lang] || D.reportText.en;
  return `<style>${DAY_CSS}.brp-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px max(5vw,16px);background:#f6f3ee;border-bottom:1px solid #dbd3c9;--ink:#29211e;--muted:#71645b;--line:#dbd3c9}.brp-bar .bk{font:600 14px/1.4 "Be Vietnam Pro","Noto Sans KR",sans-serif;color:#29211e;text-decoration:none}.brp-bar .bk:hover{text-decoration:underline}.brp-bar .pp-days{margin-left:auto}@media(max-width:900px){.brp-bar .pp-days{width:100%}}</style>
<div class="brp-bar"><a class="bk" href="${base}?lang=${lang}#reports">← ${esc(R.back)}</a>${dayButtons(D, lang, base, current)}</div>`;
}

module.exports = { loginPage, partnerPage, reportBar, LOGIN };
