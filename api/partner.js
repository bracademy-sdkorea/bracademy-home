/* 파트너 전용 비공개 페이지 (/partners/<이름>)
 *
 * - 화면과 가격은 서버에서만 만들어 보냅니다. 공개 파일(dist/)에는 들어가지 않습니다.
 * - 비밀 링크: /partners/<이름>/<linkKey> (linkKey는 private/partners/<이름>.js) — 코드 없이 열림
 * - 접속 코드는 Vercel 환경변수에 넣습니다:  PARTNER_PASS_<이름 대문자>   예) PARTNER_PASS_MOMORA
 *   (환경변수가 없으면 페이지가 열리지 않습니다 — 안전하게 잠김)
 * - 코드를 맞게 넣으면 14일 동안 이 기기에서 다시 묻지 않습니다. 코드를 바꾸면 기존 접속은 모두 풀립니다.
 * - 새 파트너 추가: private/partners/<이름>.js 를 momora.js 처럼 만들고, 아래 PARTNERS 에 한 줄 추가 + 환경변수 추가.
 */
const crypto = require('crypto');
const { loginPage, partnerPage, reportBar } = require('../private/partners/_render.js');

const PARTNERS = {
  momora: require('../private/partners/momora.js')
};

const DAYS = 14;

function sign(pass, slug, exp) {
  return crypto.createHmac('sha256', String(pass)).update(`${slug}|${exp}`).digest('hex');
}
function safeEqual(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  if (x.length !== y.length) { crypto.timingSafeEqual(x, x); return false; }
  return crypto.timingSafeEqual(x, y);
}
function cookies(req) {
  const out = {};
  String(req.headers.cookie || '').split(';').forEach(p => {
    const i = p.indexOf('=');
    if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim());
  });
  return out;
}
async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return Object.fromEntries(new URLSearchParams(req.body));
  const chunks = [];
  let size = 0;
  for await (const c of req) { size += c.length; if (size > 4096) break; chunks.push(c); }
  return Object.fromEntries(new URLSearchParams(Buffer.concat(chunks).toString('utf8')));
}
function send(res, status, html, extra = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  for (const [k, v] of Object.entries(extra)) res.setHeader(k, v);
  res.end(html);
}
function redirect(res, to, extra = {}) {
  res.statusCode = 303;
  res.setHeader('Location', to);
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  for (const [k, v] of Object.entries(extra)) res.setHeader(k, v);
  res.end();
}
const notFound = res => send(res, 404, '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Not found</title><p style="font-family:sans-serif;padding:40px">Page not found. <a href="/">BR ACADEMY</a></p>');

module.exports = async function handler(req, res) {
  const url = new URL(req.url, 'https://www.bracademy.co.kr');
  const q = req.query || Object.fromEntries(url.searchParams);
  const slug = String(q.slug || '').toLowerCase();
  if (!/^[a-z0-9-]{1,40}$/.test(slug) || !Object.prototype.hasOwnProperty.call(PARTNERS, slug)) return notFound(res);

  const D = PARTNERS[slug];
  const lang = D.langs.includes(String(q.lang)) ? String(q.lang) : D.defaultLang;
  const base = `/partners/${slug}`;

  // 비밀 링크로 들어온 경우: 코드 입력 없이 바로 보여 줌. 틀린 링크는 '없는 페이지'로 처리
  if (q.key !== undefined) {
    const key = String(q.key || '');
    if (!D.linkKey || !safeEqual(key, D.linkKey)) { await new Promise(r => setTimeout(r, 400)); return notFound(res); }
    if (q.doc) {
      const r = (D.reports || []).find(x => x.id === String(q.doc));
      if (!r || !r.html) return notFound(res);
      const rl = ['ko', 'vi', 'en'].includes(String(q.lang)) ? String(q.lang) : lang;
      return send(res, 200, r.html.replace('{{NAV}}', reportBar(D, rl, `${base}/${key}`, r.id)));
    }
    return send(res, 200, partnerPage({ lang, partner: D, base: `${base}/${key}`, viaLink: true }));
  }
  const pass = process.env['PARTNER_PASS_' + slug.toUpperCase().replace(/-/g, '_')];
  const cname = `brp_${slug}`;
  const cookieAttrs = `Path=${base}; HttpOnly; Secure; SameSite=Lax`;

  if (!pass) return send(res, 503, loginPage({ lang, langs: D.langs, base, notSet: true }));

  if (q.logout) return redirect(res, `${base}?lang=${lang}`, { 'Set-Cookie': `${cname}=; Max-Age=0; ${cookieAttrs}` });

  if (req.method === 'POST') {
    const body = await readBody(req);
    const ok = safeEqual(String(body.code || '').trim(), pass);
    if (!ok) {
      await new Promise(r => setTimeout(r, 700)); // 무작위 대입 늦추기
      return send(res, 401, loginPage({ lang, langs: D.langs, base, error: true }));
    }
    const exp = Date.now() + DAYS * 864e5;
    return redirect(res, `${base}?lang=${lang}`, { 'Set-Cookie': `${cname}=${exp}.${sign(pass, slug, exp)}; Max-Age=${DAYS * 86400}; ${cookieAttrs}` });
  }

  const [exp, mac] = String(cookies(req)[cname] || '').split('.');
  const valid = exp && mac && Number(exp) > Date.now() && safeEqual(mac, sign(pass, slug, exp));
  if (!valid) return send(res, 401, loginPage({ lang, langs: D.langs, base }));

  return send(res, 200, partnerPage({ lang, partner: D, base }));
};
