/* ============================================================
   everything else a real app needs
   cards for each item · "this item" pages · calculate · and/or · for each
   linked lists · scrolling pages, tabs, top bar, pop-ups · rules
   PIN lock, backup · internet data · sign-in + shared lists · UPI
   voice notes · code scanner · video · same look for all · app themes
   Services marked BRAND.cloud are run by us. App makers set up nothing.
   ============================================================ */
const P = JodoApp.prototype;

Object.assign(L, { voice: ['Voice note', 'आवाज़ नोट'], scan: ['Scan code', 'कोड स्कैन'], video: ['Video', 'वीडियो'] });

/* ---------- new parts ---------- */
Object.assign(MAKE, {
  voice: o => ({ type: 'voice', x: 40, y: 240, w: 240, h: 60, text: 'Record a voice note', box: 'Voice', font: 'clean', size: 15, color: '#111114', bg: '#F1F1F4', accent: '#E5484D', radius: 30, ...o }),
  scan: o => ({ type: 'scan', x: 70, y: 190, w: 180, h: 180, text: 'Scan a code', box: 'Code', font: 'clean', size: 15, color: '#FFFFFF', bg: '#111114', radius: 24, ...o }),
  video: o => ({ type: 'video', x: 20, y: 180, w: 280, h: 158, src: PICS[5], title: 'How to use', radius: 16, ...o }),
});
{ const ml = MAKE.list; MAKE.list = o => ml({ look: 'rows', pic: '', right: '', only: 'all', sort: 'new', search: false, ...o }); }
ASKS.push('voice', 'scan'); BOX_KIND.voice = 'text'; BOX_KIND.scan = 'text';

/* ---------- new steps ---------- */
const FETCH = {
  weather: { n: ['Weather', 'मौसम'], e: '⛅', q: 'Lucknow', v: q => `${27 + (q.length % 6)}° · Partly cloudy` },
  mandi: { n: ['Mandi prices', 'मंडी भाव'], e: '🧅', q: 'Onion', v: q => ({ onion: '₹28 / kg', tomato: '₹22 / kg', potato: '₹18 / kg', wheat: '₹2,425 / quintal' }[q.toLowerCase()] || '₹30 / kg') },
  gold: { n: ['Gold price', 'सोने का भाव'], e: '🪙', q: '24 carat', v: () => '₹7,245 / gram' },
  cricket: { n: ['Cricket score', 'क्रिकेट स्कोर'], e: '🏏', q: 'India', v: () => 'IND 287/4 (45.2 ov)' },
  news: { n: ['Top news', 'ताज़ा खबर'], e: '📰', q: 'India', v: () => 'Monsoon reaches Kerala two days early' },
  rate: { n: ['Dollar rate', 'डॉलर रेट'], e: '💵', q: 'USD', v: () => '1 USD = ₹84.10' },
};
const CALC_MODES = { math: ['Numbers', 'नंबर'], days: ['Days until', 'कितने दिन'], age: ['Age', 'उम्र'], today: ['Today', 'आज'] };
Object.assign(ACTS, {
  calc: { n: ['Calculate', 'हिसाब करो'], d: ['× ÷ %, days, age', 'गुणा, भाग, दिन'], ic: 'hash', c: '#2563EB', p: 'calc',
    label: (a, lang) => `${a.box} = ${a.mode === 'days' ? (lang === 'hi' ? 'दिन बाकी ' : 'days until ') + a.d : a.mode === 'age' ? (lang === 'hi' ? 'उम्र ' : 'age from ') + a.d : a.mode === 'today' ? (lang === 'hi' ? 'आज' : 'today') : a.f || '…'}` },
  itemSet: { n: ['Change this item', 'यह आइटम बदलो'], d: ['Edit the tapped row', 'छुई लाइन बदलो'], ic: 'edit', c: '#2563EB', p: 'itemSet', label: a => `this · ${a.col} = ${a.v === '' ? '“”' : a.v}` },
  itemTick: { n: ['Tick this item', 'इसे टिक करो'], d: ['Done / not done', 'हुआ / नहीं हुआ'], ic: 'checkbox', c: '#2563EB', p: 'itemTick' },
  itemDel: { n: ['Remove this item', 'यह आइटम हटाओ'], d: ['Deletes the row', 'लाइन हटाओ'], ic: 'trash', c: '#2563EB', p: null },
  each: { n: ['For each row', 'हर लाइन के लिए'], d: ['Same steps, every row', 'हर लाइन पर वही'], ic: 'list', c: '#9333EA', p: 'each',
    label: (a, lang, n) => `${n} · ${a.list}${a.only === 'ticked' ? (lang === 'hi' ? ' (टिक वाली)' : ' (ticked)') : a.only === 'not' ? (lang === 'hi' ? ' (बिना टिक)' : ' (not ticked)') : ''}` },
  confirm: { n: ['Ask “Are you sure?”', 'पक्का? पूछो'], d: ['A Yes / No pop-up', 'हाँ / ना पॉप-अप'], ic: 'help', c: '#9333EA', p: 'text', label: (a, l, n) => `${n.replace(/“.*”/, '')} “${a.v}”` },
  validate: { n: ['Check the form', 'फ़ॉर्म जाँचो'], d: ['Stops if a rule breaks', 'नियम टूटे तो रुको'], ic: 'shield', c: '#9333EA', p: null },
  back: { n: ['Go back', 'वापस जाओ'], d: ['To the page before', 'पिछले पेज पर'], ic: 'back', c: '#4F46E5', p: null },
  fetch: { n: ['Get from internet', 'इंटरनेट से लाओ'], d: ['Weather, prices, scores', 'मौसम, भाव, स्कोर'], ic: 'cloud', c: '#0284C7', p: 'fetch',
    label: (a, lang) => `${FETCH[a.src].e} ${FETCH[a.src].n[lang === 'hi' ? 1 : 0]} · ${a.q} → ${a.box}` },
  pay: { n: ['UPI payment', 'UPI पेमेंट'], d: ['Show a QR, get paid', 'QR दिखाकर पैसे लो'], ic: 'rupee', c: '#059669', p: 'pay', label: (a, l, n) => `${n} · ${a.amt}` },
  export: { n: ['Send as Excel', 'Excel में भेजो'], d: ['A list as a file', 'सूची फ़ाइल में'], ic: 'download', c: '#0284C7', p: 'listOnly', label: (a, lang) => lang === 'hi' ? `${a.list} Excel में भेजो` : `Send ${a.list} as Excel` },
});
NEST.each = ['do']; NEST.confirm = ['yes', 'no'];
ACT_GROUPS[1][1].push('back', 'confirm', 'validate');
ACT_GROUPS[2][1].push('calc', 'itemSet', 'itemTick', 'itemDel');
ACT_GROUPS[3][1].push('each');
ACT_GROUPS.push([['Internet & money', 'इंटरनेट और पैसा'], ['fetch', 'pay', 'export']]);
{ const i = ACT_GROUPS[0][1].indexOf('web'); if (i > -1) { ACT_GROUPS[0][1].splice(i, 1); ACT_GROUPS[4][1].push('web'); } }

/* ---------- maths, kept safe ---------- */
function evalMath(s) {
  const t = String(s).replace(/,/g, '').replace(/₹/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/(\d+(?:\.\d+)?)\s*%\s*of/g, '($1/100)*').replace(/%/g, '/100');
  if (!/^[\d+\-*/().\s]*$/.test(t) || !t.trim()) return NaN;
  try { return Function('return (' + t + ')')(); } catch (_) { return NaN; }
}
function rawOf(data, key) { const b = boxOf(data, key); if (b) return b.v; const m = key.split(' · '); const it = data._item; if ((m[0] === 'this' || m[0] === 'यह') && it) return it.row[m[1]]; return ''; }
const daysUntil = v => { const d = new Date(v + 'T00:00'), t = new Date(todayISO() + 'T00:00'); return isNaN(d) ? NaN : Math.round((d - t) / 864e5); };
const ageFrom = v => { const d = new Date(v + 'T00:00'), n = new Date(); if (isNaN(d)) return NaN; let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };

/* ---------- tokens for "this item" and "me" ---------- */
function moreTokens(data, lang) {
  const hi = lang === 'hi', out = [], it = data._item;
  if (it) {
    it.list.cols.filter(c => c.kind !== 'photo').forEach(c => out.push([`{this · ${c.n}}`, `${hi ? 'यह' : 'This'} · ${c.n}`]));
    data.lists.forEach(l2 => { if (!l2.cols.some(c => c.kind === 'link' && c.to === it.list.name)) return;
      out.push([`{this · ${l2.name} · ${TK.count[hi ? 1 : 0]}}`, `${hi ? 'इसके' : 'Its'} ${l2.name} · ${TK.count[hi ? 1 : 0]}`]);
      l2.cols.filter(c => c.kind === 'num').forEach(c => out.push([`{this · ${l2.name} · ${c.n} ${TK.total[hi ? 1 : 0]}}`, `${hi ? 'इसके' : 'Its'} ${l2.name} · ${c.n} ${TK.total[hi ? 1 : 0]}`])); });
  }
  if (data._me) out.push(['{Me · Name}', hi ? 'मेरा नाम' : 'My name'], ['{Me · Phone}', hi ? 'मेरा फ़ोन' : 'My phone']);
  return out;
}
const setMe = (data, me) => Object.defineProperty(data, '_me', { value: me || null, writable: true, configurable: true, enumerable: false });

/* ---------- lists: rows, cards, grid ---------- */
const initials = n => String(n).split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
const avCol = n => ['#FFE1D6', '#FFEFB8', '#E7F2B5', '#CFF1E2', '#D3EAF8', '#DCE1FF', '#EADFFF', '#FFDCEB'][[...String(n)].reduce((s, c) => s + c.charCodeAt(0), 0) % 8];
function listRows(el, mode, rt, opt) {
  const data = opt.data, lang = opt.lang, l = listOf(data, el.list), play = mode === 'play';
  const tc = el.title || titleCol(l), sc = el.sub, pc = el.pic === '' ? (el.look !== 'rows' ? (l.cols.find(c => c.kind === 'photo') || {}).n : null) : el.pic;
  let rows = l.rows.slice();
  if (el.only === 'ticked') rows = rows.filter(r => r.done); else if (el.only === 'not') rows = rows.filter(r => !r.done);
  else if (el.only === 'linked') rows = data._item ? linkedRows(data, l, data._item) : [];
  const q = play && rt && rt.search ? rt.search[el.id] : '';
  if (q) rows = rows.filter(r => l.cols.some(c => String(cellText(data, l, r, c.n, lang)).toLowerCase().includes(q.toLowerCase())));
  if (el.sort === 'az') rows.sort((a, b) => String(cellText(data, l, a, tc, lang)).localeCompare(String(cellText(data, l, b, tc, lang))));
  else if (el.sort === 'big') { const nc = (l.cols.find(c => c.n === sc && c.kind === 'num') || l.cols.find(c => c.kind === 'num') || {}).n; rows.sort((a, b) => (+b[nc] || 0) - (+a[nc] || 0)); }
  else if (el.sort !== 'old') rows.reverse();
  const hi = lang === 'hi';
  if (!rows.length) return `<div class="none"><span>${q ? (hi ? 'कुछ नहीं मिला' : 'Nothing found') : (hi ? 'अभी कुछ नहीं' : 'Nothing here yet')}</span></div>`;
  const T = (r, c) => esc(c ? cellText(data, l, r, c, lang) ?? '' : '');
  const R = r => el.right ? esc(fill(el.right, withItem(data, { list: l, row: r }), lang)).replace(/₹\s?-/g, '−₹') : '';
  const av = (r, cls = '') => { const u = pc && r[pc], nm = cellText(data, l, r, tc, lang) || '?'; return u ? `<span class="av ${cls}" style="background-image:url('${u}')"></span>` : `<span class="av ini ${cls}" style="background:${avCol(nm)}">${esc(initials(nm))}</span>`; };
  const cb = r => el.tick ? `<span class="cb" data-ptick="${el.id}|${r.id}">${ic('check')}</span>` : '';
  const x = r => el.del ? `<span class="x" data-pdel="${el.id}|${r.id}">${ic('close', 'xs')}</span>` : '';
  const tap = el.acts.length ? 'tap' : '', look = el.look || 'rows';
  return rows.map(r => {
    const id = `data-row="${el.id}|${r.id}"`, right = R(r);
    if (look === 'grid') return `<div class="gcard ${tap} ${r.done ? 'done' : ''}" ${id}>${av(r, 'big')}<span class="t">${T(r, tc)}</span>${right || sc ? `<b class="rt">${right || T(r, sc)}</b>` : ''}</div>`;
    if (look === 'cards') return `<div class="card ${tap} ${r.done ? 'done' : ''}" ${id}>${cb(r)}${pc ? av(r) : ''}<div class="tx"><span class="t">${T(r, tc)}</span>${sc ? `<span class="s2">${T(r, sc)}</span>` : ''}</div>${right ? `<b class="rt ${/^[−-]/.test(right) ? 'neg' : ''}">${right}</b>` : ''}${x(r)}${tap ? `<span class="chev">${ic('chev', 'xs')}</span>` : ''}</div>`;
    return `<div class="row ${tap} ${r.done ? 'done' : ''}" ${id}>${cb(r)}${pc ? av(r, 'sm') : ''}<span class="t">${T(r, tc)}</span>${sc ? `<span class="s">${T(r, sc)}</span>` : ''}${right ? `<span class="s">${right}</span>` : ''}${x(r)}</div>`;
  }).join('');
}
function listInner(el, mode, rt, opt) {
  const l = listOf(opt.data, el.list), fc = fontCSS(el.font, el.bold), hi = opt.lang === 'hi';
  const st = `${fc};font-size:${el.size}px;color:${el.color};background:${el.bg};border-radius:${el.radius}px`;
  if (!l) return `<div class="e-list" style="${st}"><div class="none">${ic('list')}<span>${hi ? 'कौन सी सूची दिखानी है, चुनो' : 'Pick a list to show'}</span></div></div>`;
  const play = mode === 'play', q = play && rt && rt.search ? rt.search[el.id] || '' : '';
  return `<div class="e-list look-${el.look || 'rows'}" style="${st}">${el.search ? `<div class="l-search">${ic('search', 'sm')}${play ? `<input data-lsearch="${el.id}" value="${esc(q)}" placeholder="${hi ? 'खोजो' : 'Search'}">` : `<span>${hi ? 'खोजो' : 'Search'}</span>`}</div>` : ''}<div class="rows">${listRows(el, mode, rt, opt)}</div></div>`;
}

/* ---------- drawing the new parts ---------- */
const BARS = [6, 12, 18, 10, 22, 14, 8, 20, 16, 9, 24, 12, 7, 18, 11, 15, 6, 13];
{
  const base = elInner;
  elInner = function (el, mode, rt, opt = {}) {
    const play = mode === 'play', b = el.box ? boxOf(opt.data, el.box) : null, val = b ? b.v : '', fc = el.font ? fontCSS(el.font, el.bold) : '';
    if (el.type === 'list') return listInner(el, mode, rt, opt);
    if (el.type === 'voice') {
      const rec = play && rt && rt.rec === el.id, bars = BARS.map((h, i) => `<i style="height:${h}px;animation-delay:${i * 60}ms"></i>`).join('');
      return `<div class="e-voice ${rec ? 'rec' : ''} ${val && !rec ? 'has' : ''}" data-pid="${el.id}" style="${fc};font-size:${el.size}px;color:${el.color};background:${el.bg};border-radius:${el.radius}px;--a:${el.accent}">
        <span class="vb">${ic(val && !rec ? 'play' : 'speak')}</span>${rec ? `<span class="wave live">${bars}</span><b data-rec>0:00</b>` : val ? `<span class="wave">${bars}</span><b>${esc(val)}</b>` : `<span class="vt">${esc(el.text)}</span>`}</div>`;
    }
    if (el.type === 'scan') return `<div class="e-scan ${val ? 'has' : ''}" data-pid="${el.id}" style="${fc};font-size:${el.size}px;color:${el.color};background:${el.bg};border-radius:${el.radius}px">${val ? `${ic('check')}<b>${esc(val)}</b><span>${opt.lang === 'hi' ? 'फिर स्कैन करने के लिए छुओ' : 'Tap to scan again'}</span>` : `<span class="vf"></span>${ic('qr')}<span>${esc(el.text)}</span>`}</div>`;
    if (el.type === 'video') { const on = play && rt && rt.vid === el.id; return `<div class="e-video ${on ? 'on' : ''}" data-pid="${el.id}" style="background-image:url('${el.src}');border-radius:${el.radius}px"><span class="vplay">${ic(on ? 'sound' : 'play')}</span><span class="vt">${esc(el.title)}</span><span class="vd">2:14</span>${on ? '<span class="vbar"><i></i></span>' : ''}</div>`; }
    return base(el, mode, rt, opt);
  };
}
{ // a friendly red line under a part when its rule is broken
  const base = elHTML;
  elHTML = function (el, mode, opt = {}) {
    let h = base(el, mode, opt);
    const bad = mode === 'play' && opt.rt && opt.rt.bad && opt.rt.bad[el.id];
    if (bad) h = h.replace('class="el ', 'class="el bad ').replace(/<\/div>$/, `<span class="el-err">${esc(bad)}</span></div>`);
    return h;
  };
}

/* ---------- rules ---------- */
function ruleFail(e, b, hi) {
  const r = e.rules || {}, v = b ? b.v : '', s = String(v ?? '').trim();
  if (r.req && (s === '' || v === false || s === 'false')) return r.msg || (hi ? 'यह भरना ज़रूरी है' : 'Please fill this in');
  if (s === '') return null;
  if (r.kind === 'phone' && s.replace(/\D/g, '').length !== 10) return r.msg || (hi ? '10 अंकों का फ़ोन नंबर लिखो' : 'Needs a 10-digit phone number');
  if (r.kind === 'pin' && !/^\d{6}$/.test(s)) return r.msg || (hi ? '6 अंकों का पिन कोड' : 'Needs a 6-digit PIN code');
  if (r.kind === 'name' && s.length < 2) return r.msg || (hi ? 'पूरा नाम लिखो' : 'Write the full name');
  if (r.min != null && r.min !== '' && +v < +r.min) return r.msg || (hi ? `कम से कम ${r.min}` : `Must be at least ${r.min}`);
  if (r.max != null && r.max !== '' && +v > +r.max) return r.msg || (hi ? `ज़्यादा से ज़्यादा ${r.max}` : `Must be at most ${r.max}`);
  return null;
}
P.validatePage = function () {
  const rt = this.S.rt, d = DATA(rt.app), pg = rt.app.pages[rt.page], bad = {};
  pg.els.forEach(e => { if (!e.rules || !ASKS.includes(e.type)) return; const m = ruleFail(e, boxOf(d, e.box), this.S.lang === 'hi'); if (m) bad[e.id] = m; });
  const had = rt.bad && Object.keys(rt.bad).length; rt.bad = bad;
  if (Object.keys(bad).length) { this.refreshPlay(true); this.screen.classList.add('buzzing'); setTimeout(() => this.screen.classList.remove('buzzing'), 300); try { navigator.vibrate && navigator.vibrate(120); } catch (_) {} return false; }
  if (had) this.refreshPlay(true);
  return true;
};

/* ---------- running the new steps ---------- */
P.goBack = function () { const rt = this.S.rt, prev = (rt.stack || []).pop(); if (prev == null) return; rt.page = prev; rt.bad = {}; this.pcache = {}; this.render(); };
P.doMore = async function (a, depth, ctx, W, F) {
  const rt = this.S.rt, d = DATA(rt.app), it = ctx || rt.item;
  switch (a.k) {
    case 'calc': {
      const b = boxOf(d, a.box); if (!b) return; setCtx(d, it);
      let v = a.mode === 'days' ? daysUntil(rawOf(d, a.d)) : a.mode === 'age' ? ageFrom(rawOf(d, a.d)) : a.mode === 'today' ? todayISO() : evalMath(F(a.f));
      b.v = b.kind === 'num' ? (isFinite(v) ? Math.round(v * 100) / 100 : 0) : String(v);
      this.refreshPlay(); return W(60);
    }
    case 'each': {
      const l = listOf(d, a.list); if (!l) return;
      const rows = l.rows.filter(r => a.only === 'ticked' ? r.done : a.only === 'not' ? !r.done : true);
      for (const r of rows) if (await this.run(a.do, depth + 1, { list: l, row: r }) === STOP) return STOP;
      this.refreshPlay(true); return;
    }
    case 'itemSet': { if (!it) return; const c = it.list.cols.find(c => c.n === a.col), v = F(a.v); it.row[a.col] = c && c.kind === 'num' ? +String(v).replace(/,/g, '') || 0 : v; this.refreshPlay(true); return W(60); }
    case 'itemTick': if (!it) return; it.row.done = a.v === 'tick' ? true : a.v === 'untick' ? false : !it.row.done; this.refreshPlay(true); return W(60);
    case 'itemDel': { if (!it) return; it.list.rows = it.list.rows.filter(r => r !== it.row); if (!ctx) { this.goBack(); return W(100); } return; }
    case 'confirm': { this.S.dialog = { k: 'confirm', text: F(a.v) }; this.paintDialog(); const yes = await new Promise(r => { this._confirm = r; }); return this.run(yes ? a.yes : a.no, depth + 1, ctx); }
    case 'validate': return this.validatePage() ? W(10) : STOP;
    case 'back': this.goBack(); return W(100);
    case 'fetch': { const S = FETCH[a.src] || FETCH.weather; this.bubble(`${S.e} ${this.S.lang === 'hi' ? 'इंटरनेट से ला रहे हैं…' : 'Getting ' + S.n[0].toLowerCase() + '…'}`); await W(900); const b = boxOf(d, a.box); if (b) b.v = S.v(a.q || S.q); this.refreshPlay(); return; }
    case 'pay': { this.S.dialog = { k: 'pay', amt: F(a.amt), to: F(a.to), upi: a.upi }; this.paintDialog(); const ok = await new Promise(r => { this._pay = r; }); return ok ? W(200) : STOP; }
    case 'export': { const l = listOf(d, a.list); this.S.dialog = { k: 'share', text: `📄 ${a.list}.xlsx · ${l ? l.rows.length : 0} ${this.S.lang === 'hi' ? 'लाइनें' : 'rows'}` }; this.paintDialog(); return this.waitDialog(); }
  }
};

/* parts you tap in Play: voice, scanner, video */
P.tapPart = function (el, pid) {
  const rt = this.S.rt, d = DATA(rt.app), b = el.box && (boxOf(d, el.box) || this.ensureBoxIn(d, el.box, BOX_KIND[el.type]));
  if (el.type === 'voice') {
    if (rt.rec === el.id) { clearInterval(rt.recIv); rt.rec = null; b.v = `0:${String(Math.max(1, rt.recS)).padStart(2, '0')}`; this.refreshPlay(true); if (el.acts.length) this.run(el.acts); return true; }
    if (b.v) { playSound('tune'); this.bubble('▶ ' + (this.S.lang === 'hi' ? 'आवाज़ नोट चल रहा है' : 'Playing voice note') + ' · ' + b.v); return true; }
    rt.rec = el.id; rt.recS = 0; this.refreshPlay(true);
    rt.recIv = setInterval(() => { rt.recS++; const n = this.screen.querySelector('[data-rec]'); if (n) n.textContent = `0:${String(rt.recS).padStart(2, '0')}`; if (rt.recS >= 59) this.tapPart(el, pid); }, 1000);
    this.cleanups.push(() => clearInterval(rt.recIv)); return true;
  }
  if (el.type === 'scan') {
    this.S.dialog = { k: 'scan' }; this.paintDialog();
    setTimeout(() => { if (this.S.screen !== 'play') return; b.v = '8 901030 865278'; this.S.dialog = null; this.screen.querySelectorAll('.sys').forEach(o => o.remove()); playSound('ding'); try { navigator.vibrate && navigator.vibrate(60); } catch (_) {} this.refreshPlay(true); this.bubble('✅ ' + (this.S.lang === 'hi' ? 'स्कैन हो गया' : 'Scanned')); if (el.acts.length) this.run(el.acts); }, 1700);
    return true;
  }
  if (el.type === 'video') { rt.vid = rt.vid === el.id ? null : el.id; this.refreshPlay(true); if (el.acts.length) this.run(el.acts); return true; }
  return false;
};
P.ensureBoxIn = function (d, name, kind) { const b = { name, kind, v: '' }; d.boxes.push(b); return b; };

/* typing in Play: search boxes and the sign-in screen */
P.playInputMore = function (e) {
  const t = e.target, rt = this.S.rt;
  if (t.dataset.lsearch) {
    const id = t.dataset.lsearch, el = rt.app.pages[rt.page].els.find(x => x.id === id); rt.search[id] = t.value;
    const n = this.screen.querySelector(`#stage .el[data-id="${id}"] .rows`); if (n) n.innerHTML = listRows(el, 'play', rt, { data: setCtx(DATA(rt.app), rt.item), lang: this.S.lang });
    return true;
  }
  if (t.dataset.gin) { (rt.signIn || (rt.signIn = {}))[t.dataset.gin] = t.value; return true; }
  return false;
};

/* ---------- Play: pages that scroll, top bar, tabs, pop-ups, lock + sign-in ---------- */
const tabsHTML = (app, cur, act) => `<div class="tabs">${app.pages.map((p, i) => [p, i]).filter(([p]) => !p.popup && p.tab !== false).map(([p, i]) => `<button class="${i === cur ? 'on' : ''}" data-a="${act}:${i}"><span>${p.icon || '📄'}</span>${esc(String(p.name || 'Page ' + (i + 1)).replace(/\{.*?\}/g, '').trim() || 'Page')}</button>`).join('')}</div>`;
{
  const start = P.startPlay;
  P.startPlay = function (app, from = 'editor', silent = false) {
    start.call(this, app, from, silent);
    const rt = this.S.rt; Object.assign(rt, { stack: [], item: null, bad: {}, search: {} });
    rt.gate = app.signin && !app.me ? 'signin' : app.lock ? 'lock' : null;
    if (rt.gate) this.render(); else this.afterGate();
  };
}
P.afterGate = function () {
  const rt = this.S.rt, app = rt.app, d = DATA(app);
  const sims = app.sim || d.lists.filter(l => l.shared).map(l => ({ list: l.name, row: { [titleCol(l)]: 'Bread', ...(l.cols.some(c => c.n === 'Added by') ? { 'Added by': 'Didi' } : {}) } }));
  if (!sims.length) return;
  this.later(() => {
    if (this.S.screen !== 'play' || this.S.rt !== rt) return;
    sims.forEach(s => { const l = listOf(d, s.list); if (!l) return; l.rows.push({ id: 'r' + nid(), ...s.row }); this.notify(`${s.row['Added by'] || 'Didi'} ${this.S.lang === 'hi' ? 'ने जोड़ा' : 'added'} “${s.row[titleCol(l)]}”`); });
    this.refreshPlay(true);
  }, 5500);
};
P.vPlay = function () {
  const rt = this.S.rt, app = rt.app, d = DATA(app), lang = this.S.lang, hi = lang === 'hi', tr = app.tricks || {};
  setCtx(d, rt.item); setMe(d, app.me);
  if (rt.gate) return this.vGate();
  const p = app.pages[rt.page], under = p.popup ? app.pages[rt.under ?? 0] : null, main = under || p, opt = { rt, data: d, lang };
  const pret = [];
  if (tr.shake && tr.shake.length) pret.push(`<button data-a="shake">${ic('shake', 'sm')} ${this.t('pretendShake')}</button>`);
  if (tr.every && tr.every.length && (tr.everySecs || 3600) >= 60) pret.push(`<button data-a="pretend:every">${ic('repeat', 'sm')} ${hi ? 'मानो समय बीत गया' : 'Pretend ' + everyName(tr.everySecs || 3600, false).replace('every ', 'an ').replace('an minute', 'a minute') + ' passed'}</button>`);
  if (tr.daily && tr.daily.length) pret.push(`<button data-a="pretend:daily">${ic('bell', 'sm')} ${hi ? 'मानो ' + (tr.dailyAt || '08:00') + ' बजे' : 'Pretend it’s ' + (tr.dailyAt || '08:00')}</button>`);
  const tabs = app.tabs && !main.popup;
  const view = `<div class="pl-scroll"><div class="pl-stage" ${under ? '' : 'id="stage"'} style="height:${this.pgH(main)}px">${pageHTML(main, 'play', under ? { ...opt, rt: { ...rt, hidden: {}, bad: {} } } : opt)}</div><div style="height:${84 + this.pgH(main) * 1.125 + (tabs ? 76 : 24)}px"></div></div>`;
  const top = main.top ? `<div class="pl-top" style="${bgCSS(main.bg)}">${(rt.stack || []).length && !under ? `<button data-a="back" aria-label="Back">${ic('back')}</button>` : '<span style="width:12px"></span>'}<b>${esc(fill(main.name || '', d, lang))}</b></div>` : '';
  let h = `<div class="pl" style="${bgCSS(main.bg)}">${view}${top}${tabs ? tabsHTML(app, under ? rt.under : rt.page, 'tabGo').replace('class="tabs"', 'class="tabs pl-tabs"') : ''}`;
  if (under) h += `<div class="pl-scrim" data-a="back"></div><div class="pl-pop" style="${bgCSS(p.bg)};height:${Math.min(690, this.pgH(p) * 1.125 + 36)}px"><span class="grab"></span><div class="pl-stage" id="stage" style="height:${this.pgH(p)}px;top:26px">${pageHTML(p, 'play', opt)}</div></div>`;
  return h + `<div class="flash" id="flash"></div><button class="pl-x" data-a="exitPlay" aria-label="Close">${ic('close', 'sm')}</button>${pret.length ? `<div class="pl-pretend" style="bottom:${tabs ? 96 : 30}px">${pret.join('')}</div>` : ''}</div>`;
};
P.vGate = function () {
  const rt = this.S.rt, app = rt.app, hi = this.S.lang === 'hi';
  const head = `<div class="g-app" style="background:${app.iconBg}">${app.icon}</div><b class="g-name">${esc(app.name)}</b>`;
  if (rt.gate === 'lock') {
    const n = (rt.pin || '').length;
    return `<div class="gate">${head}<span class="g-sub">${hi ? 'अपना PIN डालो' : 'Enter your PIN'}</span><div class="dots">${[0, 1, 2, 3].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>
      <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'fp', 0, 'del'].map(k => `<button data-a="gatePin:${k}">${k === 'fp' ? ic('fingerprint') : k === 'del' ? ic('back') : k}</button>`).join('')}</div>
      <small>${hi ? 'मॉकअप: कोई भी 4 अंक, या फ़िंगरप्रिंट' : 'Mockup: any 4 digits, or the fingerprint'}</small><button class="pl-x" data-a="exitPlay">${ic('close', 'sm')}</button></div>`;
  }
  const si = rt.signIn || (rt.signIn = { name: 'Ramesh', phone: '98765 43210' });
  if (rt.signStep === 2) return `<div class="gate light">${head}<span class="g-sub">${hi ? 'कोड भेजा' : 'We sent a code to'} +91 ${esc(si.phone)}</span>
      <div class="otp">${'4829'.split('').map((c, i) => `<i style="animation-delay:${300 + i * 260}ms">${c}</i>`).join('')}</div><span class="g-ok">${ic('check', 'sm')} ${hi ? 'अपने-आप भर गया' : 'Filled in by itself'}</span>
      <button class="btn pri full" data-a="gateSign:done">${hi ? 'आगे' : 'Continue'}</button><small>${hi ? 'साइन-इन ' + BRAND.name + ' चलाता है। ऐप बनाने वाले को आपका कोड नहीं दिखता।' : 'Sign-in is run by ' + BRAND.name + '. The person who made this app never sees your code.'}</small><button class="pl-x" data-a="exitPlay">${ic('close', 'sm')}</button></div>`;
  return `<div class="gate light">${head}<span class="g-sub">${hi ? 'शुरू करने के लिए साइन इन करो' : 'Sign in to start'}</span>
      <label class="lbl">${hi ? 'आपका नाम' : 'Your name'}</label><input class="inp" data-gin="name" value="${esc(si.name)}">
      <label class="lbl" style="margin-top:12px">${hi ? 'फ़ोन नंबर' : 'Phone number'}</label><div class="ph-in"><span>+91</span><input class="inp" data-gin="phone" value="${esc(si.phone)}" inputmode="tel"></div>
      <button class="btn pri full" style="margin-top:18px" data-a="gateSign:code">${hi ? 'कोड भेजो' : 'Send code'}</button><small>${hi ? BRAND.name + ' एक SMS कोड भेजेगा। कोई पासवर्ड नहीं।' : BRAND.name + ' sends a one-time SMS code. No passwords.'}</small><button class="pl-x" data-a="exitPlay">${ic('close', 'sm')}</button></div>`;
};
P.vDialogMore = function (d) {
  const hi = this.S.lang === 'hi';
  if (d.k === 'confirm') return `<div class="scrim"></div><div class="dialog"><div style="font-size:17px;font-weight:600;line-height:1.35;margin:4px 0 18px">${esc(d.text)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn sec" data-a="confirmAns:no">${hi ? 'नहीं' : 'No'}</button><button class="btn pri" data-a="confirmAns:yes">${hi ? 'हाँ' : 'Yes'}</button></div></div>`;
  if (d.k === 'scan') return `<div class="sys scan-sys"><div class="vf-big"><i></i><i></i><i></i><i></i><span class="laser"></span></div><span>${hi ? 'QR या बारकोड के सामने रखो' : 'Point at a QR code or barcode'}</span><button data-a="close" class="pl-x" style="position:absolute">${ic('close', 'sm')}</button></div>`;
  if (d.k === 'pay') {
    let q = ''; for (let i = 0; i < 21; i++) for (let j = 0; j < 21; j++) { const fin = (i < 7 && j < 7) || (i < 7 && j > 13) || (i > 13 && j < 7); const on = fin ? (i % 6 === 0 || j % 6 === 0 || (i % 6 > 1 && i % 6 < 5 && j % 6 > 1 && j % 6 < 5)) : ((i * 7 + j * 13 + i * j) % 3 === 0); if (on) q += `<rect x="${j}" y="${i}" width="1" height="1"/>`; }
    return `<div class="scrim"></div><div class="sheet paysh" style="z-index:46"><div class="grab"></div><div style="text-align:center;padding:4px 20px 0">
      <div class="t-2 sm">${hi ? 'भुगतान' : 'Pay'} ${esc(d.to)}</div><div style="font:700 40px var(--f);letter-spacing:-1px;margin:2px 0 12px">₹${esc(d.amt)}</div>
      <svg viewBox="-1 -1 23 23" class="qr">${q}</svg><div class="t-2 xs" style="margin:8px 0 14px">${esc(d.upi || 'shop@upi')} · ${hi ? 'किसी भी UPI ऐप से स्कैन करो' : 'Scan with any UPI app'}</div>
      <div style="display:flex;justify-content:center;gap:8px;margin-bottom:16px">${['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(n => `<span class="pill">${n}</span>`).join('')}</div>
      <button class="btn pri full" data-a="payAns:yes">${ic('check', 'sm')} ${hi ? 'पैसे मिल गए' : 'Payment received'}</button><button class="btn plain full" data-a="payAns:no">${hi ? 'रद्द करो' : 'Cancel'}</button>
      <p class="t-3 xs" style="margin-top:8px">${hi ? 'पैसा सीधे आपके UPI में जाता है। ' + BRAND.name + ' उसे छूता नहीं।' : 'Money goes straight to your UPI ID. ' + BRAND.name + ' never touches it.'}</p></div></div>`;
  }
  return '';
};

/* ---------- editor: preview "this item", chrome on the canvas ---------- */
P.editCtx = function () {
  const d = DATA(this.app), pg = this.pg, l = pg.item && listOf(d, pg.item);
  setCtx(d, l && l.rows.length ? { list: l, row: l.rows[0] } : null);
  setMe(d, this.app.signin ? this.app.me || { Name: 'Ramesh', Phone: '98765 43210' } : null);
};
P.cvChrome = function () {
  const a = this.app, pg = this.pg, hi = this.S.lang === 'hi'; let h = '';
  const D = DATA(a), it = D._item, chip = pg.item ? `<span class="cv-item">${ic('table', 'xs')} ${hi ? 'उदाहरण' : 'Showing'}: ${esc(it ? String(cellText(D, it.list, it.row, titleCol(it.list), this.S.lang)) : '—')}</span>` : '';
  if (pg.top) h += `<div class="cv-top" style="${bgCSS(pg.bg)}">${ic('back', 'sm')}<b>${esc(fill(pg.name || '', D, this.S.lang))}</b>${chip}</div>`;
  else if (chip) h += chip.replace('cv-item', 'cv-item low');
  if (pg.popup) h += `<div class="cv-pop"><span></span>${hi ? 'पॉप-अप पेज' : 'Pop-up page'}</div>`;
  if (false) h += `<div class="cv-item">${ic('table', 'xs')} ${hi ? 'उदाहरण' : 'Showing'}: ${esc(String((DATA(a)._item || {}).row ? cellText(DATA(a), DATA(a)._item.list, DATA(a)._item.row, titleCol(DATA(a)._item.list), this.S.lang) : '—'))}</div>`;
  if (a.tabs && !pg.popup) h += tabsHTML(a, this.S.page, 'edPage');
  return h;
};

/* ---------- editor sheets ---------- */
const THEMES = [
  { n: 'Clean', bg: '#FFFFFF', main: '#111114', text: '#111114', soft: '#F1F1F4', on: '#FFFFFF' },
  { n: 'Lemon', bg: '#FBFDD8', main: '#324E90', text: '#324E90', soft: '#FFFFFF', on: '#FFFFFF' },
  { n: 'Night', bg: '#0B132B', main: '#5BC0BE', text: '#FFFFFF', soft: '#1C2541', on: '#0B132B' },
  { n: 'Sky', bg: '#EAF4FB', main: '#53A2C7', text: '#324E90', soft: '#FFFFFF', on: '#FFFFFF' },
  { n: 'Rose', bg: '#FFF1F0', main: '#E5484D', text: '#3B1D1D', soft: '#FFFFFF', on: '#FFFFFF' },
  { n: 'Leaf', bg: '#F3F8E6', main: '#1F9D63', text: '#1E3A1E', soft: '#FFFFFF', on: '#FFFFFF' },
];
const togRow = (act, icon, title, sub, on, color = 'var(--accent)') => `<div class="gi" data-a="${act}">${icon ? `<span class="gic" style="background:${tint(color.startsWith('#') ? color : '#3366FF', .12)};color:${color}">${ic(icon, 'sm')}</span>` : ''}<span class="gt"><b>${title}</b>${sub ? `<span>${sub}</span>` : ''}</span><span class="toggle ${on ? 'on' : ''}"></span></div>`;
P.vSheetMore = function (sh, wrap, head) {
  const S = this.S, hi = S.lang === 'hi', a = this.app, el = this.el;
  if (sh.k === 'appset') return wrap(head(hi ? 'ऐप सेटिंग' : 'App settings') + `
    <div class="group"><div class="gi" data-a="sheet:name"><span class="app-ic" style="background:${a.iconBg};width:36px;height:36px;font-size:19px;border-radius:10px">${a.icon}</span><span class="gt"><b>${esc(a.name)}</b><span>${hi ? 'नाम और आइकन' : 'Name and icon'}</span></span>${ic('chev', 'sm')}</div></div>
    <div class="add-sect" style="margin-top:18px">${hi ? 'रंग-रूप' : 'Look'} <span class="t-3">· ${hi ? 'पूरा ऐप एक साथ बदलो' : 'changes the whole app at once'}</span></div>
    <div class="themes">${THEMES.map((t, i) => `<button class="theme ${a.theme === i ? 'on' : ''}" data-a="appTheme:${i}"><span style="background:${t.bg}"><i style="background:${t.main}"></i><i style="background:${t.soft}"></i></span>${t.n}</button>`).join('')}</div>
    <div class="add-sect" style="margin-top:18px">${hi ? 'स्क्रीन' : 'Screens'}</div>
    <div class="group">${togRow('appTog:tabs', 'tabs', hi ? 'नीचे टैब' : 'Tabs at the bottom', hi ? 'पेज टैब बन जाते हैं' : 'Main pages become tabs', a.tabs)}</div>
    <div class="add-sect" style="margin-top:18px">${hi ? 'सुरक्षा' : 'Privacy & safety'}</div>
    <div class="group">${togRow('appTog:lock', 'lock', hi ? 'PIN या फ़िंगरप्रिंट से लॉक' : 'Lock with PIN or fingerprint', hi ? 'खोलते समय पूछेगा' : 'Asked every time it opens', a.lock, '#111114')}
      ${togRow('appTog:backup', 'cloud', hi ? 'रोज़ बैकअप' : 'Back up every day', a.backup ? (hi ? 'आखिरी बैकअप: आज 9:41 · ' + BRAND.cloud : 'Last backup: today, 9:41 · ' + BRAND.cloud) : (hi ? 'फ़ोन खो जाए तो भी डेटा बचेगा' : 'Keeps data safe if the phone is lost'), a.backup, '#0284C7')}</div>
    <div class="add-sect" style="margin-top:18px">${hi ? 'लोग' : 'People'}</div>
    <div class="group">${togRow('appTog:signin', 'user', hi ? 'फ़ोन नंबर से साइन इन' : 'People sign in with their phone', hi ? 'शेयर की गई सूचियों के लिए ज़रूरी' : 'Needed for shared lists. ' + BRAND.name + ' sends the code.', a.signin, '#7C3AED')}</div>
    <div class="ex" style="margin:16px 16px 0">${ic('cloud', 'sm')}<span>${hi ? 'इंटरनेट, साइन-इन, बैकअप और शेयरिंग ' + BRAND.name + ' चलाता है। सेट-अप करने को कुछ नहीं।' : 'Internet, sign-in, backups and sharing are run by ' + BRAND.name + '. There’s nothing to set up.'}</span></div>`, false);
  if (sh.k === 'rules') {
    const r = el.rules || {};
    return wrap(head(hi ? 'नियम' : 'Rules') + `<p class="t-2 sm pad" style="margin:-6px 4px 14px">${hi ? 'गलत भरा तो नीचे लाल लाइन दिखेगी और सेव नहीं होगा।' : 'If it’s filled in wrong, a red line shows under it and nothing is saved.'}</p>
      <div class="group">${togRow('rule:req', 'check', hi ? 'भरना ज़रूरी' : 'Must be filled in', '', r.req, '#E5484D')}</div>
      ${el.type === 'input' ? `<div class="add-sect" style="margin-top:16px">${hi ? 'किस तरह का' : 'What kind'}</div><div class="pad chips">${[['', hi ? 'कुछ भी' : 'Anything'], ['name', hi ? 'नाम' : 'A name'], ['phone', hi ? 'फ़ोन नंबर' : 'Phone number'], ['pin', hi ? 'पिन कोड' : 'PIN code']].map(([k, n]) => `<button class="pill ${(r.kind || '') === k ? 'on' : ''}" data-a="rule:kind:${k}">${n}</button>`).join('')}</div>` : ''}
      ${el.type === 'numIn' ? `<div class="pad" style="display:flex;gap:10px;margin-top:16px"><div style="flex:1"><label class="lbl">${hi ? 'कम से कम' : 'At least'}</label><input class="inp" data-in="ruleMin" inputmode="decimal" value="${esc(r.min ?? '')}"></div><div style="flex:1"><label class="lbl">${hi ? 'ज़्यादा से ज़्यादा' : 'At most'}</label><input class="inp" data-in="ruleMax" inputmode="decimal" value="${esc(r.max ?? '')}"></div></div>` : ''}
      <div class="pad" style="margin-top:16px"><label class="lbl">${hi ? 'गलत होने पर क्या कहें (चाहो तो)' : 'What to say when it’s wrong (optional)'}</label><input class="inp" data-in="ruleMsg" value="${esc(r.msg || '')}" placeholder="${esc(ruleFail({ rules: { ...r, req: true } }, null, hi) || '')}">
      <div class="el-err demo">${esc(r.msg || (r.kind ? ruleFail({ rules: { kind: r.kind } }, { v: '1' }, hi) : ruleFail({ rules: { req: true } }, null, hi)) || '')}</div></div>`, false);
  }
  return '';
};
P.pageSettings = function () {
  const S = this.S, hi = S.lang === 'hi', pg = this.pg, d = DATA(this.app);
  const len = pg.h || (pg.popup ? 320 : CH);
  return `<div class="add-sect" style="margin-top:20px">${hi ? 'यह पेज' : 'This page'} · ${S.page + 1}</div>
    <div class="pad"><input class="inp" data-in="pgName" value="${esc(pg.name || '')}" placeholder="${hi ? 'पेज का नाम (टैब और ऊपर की पट्टी में)' : 'Page name (for tabs and the top bar)'}"></div>
    <div class="group" style="margin-top:10px">${togRow('pgTog:top', 'back', hi ? 'ऊपर नाम और वापस बटन' : 'Top bar with name and back', '', pg.top)}
      ${togRow('pgTog:popup', 'pages', hi ? 'पॉप-अप की तरह खुले' : 'Opens as a pop-up', hi ? 'पिछले पेज के ऊपर से आता है' : 'Slides up over the page before', pg.popup)}
      ${this.app.tabs && !pg.popup ? togRow('pgTog:notab', 'tabs', hi ? 'टैब में दिखे' : 'Shown as a tab', '', pg.tab !== false) : ''}</div>
    <div class="add-sect" style="margin-top:14px">${hi ? 'लंबाई (स्क्रॉल होगा)' : 'Length (longer pages scroll)'}</div>
    <div class="pad chips">${(pg.popup ? [[240, 'S'], [320, 'M'], [440, 'L']] : [[540, '1×'], [810, '1½×'], [1080, '2×'], [1620, '3×']]).map(([v, n]) => `<button class="pill ${len === v ? 'on' : ''}" data-a="pgLen:${v}">${n}</button>`).join('')}</div>
    <div class="add-sect" style="margin-top:14px">${hi ? 'यह पेज किसके बारे में है' : 'This page shows one item from'}</div>
    <div class="pad chips"><button class="pill ${!pg.item ? 'on' : ''}" data-a="pgItem:">${hi ? 'कुछ नहीं' : 'Nothing'}</button>${d.lists.map(l => `<button class="pill ${pg.item === l.name ? 'on' : ''}" data-a="pgItem:${esc(l.name)}">${ic('table', 'xs')} ${esc(l.name)}</button>`).join('')}</div>
    ${pg.item ? `<p class="t-2 xs pad" style="margin:8px 4px 0">${hi ? 'किसी सूची की लाइन छूकर यह पेज खोलो। शब्दों में {this · …} उस लाइन से भरेगा।' : 'Open this page by tapping a row in a list. Words with {this · …} fill in from that row.'}</p>` : ''}
    ${this.app.tabs && !pg.popup && pg.tab !== false ? `<div class="add-sect" style="margin-top:14px">${hi ? 'टैब का आइकन' : 'Tab icon'}</div><div class="pad chips">${['🏠', '👥', '📒', '📊', '🛒', '⭐', '⚙️', '📅', '💬'].map(e => `<button class="pill ${pg.icon === e ? 'on' : ''}" data-a="pgIcon:${e}">${e}</button>`).join('')}</div>` : ''}`;
};
P.showsMore = function (el, l) {
  const hi = this.S.lang === 'hi', d = DATA(this.app), pgItem = this.pg.item;
  if (el.type !== 'list') return '';
  const linkable = pgItem && l.cols.some(c => c.kind === 'link' && c.to === pgItem);
  const pills = (prop, opts) => `<div class="chips">${opts.map(([v, n]) => `<button class="pill ${(el[prop] ?? '') === v ? 'on' : ''}" data-a="set:${prop}:${v}">${n}</button>`).join('')}</div>`;
  const rowToks = [...l.cols.filter(c => c.kind !== 'photo').map(c => [`{this · ${c.n}}`, c.n]), ...d.lists.filter(x => x.cols.some(c => c.kind === 'link' && c.to === l.name)).flatMap(x => x.cols.filter(c => c.kind === 'num').map(c => [`{this · ${x.name} · ${c.n} ${TK.total[hi ? 1 : 0]}}`, `${x.name} · ${c.n} ${TK.total[hi ? 1 : 0]}`]))];
  return `<div class="lbl" style="margin-top:20px">${hi ? 'हर आइटम कैसा दिखे' : 'Each item looks like'}</div>
    <div class="looks">${[['rows', hi ? 'लाइनें' : 'Rows'], ['cards', hi ? 'कार्ड' : 'Cards'], ['grid', hi ? 'ग्रिड' : 'Grid']].map(([k, n]) => `<button class="look ${(el.look || 'rows') === k ? 'on' : ''}" data-a="set:look:${k}"><span class="lk lk-${k}"><i></i><i></i><i></i><i></i></span>${n}</button>`).join('')}</div>
    ${l.cols.some(c => c.kind === 'photo') ? `<div class="lbl" style="margin-top:14px">${hi ? 'फ़ोटो' : 'Picture'}</div>${pills('pic', [['', hi ? 'अपने-आप' : 'Automatic'], ...l.cols.filter(c => c.kind === 'photo').map(c => [c.n, c.n])])}` : ''}
    <div class="lbl" style="margin-top:14px">${hi ? 'दाईं ओर (हर आइटम के लिए)' : 'On the right, for each item'}</div><input class="inp sm" data-in="lright" value="${esc(el.right || '')}" placeholder="${hi ? 'जैसे ₹{this · Rupees}' : 'e.g. ₹{this · Rupees}'}">
    <div class="chips" style="margin-top:8px">${rowToks.map(([k, n]) => `<button class="pill tokp sm" data-a="lrTok:${esc(k)}">${esc(n)}</button>`).join('')}</div>
    <div class="lbl" style="margin-top:14px">${hi ? 'कौन से दिखें' : 'Which ones'}</div>${pills('only', [['all', hi ? 'सब' : 'All'], ...(l.tick ? [['not', hi ? 'बिना टिक' : 'Not ticked'], ['ticked', hi ? 'टिक वाले' : 'Ticked']] : []), ...(linkable ? [['linked', hi ? `सिर्फ़ इस ${pgItem} के` : `Only this ${pgItem.replace(/s$/, '')}’s`]] : [])])}
    <div class="lbl" style="margin-top:14px">${hi ? 'क्रम' : 'Order'}</div>${pills('sort', [['new', hi ? 'नए ऊपर' : 'Newest first'], ['old', hi ? 'पुराने ऊपर' : 'Oldest first'], ['az', 'A–Z'], ['big', hi ? 'बड़ा नंबर ऊपर' : 'Biggest first']])}
    <div class="group" style="margin:14px 0 0">${togRow(`set:search:${!el.search}`, 'search', hi ? 'खोजने का डिब्बा' : 'Search box', '', el.search)}</div>`;
};
P.listSheetMore = function (l) {
  const hi = this.S.lang === 'hi';
  return `<div class="group" style="margin-top:14px">${togRow('listShare', 'cloud', hi ? 'लोगों के साथ शेयर' : 'Share with people who use this app', l.shared ? (hi ? 'सबको बदलाव तुरंत दिखेंगे · ' + BRAND.cloud : 'Everyone sees changes live · ' + BRAND.cloud) : (hi ? 'जैसे परिवार की एक सूची' : 'Like one list for the whole family'), l.shared, '#0284C7')}</div>`;
};
P.cellEdit = function (l, r, c) {
  const d = DATA(this.app), k = `cell:${r.id}:${esc(c.n)}`;
  if (c.kind === 'link') { const t = listOf(d, c.to); return `<select data-in="${k}"><option value="">—</option>${t ? t.rows.map(x => `<option value="${x.id}" ${r[c.n] === x.id ? 'selected' : ''}>${esc(x[titleCol(t)] || '')}</option>`).join('') : ''}</select>`; }
  if (c.kind === 'date') return `<input type="date" data-in="${k}" value="${esc(r[c.n] || '')}">`;
  if (c.kind === 'photo') return `<button class="ph-cell" data-a="cellPic:${r.id}:${esc(c.n)}" style="${r[c.n] ? `background-image:url('${r[c.n]}')` : ''}">${r[c.n] ? '' : ic('image', 'xs')}</button>`;
  return `<input data-in="${k}" value="${esc(r[c.n] ?? '')}" ${c.kind === 'num' ? 'inputmode="decimal"' : ''}>`;
};
P.ctxList = function () { const d = DATA(this.app), el = this.el; return (el && el.type === 'list' && listOf(d, el.list)) || (this.pg.item && listOf(d, this.pg.item)) || d.lists[0]; };
P.paramMore = function (a, A, h) {
  const hi = this.S.lang === 'hi', d = DATA(this.app);
  if (A.p === 'calc') {
    const dateKeys = [...d.boxes.filter(b => b.kind === 'text').map(b => [b.name, b.name]), ...(d._item ? d._item.list.cols.filter(c => c.kind === 'date').map(c => [`this · ${c.n}`, `${hi ? 'यह' : 'This'} · ${c.n}`]) : [])];
    let prev = ''; if ((a.mode || 'math') === 'math' && a.f) { const v = evalMath(fill(a.f, d, this.S.lang)); prev = isFinite(v) ? nfmt(Math.round(v * 100) / 100) : '…'; }
    return h.lbl(hi ? 'जवाब किस डिब्बे में?' : 'Answer goes in', 0) + h.boxChips('box')
      + h.lbl(hi ? 'क्या निकालना है?' : 'Work out') + `<div class="seg">${Object.entries(CALC_MODES).map(([k, n]) => `<button class="${(a.mode || 'math') === k ? 'on' : ''}" data-a="aset:mode:${k}">${n[hi ? 1 : 0]}</button>`).join('')}</div>`
      + ((a.mode || 'math') === 'math' ? h.lbl(hi ? 'हिसाब' : 'Sum') + `<input class="inp" data-in="act:f" value="${esc(a.f || '')}" placeholder="{Price} × {Qty}"><div class="keys-row">${['+', '−', '×', '÷', '(', ')', '% of'].map(o => `<button data-a="aTokF:${o}">${o}</button>`).join('')}</div><div class="chips" style="margin-top:8px">${tokensOf(d, this.S.lang).map(([k, n]) => `<button class="pill tokp sm" data-a="aTokF:${esc(k)}">${esc(n)}</button>`).join('')}</div>${prev ? `<div class="ex">${ic('hash', 'sm')}<span>${hi ? 'अभी के हिसाब से' : 'Right now this gives'} <b style="color:var(--text)">${prev}</b></span></div>` : ''}`
        : a.mode === 'today' ? '' : h.lbl(hi ? 'किस तारीख से?' : 'From which date?') + `<div class="chips">${dateKeys.map(([k, n]) => `<button class="pill ${a.d === k ? 'on' : ''}" data-a="aset:d:${esc(k)}">${ic('calendar', 'xs')} ${esc(n)}</button>`).join('')}</div>`);
  }
  if (A.p === 'itemSet') { const l = this.ctxList(); return h.lbl(hi ? 'कौन सा खाना?' : 'Which column?', 0) + `<div class="chips">${(l ? l.cols : []).map(c => `<button class="pill ${a.col === c.n ? 'on' : ''}" data-a="aset:col:${esc(c.n)}">${esc(c.n)}</button>`).join('')}</div>` + h.lbl(hi ? 'नई चीज़' : 'New value') + `<input class="inp" data-in="act:v" value="${esc(a.v ?? '')}">` + h.toks(); }
  if (A.p === 'itemTick') return `<div class="seg">${[['tick', hi ? 'टिक' : 'Tick'], ['untick', hi ? 'टिक हटाओ' : 'Untick'], ['flip', hi ? 'उलटो' : 'Switch']].map(([k, n]) => `<button class="${(a.v || 'flip') === k ? 'on' : ''}" data-a="aset:v:${k}">${n}</button>`).join('')}</div>`;
  if (A.p === 'each') return h.lbl(hi ? 'कौन सी सूची?' : 'Which list?', 0) + h.listChips() + h.lbl(hi ? 'कौन सी लाइनें?' : 'Which rows?') + `<div class="chips">${[['all', hi ? 'सब' : 'All'], ['ticked', hi ? 'टिक वाली' : 'Ticked'], ['not', hi ? 'बिना टिक' : 'Not ticked']].map(([k, n]) => `<button class="pill ${(a.only || 'all') === k ? 'on' : ''}" data-a="aset:only:${k}">${n}</button>`).join('')}</div>`
    + `<div class="ex">${ic('list', 'sm')}<span>${hi ? 'अंदर के कदम हर लाइन के लिए होंगे। वहाँ “यह आइटम” = वो लाइन।' : 'The steps inside happen once for every row. Inside, “this item” means that row.'}</span></div>`;
  if (A.p === 'fetch') return h.lbl(hi ? 'क्या लाना है?' : 'What to get', 0) + `<div class="src-grid">${Object.entries(FETCH).map(([k, s]) => `<button class="${a.src === k ? 'on' : ''}" data-a="aset:src:${k}"><span>${s.e}</span>${s.n[hi ? 1 : 0]}</button>`).join('')}</div>`
    + h.lbl(a.src === 'weather' ? (hi ? 'शहर' : 'City') : a.src === 'mandi' ? (hi ? 'फ़सल' : 'Crop') : (hi ? 'किसका' : 'For')) + `<input class="inp" data-in="act:q" value="${esc(a.q || '')}">` + h.lbl(hi ? 'किस डिब्बे में रखें?' : 'Put it in') + h.boxChips('box')
    + `<div class="ex">${ic('cloud', 'sm')}<span>${hi ? 'ये ' + BRAND.cloud + ' से आता है। कोई API key या सेट-अप नहीं।' : 'This comes from ' + BRAND.cloud + '. No keys, no setup.'}</span></div>`;
  if (A.p === 'pay') return h.lbl(hi ? 'कितने रुपये?' : 'How much (₹)?', 0) + `<input class="inp" data-in="act:amt" value="${esc(a.amt || '')}">` + h.toks()
    + h.lbl(hi ? 'किसे मिलेगा' : 'Paid to') + `<input class="inp" data-in="act:to" value="${esc(a.to || '')}">` + h.lbl(hi ? 'आपकी UPI ID' : 'Your UPI ID') + `<input class="inp" data-in="act:upi" value="${esc(a.upi || '')}" placeholder="name@upi">`
    + `<div class="ex">${ic('rupee', 'sm')}<span>${hi ? 'पैसे सीधे आपके खाते में। रद्द हुआ तो आगे के कदम नहीं होंगे।' : 'Money goes straight to your account. If it’s cancelled, the next steps don’t happen.'}</span></div>`;
  return '';
};
P.checkMore = function (a) {
  const hi = this.S.lang === 'hi', d = DATA(this.app);
  const keys = [...d.boxes.map(b => b.name), ...(d._item ? d._item.list.cols.map(c => `this · ${c.n}`) : [])];
  return `<div class="conds">${(a.more || []).map((c, i) => `<div class="cond"><div class="seg sm">${['and', 'or'].map(j => `<button class="${c.join === j ? 'on' : ''}" data-a="cmJoin:${i}:${j}">${j === 'and' ? (hi ? 'और' : 'and') : (hi ? 'या' : 'or')}</button>`).join('')}</div>
      <div class="cond-r"><select class="inp sm" data-in="cm:${i}:box">${keys.map(k => `<option ${c.box === k ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select><select class="inp sm" data-in="cm:${i}:op">${Object.keys(OPS).map(o => `<option value="${o}" ${c.op === o ? 'selected' : ''}>${OPS[o][hi ? 1 : 0]}</option>`).join('')}</select>${c.op === 'empty' ? '' : `<input class="inp sm" data-in="cm:${i}:v" value="${esc(c.v || '')}">`}<button class="ibtn" data-a="cmDel:${i}">${ic('close', 'sm')}</button></div></div>`).join('')}
    <button class="add-step" style="color:#9333EA" data-a="cmAdd">${ic('plus', 'xs')} ${hi ? 'और / या एक और शर्त' : 'And / or another condition'}</button></div>`;
};
P.actDefaultsMore = function (a) {
  const d = DATA(this.app), hi = this.S.lang === 'hi', num = d.boxes.find(b => b.kind === 'num');
  if (a.k === 'calc') { a.box = (num || this.newBox('Total', 'num')).name; a.mode = 'math'; a.f = ''; }
  if (a.k === 'itemSet') { const l = this.ctxList(); a.col = l ? titleCol(l) : ''; a.v = ''; }
  if (a.k === 'itemTick') a.v = 'flip';
  if (a.k === 'each') { a.list = (d.lists[0] || this.newList()).name; a.only = 'all'; a.do = []; }
  if (a.k === 'confirm') { a.v = hi ? 'पक्का?' : 'Are you sure?'; a.yes = []; a.no = []; }
  if (a.k === 'fetch') { a.src = 'weather'; a.q = 'Lucknow'; a.box = (boxOf(d, 'Weather') || this.ensureBox('Weather', 'text')).name; }
  if (a.k === 'pay') { a.amt = num ? `{${num.name}}` : '100'; a.to = this.app.name; a.upi = 'myshop@upi'; }
  if (a.k === 'export') a.list = (d.lists[0] || this.newList()).name;
};

/* ---------- editor actions + typing ---------- */
P.actMore = function (a, arg) {
  const S = this.S, rt = S.rt, ed = S.screen === 'editor' && S.cur, el = ed ? this.el : null, app = ed ? this.app : null, pg = ed ? this.pg : null;
  const still = (parts = ['sheet', 'cv']) => { if (S.sheet) S.sheet.still = true; return this.paint(parts); };
  switch (a) {
    case 'edPage': S.page = +arg; S.sel = null; S.sheet = null; return this.paint('all');
    case 'tabGo': rt.stack = []; rt.page = +arg; rt.bad = {}; this.pcache = {}; return this.render();
    case 'back': if (S.screen === 'play') return this.goBack(); return;
    case 'sameLook': {
      const props = ['bg', 'color', 'font', 'radius', 'accent', 'bold', 'look', ...(el.type === 'text' ? [] : ['size'])].filter(p => p in el); let n = 0; this.snap();
      app.pages.forEach(p => p.els.forEach(e => { if (e !== el && e.type === el.type) { props.forEach(k => { e[k] = el[k]; }); n++; } }));
      this.paint('all'); const hi = S.lang === 'hi', nm = this.t(el.type === 'image' ? 'picture' : el.type);
      return this.toast(n ? (hi ? `बाकी ${n} ${nm} भी अब ऐसे दिखेंगे` : `${n} more ${nm.toLowerCase()}${n > 1 ? 's' : ''} now look like this`) : (hi ? 'ऐसी कोई और चीज़ नहीं' : `No other ${nm.toLowerCase()} yet`), !!n);
    }
    case 'appTog': this.snap(); app[arg] = !app[arg]; if (arg === 'signin' && !app[arg]) delete app.me; return still(['sheet', 'cv', 'top']);
    case 'appTheme': {
      const t = THEMES[+arg]; this.snap(); app.theme = +arg;
      app.pages.forEach(p => { p.bg = t.bg; p.els.forEach(e => {
        if (e.type === 'button') { e.bg = t.main; e.color = t.on; }
        else if (['text', 'counter', 'timer', 'clock', 'compass'].includes(e.type)) e.color = t.text;
        else if (['input', 'numIn', 'date', 'choice', 'list', 'photoIn', 'voice'].includes(e.type)) { e.bg = t.soft; e.color = t.text; if (e.accent) e.accent = t.main; }
        else if (['check', 'switch', 'slider'].includes(e.type)) { e.accent = t.main; e.color = t.text; }
        else if (['progress', 'chart'].includes(e.type)) e.color = t.main;
      }); });
      return still(['sheet', 'cv']);
    }
    case 'pgTog': this.snap(); if (arg === 'notab') pg.tab = pg.tab === false ? true : false; else pg[arg] = !pg[arg]; if (arg === 'popup') { if (pg.popup) { pg.h = 320; pg.tab = false; } else delete pg.h; } return still(['sheet', 'cv']);
    case 'pgLen': this.snap(); if (+arg === CH && !pg.popup) delete pg.h; else pg.h = +arg; return still(['sheet', 'cv']);
    case 'pgItem': this.snap(); pg.item = arg || null; return still(['sheet', 'cv']);
    case 'pgIcon': this.snap(); pg.icon = arg; return still(['sheet', 'cv']);
    case 'rule': { this.snap(); const r = el.rules || (el.rules = {}); const [k, v] = arg.split(':'); if (k === 'req') r.req = !r.req; else r.kind = v || null; return still(['sheet', 'tb']); }
    case 'cmAdd': { this.snap(); const x = this.tapTarget()[S.sheet.idx]; (x.more || (x.more = [])).push({ join: 'and', box: x.box, op: 'is', v: '' }); return still('sheet'); }
    case 'cmDel': { this.snap(); const x = this.tapTarget()[S.sheet.idx]; x.more.splice(+arg, 1); return still('sheet'); }
    case 'cmJoin': { this.snap(); const [i, j] = arg.split(':'), x = this.tapTarget()[S.sheet.idx]; x.more[+i].join = j; return still('sheet'); }
    case 'aTokF': { this.snap(); const x = this.tapTarget()[S.sheet.idx]; x.f = ((x.f || '') + (arg.startsWith('{') ? arg : ` ${arg} `)).replace(/\s+/g, ' '); return still('sheet'); }
    case 'lrTok': this.snap(); el.right = (el.right || '') + arg; return still(['sheet', 'cv']);
    case 'listShare': { this.snap(); const l = listOf(DATA(app), S.sheet.list); l.shared = !l.shared; if (l.shared && !app.signin) { app.signin = true; this.toast(S.lang === 'hi' ? 'अब लोग फ़ोन नंबर से साइन इन करेंगे' : 'People will now sign in with their phone, so ' + BRAND.name + ' knows who changed what'); } return still(); }
    case 'cellPic': { this.snap(); const [rid, ...cn] = arg.split(':'), l = listOf(DATA(app), S.sheet.list), r = l.rows.find(x => x.id === rid), col = cn.join(':'); const i = PICS.indexOf(r[col]); r[col] = i === PICS.length - 1 ? '' : PICS[i + 1]; return still(); }
    case 'gatePin': {
      if (arg === 'del') rt.pin = (rt.pin || '').slice(0, -1); else if (arg === 'fp') rt.pin = '1234'; else rt.pin = (rt.pin || '') + arg;
      try { navigator.vibrate && navigator.vibrate(8); } catch (_) {}
      if (rt.pin.length >= 4) { this.render(); setTimeout(() => { rt.gate = null; rt.pin = ''; this.render('fwd'); this.afterGate(); }, 260); return; }
      return this.render();
    }
    case 'gateSign': {
      if (arg === 'code') { rt.signStep = 2; return this.render('fwd'); }
      const si = rt.signIn || {}; rt.app.me = { Name: si.name || 'Ramesh', Phone: '+91 ' + (si.phone || '') }; rt.signStep = 0;
      rt.gate = rt.app.lock ? 'lock' : null; this.render('fwd'); if (!rt.gate) this.afterGate(); return;
    }
    case 'confirmAns': S.dialog = null; this.screen.querySelectorAll('.dialog, .scrim:not(.pl-scrim)').forEach(o => o.remove()); return this._confirm && this._confirm(arg === 'yes');
    case 'payAns': S.dialog = null; this.screen.querySelectorAll('.paysh, .scrim:not(.pl-scrim)').forEach(o => o.remove()); if (arg === 'yes') { playSound('clap'); try { navigator.vibrate && navigator.vibrate([60, 40, 60]); } catch (_) {} } return this._pay && this._pay(arg === 'yes');
  }
};
P.inputMore = function (k, v) {
  if (this.S.screen !== 'editor' || !this.S.cur) return;
  const el = this.el, pg = this.pg;
  if (k === 'pgName') { pg.name = v; return this.paint('cv'); }
  if (k === 'lright') { el.right = v; return this.paint('cv'); }
  if (k === 'ruleMin' || k === 'ruleMax') { (el.rules || (el.rules = {}))[k === 'ruleMin' ? 'min' : 'max'] = v === '' ? null : +v; return; }
  if (k === 'ruleMsg') { (el.rules || (el.rules = {})).msg = v; const n = this.screen.querySelector('.el-err.demo'); if (n) n.textContent = v || ruleFail({ rules: { ...el.rules, req: true, msg: '' } }, null, this.S.lang === 'hi'); return; }
  if (k.startsWith('cm:')) { const [, i, prop] = k.split(':'), x = this.tapTarget()[this.S.sheet.idx]; x.more[+i][prop] = v; if (prop !== 'v') { this.S.sheet.still = true; this.paint('sheet'); } return; }
};

/* ---------- ready-made apps that use all of it ---------- */
Object.assign(TPLS, {
  customers: () => {
    const C = [['c1', 'Ramesh Yadav', '9876543210', 'Rampur'], ['c2', 'Sunita Devi', '9123456780', 'Bhojpur'], ['c3', 'Mohd. Salim', '9988776655', 'Rampur'], ['c4', 'Kavita Sharma', '9090909090', 'Sitapur']];
    const E = [['e1', 'c1', 'Rice 10 kg', 450, '2026-12-02'], ['e2', 'c1', 'Mustard oil 1 L', 160, '2026-12-06'], ['e3', 'c2', 'Sugar and tea', 230, '2026-12-05'], ['e4', 'c1', 'Paid in cash', -200, '2026-12-09'], ['e5', 'c3', 'Atta 20 kg', 720, '2026-12-10'], ['e6', 'c4', 'Soap and dal', 185, '2026-12-11'], ['e7', 'c2', 'Paid by UPI', -230, '2026-12-11']];
    const T = (o) => mk('text', { font: 'clean', align: 'left', color: '#111114', ...o });
    return {
      name: 'Udhaar book', icon: '📒', iconBg: '#FFE1D6', d: ['Customers, dues, UPI, PIN lock', 'ग्राहक, बकाया, UPI, लॉक'], tabs: true, lock: true, backup: true,
      data: {
        boxes: [{ name: 'Note', kind: 'text', v: '' }, { name: 'Rupees', kind: 'num', v: '' }, { name: 'Name', kind: 'text', v: '' }, { name: 'Phone', kind: 'text', v: '' }],
        lists: [{ name: 'Customers', cols: [{ n: 'Photo', kind: 'photo' }, { n: 'Name', kind: 'text' }, { n: 'Phone', kind: 'text' }, { n: 'Village', kind: 'text' }], rows: C.map(([id, n, p, v]) => ({ id, Name: n, Phone: p, Village: v })) },
          { name: 'Entries', cols: [{ n: 'Customer', kind: 'link', to: 'Customers' }, { n: 'Note', kind: 'text' }, { n: 'Rupees', kind: 'num' }, { n: 'Date', kind: 'date' }], rows: E.map(([id, c, n, r, dt]) => ({ id, Customer: c, Note: n, Rupees: r, Date: dt })) }],
      },
      pages: [
        { name: 'Customers', icon: '👥', bg: '#F5F5F7', els: [
          T({ x: 20, y: 24, w: 280, text: 'Customers', size: 32 }),
          T({ x: 20, y: 68, w: 280, text: '₹{Entries · Rupees total} to collect', size: 16, bold: false, color: '#E5484D' }),
          mk('list', { x: 12, y: 102, w: 296, h: 300, list: 'Customers', look: 'cards', title: 'Name', sub: 'Village', right: '₹{this · Entries · Rupees total}', search: true, tick: false, del: false, sort: 'az', bg: 'transparent', acts: [{ k: 'page', v: 1 }] }),
          mk('button', { x: 20, y: 410, w: 280, h: 50, radius: 16, bg: '#111114', text: '+ Add customer', size: 16, font: 'clean', acts: [{ k: 'page', v: 3 }] }),
        ] },
        { name: '{this · Name}', icon: '👤', item: 'Customers', top: true, tab: false, h: 760, bg: '#FFFFFF', els: [
          T({ x: 20, y: 56, w: 280, text: '{this · Village} · {this · Phone}', size: 15, bold: false, color: '#6E6E78', align: 'center' }),
          T({ x: 20, y: 92, w: 280, text: 'Due', size: 14, bold: false, color: '#6E6E78', align: 'center' }),
          T({ x: 20, y: 110, w: 280, text: '₹{this · Entries · Rupees total}', size: 46, color: '#E5484D', align: 'center' }),
          mk('button', { x: 20, y: 184, w: 86, h: 66, radius: 18, bg: '#F1F1F4', color: '#111114', text: '📞\nCall', size: 14, font: 'clean', acts: [{ k: 'call', to: '{this · Name}' }] }),
          mk('button', { x: 117, y: 184, w: 86, h: 66, radius: 18, bg: '#F1F1F4', color: '#111114', text: '💬\nRemind', size: 14, font: 'clean', acts: [{ k: 'whatsapp', to: '{this · Name}', msg: 'Namaste {this · Name} ji, ₹{this · Entries · Rupees total} is due at Sharma Store. You can pay by UPI. 🙏' }] }),
          mk('button', { x: 214, y: 184, w: 86, h: 66, radius: 18, bg: '#E7F8EE', color: '#0B7A43', text: '₹\nUPI', size: 14, font: 'clean', acts: [
            { k: 'pay', amt: '{this · Entries · Rupees total}', to: 'Sharma Store', upi: 'sharmastore@upi' },
            { k: 'setBox', box: 'Note', op: 'set', v: 'Paid by UPI' },
            { k: 'calc', box: 'Rupees', mode: 'math', f: '0 − {this · Entries · Rupees total}' },
            { k: 'addRow', list: 'Entries', map: { Customer: '@this', Note: 'Note', Rupees: 'Rupees', Date: '@today' }, clear: true },
            { k: 'message', v: 'Payment saved ✓ Nothing due now.' }] }),
          mk('button', { x: 20, y: 264, w: 280, h: 50, radius: 16, bg: '#111114', text: '+ Add udhaar', size: 16, font: 'clean', acts: [{ k: 'page', v: 2 }] }),
          T({ x: 20, y: 336, w: 280, text: 'History', size: 18 }),
          mk('list', { x: 12, y: 366, w: 296, h: 380, list: 'Entries', look: 'cards', title: 'Note', sub: 'Date', right: '₹{this · Rupees}', only: 'linked', tick: false, del: true, sort: 'new', bg: 'transparent' }),
        ] },
        { name: 'Add udhaar', popup: true, item: 'Customers', tab: false, h: 300, bg: '#FFFFFF', els: [
          T({ x: 20, y: 12, w: 280, text: 'New udhaar · {this · Name}', size: 20 }),
          mk('input', { x: 20, y: 56, w: 280, h: 52, text: 'What did they take?', box: 'Note', rules: { req: true } }),
          mk('numIn', { x: 20, y: 136, w: 280, h: 52, text: 'Rupees', box: 'Rupees', rules: { req: true, min: 1 } }),
          mk('button', { x: 20, y: 222, w: 280, h: 52, radius: 16, bg: '#111114', text: 'Save', size: 17, font: 'clean', acts: [{ k: 'addRow', list: 'Entries', map: { Customer: '@this', Note: 'Note', Rupees: 'Rupees', Date: '@today' }, clear: true }, { k: 'sound', v: 'ding' }, { k: 'back' }] }),
        ] },
        { name: 'New customer', popup: true, tab: false, h: 320, bg: '#FFFFFF', els: [
          T({ x: 20, y: 12, w: 280, text: 'New customer', size: 20 }),
          mk('input', { x: 20, y: 56, w: 280, h: 52, text: 'Full name', box: 'Name', rules: { req: true, kind: 'name' } }),
          mk('input', { x: 20, y: 136, w: 280, h: 52, text: 'Phone number', box: 'Phone', rules: { req: true, kind: 'phone' } }),
          mk('button', { x: 20, y: 228, w: 280, h: 52, radius: 16, bg: '#111114', text: 'Save', size: 17, font: 'clean', acts: [{ k: 'addRow', list: 'Customers', map: { Name: 'Name', Phone: 'Phone' }, clear: true }, { k: 'sound', v: 'ding' }, { k: 'back' }] }),
        ] },
        { name: 'Summary', icon: '📊', bg: '#F5F5F7', els: [
          T({ x: 20, y: 24, w: 280, text: 'Summary', size: 32 }),
          T({ x: 20, y: 74, w: 280, text: '₹{Entries · Rupees total}', size: 42 }),
          T({ x: 20, y: 126, w: 280, text: 'to collect from {Customers · how many} customers', size: 15, bold: false, color: '#6E6E78' }),
          mk('chart', { x: 20, y: 166, w: 280, h: 180, list: 'Entries', col: 'Rupees', by: 'Customer', color: '#E5484D' }),
          mk('button', { x: 20, y: 364, w: 280, h: 50, radius: 16, bg: '#FFFFFF', color: '#111114', text: '📄 Send as Excel', size: 16, font: 'clean', acts: [{ k: 'export', list: 'Entries' }] }),
          T({ x: 20, y: 428, w: 280, text: '🔒 PIN lock on · ☁ Backed up today, 9:41', size: 13, bold: false, color: '#6E6E78', align: 'center' }),
        ] },
      ],
    };
  },
  grocery: () => ({
    name: 'Family groceries', icon: '🛒', iconBg: '#E7F2B5', d: ['One list, the whole family', 'पूरे परिवार की एक सूची'], signin: true,
    data: { boxes: [{ name: 'New item', kind: 'text', v: '' }], lists: [{ name: 'Items', tick: true, shared: true, cols: [{ n: 'Item', kind: 'text' }, { n: 'Added by', kind: 'text' }], rows: [{ id: 'g1', Item: 'Milk 2 L', 'Added by': 'Papa' }, { id: 'g2', Item: 'Atta 5 kg', 'Added by': 'Mummy', done: true }, { id: 'g3', Item: 'Bananas', 'Added by': 'Didi' }, { id: 'g4', Item: 'Soap', 'Added by': 'Papa', done: true }] }] },
    sim: [{ list: 'Items', row: { Item: 'Sugar 1 kg', 'Added by': 'Mummy' } }],
    pages: [{ bg: '#FFFFFF', els: [
      mk('text', { x: 20, y: 24, w: 280, text: 'Groceries', size: 34, font: 'clean', align: 'left' }),
      mk('text', { x: 20, y: 70, w: 280, text: '{Items · not done} to buy · shared with family', size: 15, font: 'clean', bold: false, color: '#1F9D63', align: 'left' }),
      mk('input', { x: 20, y: 108, w: 206, h: 52, text: 'Add an item…', box: 'New item' }),
      mk('button', { x: 234, y: 108, w: 66, h: 52, radius: 14, bg: '#1F9D63', text: 'Add', size: 16, font: 'clean', acts: [{ k: 'check', box: 'New item', op: 'empty', v: '', yes: [{ k: 'message', v: 'Write an item first 🛒' }], no: [{ k: 'addRow', list: 'Items', map: { Item: 'New item', 'Added by': '@me' }, clear: true }, { k: 'sound', v: 'ding' }] }] }),
      mk('list', { x: 20, y: 176, w: 280, h: 280, list: 'Items', look: 'rows', title: 'Item', sub: 'Added by', tick: true, del: true, sort: 'old', bg: '#F5F5F7', size: 15 }),
      mk('button', { x: 20, y: 470, w: 280, h: 46, radius: 14, bg: '#F1F1F4', color: '#111114', text: 'Remove bought items', size: 14, font: 'clean', acts: [{ k: 'confirm', v: 'Remove everything that’s been bought?', yes: [{ k: 'each', list: 'Items', only: 'ticked', do: [{ k: 'itemDel' }] }, { k: 'sound', v: 'ding' }], no: [] }] }),
    ] }],
  }),
  mandi: () => {
    const F = [{ k: 'fetch', src: 'weather', q: 'Lucknow', box: 'Weather' }, { k: 'fetch', src: 'mandi', q: 'Onion', box: 'Onion' }, { k: 'fetch', src: 'mandi', q: 'Tomato', box: 'Tomato' }, { k: 'fetch', src: 'mandi', q: 'Wheat', box: 'Wheat' }];
    const row = (y, name, box) => [mk('shape', { x: 20, y, w: 280, h: 62, bg: '#FFFFFF', radius: 18 }), mk('text', { x: 36, y: y + 18, w: 120, text: name, size: 18, font: 'clean', align: 'left', color: '#1E3A1E' }), mk('text', { x: 140, y: y + 18, w: 144, text: `{${box}}`, size: 18, font: 'clean', align: 'right', color: '#1F9D63' })];
    return {
      name: 'Mandi & mausam', icon: '🌾', iconBg: '#E3F0A6', d: ['Live prices and weather', 'ताज़ा भाव और मौसम'],
      data: { boxes: ['Weather', 'Onion', 'Tomato', 'Wheat'].map(n => ({ name: n, kind: 'text', v: '—' })), lists: [] },
      tricks: { open: F, every: F, everySecs: 3600 },
      pages: [{ bg: '#F3F8E6', els: [
        mk('text', { x: 20, y: 24, w: 280, text: 'Lucknow mandi', size: 30, font: 'clean', align: 'left', color: '#1E3A1E' }),
        mk('text', { x: 20, y: 66, w: 280, text: 'Live from the internet · every hour', size: 14, font: 'clean', bold: false, align: 'left', color: '#6E6E78' }),
        mk('shape', { x: 20, y: 104, w: 280, h: 84, bg: '#1F9D63', radius: 22 }),
        mk('text', { x: 36, y: 128, w: 250, text: '⛅ {Weather}', size: 22, font: 'clean', align: 'left', color: '#FFFFFF' }),
        ...row(204, '🧅 Onion', 'Onion'), ...row(276, '🍅 Tomato', 'Tomato'), ...row(348, '🌾 Wheat', 'Wheat'),
        mk('button', { x: 20, y: 440, w: 280, h: 52, radius: 16, bg: '#1E3A1E', text: '↻ Refresh', size: 16, font: 'clean', acts: [...F, { k: 'sound', v: 'ding' }] }),
      ] }],
    };
  },
});
TPL_ORDER.unshift('customers', 'grocery', 'mandi');
{ const fg = P.playFg; P.playFg = function () { const rt = this.S.rt; if (rt && rt.gate) return rt.gate === 'lock' ? '#fff' : '#111'; return fg.call(this); }; }
