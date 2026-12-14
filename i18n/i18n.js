/*
 * BR ACADEMY · 언어 선택 (Language switcher)
 *
 *  - 한국어: 원본 그대로
 *  - English: i18n/en.js 사전으로 직접 번역 (화면에 그려지는 글자를 사전에서 찾아 바꿈)
 *  - العربية · Tiếng Việt · 中文 · 日本語 · Español: 영어 번역을 바탕으로 구글 자동번역
 *
 *  주소에 ?lang=en 처럼 붙이면 그 언어로 열립니다. (예: https://www.bracademy.co.kr/?lang=en)
 *  선택한 언어는 브라우저에 기억됩니다.
 *  번역이 빠진 한글 문구는 브라우저 콘솔에서 BR_I18N.missing() 으로 확인할 수 있습니다.
 */
(function () {
  'use strict';
  var LANGS = [
    ['ko', '한국어', 'KO'],
    ['en', 'English', 'EN'],
    ['ar', 'العربية', 'AR'],
    ['vi', 'Tiếng Việt', 'VI'],
    ['zh-CN', '中文', '中文'],
    ['ja', '日本語', '日本語'],
    ['es', 'Español', 'ES']
  ];
  var AUTO = { ar: 1, vi: 1, 'zh-CN': 1, ja: 1, es: 1 };
  var KEY = 'br_lang';
  var HANGUL = /[가-힣]/;

  function valid(l) {
    if (!l) return null;
    l = String(l).trim();
    if (/^zh/i.test(l)) return 'zh-CN';
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0].toLowerCase() === l.toLowerCase()) return LANGS[i][0];
    return null;
  }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var params = new URLSearchParams(location.search);
  var fromUrl = valid(params.get('lang'));
  if (fromUrl) store(KEY, fromUrl);
  var lang = fromUrl || valid(load(KEY)) || 'ko';

  // 구글 자동번역 쿠키 정리 (한국어/영어로 돌아올 때)
  function setGoogCookie(val) {
    var host = location.hostname;
    var exp = val ? '' : ';expires=Thu, 01 Jan 1970 00:00:00 GMT';
    var v = 'googtrans=' + (val || '') + ';path=/' + exp;
    document.cookie = v;
    var parts = host.split('.');
    for (var i = 0; i < parts.length - 1; i++) {
      document.cookie = v + ';domain=.' + parts.slice(i).join('.');
    }
  }
  if (!AUTO[lang] && /googtrans=/.test(document.cookie)) setGoogCookie(null);

  var BR = window.BR_I18N = { lang: lang, langs: LANGS, auto: !!AUTO[lang] };

  BR.set = function (l) {
    l = valid(l) || 'ko';
    store(KEY, l);
    if (!AUTO[l]) setGoogCookie(null);
    var u = new URL(location.href);
    if (l === 'ko') u.searchParams.delete('lang'); else u.searchParams.set('lang', l);
    location.href = u.toString();
  };

  /* ── 언어 선택 버튼 ───────────────────────────────── */
  var css = '.lang-switch{position:relative;flex:none;font-family:Jost,"Noto Sans KR",sans-serif;z-index:120}' +
    '.lang-btn{display:flex;align-items:center;gap:6px;height:38px;padding:0 11px;border:1px solid var(--line,#dbd3c9);background:transparent;color:var(--deep,#362a24);font:500 11px/1 Jost,"Noto Sans KR",sans-serif;letter-spacing:.12em;cursor:pointer;white-space:nowrap}' +
    '.lang-btn:hover{border-color:var(--accent,#825c49);color:var(--accent,#825c49)}' +
    '.lang-btn svg{width:14px;height:14px;flex:none}' +
    '.lang-btn .caret{font-size:8px;opacity:.6}' +
    '.lang-menu{position:absolute;right:0;top:calc(100% + 6px);min-width:168px;background:#fffdfa;border:1px solid var(--line,#dbd3c9);box-shadow:0 12px 30px rgba(28,20,15,.12);padding:6px 0;display:none;margin:0;list-style:none}' +
    '.lang-switch.open .lang-menu{display:block}' +
    '.lang-menu a{display:flex;justify-content:space-between;gap:14px;padding:10px 16px;font:400 13px/1.2 "Noto Sans KR",Jost,sans-serif;color:var(--deep,#362a24);text-decoration:none;letter-spacing:0}' +
    '.lang-menu a:hover{background:#f3eee7}' +
    '.lang-menu a.on{font-weight:500;color:var(--accent,#825c49)}' +
    '.lang-menu a small{font:400 10px/1.2 Jost,sans-serif;letter-spacing:.08em;color:var(--muted,#71645b)}' +
    '.lang-note{padding:8px 16px 4px;margin-top:4px;border-top:1px solid var(--line,#dbd3c9);font:400 10px/1.45 Jost,sans-serif;color:var(--muted,#71645b)}' +
    '.site-header .lang-switch{order:0}' +
    '@media(max-width:760px){.lang-btn{height:32px;padding:0 7px;gap:4px;letter-spacing:.04em;font-size:10px}.lang-btn .caret{display:none}.site-header .header-inner{gap:10px!important}.site-header .header-inner .lang-switch{margin-left:auto}.site-header .header-inner .lang-switch+.btn-apply{margin-left:0}.lang-menu{position:fixed;right:12px;top:calc(var(--header-h,72px) - 4px)}}' +
    '@media(max-width:440px){.site-header .brand{width:112px!important}.site-header .brand img{width:110px!important}.site-header .btn-apply{padding:11px 10px!important}}' +
    '@media(max-width:380px){.lang-btn svg{display:none}.site-header .header-inner{gap:7px!important}.site-header .brand{width:100px!important}.site-header .brand img{width:98px!important}.site-header .btn-apply{font-size:9px!important;padding:10px 8px!important;letter-spacing:.06em}}' +
    /* 구글 번역 막대 숨김 */
    '.skiptranslate iframe,.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf{display:none!important;visibility:hidden!important}' +
    'body{top:0!important}font[style]{background:none!important;box-shadow:none!important}' +
    '#google_translate_element{position:absolute;left:-9999px;top:0;height:1px;overflow:hidden}';
  var st = document.createElement('style');
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  var globe = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.6 3.9 5.6 3.9 9.2s-1.3 6.6-3.9 9.2M12 2.8C9.4 5.4 8.1 8.4 8.1 12s1.3 6.6 3.9 9.2"/></svg>';
  function cur() { for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0] === lang) return LANGS[i]; return LANGS[0]; }

  function mount() {
    var slots = document.querySelectorAll('[data-lang-slot]');
    for (var s = 0; s < slots.length; s++) {
      var slot = slots[s];
      if (slot.getAttribute('data-ready')) continue;
      slot.setAttribute('data-ready', '1');
      slot.className = (slot.className ? slot.className + ' ' : '') + 'lang-switch notranslate';
      slot.setAttribute('translate', 'no');
      var c = cur();
      var items = LANGS.map(function (L) {
        return '<li><a href="?lang=' + L[0] + '" data-lang="' + L[0] + '" lang="' + L[0] + '"' + (L[0] === lang ? ' class="on" aria-current="true"' : '') + '>' + L[1] + '<small>' + (AUTO[L[0]] ? 'AUTO' : L[2]) + '</small></a></li>';
      }).join('');
      slot.innerHTML = '<button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Language / 언어 선택">' + globe +
        '<span class="lbl">' + c[2] + '</span><span class="caret" aria-hidden="true">▾</span></button>' +
        '<ul class="lang-menu" role="menu">' + items + '<li class="lang-note">AUTO = Google machine translation</li></ul>';
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.lang-menu a[data-lang]');
    if (a) { e.preventDefault(); BR.set(a.getAttribute('data-lang')); return; }
    var b = e.target.closest && e.target.closest('.lang-btn');
    var open = document.querySelectorAll('.lang-switch.open');
    for (var i = 0; i < open.length; i++) if (!b || open[i] !== b.parentNode) { open[i].classList.remove('open'); open[i].querySelector('.lang-btn').setAttribute('aria-expanded', 'false'); }
    if (b) { var w = b.parentNode; var v = w.classList.toggle('open'); b.setAttribute('aria-expanded', String(v)); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var o = document.querySelectorAll('.lang-switch.open'); for (var i = 0; i < o.length; i++) o[i].classList.remove('open'); } });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  // 메뉴 자리가 나중에 생기는 경우 대비
  new MutationObserver(function () { if (document.querySelector('[data-lang-slot]:not([data-ready])')) mount(); })
    .observe(document.documentElement, { childList: true, subtree: true });

  if (lang === 'ko') return;

  /* ── 영어 사전 번역 ───────────────────────────────── */
  document.documentElement.lang = lang;
  var src = (document.currentScript && document.currentScript.src) || '/i18n/i18n.js';
  var base = src.replace(/i18n\.js(\?.*)?$/, '');
  var ver = (src.match(/\?(.*)$/) || [])[1];
  document.write('<script src="' + base + 'en.js' + (ver ? '?' + ver : '') + '"><\/script>');

  var norm = function (s) { return String(s).replace(/\s+/g, ' ').trim(); };
  var missing = {};
  BR.missing = function () { return Object.keys(missing); };

  var won = function (n) { return '₩' + Number(n).toLocaleString('en-US'); };
  var num = function (s) { return Number(String(s).replace(/,/g, '')); };

  var made = {};
  function tr(s) {
    var D = window.BR_I18N_EN || {};
    var k = norm(s);
    if (!k || !HANGUL.test(k) || made[k]) return null;
    if (Object.prototype.hasOwnProperty.call(D, k)) return D[k];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = k.match(PATTERNS[i][0]);
      if (m) { var r = PATTERNS[i][1](m, tt); if (r != null) return r; }
    }
    missing[k] = 1;
    return null;
  }
  // 부분 번역: 사전에 없으면 원문 유지
  function tt(s) { if (s == null || s === '') return s || ''; var r = tr(s); return r == null ? s : r; }
  BR.t = tt;

  var PATTERNS = [
    [/^([\d,.]+)만\s?원$/, function (m) { return won(Math.round(num(m[1]) * 10000)); }],
    [/^([\d,]+)원$/, function (m) { return won(num(m[1])); }],
    [/^(단품 합계|총) ([\d,]+)원$/, function (m) { return (m[1] === '총' ? 'Total ' : 'Sum of single courses ') + won(num(m[2])); }],
    [/^(.+) 지면 (\d+)$/, function (m, t) { return t(m[1]) + ' — page ' + m[2]; }],
    [/^(.+) 게재 지면$/, function (m, t) { return 'As published in ' + t(m[1]); }],
    [/^(\d{4}(?:\.\d{2})?) · (.+?)( · 글 김수진)?$/, function (m, t) { return m[1] + ' · ' + t(m[2]) + (m[3] ? ' · By Sujin Kim' : ''); }],
    [/^(BEFORE|AFTER) 사진 (\d+)$/, function (m) { return m[1] + ' photo ' + m[2]; }],
    [/^(.+)님, 상담 신청이 접수됐어요\.$/, function (m) { return 'Thank you, ' + m[1] + '. Your request has been received.'; }],
    [/^교육현장 (\d+)$/, function (m) { return 'Training scene ' + m[1]; }],
    [/^교육현장 사진 (\d+)$/, function (m) { return 'Training photo ' + m[1]; }],
    [/^(\d+)개 과정$/, function (m) { return m[1] + (m[1] === '1' ? ' course' : ' courses'); }],
    [/^(\d+)단계$/, function (m) { return 'Level ' + m[1]; }],
    [/^(\d+)일$/, function (m) { return m[1] + (m[1] === '1' ? ' day' : ' days'); }],
    [/^모집 중인 수업 전체 보기 \((\d+)\) ↓$/, function (m) { return 'See all open classes (' + m[1] + ') ↓'; }],
    [/^칼럼 전체 보기 \((\d+)\)$/, function (m) { return 'See all columns (' + m[1] + ')'; }],
    [/^전체 보기 \((\d+)\)$/, function (m) { return 'See all (' + m[1] + ')'; }],
    [/^의 칼럼 · 기사 (\d+)편$/, function (m) { return ' — ' + m[1] + (m[1] === '1' ? ' column & article' : ' columns & articles'); }],
    [/^(.+?) · BR ACADEMY 비알아카데미$/, function (m, t) { return t(m[1]) + ' · BR ACADEMY'; }],
    [/^(.+) 교육과정 · BR ACADEMY 비알아카데미$/, function (m, t) { return t(m[1]) + ' Program · BR ACADEMY'; }],
    [/^(.+) 상장 · 자격증 · 위촉장$/, function (m, t) { return t(m[1]) + ' — awards, licenses & appointments'; }],
    [/^(.+) 프로필$/, function (m, t) { return t(m[1]) + ' — profile'; }],
    [/^(.+)의 매장$/, function (m, t) { return 'Store of ' + t(m[1]); }],
    [/^(.+) 매장 사진$/, function (m, t) { return t(m[1]) + ' — store photo'; }],
    [/^(.+) 지도$/, function (m, t) { return t(m[1]) + ' — map'; }],
    [/^(.+) 교육과정 보기$/, function (m, t) { return 'View ' + t(m[1]) + ' programs'; }],
    [/^(.+) 실제 교육·관리 현장$/, function (m, t) { return t(m[1]) + ' — real training & treatment scene'; }],
    [/^(.+) 과정 사진$/, function (m, t) { return t(m[1]) + ' — course photo'; }],
    [/^(.+) 관련 실제 현장 사진$/, function (m, t) { return t(m[1]) + ' — on-site photo'; }],
    [/^\/ (.+)$/, function (m, t) { var r = tr(m[1]); return r == null ? null : '/ ' + r; }],
    [/^· (.+)$/, function (m, t) { var r = tr(m[1]); return r == null ? null : '· ' + r; }],
    [/^(.+) · (무료 수강 지원)$/, function (m, t) { var r = tr(m[1]); return r == null ? null : r + ' · Free tuition support'; }],
    [/^(.+) · ([^·]+)$/, function (m, t) { var a = tr(m[1]), b = tr(m[2]); if (a == null && HANGUL.test(m[1])) return null; if (b == null && HANGUL.test(m[2])) return null; return (a == null ? m[1] : a) + ' · ' + (b == null ? m[2] : b); }]
  ];

  var ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };

  function doText(n) {
    var v = n.nodeValue;
    if (!v || !HANGUL.test(v)) return;
    var p = n.parentNode;
    if (!p || SKIP[p.nodeName] || (p.closest && p.closest('.notranslate'))) return;
    var r = tr(v);
    if (r == null) return;
    var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
    var nv = lead + r + trail;
    made[norm(r)] = 1;
    if (nv !== v) n.nodeValue = nv;
  }
  function doEl(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = el.getAttribute(ATTRS[i]);
      if (a && HANGUL.test(a)) { var r = tr(a); if (r != null) { made[norm(r)] = 1; if (r !== a) el.setAttribute(ATTRS[i], r); } }
    }
    if ((el.nodeName === 'INPUT' && /^(submit|button)$/i.test(el.type)) && HANGUL.test(el.value)) { var r2 = tr(el.value); if (r2 != null && r2 !== el.value) { made[norm(r2)] = 1; el.value = r2; } }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) { if (SKIP[root.nodeName]) return; doEl(root); }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n);
      else if (!SKIP[n.nodeName]) doEl(n);
    }
  }
  function doTitle() {
    var t = document.title;
    if (t && HANGUL.test(t)) { var r = tr(t); if (r != null && r !== t) { made[norm(r)] = 1; document.title = r; } }
  }
  BR.apply = function (root) { walk(root || document.documentElement); doTitle(); };

  // en.js 가 불린 뒤 실행 (en.js 마지막 줄에서 호출)
  BR.start = function () {
    BR.apply();
    document.addEventListener('DOMContentLoaded', function () { BR.apply(); });
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') { if (m.target.nodeType === 1) doEl(m.target); }
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
      doTitle();
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat(['value']) });
    if (AUTO[lang]) startGoogle();
  };

  /* ── 구글 자동번역 (영어 → 선택 언어) ───────────────── */
  function startGoogle() {
    setGoogCookie('/en/' + lang);
    var box = document.createElement('div');
    box.id = 'google_translate_element';
    (document.body || document.documentElement).appendChild(box);
    window.brGoogleTranslateInit = function () {
      try { new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element'); } catch (e) {}
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=brGoogleTranslateInit';
    s.async = true;
    // 자동번역을 불러오지 못하면 구글 번역 페이지로 연결
    var fallback = function () {
      if (window.google && window.google.translate && window.google.translate.TranslateElement) return;
      if (sessionStorage.getItem('br_gt_fb')) return;
      try { sessionStorage.setItem('br_gt_fb', '1'); } catch (e) {}
      var u = new URL(location.href); u.searchParams.delete('lang');
      location.href = 'https://translate.google.com/translate?sl=ko&tl=' + encodeURIComponent(lang) + '&u=' + encodeURIComponent(u.toString());
    };
    s.onerror = fallback;
    setTimeout(fallback, 10000);
    document.head.appendChild(s);
  }
  if (AUTO[lang] && document.documentElement.dir !== 'rtl' && lang === 'ar') {
    // 레이아웃은 유지하고 글자 방향만 문단 단위로 처리
    var rs = document.createElement('style');
    rs.textContent = 'main p,main h1,main h2,main h3,main li,main dd,footer p{unicode-bidi:plaintext}';
    document.head.appendChild(rs);
  }
})();
