'use strict';
// Páginas de SEO de zings: guías por sector, fichas de sitios y sitemap.
// Se generan al vuelo a partir de events.json, extra.json y la lista PLACES de app.js,
// así que se actualizan solas cada vez que se publica la agenda.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SITE = 'https://zings.live';

const SECTORS = {
  jazz: {
    nav: 'Jazz', h1: 'Jazz en Madrid',
    title: 'Jazz en Madrid: conciertos y clubes | zings',
    intro: 'Conciertos de jazz, blues, soul, swing y jam sessions en los clubes de Madrid. Aquí tienes lo que viene en Café Central, Clamores, Café Berlín, El Despertar y otras salas, con hora, precio y enlace oficial de cada concierto.'
  },
  flamenco: {
    nav: 'Flamenco', h1: 'Flamenco en Madrid',
    title: 'Flamenco en Madrid: tablaos y espectáculos | zings',
    intro: 'Espectáculos de flamenco en Madrid: tablaos, cante y baile. Consulta lo que hay en sitios como Corral de la Morería, Cardamomo, Villa Rosa o Las Tablas, con hora, precio y enlace oficial.'
  },
  rock: {
    nav: 'Rock', h1: 'Rock en Madrid',
    title: 'Rock y metal en Madrid: conciertos y salas | zings',
    intro: 'Conciertos de rock, metal, folk y country en las salas de Madrid. Consulta lo que viene en Wurlitzer Ballroom, Revi Live, Sala Rockville, Fun House, Honky Tonk o Sala Silikona, con fecha, precio y enlace oficial.'
  },
  clasico: {
    nav: 'Clásico', h1: 'Música clásica en Madrid',
    title: 'Música clásica en Madrid: conciertos, ópera y coros | zings',
    intro: 'Conciertos de música clásica, orquestas, coros, ópera y cámara en Madrid. Lo que viene en el Auditorio Nacional de Música, el Teatro Real, el Teatro Monumental o el Teatro de la Zarzuela, con fecha, precio y enlace oficial.'
  },
  teatro: {
    nav: 'Teatro', h1: 'Teatro en Madrid',
    title: 'Teatro en Madrid: obras en cartel | zings',
    intro: 'Teatro, danza y ópera en Madrid. Obras en cartel y próximos estrenos en el Teatro Español, Naves del Español, la Abadía, el Fernán Gómez y más, con fechas, precios y enlaces oficiales.'
  },
  cine: {
    nav: 'Cine', h1: 'Cine en Madrid',
    title: 'Cine en Madrid: Filmoteca, versión original y ciclos | zings',
    intro: 'Cine en Madrid fuera de los circuitos comerciales: la Filmoteca Española en el Cine Doré, Cineteca Madrid, Golem, Renoir, Sala Equis y el Cine Estudio del Círculo de Bellas Artes. Sesiones con precio y enlace oficial.'
  },
  exposiciones: {
    nav: 'Exposiciones', h1: 'Exposiciones en Madrid',
    title: 'Exposiciones en Madrid: qué ver ahora | zings',
    intro: 'Exposiciones en Madrid: muestras temporales en museos, fundaciones, centros culturales y galerías. Cada una con su fecha de cierre, precio y enlace oficial.'
  },
  museos: {
    nav: 'Museos', h1: 'Museos de Madrid',
    title: 'Museos de Madrid: qué ver y cómo llegar | zings',
    intro: 'Museos de Madrid con su dirección, cómo llegar en metro y las exposiciones en curso: Prado, Reina Sofía, Thyssen, Sorolla y muchos más.'
  },
  independiente: {
    nav: 'Independiente', h1: 'Conciertos en Madrid',
    title: 'Conciertos en Madrid: agenda de música en directo | zings',
    intro: 'Conciertos en directo en Madrid: indie, rock, pop, cantautores, clásica y más. Salas como El Sol, Galileo Galilei, La Riviera, Siroco o Wurlitzer, con fecha, precio y enlace oficial de entradas.'
  },
  ocio: {
    nav: 'Ocio', h1: 'Ocio en Madrid',
    title: 'Ocio en Madrid: ferias, mercados y planes | zings',
    intro: 'Planes de ocio en Madrid: ferias, mercados, circo y actividades con fecha, precio y enlace oficial.'
  }
};

// ---------- utilidades ----------
const esc = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const slugify = s => norm(s).replace(/ /g, '-');
const pad = n => String(n).padStart(2, '0');
const DIA = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

function cut(s, n) {
  s = String(s || '').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const t = s.slice(0, n - 1);
  return t.slice(0, Math.max(t.lastIndexOf(' '), n - 30)).replace(/[ ,.;:]+$/, '') + '…';
}

function readLocal(name) {
  const cands = [path.join(process.cwd(), name), path.join(__dirname, '..', name), path.join(__dirname, name)];
  for (const p of cands) { try { return fs.readFileSync(p, 'utf8'); } catch (e) { /* siguiente */ } }
  return null;
}

function loadPlaces() {
  const src = readLocal('app.js');
  if (!src) return [];
  const head = 'const PLACES = ';
  const a = src.indexOf(head);
  if (a < 0) return [];
  const b = src.indexOf('\nlet EVENTS', a);
  let lit = src.slice(a + head.length, b < 0 ? undefined : b).trim();
  if (lit.endsWith(';')) lit = lit.slice(0, -1);
  let arr = [];
  try { arr = vm.runInNewContext('(' + lit + ')', {}, { timeout: 1000 }); } catch (e) { return []; }
  if (!Array.isArray(arr)) return [];
  const used = new Set();
  return arr.filter(p => p && p.n && p.s).map(p => {
    let slug = slugify(p.n) || 'sitio';
    let k = slug, i = 2;
    while (used.has(k)) k = slug + '-' + i++;
    used.add(k);
    return Object.assign({}, p, { slug: k });
  });
}

function loadEvents() {
  let d = { events: [], updated: '' }, x = { events: [] }, m = { events: [] };
  try { d = JSON.parse(readLocal('events.json') || '{}') || d; } catch (e) { /* vacío */ }
  try { x = JSON.parse(readLocal('extra.json') || '{}') || x; } catch (e) { /* vacío */ }
  try { m = JSON.parse(readLocal('manual.json') || '{}') || m; } catch (e) { /* vacío */ }
  const seen = new Set(), out = [];
  for (const e of [].concat(Array.isArray(m.events) ? m.events : [], Array.isArray(d.events) ? d.events : [], Array.isArray(x.events) ? x.events : [])) {
    if (!(e && e.s && e.d && e.n)) continue;
    const k = e.n + '|' + e.d + '|' + e.v;
    if (seen.has(k)) continue;
    seen.add(k); out.push(e);
  }
  return { events: out, updated: d.updated || '' };
}

function madridToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
function horizonOf(today) {
  const [y, m] = today.split('-').map(Number);
  const d = new Date(Date.UTC(y, m + 1, 0));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}
const dm = d => d.slice(8) + '/' + d.slice(5, 7);
const fmtDay = d => { const t = new Date(d + 'T12:00:00Z'); return `${DIA[t.getUTCDay()]} ${dm(d)}`; };

function lastSunday(y, m) { const d = new Date(Date.UTC(y, m + 1, 0)); return d.getUTCDate() - d.getUTCDay(); }
function offsetFor(d) {
  const [y, m, dd] = d.split('-').map(Number);
  const t = Date.UTC(y, m - 1, dd);
  return (t >= Date.UTC(y, 2, lastSunday(y, 2)) && t < Date.UTC(y, 9, lastSunday(y, 9))) ? '+02:00' : '+01:00';
}
function startISO(e) {
  const m = /(\d{1,2}):(\d{2})/.exec(e.t || '');
  return m ? `${e.d}T${pad(m[1])}:${m[2]}:00${offsetFor(e.d)}` : e.d;
}
function priceNum(p) {
  if (!p) return null;
  if (/gratis|entrada libre|gratuit/i.test(p)) return '0';
  const m = /(\d+(?:[.,]\d+)?)\s*€/.exec(p);
  return m ? m[1].replace(',', '.') : null;
}
const isUrl = u => /^https?:\/\//.test(u || '');
const hasSector = (e, k) => e.s.split(' ').includes(k);

// ---------- datos de partida ----------
function context() {
  const { events, updated } = loadEvents();
  const places = loadPlaces();
  const today = madridToday();
  const horizon = horizonOf(today);
  const live = e => e.to && e.d <= today && e.to >= today;
  const upcoming = e => e.d >= today && !(e.to && e.d <= today) && e.d <= horizon;
  const byStart = (a, b) => (a.d + (a.t || '')).localeCompare(b.d + (b.t || ''));
  return { events, updated, places, today, horizon, live, upcoming, byStart };
}

function eventsOfPlace(ctx, p) {
  const pn = norm(p.n);
  return ctx.events.filter(e => {
    if (!(e.to ? e.to >= ctx.today : e.d >= ctx.today)) return false;
    const head = norm((e.v || '').split(' · ')[0]);
    if (!head) return false;
    if (head === pn) return true;
    if (pn.length >= 5 && (head.startsWith(pn + ' ') || head.endsWith(' ' + pn))) return true;
    return pn.length >= 8 && (' ' + norm(e.v) + ' ').includes(' ' + pn + ' ');
  }).sort(ctx.byStart);
}
const indexable = (ctx, p) => !!p.a || eventsOfPlace(ctx, p).length > 0;

// ---------- HTML ----------
const CSS = `:root{--bg:#fff;--fg:#111;--muted:#6b6b6b;--line:#e4e4e4;--accent:#5c6000;--brand:#CED600;--on:#1D1D1B}
@media(prefers-color-scheme:dark){:root{--bg:#121212;--fg:#ededed;--muted:#9a9a9a;--line:#2a2a2a;--accent:#CED600}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 "IBM Plex Sans",system-ui,-apple-system,sans-serif}
a{color:inherit}.wrap{max-width:900px;margin:0 auto;padding:0 16px}
.band{background:var(--brand);color:var(--on)}.band a{text-decoration:none}
.top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0 10px;flex-wrap:wrap}
.logo{font:700 28px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:-.02em}
.menu{display:flex;gap:18px;flex-wrap:wrap;padding:0 0 16px;font-size:15px}.menu a{opacity:.8}.menu a:hover,.menu a[aria-current]{opacity:1;font-weight:700}
h1{font-size:34px;line-height:1.15;margin:28px 0 8px}h2{font:500 13px "IBM Plex Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);border-top:2px solid var(--brand);padding-top:16px;margin:40px 0 8px}
.lead{color:var(--muted);margin:0 0 12px;max-width:68ch}.meta{color:var(--muted);font-size:14px}
.btn{display:inline-block;margin-top:8px;padding:6px 14px;border-radius:999px;background:var(--brand);color:var(--on);text-decoration:none;font-weight:500;font-size:14px}
h3{font-size:16px;margin:18px 0 2px}.faq p{margin:0 0 6px}
ul.ev,ul.pl{list-style:none;margin:0;padding:0}
ul.ev li{display:grid;grid-template-columns:92px 1fr auto;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);align-items:baseline}
.d{font:14px "IBM Plex Mono",ui-monospace,monospace;color:var(--muted)}.v{display:block;color:var(--muted);font-size:14px}.p{font:14px "IBM Plex Mono",ui-monospace,monospace;text-align:right}
ul.pl li{padding:8px 0;border-bottom:1px solid var(--line)}.pl .b{color:var(--muted);font-size:14px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.chips a{border:1px solid var(--line);border-radius:999px;padding:3px 12px;font-size:14px;text-decoration:none}
footer{margin:48px 0 0;border-top:2px solid var(--brand);padding:18px 0 40px;color:var(--muted);font-size:13px}
@media(max-width:560px){ul.ev li{grid-template-columns:1fr}.p{text-align:left}}`;

function nav(current) {
  const items = [['/', 'Agenda', current === '/'], ['/sitios', 'Sitios', current === '/sitios']]
    .concat(Object.entries(SECTORS).map(([k, s]) => ['/' + k, s.nav, current === '/' + k]));
  return items.map(([h, l, c]) => `<a href="${h}"${c ? ' aria-current="page"' : ''}>${esc(l)}</a>`).join('');
}

function layout(o) {
  const url = SITE + o.path;
  const ld = (o.ld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<meta name="robots" content="${o.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
<link rel="canonical" href="${esc(url)}">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/svg+xml" href="/favicon.svg" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png"><link rel="apple-touch-icon" href="/favicon-192.png">
<meta name="theme-color" content="#CED600">
<meta property="og:type" content="website"><meta property="og:site_name" content="zings"><meta property="og:locale" content="es_ES">
<meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.desc)}"><meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${SITE}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SITE}/og.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>${CSS}</style>
${ld}
<script defer src="https://www.rampify.dev/tracker.js" data-site-id="7f7c8d80-ef99-467d-a2c7-74b632493f11"></script>
</head><body>
<div class="band"><div class="wrap"><div class="top"><a class="logo" href="/">zings</a></div><nav class="menu" aria-label="Secciones">${nav(o.path)}</nav></div></div>
<main class="wrap">
${o.body}
</main>
<footer class="wrap"><nav aria-label="Guías">${Object.entries(SECTORS).map(([k, s]) => `<a href="/${k}">${esc(s.h1)}</a>`).join(' · ')} · <a href="/sitios">Sitios culturales</a></nav><p>zings: qué hacer en Madrid hoy. Programación actualizada dos veces al día${o.updatedText ? ' · ' + esc(o.updatedText) : ''}.</p></footer>
</body></html>`;
}

function evLabel(e, today) {
  if (e.lbl) return e.lbl;
  if (e.to && e.d <= today) return 'hasta ' + dm(e.to);
  if (e.to) return dm(e.d) + ' → ' + dm(e.to);
  return fmtDay(e.d);
}
function evRow(e, today) {
  const t = isUrl(e.u) ? `<a href="${esc(e.u)}" rel="noopener">${esc(e.n)}</a>` : esc(e.n);
  const right = [e.t, e.p].filter(Boolean).join(' · ');
  return `<li><span class="d">${esc(evLabel(e, today))}</span><span><b>${t}</b><span class="v">${esc(e.v || '')}${e.x ? ' · ' + esc(e.x) : ''}</span></span><span class="p">${esc(right)}</span></li>`;
}

function eventLD(e) {
  const o = {
    '@type': 'Event', name: e.n, startDate: startISO(e),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: (e.v || '').split(' · ')[0] || 'Madrid', address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' } }
  };
  if (e.to) o.endDate = e.to;
  if (isUrl(e.u)) o.url = e.u;
  const pr = priceNum(e.p);
  if (pr !== null) {
    o.offers = { '@type': 'Offer', price: pr, priceCurrency: 'EUR', availability: /agotad|sold out/i.test((e.x || '') + (e.p || '')) ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock' };
    if (o.url) o.offers.url = o.url;
  }
  return o;
}
const crumbs = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + p })) });

function updatedText(ctx) {
  const t = new Date(ctx.updated);
  if (isNaN(t)) return '';
  return 'Actualizado el ' + t.toLocaleString('es-ES', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' });
}

// ---------- páginas ----------
function sectorPage(ctx, slug) {
  const S = SECTORS[slug];
  const inS = e => hasSector(e, slug);
  const coming = ctx.events.filter(e => inS(e) && ctx.upcoming(e)).sort(ctx.byStart);
  const cartel = ctx.events.filter(e => inS(e) && ctx.live(e)).sort((a, b) => a.to.localeCompare(b.to));
  const places = ctx.places.filter(p => p.s.split(' ').includes(slug) && indexable(ctx, p));
  const total = coming.length + cartel.length;
  const others = Object.entries(SECTORS).filter(([k]) => k !== slug).map(([k, s]) => `<a href="/${k}">${esc(s.h1)}</a>`).join('');
  const body = `<h1>${esc(S.h1)}</h1>
<p class="lead">${esc(S.intro)}</p>
<p class="meta">${total ? `Ahora mismo hay ${total} ${total === 1 ? 'plan' : 'planes'} en la agenda.` : 'Ahora mismo no hay planes en la agenda de este sector.'} ${esc(updatedText(ctx))}</p>
<a class="btn" href="/#${slug}">Ver la agenda interactiva</a>
${coming.length ? `<h2>Próximos eventos</h2><ul class="ev">${coming.slice(0, 100).map(e => evRow(e, ctx.today)).join('')}</ul>` : ''}
${cartel.length ? `<h2>En cartel ahora</h2><ul class="ev">${cartel.slice(0, 60).map(e => evRow(e, ctx.today)).join('')}</ul>` : ''}
${places.length ? `<h2>Sitios</h2><ul class="pl">${places.map(p => `<li><a href="/sitios/${p.slug}">${esc(p.n)}</a>${p.b ? ` <span class="b">· ${esc(p.b)}</span>` : ''}${p.i ? `<div class="b">${esc(p.i)}</div>` : ''}</li>`).join('')}</ul>` : ''}
<h2>Más guías de Madrid</h2><div class="chips">${others}</div>`;
  const ld = [crumbs([['zings', '/'], [S.h1, '/' + slug]])]
    .concat(coming.slice(0, 40).map(e => Object.assign({ '@context': 'https://schema.org' }, eventLD(e))));
  return layout({ path: '/' + slug, title: S.title, desc: cut(S.intro.length < 140 ? S.intro + ' Agenda de Madrid actualizada cada día en zings.' : S.intro, 158), body, ld, updatedText: updatedText(ctx) });
}

const KIND = { jazz: 'club de jazz', flamenco: 'espacio de flamenco', rock: 'sala de conciertos de rock', clasico: 'espacio de música clásica', teatro: 'teatro', cine: 'cine', exposiciones: 'sala de exposiciones', museos: 'museo', independiente: 'espacio cultural', ocio: 'espacio de ocio' };
function placePage(ctx, p) {
  const evs = eventsOfPlace(ctx, p);
  const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.n + ' ' + (p.a || '') + ' Madrid');
  const secs = p.s.split(' ').filter(k => SECTORS[k]);
  const first = secs[0];
  const kind = KIND[first] || 'espacio cultural';
  const zona = p.b ? (/^Barrio/.test(p.b) ? `el ${p.b}` : p.b) : 'Madrid';
  const next = evs[0];
  const intro = `${p.n} es ${/^[aeiou]/i.test(kind) ? 'un' : (/^(sala|casa)/.test(kind) ? 'una' : 'un')} ${kind} en ${zona}${p.b && !/^Barrio/.test(p.b) ? ', Madrid' : ''}.${p.i ? ' ' + p.i : ''}${next ? ` Lo próximo: ${next.n} (${next.to ? 'hasta el ' + dm(next.to) : fmtDay(next.d)}).` : ''}`;
  const lines = [];
  if (p.a) lines.push(`<b>Dirección:</b> ${esc(p.a)}, Madrid`);
  if (p.m) lines.push(`<b>Metro:</b> ${esc(p.m)}`);
  const faq = [];
  if (p.a) faq.push([`¿Dónde está ${p.n}?`, `${p.n} está en ${p.a}, ${zona}, Madrid.`]);
  if (p.m) faq.push([`¿Cómo llegar a ${p.n} en metro?`, `Las estaciones de metro más cercanas son: ${p.m}.`]);
  if (evs.length) faq.push([`¿Qué eventos hay próximamente en ${p.n}?`, `Lo próximo en ${p.n}: ${evs.slice(0, 3).map(e => `${e.n} (${e.to ? 'hasta el ' + dm(e.to) : fmtDay(e.d)})`).join('; ')}.`]);
  const faqHtml = faq.length ? `<h2>Preguntas frecuentes sobre ${esc(p.n)}</h2><div class="faq">${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>` : '';
  const zonaSlugs = new Set(zonasOf(ctx).map(z => z.slug));
  const sameZone = p.b ? ctx.places.filter(x => x.slug !== p.slug && x.b === p.b && indexable(ctx, x)).slice(0, 8) : [];
  const sameKind = first ? ctx.places.filter(x => x.slug !== p.slug && x.s.split(' ')[0] === first && x.b !== p.b && indexable(ctx, x)).slice(0, 8) : [];
  const link = x => `<li><a href="/sitios/${x.slug}">${esc(x.n)}</a>${x.b ? ` <span class="b">· ${esc(x.b)}</span>` : ''}</li>`;
  const body = `<p class="meta"><a href="/sitios">Sitios</a>${first ? ` › <a href="/${first}">${esc(SECTORS[first].h1)}</a>` : ''}</p>
<h1>${esc(p.n)}</h1>
<p class="lead">${esc(intro)}</p>
${lines.length ? `<h2>Cómo llegar a ${esc(p.n)}</h2><p>${lines.join('<br>')}</p>` : ''}
<a class="btn" href="${esc(maps)}" rel="noopener">Cómo llegar ↗</a>
<h2>Próximos eventos en ${esc(p.n)}</h2>
${evs.length ? `<ul class="ev">${evs.slice(0, 60).map(e => evRow(e, ctx.today)).join('')}</ul>` : '<p class="meta">Ahora mismo no tenemos eventos de este sitio en la agenda. Mira la <a href="/' + (first || '') + '">agenda completa</a>.</p>'}
${faqHtml}
${sameZone.length ? `<h2>Más sitios en ${esc(p.b)}</h2>${zonaSlugs.has(slugify(p.b)) ? `<p class="meta"><a href="/zona/${slugify(p.b)}">Ver todos los sitios culturales en ${esc(p.b)}</a></p>` : ''}<ul class="pl">${sameZone.map(link).join('')}</ul>` : ''}
${sameKind.length ? `<h2>Otros sitios parecidos en Madrid</h2><ul class="pl">${sameKind.map(link).join('')}</ul>` : ''}
${secs.length ? `<h2>Más en zings</h2><div class="chips">${secs.map(k => `<a href="/${k}">${esc(SECTORS[k].h1)}</a>`).join('')}</div>` : ''}`;
  const place = { '@context': 'https://schema.org', '@type': 'Place', name: p.n, description: p.i || undefined, url: SITE + '/sitios/' + p.slug, address: Object.assign({ '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' }, p.a ? { streetAddress: p.a } : {}) };
  const ld = [crumbs([['zings', '/'], ['Sitios', '/sitios'], [p.n, '/sitios/' + p.slug]]), place].concat(faq.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [])
    .concat(evs.slice(0, 30).map(e => Object.assign({ '@context': 'https://schema.org' }, eventLD(e))));
  let d0 = `${p.n}${p.b ? ' (' + p.b + ', Madrid)' : ' (Madrid)'}: ${p.i || 'programación y cómo llegar'} ${p.a ? p.a + '. ' : ''}${evs.length ? evs.length + ' eventos próximos.' : ''}`.trim();
  if (d0.length < 150) d0 += ' Programación, dirección y cómo llegar en zings, la agenda cultural de Madrid.';
  if (d0.length < 150) d0 += ' Descubre más planes culturales en Madrid.';
  const desc = cut(d0, 158);
  let ttl = `${p.n}, Madrid: programación y cómo llegar | zings`;
  if (ttl.length > 65) ttl = `${p.n}, Madrid | zings`;
  if (ttl.length > 65) ttl = `${p.n} | zings`;
  return layout({ path: '/sitios/' + p.slug, title: ttl, desc, body, ld, noindex: !indexable(ctx, p), updatedText: updatedText(ctx) });
}

// ---------- páginas por barrio ----------
function zonasOf(ctx) {
  const g = {};
  for (const p of ctx.places) if (p.b && indexable(ctx, p)) (g[p.b] = g[p.b] || []).push(p);
  return Object.keys(g).filter(b => g[b].length >= 3).sort((a, b) => g[b].length - g[a].length || a.localeCompare(b, 'es')).map(b => ({ b, slug: slugify(b), places: g[b] }));
}
function zonaPage(ctx, z, zonas, combos) {
  const el = /^Barrio/.test(z.b) ? 'el ' + z.b : z.b;
  const secs = {};
  for (const p of z.places) { const k = p.s.split(' ').find(x => SECTORS[x]) || 'ocio'; (secs[k] = secs[k] || []).push(p); }
  const seen = new Set(), evs = [];
  for (const p of z.places) for (const e of eventsOfPlace(ctx, p)) { const key = e.n + e.d + (e.v || ''); if (!seen.has(key)) { seen.add(key); evs.push(e); } }
  evs.sort(ctx.byStart);
  const others = zonas.filter(x => x.slug !== z.slug).map(x => `<a href="/zona/${x.slug}">${esc(x.b)}</a>`).join('');
  const body = `<p class="meta"><a href="/sitios">Sitios</a> › ${esc(z.b)}</p>
<h1>Cultura en ${esc(z.b)}, Madrid</h1>
<p class="lead">${z.places.length} sitios culturales en ${esc(el)}: ${Object.keys(SECTORS).filter(k => secs[k]).map(k => SECTORS[k].nav.toLowerCase()).join(', ')}. Con dirección, metro y su programación próxima.</p>
${Object.keys(SECTORS).filter(k => secs[k]).map(k => `<h2>${esc(SECTORS[k].nav)} en ${esc(z.b)}</h2>${(combos || []).some(c => c.z.slug === z.slug && c.k === k) ? `<p class="meta"><a href="/zona/${z.slug}/${k}">Ver ${esc(comboLabel(k).toLowerCase())} en ${esc(z.b)}</a></p>` : ''}<ul class="pl">${secs[k].map(p => `<li><a href="/sitios/${p.slug}">${esc(p.n)}</a>${p.a ? ` <span class="b">· ${esc(p.a)}</span>` : ''}${p.i ? `<div class="b">${esc(p.i)}</div>` : ''}</li>`).join('')}</ul>`).join('')}
${evs.length ? `<h2>Próximos eventos en ${esc(z.b)}</h2><ul class="ev">${evs.slice(0, 40).map(e => evRow(e, ctx.today)).join('')}</ul>` : ''}
<h2>Otros barrios</h2><div class="chips">${others}</div>`;
  let ttl = `Cultura en ${z.b}, Madrid: salas, teatros y planes | zings`;
  if (ttl.length > 65) ttl = `Cultura en ${z.b}, Madrid | zings`;
  let d0 = `Sitios culturales en ${el}, Madrid: ${z.places.slice(0, 4).map(p => p.n).join(', ')} y más. Dirección, metro y próximos eventos en zings, la agenda cultural de Madrid.`;
  const ld = [crumbs([['zings', '/'], ['Sitios', '/sitios'], [z.b, '/zona/' + z.slug]])]
    .concat(evs.slice(0, 30).map(e => Object.assign({ '@context': 'https://schema.org' }, eventLD(e))));
  return layout({ path: '/zona/' + z.slug, title: ttl, desc: cut(d0, 158), body, ld, updatedText: updatedText(ctx) });
}

// ---------- barrio + género ----------
const COMBO_LABEL = { rock: 'Rock y metal', independiente: 'Cultura independiente', clasico: 'Música clásica', ocio: 'Ocio' };
const comboLabel = k => COMBO_LABEL[k] || SECTORS[k].nav;
function combosOf(ctx, zonas) {
  const out = [];
  for (const z of zonas) for (const k of Object.keys(SECTORS)) {
    const places = z.places.filter(p => p.s.split(' ').includes(k));
    if (places.length >= 3) out.push({ z, k, places, slug: z.slug + '/' + k });
  }
  return out;
}
function comboPage(ctx, c, combos) {
  const { z, k, places } = c;
  const el = /^Barrio/.test(z.b) ? 'el ' + z.b : z.b;
  const lab = comboLabel(k);
  const seen = new Set(), evs = [];
  for (const p of places) for (const e of eventsOfPlace(ctx, p)) { const key = e.n + e.d + (e.v || ''); if (!seen.has(key)) { seen.add(key); evs.push(e); } }
  evs.sort(ctx.byStart);
  const sib = combos.filter(x => x.z.slug === z.slug && x.k !== k).map(x => `<a href="/zona/${x.slug}">${esc(comboLabel(x.k))} en ${esc(x.z.b)}</a>`).join('');
  const body = `<p class="meta"><a href="/sitios">Sitios</a> › <a href="/zona/${z.slug}">${esc(z.b)}</a> › ${esc(lab)}</p>
<h1>${esc(lab)} en ${esc(z.b)}, Madrid</h1>
<p class="lead">${places.length} sitios de ${esc(lab.toLowerCase())} en ${esc(el)}: ${places.map(p => esc(p.n)).join(', ')}. Con dirección, metro y su programación próxima.</p>
<h2>Sitios</h2><ul class="pl">${places.map(p => `<li><a href="/sitios/${p.slug}">${esc(p.n)}</a>${p.a ? ` <span class="b">· ${esc(p.a)}</span>` : ''}${p.i ? `<div class="b">${esc(p.i)}</div>` : ''}</li>`).join('')}</ul>
${evs.length ? `<h2>Próximos eventos</h2><ul class="ev">${evs.slice(0, 40).map(e => evRow(e, ctx.today)).join('')}</ul>` : ''}
<h2>Más</h2><div class="chips"><a href="/zona/${z.slug}">Todos los sitios en ${esc(z.b)}</a><a href="/${k}">${esc(SECTORS[k].h1)}</a>${sib}</div>`;
  let ttl = `${lab} en ${z.b}, Madrid: sitios y planes | zings`;
  if (ttl.length > 65) ttl = `${lab} en ${z.b}, Madrid | zings`;
  const d0 = `${lab} en ${el}, Madrid: ${places.slice(0, 4).map(p => p.n).join(', ')}. Dirección, metro y próximos eventos en zings, la agenda cultural de Madrid.`;
  const ld = [crumbs([['zings', '/'], [z.b, '/zona/' + z.slug], [lab, '/zona/' + c.slug]])]
    .concat(evs.slice(0, 30).map(e => Object.assign({ '@context': 'https://schema.org' }, eventLD(e))));
  return layout({ path: '/zona/' + c.slug, title: ttl, desc: cut(d0, 158), body, ld, updatedText: updatedText(ctx) });
}

function sitiosPage(ctx) {
  const groups = {};
  for (const p of ctx.places) {
    if (!indexable(ctx, p)) continue;
    const k = p.s.split(' ').find(x => SECTORS[x]) || 'ocio';
    (groups[k] = groups[k] || []).push(p);
  }
  const body = `<h1>Sitios culturales de Madrid</h1>
<p class="lead">Salas de música, tablaos, teatros, cines, museos y galerías de Madrid, con dirección, metro y su programación próxima.</p>
<h2>Por barrio</h2><div class="chips">${zonasOf(ctx).map(z => `<a href="/zona/${z.slug}">${esc(z.b)}</a>`).join('')}</div>
${Object.keys(SECTORS).filter(k => groups[k]).map(k => `<h2>${esc(SECTORS[k].h1)}</h2><ul class="pl">${groups[k].map(p => `<li><a href="/sitios/${p.slug}">${esc(p.n)}</a>${p.b ? ` <span class="b">· ${esc(p.b)}</span>` : ''}</li>`).join('')}</ul>`).join('')}`;
  return layout({ path: '/sitios', title: 'Sitios culturales de Madrid: salas, teatros y museos | zings', desc: 'Salas de música, tablaos, teatros, cines, museos y galerías de Madrid con dirección, metro y programación próxima. Busca por barrio o por tipo de sitio.', body, ld: [crumbs([['zings', '/'], ['Sitios', '/sitios']])], updatedText: updatedText(ctx) });
}

function sitemap(ctx) {
  const last = /^\d{4}-\d{2}-\d{2}/.test(ctx.updated) ? ctx.updated.slice(0, 10) : ctx.today;
  const urls = ['/', '/sitios'].concat(Object.keys(SECTORS).map(k => '/' + k), zonasOf(ctx).map(z => '/zona/' + z.slug), combosOf(ctx, zonasOf(ctx)).map(c => '/zona/' + c.slug), ctx.places.filter(p => indexable(ctx, p)).map(p => '/sitios/' + p.slug));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u === '/' ? '/' : u}</loc><lastmod>${last}</lastmod></url>`).join('\n')}\n</urlset>\n`;
}

// ---------- entrada ----------
function route(req) {
  const q = req.query || {};
  if (q.kind) return { kind: String(q.kind), slug: String(q.slug || '') };
  try {
    const u = new URL(req.url, 'http://x');
    return { kind: u.searchParams.get('kind') || '', slug: u.searchParams.get('slug') || '' };
  } catch (e) { return { kind: '', slug: '' }; }
}

function send(res, status, type, body, cache) {
  res.statusCode = status;
  res.setHeader('Content-Type', type);
  res.setHeader('Cache-Control', cache || 'public, max-age=0, s-maxage=900, stale-while-revalidate=3600');
  res.end(body);
}

module.exports = (req, res) => {
  try {
    const { kind, slug } = route(req);
    const ctx = context();
    if (kind === 'sitemap') return send(res, 200, 'application/xml; charset=utf-8', sitemap(ctx));
    if (kind === 'sitios') return send(res, 200, 'text/html; charset=utf-8', sitiosPage(ctx));
    if (kind === 'sector' && Object.prototype.hasOwnProperty.call(SECTORS, slug)) return send(res, 200, 'text/html; charset=utf-8', sectorPage(ctx, slug));
    if (kind === 'zona') {
      const zs = zonasOf(ctx), cs = combosOf(ctx, zs), z = zs.find(x => x.slug === slug);
      if (z) return send(res, 200, 'text/html; charset=utf-8', zonaPage(ctx, z, zs, cs));
      const c = cs.find(x => x.slug === slug);
      if (c) return send(res, 200, 'text/html; charset=utf-8', comboPage(ctx, c, cs));
    }
    if (kind === 'place') {
      const p = ctx.places.find(x => x.slug === slug);
      if (p) return send(res, 200, 'text/html; charset=utf-8', placePage(ctx, p));
    }
    const nf = layout({ path: '/', title: 'Página no encontrada | zings', desc: 'Esta página no existe.', noindex: true, body: '<h1>Página no encontrada</h1><p class="lead">Prueba con la <a href="/">agenda de Madrid</a> o con los <a href="/sitios">sitios culturales</a>.</p>' });
    return send(res, 404, 'text/html; charset=utf-8', nf, 'public, max-age=0, s-maxage=60');
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Error al generar la página');
  }
};
