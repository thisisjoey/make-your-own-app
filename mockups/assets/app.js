/* ============================================================
   functional UI prototype (brand name lives in core.js → BRAND)
   Make an app the way you make a status: tap to add, tap to change,
   drag to move, pull the corner to resize, ▶ to use it.
   One JodoApp instance = one live phone.
   ============================================================ */
const CW = 320, CH = 540;

/* ---------- words (English / हिंदी) ---------- */
const L = {
  add: ['Add', 'जोड़ो'], bg: ['Background', 'बैकग्राउंड'], tricks: ['Phone tricks', 'फ़ोन के जादू'], pages: ['Pages', 'पेज'], nameIcon: ['Name', 'नाम'],
  done: ['Done', 'हो गया'], edit: ['Edit text', 'लिखो'], font: ['Font', 'फ़ॉन्ट'], colour: ['Colour', 'रंग'], textColour: ['Text colour', 'अक्षर रंग'],
  size: ['Size', 'साइज़'], style: ['Style', 'स्टाइल'], animate: ['Animate', 'एनिमेशन'], onTap: ['On tap', 'टैप पर'], copy: ['Copy', 'कॉपी'],
  front: ['To front', 'आगे लाओ'], del: ['Delete', 'हटाओ'], corners: ['Corners', 'कोने'], replace: ['Replace', 'बदलो'], change: ['Change', 'बदलो'],
  startAt: ['Start at', 'शुरू'], time: ['Time', 'समय'], play: ['Play', 'चलाओ'],
  text: ['Text', 'लिखावट'], button: ['Button', 'बटन'], picture: ['Picture', 'फ़ोटो'], sticker: ['Sticker', 'स्टिकर'], shape: ['Shape', 'आकार'],
  counter: ['Counter', 'गिनती'], timer: ['Timer', 'टाइमर'], compass: ['Compass', 'कम्पास'], clock: ['Clock', 'घड़ी'],
  basics: ['Basics', 'बेसिक'], powers: ['Phone powers', 'फ़ोन की ताकत'],
  hello: ['Hi there', 'नमस्ते'], makeNew: ['Make a new app', 'नया ऐप बनाओ'], makeNewSub: ['Pick a design or start empty', 'डिज़ाइन चुनो या खाली से शुरू करो'],
  myApps: ['My apps', 'मेरे ऐप'], ideas: ['Ideas to start with', 'शुरू करने के आइडिया'], seeAll: ['See all', 'सब देखो'],
  whatMake: ['What do you want to make?', 'क्या बनाना है?'], whatMakeSub: ['Pick one and change anything you like.', 'एक चुनो, फिर जो चाहो बदलो।'], empty: ['Empty page', 'खाली पेज'],
  emptyHint: ['Tap Add to put something here', 'कुछ रखने के लिए जोड़ो दबाओ'], emptyHint2: ['Words, photos, buttons, stickers…', 'शब्द, फ़ोटो, बटन, स्टिकर…'],
  coach: ['Tap anything on your app to change it. Drag to move.', 'ऐप पर किसी भी चीज़ को छुओ और बदलो। खींचकर हटाओ।'],
  whenTap: ['When someone taps this', 'जब कोई इसे छुए'], addWhat: ['Add what happens', 'क्या होगा, जोड़ो'], then: ['then', 'फिर'],
  pickWhat: ['What should happen?', 'क्या होना चाहिए?'], nothingYet: ['Nothing happens yet.', 'अभी कुछ नहीं होता।'],
  shake: ['When phone is shaken', 'जब फ़ोन हिलाओ'], open: ['When app opens', 'जब ऐप खुले'],
  saved: ['Saved', 'सेव हो गया'], deleted: ['Deleted', 'हटा दिया'], undo: ['Undo', 'वापस'],
  openApp: ['Open', 'खोलो'], editApp: ['Edit', 'बदलो'], pin: ['Add to home screen', 'होम स्क्रीन पर लगाओ'], send: ['Send to a friend', 'दोस्त को भेजो'], delApp: ['Delete app', 'ऐप हटाओ'],
  settings: ['Settings', 'सेटिंग्स'], lang: ['Language', 'भाषा'], look: ['Look', 'दिखावट'], light: ['Light', 'लाइट'], dark: ['Dark', 'डार्क'],
  pretendShake: ['Pretend to shake', 'हिलाने का नाटक करो'], next: ['Next', 'आगे'], start: ['Start making', 'बनाना शुरू करो'], skip: ['Skip', 'छोड़ो'],
  appName: ['App name', 'ऐप का नाम'], icon: ['Icon', 'आइकन'], iconColour: ['Icon colour', 'आइकन का रंग'],
  fromPhone: ['From phone', 'फ़ोन से'], camera: ['Camera', 'कैमरा'], none: ['None', 'कुछ नहीं'],
  bold: ['Bold', 'मोटा'], highlight: ['Highlight', 'हाइलाइट'], align: ['Align', 'जगह'],
  colours: ['Colours', 'रंग'], gradients: ['Gradients', 'ग्रेडिएंट'], photo: ['Photo', 'फ़ोटो'],
  /* data + logic */
  remember: ['Remember', 'याद'], boxes: ['Boxes', 'डिब्बे'], lists: ['Lists', 'सूचियाँ'], newBox: ['New box', 'नया डिब्बा'], newList: ['New list', 'नई सूची'],
  boxesSub: ['A box remembers one thing: a score, a name, yes or no.', 'डिब्बा एक चीज़ याद रखता है: स्कोर, नाम, हाँ या ना।'],
  listsSub: ['A list is like a notebook page: rows and columns.', 'सूची कॉपी के पेज जैसी है: लाइनें और खाने।'],
  staysNote: ['Everything here stays on the phone, even after the app is closed.', 'ये सब फ़ोन में रहता है, ऐप बंद करने के बाद भी।'],
  number: ['Number', 'नंबर'], words: ['Words', 'शब्द'], yesno: ['Yes / No', 'हाँ / ना'], startsAs: ['Starts as', 'शुरू में'],
  savesIn: ['Saves in', 'कहाँ सेव'], shows: ['Shows', 'क्या दिखाए'], options: ['Options', 'विकल्प'], label: ['Words', 'शब्द'],
  ask: ['Ask', 'पूछो'], showData: ['Show what’s remembered', 'याद की चीज़ें दिखाओ'], show: ['Show', 'दिखाओ'],
  input: ['Write box', 'लिखने का डिब्बा'], numIn: ['Number box', 'नंबर डिब्बा'], check: ['Tick box', 'टिक'], switch: ['Switch', 'स्विच'], slider: ['Slider', 'स्लाइडर'],
  choice: ['Choose one', 'एक चुनो'], date: ['Date', 'तारीख'], stars: ['Stars', 'स्टार'], photoIn: ['Take photo', 'फ़ोटो लो'],
  list: ['List', 'सूची'], chart: ['Chart', 'चार्ट'], progress: ['Progress', 'प्रगति'], map: ['My place', 'मेरी जगह'],
  insert: ['Put a remembered thing in', 'याद की चीज़ डालो'], auto: ['Automatic', 'अपने-आप'],
  every: ['Every so often', 'थोड़ी-थोड़ी देर में'], daily: ['Every day at a time', 'रोज़ एक समय पर'],
  yes: ['Yes', 'हाँ'], otherwise: ['Otherwise', 'नहीं तो'], doThese: ['do these', 'ये करो'], addStep: ['Add', 'जोड़ो'],
  whenChanged: ['When someone changes this', 'जब कोई इसे बदले'], onChange: ['On change', 'बदलने पर'], whenRow: ['When someone taps a row', 'जब कोई लाइन छुए'],
};
const SAY = (k, lang) => (L[k] ? L[k][lang === 'hi' ? 1 : 0] || L[k][0] : k);

/* ---------- design choices offered to people ---------- */
const FONTS = [
  { id: 'clean', n: 'Clean', f: "'Inter'", w: [500, 800] },
  { id: 'round', n: 'Round', f: "'Poppins'", w: [500, 700] },
  { id: 'fun', n: 'Fun', f: "'Baloo 2'", w: [600, 800] },
  { id: 'hand', n: 'Hand', f: "'Kalam'", w: [400, 700] },
  { id: 'bold', n: 'Poster', f: "'Bebas Neue'", w: [400, 400] },
  { id: 'classic', n: 'Classic', f: "'Playfair Display'", w: [600, 800] },
  { id: 'fancy', n: 'Fancy', f: "'Pacifico'", w: [400, 400] },
  { id: 'desi', n: 'Desi', f: "'Yatra One'", w: [400, 400] },
];
const FONT = id => FONTS.find(f => f.id === id) || FONTS[0];
const fontCSS = (id, bold) => { const f = FONT(id); return `font-family:${f.f},'Noto Sans Devanagari',sans-serif;font-weight:${f.w[bold ? 1 : 0]}`; };
const COLORS = ['#111114', '#FFFFFF', '#6E6E78', '#E5484D', '#FF8A65', '#F5A524', '#FFD60A', '#CFD661', '#1F9D63', '#5BC0BE', '#53A2C7', '#3366FF', '#324E90', '#7C3AED', '#EE8AB6', '#7A4A2B', '#0B132B', '#FBFDD8', '#F5F5F7', '#FFE4E1', '#E3F0A6', '#C9E6F7', '#E8D9FF', '#FFF6E5'];
const GRADS = ['linear-gradient(165deg,#FF8A65,#FF5252)', 'linear-gradient(160deg,#FBC2EB,#A6C1EE)', 'linear-gradient(160deg,#5BC0BE,#324E90)', 'linear-gradient(160deg,#CFD661,#5BC0BE)', 'linear-gradient(160deg,#FFD60A,#FF8A65)', 'linear-gradient(160deg,#0B132B,#3A506B)', 'linear-gradient(160deg,#FBFDD8,#C9E6F7)', 'linear-gradient(160deg,#A79BF2,#EE8AB6)'];
const PICS = ['party', 'mountain', 'flowers', 'chai', 'beach', 'city', 'dog', 'sunset'].map(s => `https://picsum.photos/seed/jodo-${s}/400/400`);
const EMOJIS = '⭐ ❤️ 🎉 🎂 🎈 🎁 🌸 🌻 🔥 ✨ 😀 😂 😍 🥳 😎 🙏 👍 👏 💪 🏏 ⚽ 🎵 🥁 📞 🆘 ☕ 💧 🌙 ☀️ 🌈 🐶 🐱 🦚 🪔 🚀 🏍️ 📚 💡 🧭 ⏰ 🍕 🍎'.split(' ');
const ICON_BGS = ['#FFE1D6', '#FFEFB8', '#E7F2B5', '#CFF1E2', '#D3EAF8', '#DCE1FF', '#EADFFF', '#FFDCEB', '#F1F1F4'];
const ANIMS = [['none', 'None', 'कुछ नहीं'], ['pop', 'Pop in', 'उभरो'], ['fade', 'Fade in', 'धीरे आओ'], ['slide', 'Slide up', 'ऊपर आओ'], ['drop', 'Drop in', 'गिरो'], ['pulse', 'Heartbeat', 'धड़कन'], ['bounce', 'Bounce', 'उछलो'], ['float', 'Float', 'तैरो'], ['shake', 'Wiggle', 'हिलो'], ['spin', 'Spin', 'घूमो'], ['blink', 'Blink', 'टिमटिमाओ']];
const CONTACTS = [['Papa', '👨'], ['Mummy', '👩'], ['Didi', '👧'], ['Bhaiya', '👦'], ['Dadi', '👵']];
const SOUNDS = [['ding', 'Ding', '🔔'], ['drum', 'Drum', '🥁'], ['clap', 'Clap', '👏'], ['horn', 'Horn', '📯'], ['siren', 'Siren', '🚨'], ['tune', 'Tune', '🎵']];

/* What can happen. `p` = what to ask (null = nothing to ask). */
const ACTS = {
  vibrate: { n: ['Vibrate', 'कंपन'], d: ['Phone buzzes', 'फ़ोन काँपेगा'], ic: 'vibrate', c: '#0E9F9A', p: 'len' },
  flash: { n: ['Flash light', 'टॉर्च जलाओ'], d: ['Torch blinks', 'टॉर्च चमकेगी'], ic: 'torch', c: '#C27803', p: null },
  sound: { n: ['Play sound', 'आवाज़ बजाओ'], d: ['Ding, drum, clap…', 'घंटी, ढोल…'], ic: 'sound', c: '#C026D3', p: 'sound' },
  speak: { n: ['Speak', 'बोलो'], d: ['Says words out loud', 'ज़ोर से बोलेगा'], ic: 'speak', c: '#7C3AED', p: 'text' },
  call: { n: ['Call', 'कॉल करो'], d: ['Calls someone', 'किसी को कॉल'], ic: 'phone', c: '#16A34A', p: 'contact' },
  whatsapp: { n: ['WhatsApp', 'व्हाट्सऐप'], d: ['Writes a message', 'मैसेज लिखेगा'], ic: 'msg', c: '#059669', p: 'contactMsg' },
  sms: { n: ['SMS', 'SMS'], d: ['Writes an SMS', 'SMS लिखेगा'], ic: 'send', c: '#2563EB', p: 'contactMsg' },
  message: { n: ['Show message', 'मैसेज दिखाओ'], d: ['A popup on screen', 'स्क्रीन पर पॉपअप'], ic: 'info', c: '#3F3F46', p: 'text' },
  page: { n: ['Go to page', 'पेज पर जाओ'], d: ['Opens another page', 'दूसरा पेज खोलो'], ic: 'pages', c: '#4F46E5', p: 'page' },
  count: { n: ['Count +1', 'गिनती +1'], d: ['Adds one to a counter', 'गिनती बढ़ाओ'], ic: 'plus', c: '#EA580C', p: null },
  reset: { n: ['Reset count', 'गिनती ज़ीरो'], d: ['Counter back to 0', 'गिनती 0 करो'], ic: 'repeat', c: '#EA580C', p: null },
  timer: { n: ['Start timer', 'टाइमर चलाओ'], d: ['Starts the timer', 'टाइमर शुरू'], ic: 'timer', c: '#DC2626', p: null },
  web: { n: ['Open website', 'वेबसाइट खोलो'], d: ['Opens a link', 'लिंक खोलो'], ic: 'globe', c: '#0284C7', p: 'url' },
  notify: { n: ['Reminder', 'याद दिलाओ'], d: ['A note at the top', 'ऊपर नोटिफ़िकेशन'], ic: 'bell', c: '#D97706', p: 'text' },
  share: { n: ['Share', 'शेयर करो'], d: ['Send words anywhere', 'कहीं भी भेजो'], ic: 'share', c: '#0891B2', p: 'text' },
  place: { n: ['Find my place', 'मेरी जगह'], d: ['Saves where you are', 'जगह याद रखो'], ic: 'location', c: '#DB2777', p: 'boxOnly' },
  /* remember */
  setBox: { n: ['Change a box', 'डिब्बा बदलो'], d: ['Score +1, name = …', 'स्कोर +1, नाम = …'], ic: 'box', c: '#2563EB', p: 'setBox' },
  addRow: { n: ['Add to a list', 'सूची में जोड़ो'], d: ['Saves a new row', 'नई लाइन सेव'], ic: 'list', c: '#2563EB', p: 'addRow' },
  clearList: { n: ['Empty a list', 'सूची खाली करो'], d: ['Removes all rows', 'सब लाइनें हटाओ'], ic: 'trash', c: '#2563EB', p: 'listOnly' },
  random: { n: ['Pick at random', 'कोई भी चुनो'], d: ['Like rolling a dice', 'पासे जैसा'], ic: 'dice', c: '#2563EB', p: 'random' },
  /* decide */
  check: { n: ['Check', 'जाँचो'], d: ['If this… otherwise…', 'अगर… नहीं तो…'], ic: 'branch', c: '#9333EA', p: 'check' },
  repeat: { n: ['Repeat', 'दोहराओ'], d: ['Do steps again', 'फिर से करो'], ic: 'repeat', c: '#9333EA', p: 'repeat' },
  wait: { n: ['Wait', 'रुको'], d: ['Pause a little', 'थोड़ा रुको'], ic: 'wait', c: '#9333EA', p: 'secs' },
  showHide: { n: ['Show or hide', 'दिखाओ / छुपाओ'], d: ['A part appears or goes', 'कोई चीज़ आए या जाए'], ic: 'eye', c: '#9333EA', p: 'showHide' },
};
/* how the picker groups them */
const ACT_GROUPS = [
  [['Phone', 'फ़ोन'], ['vibrate', 'flash', 'sound', 'speak', 'call', 'whatsapp', 'sms', 'notify', 'share', 'place', 'web']],
  [['On screen', 'स्क्रीन पर'], ['message', 'page', 'showHide', 'count', 'reset', 'timer']],
  [['Remember', 'याद रखो'], ['setBox', 'addRow', 'clearList', 'random']],
  [['Decide', 'फ़ैसला'], ['check', 'repeat', 'wait']],
];
const OPS = { is: ['is', 'है'], not: ['is not', 'नहीं है'], more: ['is more than', 'से ज़्यादा'], less: ['is less than', 'से कम'], empty: ['is empty', 'खाली है'], has: ['has', 'में है'] };

/* ---------- remembered things (boxes + lists) ---------- */
const DATA = app => app.data || (app.data = { boxes: [], lists: [] });
const boxOf = (data, n) => data && data.boxes.find(b => b.name === n);
const listOf = (data, n) => data && data.lists.find(l => l.name === n);
const nfmt = v => { const n = +v; return isFinite(n) && String(v).trim() !== '' ? (Math.round(n * 100) / 100).toLocaleString('en-IN') : v; };
function boxVal(b, lang) { if (!b) return ''; if (b.kind === 'yes') return b.v ? (lang === 'hi' ? 'हाँ' : 'Yes') : (lang === 'hi' ? 'ना' : 'No'); if (b.kind === 'num') return nfmt(b.v ?? 0); return b.v ?? ''; }
/* written the way people read it:  {Score}  {Tasks · how many}  {Tasks · not done}  {Sales · Rupees total} */
const TK = { count: ['how many', 'कितने'], left: ['not done', 'बाकी'], done: ['done', 'हो गए'], total: ['total', 'जोड़'] };
const tkey = (l, what, lang, col) => `{${l} · ${col ? col + ' ' : ''}${TK[what][lang === 'hi' ? 1 : 0]}}`;
function agg(rows, q) {
  const is = w => TK[w].includes(q);
  if (is('count')) return rows.length;
  if (is('left')) return rows.filter(r => !r.done).length;
  if (is('done')) return rows.filter(r => r.done).length;
  const t = TK.total.find(w => q.endsWith(' ' + w));
  if (t) { const col = q.slice(0, -t.length - 1).trim(); return nfmt(rows.reduce((s, r) => s + (+r[col] || 0), 0)); }
  return null;
}
/* rows of list l2 that point at the item (via a link column) */
function linkedRows(data, l2, it) { const c = l2.cols.find(c => c.kind === 'link' && c.to === it.list.name); return c ? l2.rows.filter(r => r[c.n] === it.row.id) : []; }
const titleCol = l => (l.cols.find(c => c.kind === 'text') || l.cols[0] || {}).n;
function cellText(data, l, r, col, lang) {
  const c = l.cols.find(x => x.n === col), v = r[col]; if (!c) return v ?? '';
  if (c.kind === 'link') { const t = listOf(data, c.to), tr = t && t.rows.find(x => x.id === v); return tr ? tr[titleCol(t)] ?? '' : ''; }
  if (c.kind === 'num') return v === '' || v == null ? '' : nfmt(v);
  if (c.kind === 'date') return typeof fmtDate === 'function' ? fmtDate(v) : v;
  return v ?? '';
}
function lookup(data, key, lang) {
  const b = boxOf(data, key); if (b) return boxVal(b, lang);
  const m = key.split(' · ').map(x => x.trim());
  if (m[0] === 'Me' || m[0] === 'मैं') { const me = data && data._me; return me ? me[m[1]] ?? '' : null; }
  if (m[0] === 'this' || m[0] === 'यह') {
    const it = data && data._item; if (!it) return m.length === 2 ? '' : null;
    if (m.length === 2) return cellText(data, it.list, it.row, m[1], lang);
    const l2 = listOf(data, m[1]); return l2 && m.length === 3 ? agg(linkedRows(data, l2, it), m[2]) : null;
  }
  if (m.length !== 2) return null;
  const l = listOf(data, m[0]); return l ? agg(l.rows, m[1]) : null;
}
/* the item a page or step is about ("this"), and who is signed in ("Me") */
const setCtx = (data, item) => { Object.defineProperty(data, '_item', { value: item || null, writable: true, configurable: true, enumerable: false }); return data; };
const withItem = (data, item) => { const d = Object.create(data); Object.defineProperty(d, '_item', { value: item, enumerable: false }); return d; };
const STOP = 'stop';
const todayISO = () => new Date().toISOString().slice(0, 10);
const fill = (text, data, lang, wrap) => String(text).replace(/\{([^}]+)\}/g, (m, k) => { const v = data ? lookup(data, k, lang) : null; if (v == null) return m; return wrap ? wrap(String(v)) : String(v); });
function tokensOf(data, lang) { // what people can drop into words
  const hi = lang === 'hi', out = [];
  data.boxes.forEach(b => out.push([`{${b.name}}`, b.name]));
  data.lists.forEach(l => {
    out.push([tkey(l.name, 'count', lang), `${l.name} · ${TK.count[hi ? 1 : 0]}`]);
    if (l.tick) out.push([tkey(l.name, 'left', lang), `${l.name} · ${TK.left[hi ? 1 : 0]}`]);
    l.cols.filter(c => c.kind === 'num').forEach(c => out.push([tkey(l.name, 'total', lang, c.n), `${l.name} · ${c.n} ${TK.total[hi ? 1 : 0]}`]));
  });
  if (typeof moreTokens === 'function') out.push(...moreTokens(data, lang));
  return out;
}
function test(a, data, lang) {
  let r = test1(a, data, lang);
  (a.more || []).forEach(c => { const x = test1(c, data, lang); r = c.join === 'or' ? r || x : r && x; });
  return r;
}
function test1(a, data, lang) {
  const b = boxOf(data, a.box), lv = b ? (b.kind === 'yes' ? !!b.v : b.v) : lookup(data, a.box, lang);
  const rv = fill(a.v ?? '', data, lang), L = String(lv ?? '').trim().toLowerCase(), R = String(rv).trim().toLowerCase();
  switch (a.op) {
    case 'is': return b && b.kind === 'yes' ? !!lv === /^(yes|true|हाँ|1)$/.test(R) : (isFinite(+L) && isFinite(+R) && L !== '' && R !== '' ? +L === +R : L === R);
    case 'not': return !test1({ ...a, op: 'is' }, data, lang);
    case 'more': return +L > +R;
    case 'less': return +L < +R;
    case 'empty': return L === '' || L === 'false';
    case 'has': return L.includes(R);
  }
  return false;
}
const tint = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const aIcon = (k, size = 40) => { const A = ACTS[k]; return `<span class="aico" style="width:${size}px;height:${size}px;background:${tint(A.c, .13)};color:${A.c}">${ic(A.ic)}</span>`; };
const actLabel = (a, lang) => {
  const A = ACTS[a.k]; let n = A.n[lang === 'hi' ? 1 : 0];
  if (a.k === 'vibrate') return n + (a.v === 'long' ? ' · long' : ' · short');
  if (a.k === 'sound') return n + ' · ' + (SOUNDS.find(s => s[0] === a.v) || SOUNDS[0])[1];
  if (a.k === 'call' || a.k === 'whatsapp' || a.k === 'sms') return n + ' ' + (a.to || 'Papa');
  if (a.k === 'page') return n + ' ' + ((a.v || 0) + 1);
  const hi = lang === 'hi';
  if (a.k === 'setBox') return a.op === 'add' ? `${a.box} + ${a.v}` : a.op === 'sub' ? `${a.box} − ${a.v}` : a.op === 'flip' ? `${hi ? 'उलटो' : 'Flip'} ${a.box}` : `${a.box} = ${a.v === '' ? '“”' : a.v}`;
  if (a.k === 'addRow' || a.k === 'clearList') return `${n} · ${a.list}`;
  if (a.k === 'random') return `${a.box} = ${a.from}–${a.to}`;
  if (a.k === 'check') return `${hi ? 'अगर' : 'If'} ${a.box} ${OPS[a.op][hi ? 1 : 0]}${a.op === 'empty' ? '' : ' ' + (a.v || '“”')}` + (a.more || []).map(c => ` ${c.join === 'or' ? (hi ? 'या' : 'or') : (hi ? 'और' : 'and')} ${c.box} ${OPS[c.op][hi ? 1 : 0]}${c.op === 'empty' ? '' : ' ' + (c.v || '“”')}`).join('');
  if (A.label) return A.label(a, lang, n);
  if (a.k === 'repeat') return `${n} ${a.v}×`;
  if (a.k === 'wait') return `${n} ${a.v} ${hi ? 'सेकंड' : 'sec'}`;
  if (a.k === 'showHide') return `${a.v === 'show' ? (hi ? 'दिखाओ' : 'Show') : a.v === 'hide' ? (hi ? 'छुपाओ' : 'Hide') : (hi ? 'दिखाओ/छुपाओ' : 'Show / hide')} · ${a.name || '…'}`;
  if (a.k === 'place') return `${n} → ${a.box}`;
  return n;
};
const actDetail = a => (a.k === 'speak' || a.k === 'message' || a.k === 'notify' || a.k === 'share') ? `“${a.v || ''}”` : (a.k === 'whatsapp' || a.k === 'sms') ? `“${a.msg || ''}”` : a.k === 'web' ? (a.v || '') : '';
const NEST = { check: ['yes', 'no'], repeat: ['do'] };

/* ---------- element factory ---------- */
let UID = 1;
const nid = () => 'e' + (UID++) + Math.random().toString(36).slice(2, 5);
const MAKE = {
  text: o => ({ type: 'text', x: 30, y: 230, w: 260, h: 50, text: 'Your words', font: 'round', size: 32, color: '#111114', align: 'center', bold: true, hl: null, ...o }),
  button: o => ({ type: 'button', x: 70, y: 240, w: 180, h: 60, text: 'Tap me', font: 'round', size: 20, color: '#FFFFFF', bg: '#111114', radius: 30, bold: true, ...o }),
  image: o => ({ type: 'image', x: 60, y: 170, w: 200, h: 200, src: PICS[0], radius: 20, ...o }),
  sticker: o => ({ type: 'sticker', x: 110, y: 220, w: 100, h: 100, emoji: '⭐', ...o }),
  shape: o => ({ type: 'shape', x: 80, y: 190, w: 160, h: 160, bg: '#3366FF', radius: 28, ...o }),
  counter: o => ({ type: 'counter', x: 40, y: 190, w: 240, h: 150, start: 0, font: 'round', size: 110, color: '#111114', bold: true, ...o }),
  timer: o => ({ type: 'timer', x: 40, y: 210, w: 240, h: 100, secs: 60, font: 'clean', size: 64, color: '#111114', bold: true, acts: [{ k: 'timer' }], ...o }),
  compass: o => ({ type: 'compass', x: 40, y: 150, w: 240, h: 240, color: '#111114', ...o }),
  clock: o => ({ type: 'clock', x: 30, y: 220, w: 260, h: 90, font: 'clean', size: 64, color: '#111114', bold: true, ...o }),
  /* ask */
  input: o => ({ type: 'input', x: 30, y: 240, w: 260, h: 54, text: 'Write here', box: 'Words', font: 'clean', size: 16, color: '#111114', bg: '#F1F1F4', radius: 14, ...o }),
  numIn: o => ({ type: 'numIn', x: 30, y: 240, w: 260, h: 54, text: 'Type a number', box: 'Amount', font: 'clean', size: 16, color: '#111114', bg: '#F1F1F4', radius: 14, ...o }),
  check: o => ({ type: 'check', x: 30, y: 250, w: 260, h: 40, text: 'I agree', box: 'Ticked', font: 'clean', size: 17, color: '#111114', accent: '#3366FF', ...o }),
  switch: o => ({ type: 'switch', x: 30, y: 250, w: 260, h: 44, text: 'Turn on', box: 'On', font: 'clean', size: 17, color: '#111114', accent: '#1F9D63', ...o }),
  slider: o => ({ type: 'slider', x: 30, y: 240, w: 260, h: 64, text: 'How much?', box: 'Level', min: 0, max: 10, font: 'clean', size: 15, color: '#111114', accent: '#3366FF', ...o }),
  choice: o => ({ type: 'choice', x: 30, y: 200, w: 260, h: 156, options: ['Option 1', 'Option 2', 'Option 3'], box: 'Choice', font: 'clean', size: 16, color: '#111114', bg: '#F1F1F4', accent: '#3366FF', radius: 14, ...o }),
  date: o => ({ type: 'date', x: 30, y: 240, w: 260, h: 54, text: 'Pick a date', box: 'Date', font: 'clean', size: 16, color: '#111114', bg: '#F1F1F4', radius: 14, ...o }),
  stars: o => ({ type: 'stars', x: 50, y: 250, w: 220, h: 44, box: 'Stars', color: '#F5A524', ...o }),
  photoIn: o => ({ type: 'photoIn', x: 70, y: 190, w: 180, h: 160, text: 'Take a photo', box: 'Photo', color: '#6E6E78', bg: '#F1F1F4', radius: 20, ...o }),
  /* show what's remembered */
  list: o => ({ type: 'list', x: 20, y: 200, w: 280, h: 220, list: 'Notes', title: null, sub: null, tick: true, del: true, font: 'clean', size: 16, color: '#111114', bg: '#FFFFFF', radius: 16, ...o }),
  chart: o => ({ type: 'chart', x: 20, y: 190, w: 280, h: 200, list: 'Notes', col: null, by: null, color: '#3366FF', font: 'clean', size: 12, ...o }),
  progress: o => ({ type: 'progress', x: 30, y: 260, w: 260, h: 22, box: 'Score', max: 10, color: '#1F9D63', bg: '#E8E8EC', ...o }),
  map: o => ({ type: 'map', x: 30, y: 170, w: 260, h: 200, box: 'Place', radius: 20, ...o }),
};
const ASKS = ['input', 'numIn', 'check', 'switch', 'slider', 'choice', 'date', 'stars', 'photoIn'];
const BOX_KIND = { input: 'text', numIn: 'num', check: 'yes', switch: 'yes', slider: 'num', choice: 'text', date: 'text', stars: 'num', photoIn: 'text', progress: 'num', map: 'text' };
const mk = (type, o = {}) => ({ id: nid(), anim: null, acts: [], ...MAKE[type](o) });

/* ---------- ready-made apps (built only from the parts above) ---------- */
const TPLS = {
  sos: () => ({
    name: 'SOS button', icon: '🆘', iconBg: '#FFE1D6', d: ['Tap or shake to call for help', 'मदद के लिए दबाओ या हिलाओ'],
    tricks: { shake: [{ k: 'vibrate', v: 'long' }, { k: 'flash' }, { k: 'sms', to: 'Papa', msg: 'I need help, please come' }] },
    pages: [{ bg: 'linear-gradient(165deg,#FF8A65,#FF5252)', els: [
      mk('sticker', { x: 120, y: 50, w: 80, h: 80, emoji: '🆘', anim: 'pulse' }),
      mk('text', { x: 20, y: 150, w: 280, text: 'Need help?', size: 42, color: '#FFFFFF' }),
      mk('text', { x: 40, y: 212, w: 240, text: 'Tap the button or shake your phone', size: 16, font: 'clean', bold: false, color: '#FFFFFF' }),
      mk('button', { x: 85, y: 280, w: 150, h: 150, radius: 75, bg: '#FFFFFF', color: '#E5484D', text: 'SOS', font: 'bold', size: 54, anim: 'pulse', acts: [{ k: 'vibrate', v: 'long' }, { k: 'flash' }, { k: 'call', to: 'Papa' }] }),
      mk('text', { x: 40, y: 462, w: 240, text: 'Calls Papa and flashes the light', size: 13, font: 'clean', bold: false, color: '#FFFFFF' }),
    ] }],
  }),
  counter: () => ({
    name: 'Chai counter', icon: '☕', iconBg: '#FFEFB8', d: ['Count anything with one tap', 'एक टैप में गिनो'],
    pages: [{ bg: '#FFF6E5', els: [
      mk('text', { x: 20, y: 48, w: 280, text: 'Cups of chai today', size: 22, color: '#7A4A2B' }),
      mk('sticker', { x: 130, y: 92, w: 60, h: 60, emoji: '☕', anim: 'float' }),
      mk('counter', { x: 40, y: 160, w: 240, h: 150, color: '#3B2416' }),
      mk('button', { x: 95, y: 330, w: 130, h: 130, radius: 65, bg: '#7A4A2B', color: '#FFF6E5', text: '+1', size: 40, acts: [{ k: 'count' }, { k: 'vibrate', v: 'short' }, { k: 'sound', v: 'ding' }] }),
      mk('button', { x: 115, y: 480, w: 90, h: 38, radius: 19, bg: '#F1E3CF', color: '#7A4A2B', text: 'Reset', size: 14, acts: [{ k: 'reset' }] }),
    ] }],
  }),
  birthday: () => ({
    name: 'Birthday card', icon: '🎂', iconBg: '#FFDCEB', d: ['A card that sings', 'गाने वाला कार्ड'],
    tricks: { open: [{ k: 'sound', v: 'ding' }] },
    pages: [{ bg: 'linear-gradient(160deg,#FBC2EB,#A6C1EE)', els: [
      mk('sticker', { x: 18, y: 24, w: 60, h: 60, emoji: '🎈', anim: 'float' }),
      mk('sticker', { x: 246, y: 30, w: 54, h: 54, emoji: '🎉', anim: 'shake' }),
      mk('sticker', { x: 120, y: 64, w: 80, h: 80, emoji: '🎂', anim: 'bounce' }),
      mk('text', { x: 20, y: 156, w: 280, text: 'Happy Birthday\nDidi!', size: 38, font: 'fancy', color: '#FFFFFF', anim: 'pop' }),
      mk('image', { x: 70, y: 268, w: 180, h: 140, radius: 22, src: PICS[0], anim: 'fade' }),
      mk('button', { x: 70, y: 436, w: 180, h: 54, radius: 27, text: 'Play song 🎵', size: 17, acts: [{ k: 'sound', v: 'tune' }, { k: 'speak', v: 'Happy birthday Didi! Have a wonderful year.' }] }),
    ] }],
  }),
  compass: () => ({
    name: 'Compass', icon: '🧭', iconBg: '#D3EAF8', d: ['Which way am I facing?', 'मैं किस दिशा में हूँ?'],
    pages: [{ bg: '#0F172A', els: [
      mk('text', { x: 20, y: 50, w: 280, text: 'Which way?', size: 30, color: '#FFFFFF' }),
      mk('compass', { x: 40, y: 120, w: 240, h: 240, color: '#FFFFFF' }),
      mk('button', { x: 70, y: 410, w: 180, h: 54, radius: 27, bg: '#3366FF', text: 'Say direction', size: 16, acts: [{ k: 'speak', v: 'You are facing {dir}' }] }),
    ] }],
  }),
  family: () => ({
    name: 'Family dialer', icon: '📞', iconBg: '#CFF1E2', d: ['Big buttons to call family', 'परिवार को एक टैप में कॉल'],
    pages: [{ bg: '#F5F5F7', els: [
      mk('text', { x: 20, y: 36, w: 280, text: 'Call family', size: 30, color: '#111114' }),
      ...[['👨\nPapa', '#FFE1D6', 20, 100], ['👩\nMummy', '#CFF1E2', 166, 100], ['👧\nDidi', '#DCE1FF', 20, 258], ['👦\nBhaiya', '#FFEFB8', 166, 258]].map(([t, bg, x, y]) =>
        mk('button', { x, y, w: 134, h: 142, radius: 28, bg, color: '#111114', text: t, size: 22, acts: [{ k: 'call', to: t.split('\n')[1] }] })),
      mk('button', { x: 20, y: 432, w: 280, h: 60, radius: 18, bg: '#E5484D', text: '🆘  Emergency 112', size: 18, acts: [{ k: 'call', to: '112' }] }),
    ] }],
  }),
  sounds: () => ({
    name: 'Soundboard', icon: '🥁', iconBg: '#EADFFF', d: ['Six buttons, six sounds', 'छह बटन, छह आवाज़ें'],
    pages: [{ bg: '#111114', els: [
      mk('text', { x: 20, y: 44, w: 280, text: 'Soundboard', size: 30, color: '#FFFFFF' }),
      mk('text', { x: 20, y: 90, w: 280, text: 'Tap to play', size: 15, font: 'clean', bold: false, color: '#9C9CA6' }),
      ...SOUNDS.map(([s, n, e], i) => mk('button', { x: 20 + (i % 3) * 98, y: 150 + Math.floor(i / 3) * 104, w: 84, h: 88, radius: 24, bg: ['#FF8A65', '#F5A524', '#5BC0BE', '#3366FF', '#E5484D', '#A79BF2'][i], text: e, size: 38, acts: [{ k: 'sound', v: s }, { k: 'vibrate', v: 'short' }] })),
      mk('sticker', { x: 130, y: 380, w: 60, h: 60, emoji: '🎵', anim: 'bounce' }),
    ] }],
  }),
  todo: () => ({
    name: 'To-do list', icon: '📝', iconBg: '#E7F2B5', d: ['Write it, tick it, done', 'लिखो, टिक करो, हो गया'],
    data: { boxes: [{ name: 'New task', kind: 'text', v: '' }], lists: [{ name: 'Tasks', tick: true, cols: [{ n: 'Task', kind: 'text' }], rows: [{ id: 'r1', Task: 'Buy milk', done: true }, { id: 'r2', Task: 'Call Dadi' }, { id: 'r3', Task: 'Finish homework' }] }] },
    pages: [{ bg: '#FBFDD8', els: [
      mk('text', { x: 20, y: 36, w: 280, text: 'My tasks', size: 34, color: '#324E90', align: 'left' }),
      mk('text', { x: 20, y: 82, w: 280, text: '{Tasks · not done} left to do', size: 16, font: 'clean', bold: false, color: '#53A2C7', align: 'left' }),
      mk('input', { x: 20, y: 124, w: 206, h: 52, text: 'Write a task…', box: 'New task', bg: '#FFFFFF' }),
      mk('button', { x: 234, y: 124, w: 66, h: 52, radius: 14, bg: '#324E90', text: 'Add', size: 16, acts: [
        { k: 'check', box: 'New task', op: 'empty', v: '', yes: [{ k: 'message', v: 'Write something first ✏️' }], no: [{ k: 'addRow', list: 'Tasks', map: { Task: 'New task' }, clear: true }, { k: 'sound', v: 'ding' }] }] }),
      mk('list', { x: 20, y: 192, w: 280, h: 320, list: 'Tasks', title: 'Task', bg: '#FFFFFF' }),
    ] }],
  }),
  khata: () => ({
    name: 'Shop khata', icon: '📒', iconBg: '#FFEFB8', d: ['Write sales, see the total', 'बिक्री लिखो, जोड़ देखो'],
    data: { boxes: [{ name: 'Item', kind: 'text', v: '' }, { name: 'Rupees', kind: 'num', v: '' }], lists: [{ name: 'Sales', cols: [{ n: 'Item', kind: 'text' }, { n: 'Rupees', kind: 'num' }], rows: [{ id: 'k1', Item: 'Chai x4', Rupees: 40 }, { id: 'k2', Item: 'Biscuit', Rupees: 20 }, { id: 'k3', Item: 'Samosa x6', Rupees: 90 }, { id: 'k4', Item: 'Chai x2', Rupees: 20 }] }] },
    pages: [{ bg: '#FFFFFF', els: [
      mk('text', { x: 20, y: 28, w: 200, text: 'Today’s sales', size: 16, font: 'clean', bold: false, color: '#6E6E78', align: 'left' }),
      mk('text', { x: 20, y: 50, w: 200, text: '₹{Sales · Rupees total}', size: 44, font: 'clean', color: '#111114', align: 'left' }),
      mk('button', { x: 214, y: 46, w: 86, h: 40, radius: 20, bg: '#F1F1F4', color: '#111114', text: 'Chart 📊', size: 14, acts: [{ k: 'page', v: 1 }] }),
      mk('input', { x: 20, y: 124, w: 150, h: 52, text: 'What?', box: 'Item' }),
      mk('numIn', { x: 178, y: 124, w: 122, h: 52, text: '₹', box: 'Rupees' }),
      mk('button', { x: 20, y: 186, w: 280, h: 52, radius: 14, bg: '#1F9D63', text: '+ Add sale', size: 17, acts: [
        { k: 'check', box: 'Rupees', op: 'empty', v: '', yes: [{ k: 'vibrate', v: 'short' }, { k: 'message', v: 'How many rupees?' }], no: [{ k: 'addRow', list: 'Sales', map: { Item: 'Item', Rupees: 'Rupees' }, clear: true }, { k: 'sound', v: 'ding' }] }] }),
      mk('list', { x: 20, y: 254, w: 280, h: 264, list: 'Sales', title: 'Item', sub: 'Rupees', tick: false, bg: '#F5F5F7' }),
    ] }, { bg: '#F5F5F7', els: [
      mk('text', { x: 20, y: 36, w: 280, text: 'Where the money came from', size: 22, font: 'clean', color: '#111114', align: 'left' }),
      mk('chart', { x: 20, y: 100, w: 280, h: 260, list: 'Sales', col: 'Rupees', by: 'Item', color: '#1F9D63' }),
      mk('text', { x: 20, y: 380, w: 280, text: '{Sales · how many} sales · ₹{Sales · Rupees total}', size: 16, font: 'clean', bold: false, color: '#6E6E78', align: 'left' }),
      mk('button', { x: 20, y: 452, w: 280, h: 52, radius: 14, bg: '#111114', text: '← Back', size: 16, acts: [{ k: 'page', v: 0 }] }),
    ] }],
  }),
  quiz: () => ({
    name: 'Quiz', icon: '❓', iconBg: '#DCE1FF', d: ['Ask, check, keep score', 'पूछो, जाँचो, स्कोर रखो'],
    data: { boxes: [{ name: 'Answer', kind: 'text', v: '' }, { name: 'Score', kind: 'num', v: 0 }], lists: [] },
    pages: [{ bg: 'linear-gradient(160deg,#0B132B,#3A506B)', els: [
      mk('text', { x: 20, y: 28, w: 180, text: 'Score: {Score}', size: 18, font: 'clean', color: '#5BC0BE', align: 'left' }),
      mk('progress', { x: 20, y: 62, w: 280, h: 10, box: 'Score', max: 5, color: '#5BC0BE', bg: 'rgba(255,255,255,.15)' }),
      mk('text', { x: 20, y: 104, w: 280, text: 'What is the capital of India?', size: 28, font: 'round', color: '#FFFFFF', align: 'left' }),
      mk('choice', { x: 20, y: 214, w: 280, h: 186, options: ['Mumbai', 'New Delhi', 'Kolkata'], box: 'Answer', color: '#FFFFFF', bg: 'rgba(255,255,255,.1)', accent: '#5BC0BE' }),
      mk('button', { x: 20, y: 430, w: 280, h: 58, radius: 18, bg: '#5BC0BE', color: '#0B132B', text: 'Check answer', size: 18, acts: [
        { k: 'check', box: 'Answer', op: 'is', v: 'New Delhi', yes: [{ k: 'setBox', box: 'Score', op: 'add', v: '1' }, { k: 'sound', v: 'clap' }, { k: 'message', v: 'Right! 🎉 Score {Score}' }], no: [{ k: 'vibrate', v: 'long' }, { k: 'message', v: 'Not quite. Try again 🙂' }] }] }),
    ] }],
  }),
  dice: () => ({
    name: 'Dice', icon: '🎲', iconBg: '#FFE1D6', d: ['Tap or shake to roll', 'टैप करो या हिलाओ'],
    data: { boxes: [{ name: 'Roll', kind: 'num', v: 6 }], lists: [] },
    tricks: { shake: [{ k: 'random', box: 'Roll', from: 1, to: 6 }, { k: 'sound', v: 'drum' }] },
    pages: [{ bg: '#E5484D', els: [
      mk('text', { x: 20, y: 50, w: 280, text: 'Ludo dice', size: 30, color: '#FFFFFF' }),
      mk('shape', { x: 70, y: 130, w: 180, h: 180, bg: '#FFFFFF', radius: 40 }),
      mk('text', { x: 70, y: 158, w: 180, text: '{Roll}', size: 110, font: 'clean', color: '#E5484D' }),
      mk('button', { x: 70, y: 350, w: 180, h: 60, radius: 30, bg: '#111114', text: 'Roll 🎲', size: 20, acts: [{ k: 'vibrate', v: 'short' }, { k: 'random', box: 'Roll', from: 1, to: 6 }, { k: 'sound', v: 'drum' }, { k: 'check', box: 'Roll', op: 'is', v: '6', yes: [{ k: 'speak', v: 'Six! Roll again' }], no: [] }] }),
      mk('text', { x: 20, y: 440, w: 280, text: 'Or shake the phone', size: 14, font: 'clean', bold: false, color: '#FFFFFF' }),
    ] }],
  }),
  water: () => ({
    name: 'Drink water', icon: '💧', iconBg: '#D3EAF8', d: ['Reminds you every hour', 'हर घंटे याद दिलाए'],
    data: { boxes: [{ name: 'Glasses', kind: 'num', v: 3 }], lists: [] },
    tricks: { every: [{ k: 'notify', v: 'Time for a glass of water 💧 ({Glasses} of 8)' }], everySecs: 3600, daily: [{ k: 'setBox', box: 'Glasses', op: 'set', v: '0' }], dailyAt: '06:00' },
    pages: [{ bg: '#C9E6F7', els: [
      mk('sticker', { x: 125, y: 40, w: 70, h: 70, emoji: '💧', anim: 'float' }),
      mk('text', { x: 20, y: 124, w: 280, text: '{Glasses} of 8 glasses', size: 32, color: '#324E90' }),
      mk('progress', { x: 40, y: 190, w: 240, h: 18, box: 'Glasses', max: 8, color: '#53A2C7', bg: '#FFFFFF' }),
      mk('button', { x: 85, y: 250, w: 150, h: 150, radius: 75, bg: '#324E90', text: '+1 glass', size: 22, acts: [
        { k: 'setBox', box: 'Glasses', op: 'add', v: '1' }, { k: 'sound', v: 'ding' }, { k: 'check', box: 'Glasses', op: 'more', v: '7', yes: [{ k: 'message', v: 'All 8 done today! 🎉' }], no: [] }] }),
      mk('text', { x: 30, y: 430, w: 260, text: 'A reminder comes every hour. It starts again at 6 every morning.', size: 13, font: 'clean', bold: false, color: '#324E90' }),
    ] }],
  }),
  empty: () => ({ name: 'My app', icon: '⭐', iconBg: '#F1F1F4', pages: [{ bg: '#FFFFFF', els: [] }] }),
};
const TPL_ORDER = ['todo', 'khata', 'quiz', 'sos', 'counter', 'dice', 'water', 'birthday', 'compass', 'family', 'sounds'];
const newApp = (k, extra = {}) => ({ id: 'a' + nid(), tricks: {}, data: { boxes: [], lists: [] }, ...TPLS[k](), tpl: k, ...extra });

/* ---------- rendering of people's apps ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const darkBg = bg => { if (!bg) return false; if (bg.startsWith('url')) return true; const m = bg.match(/#([0-9a-f]{6})/i); if (!m) return false; const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < .6; };
const bgCSS = bg => bg.startsWith('url') || bg.startsWith('linear') ? `background:${bg};background-size:cover;background-position:center` : `background:${bg}`;
const dirName = h => ['north', 'north east', 'east', 'south east', 'south', 'south west', 'west', 'north west'][Math.round(h / 45) % 8];
const fmtT = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const everyName = (sec, hi) => sec >= 3600 ? (hi ? `हर ${sec / 3600} घंटे` : `every ${sec / 3600 === 1 ? 'hour' : sec / 3600 + ' hours'}`) : sec >= 60 ? (hi ? `हर ${sec / 60} मिनट` : `every ${sec / 60 === 1 ? 'minute' : sec / 60 + ' min'}`) : (hi ? `हर ${sec} सेकंड` : `every ${sec} sec`);
const nowT = () => { const d = new Date(); return `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; };
function compassSVG(color) {
  let t = '';
  for (let i = 0; i < 60; i++) { const long = i % 5 === 0; t += `<line x1="120" y1="${long ? 10 : 14}" x2="120" y2="24" stroke="${color}" stroke-opacity="${long ? .9 : .35}" stroke-width="${long ? 2.4 : 1.4}" stroke-linecap="round" transform="rotate(${i * 6} 120 120)"/>`; }
  t += [['N', 0, '#FF5252'], ['E', 90], ['S', 180], ['W', 270]].map(([l, a, c]) => `<text x="120" y="50" text-anchor="middle" font-family="Inter" font-weight="700" font-size="18" fill="${c || color}" transform="rotate(${a} 120 120)">${l}</text>`).join('');
  return `<svg class="ring" viewBox="0 0 240 240">${t}</svg><svg viewBox="0 0 240 240" style="position:absolute;inset:0"><path d="M120 56 L128 120 L112 120Z" fill="#FF5252"/><path d="M120 184 L128 120 L112 120Z" fill="${color}" opacity=".3"/><circle cx="120" cy="120" r="6" fill="${color}"/></svg>`;
}
const fmtDate = v => { if (!v) return ''; const d = new Date(v + 'T00:00'); return isNaN(d) ? v : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
function elInner(el, mode, rt, opt = {}) {
  const fc = el.font ? fontCSS(el.font, el.bold) : '', data = opt.data, lang = opt.lang, play = mode === 'play';
  const tok = mode === 'edit' ? v => `<span class="tok">${esc(v)}</span>` : null;
  const words = t => tok ? fill(esc(t), data, lang, tok) : esc(fill(t, data, lang));
  const b = el.box ? boxOf(data, el.box) : null, val = b ? b.v : '';
  const pid = `data-pid="${el.id}"`;
  switch (el.type) {
    case 'text': {
      const t = words(el.text);
      return `<div class="e-text ${el.hl ? 'hl' : ''}" style="${fc};font-size:${el.size}px;color:${el.color};text-align:${el.align}">${el.hl ? `<span style="background:${el.hl}">${t}</span>` : t}</div>`;
    }
    case 'button': return `<div class="e-btn" style="${fc};background:${el.bg};color:${el.color};border-radius:${el.radius}px;font-size:${el.size}px;white-space:pre-line">${words(el.text)}</div>`;
    case 'image': return `<div class="e-img" style="background-image:url('${el.src}');border-radius:${el.radius}px"></div>`;
    case 'sticker': return `<div class="e-sticker" style="font-size:${Math.round(el.h * .8)}px">${el.emoji}</div>`;
    case 'shape': return `<div class="e-shape" style="background:${el.bg};border-radius:${el.radius}px"></div>`;
    case 'counter': return `<div class="e-num" data-num="${el.id}" style="${fc};font-size:${el.size}px;color:${el.color}">${play && rt ? rt.counts[el.id] ?? el.start : el.start}</div>`;
    case 'timer': return `<div class="e-num" data-timer="${el.id}" style="${fc};font-size:${el.size}px;color:${el.color}">${fmtT(play && rt && rt.timers[el.id] ? rt.timers[el.id].left : el.secs)}</div>`;
    case 'clock': return `<div class="e-num" data-clock style="${fc};font-size:${el.size}px;color:${el.color}">${nowT()}</div>`;
    case 'compass': return `<div class="e-compass" data-compass>${compassSVG(el.color)}</div>`;
    /* ask */
    case 'input': case 'numIn': case 'date': {
      const isD = el.type === 'date', shown = isD ? fmtDate(val) : val;
      const field = play
        ? `<input ${pid} type="${isD ? 'date' : 'text'}" ${el.type === 'numIn' ? 'inputmode="decimal"' : ''} value="${esc(val ?? '')}" placeholder="${esc(el.text)}" class="${isD && !val ? 'empty' : ''}">`
        : `<span class="${shown === '' || shown == null ? 'ph' : ''}">${esc(shown === '' || shown == null ? el.text : shown)}</span>`;
      return `<div class="e-in" style="${fc};font-size:${el.size}px;color:${el.color};background:${el.bg};border-radius:${el.radius}px">${isD ? ic('calendar', 'sm') : el.type === 'numIn' ? `<b class="pre">#</b>` : ''}${field}${isD && play ? `<span class="${val ? '' : 'ph'}">${esc(val ? fmtDate(val) : el.text)}</span>` : ''}</div>`;
    }
    case 'check': return `<div class="e-check ${val ? 'on' : ''}" ${pid} style="${fc};font-size:${el.size}px;color:${el.color};--a:${el.accent}"><span class="cb">${ic('check')}</span><span>${words(el.text)}</span></div>`;
    case 'switch': return `<div class="e-check sw ${val ? 'on' : ''}" ${pid} style="${fc};font-size:${el.size}px;color:${el.color};--a:${el.accent}"><span style="flex:1">${words(el.text)}</span><span class="swt"></span></div>`;
    case 'slider': {
      const v = +val || 0, p = (v - el.min) / (el.max - el.min) * 100;
      return `<div class="e-slider" style="${fc};font-size:${el.size}px;color:${el.color};--a:${el.accent}"><div class="row"><span>${words(el.text)}</span><b>${nfmt(v)}</b></div><input type="range" class="range" ${pid} min="${el.min}" max="${el.max}" value="${v}" style="--p:${p}%" ${play ? '' : 'tabindex="-1"'}></div>`;
    }
    case 'choice': return `<div class="e-choice" style="${fc};font-size:${el.size}px;color:${el.color};--a:${el.accent}">${el.options.map(o => `<div class="opt ${val === o ? 'on' : ''}" ${pid} data-opt="${esc(o)}" style="background:${el.bg};border-radius:${el.radius}px"><span class="rd"></span>${esc(o)}</div>`).join('')}</div>`;
    case 'stars': return `<div class="e-stars" style="color:${el.color}">${[1, 2, 3, 4, 5].map(i => `<span class="${i <= (+val || 0) ? 'on' : ''}" ${pid} data-opt="${i}">${ic('star')}</span>`).join('')}</div>`;
    case 'photoIn': return val
      ? `<div class="e-photo has" style="background-image:url('${val}');border-radius:${el.radius}px">${play ? `<label class="retake">${ic('camera', 'xs')}<input type="file" accept="image/*" capture="environment" data-pfile="${el.id}"></label>` : ''}</div>`
      : `<${play ? 'label' : 'div'} class="e-photo" style="background:${el.bg};color:${el.color};border-radius:${el.radius}px">${ic('camera')}<span>${esc(el.text)}</span>${play ? `<input type="file" accept="image/*" capture="environment" data-pfile="${el.id}">` : ''}</${play ? 'label' : 'div'}>`;
    /* show what's remembered */
    case 'list': {
      const l = listOf(data, el.list);
      if (!l) return `<div class="e-list" style="background:${el.bg};border-radius:${el.radius}px"><div class="none">${ic('list')}<span>Pick a list to show</span></div></div>`;
      const tc = el.title || (l.cols[0] && l.cols[0].n), sc = el.sub, sk = sc && (l.cols.find(c => c.n === sc) || {}).kind;
      const rows = l.rows.slice().reverse();
      return `<div class="e-list" style="${fc};font-size:${el.size}px;color:${el.color};background:${el.bg};border-radius:${el.radius}px">${rows.length ? rows.map(r => `<div class="row ${r.done ? 'done' : ''}" data-row="${el.id}|${r.id}">
          ${el.tick ? `<span class="cb" data-ptick="${el.id}|${r.id}">${ic('check')}</span>` : ''}<span class="t">${esc(r[tc] ?? '')}</span>${sc ? `<span class="s">${esc(sk === 'num' ? nfmt(r[sc] ?? '') : r[sc] ?? '')}</span>` : ''}${el.del ? `<span class="x" data-pdel="${el.id}|${r.id}">${ic('close', 'xs')}</span>` : ''}</div>`).join('')
        : `<div class="none"><span>Nothing here yet</span></div>`}</div>`;
    }
    case 'chart': {
      const l = listOf(data, el.list); const col = el.col || (l && (l.cols.find(c => c.kind === 'num') || {}).n), by = el.by || (l && l.cols[0] && l.cols[0].n);
      if (!l || !col) return `<div class="e-chart"><div class="none">${ic('chart')}<span>Needs a list with a number column</span></div></div>`;
      const g = {}; l.rows.forEach(r => { const k = String(cellText(data, l, r, by, lang) ?? '').replace(/\s*x\d+$/i, '') || '—'; g[k] = (g[k] || 0) + (+r[col] || 0); });
      const e = Object.entries(g).sort((a, b) => b[1] - a[1]).slice(0, 6), mx = Math.max(1, ...e.map(x => x[1]));
      return `<div class="e-chart" style="${fc};font-size:${el.size}px">${e.map(([k, v], i) => `<div class="bar"><span class="k">${esc(k)}</span><span class="tr"><i style="width:${v / mx * 100}%;background:${el.color};animation-delay:${i * 60}ms"></i></span><b>${nfmt(v)}</b></div>`).join('')}</div>`;
    }
    case 'progress': { const v = Math.max(0, Math.min(1, (+lookup(data, el.box, lang) || 0) / (el.max || 1))); return `<div class="e-prog" style="background:${el.bg}"><i style="width:${v * 100}%;background:${el.color}"></i></div>`; }
    case 'map': return `<div class="e-map" style="border-radius:${el.radius}px"><svg viewBox="0 0 260 200" preserveAspectRatio="xMidYMid slice"><rect width="260" height="200" fill="#E7F0DC"/><path d="M-10 150 C60 120 90 170 160 130 S250 90 280 110" stroke="#B9DDF3" stroke-width="16" fill="none"/><path d="M0 60 H260 M70 0 V200 M0 120 L260 40 M190 0 V200" stroke="#fff" stroke-width="7"/><rect x="92" y="74" width="40" height="30" rx="3" fill="#D9E4CC"/><rect x="200" y="132" width="40" height="44" rx="3" fill="#D9E4CC"/></svg>
      <span class="pin">${ic('location')}</span><span class="cap">${esc(val || (play ? 'Finding…' : 'Shows where you are'))}</span></div>`;
  }
  return '';
}
function elHTML(el, mode, opt = {}) {
  const h = el.type === 'text' ? '' : `height:${el.h}px;`;
  const anim = el.anim && el.anim !== 'none' && !opt.still && (mode === 'play' || opt.replay === el.id) ? `an-${el.anim}` : '';
  const hidden = mode === 'play' ? (opt.rt && el.id in opt.rt.hidden ? opt.rt.hidden[el.id] : el.hidden) : false;
  let extra = '';
  if (mode === 'edit') {
    if (opt.sel === el.id) extra += `<span class="el-tag">${SAY(el.type === 'image' ? 'picture' : el.type, opt.lang)}${el.box && ASKS.includes(el.type) ? ` → ${ic('box', 'xs')} ${esc(el.box)}` : el.list ? ` · ${esc(el.list)}` : ''}</span><span class="h-rs" data-rs></span>`;
    const b = [];
    if (el.hidden) b.push(ic('eye'));
    if (el.anim && el.anim !== 'none') b.push(ic('sparkle'));
    if (el.acts && el.acts.length && el.type !== 'timer') b.push(ic('zap'));
    if (b.length) extra += `<span class="el-badges">${b.map(x => `<span>${x}</span>`).join('')}</span>`;
  }
  return `<div class="el ${opt.sel === el.id ? 'sel' : ''} ${mode === 'edit' && el.hidden ? 'ghost' : ''}" data-id="${el.id}" style="left:${el.x}px;top:${el.y}px;width:${el.w}px;${h}${hidden ? 'display:none;' : ''}">
    <div class="in ${anim}">${elInner(el, mode, opt.rt, opt)}</div>${extra}</div>`;
}
const pageHTML = (page, mode, opt = {}) => page.els.map(el => elHTML(el, mode, opt)).join('');
const miniHTML = (app, w) => { const s = w / CW, p = app.pages[0]; return `<div class="mini" style="transform:scale(${s});${bgCSS(p.bg)}">${pageHTML(p, 'mini', { data: app.data })}</div>`; };
function usesOf(app) {
  const k = new Set();
  const go = l => (l || []).forEach(a => { k.add(a.k); Object.values(NEST).flat().forEach(b => a[b] && go(a[b])); });
  app.pages.forEach(p => p.els.forEach(e => go(e.acts)));
  Object.values(app.tricks || {}).forEach(l => Array.isArray(l) && go(l));
  return [...k];
}

/* ---------- sound + speech (real, in the browser) ---------- */
let AC;
function playSound(kind) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime, out = AC.createGain(); out.connect(AC.destination); out.gain.value = .25;
    const tone = (f, s, d, type = 'sine', g = 1) => { const o = AC.createOscillator(), v = AC.createGain(); o.type = type; o.frequency.value = f; v.gain.setValueAtTime(g, t + s); v.gain.exponentialRampToValueAtTime(.001, t + s + d); o.connect(v); v.connect(out); o.start(t + s); o.stop(t + s + d + .05); return o; };
    const noise = (s, d, f) => { const b = AC.createBuffer(1, AC.sampleRate * d, AC.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length); const n = AC.createBufferSource(), bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; n.buffer = b; n.connect(bp); bp.connect(out); n.start(t + s); };
    if (kind === 'ding') { tone(1318, 0, .9); tone(1976, 0, .5, 'sine', .4); }
    if (kind === 'drum') { const o = tone(150, 0, .35, 'sine', 1.4); o.frequency.exponentialRampToValueAtTime(50, t + .3); noise(0, .08, 2000); }
    if (kind === 'clap') { noise(0, .12, 1500); noise(.09, .14, 1500); }
    if (kind === 'horn') { tone(233, 0, .7, 'sawtooth', .5); tone(294, 0, .7, 'sawtooth', .35); }
    if (kind === 'siren') { const o = tone(650, 0, 1.4, 'triangle'); o.frequency.linearRampToValueAtTime(1200, t + .7); o.frequency.linearRampToValueAtTime(650, t + 1.4); }
    if (kind === 'tune') [[392, 0], [392, .3], [440, .45], [392, .9], [523, 1.35], [494, 1.8]].forEach(([f, s]) => tone(f, s, .4, 'triangle', .9));
  } catch (_) {}
}
function speak(text) {
  try {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = /[ऀ-ॿ]/.test(text) ? 'hi-IN' : 'en-IN'; u.rate = .95;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (_) {}
}

/* ============================================================
   The app
   ============================================================ */
const SB_ICONS = `<span class="ic"><svg viewBox="0 0 16 16"><path d="M8 13.5l2-2.3a3 3 0 0 0-4 0zM3.2 8.6a7 7 0 0 1 9.6 0l-1.4 1.6a5 5 0 0 0-6.8 0zM.5 5.6a11 11 0 0 1 15 0l-1.4 1.6a9 9 0 0 0-12.2 0z" fill="currentColor"/></svg><svg viewBox="0 0 16 16"><path d="M1 14h2v-3H1zM5 14h2V8H5zM9 14h2V5H9zM13 14h2V2h-2z" fill="currentColor"/></svg><svg viewBox="0 0 18 16" style="width:19px"><rect x="1" y="4" width="13" height="8" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="2.6" y="5.6" width="8" height="4.8" rx="1" fill="currentColor"/><rect x="14.8" y="6.6" width="1.6" height="2.8" rx=".7" fill="currentColor"/></svg></span>`;

class JodoApp {
  constructor(phone, init = {}, opts = {}) {
    this.phone = phone; this.opts = opts;
    this.screen = phone.querySelector('.screen');
    const seed = [newApp('sos', { name: 'Help me', pinned: true }), newApp('counter'), newApp('birthday', { name: 'Didi’s birthday' })];
    this.S = { lang: 'en', theme: 'light', screen: 'home', apps: seed, cur: null, page: 0, sel: null, sheet: null, undo: [], redo: [], coach: false, onb: 1, dialog: null, pinned: [seed[0].id], justPinned: null, rt: null, newId: null };
    this.timers = []; this.cleanups = [];
    this.screen.addEventListener('click', e => this.onClick(e));
    this.screen.addEventListener('input', e => this.onInput(e));
    this.screen.addEventListener('change', e => this.onChange(e));
    this.screen.addEventListener('pointerdown', e => this.onDown(e));
    this.screen.addEventListener('dblclick', e => this.onDbl(e));
    this.apply(init);
  }
  t(k) { return SAY(k, this.S.lang); }
  get app() { return this.S.cur; }
  get pg() { return this.S.cur.pages[this.S.page]; }
  get el() { return this.S.cur && this.pg.els.find(e => e.id === this.S.sel); }

  /* presets used by the gallery and prototype jump-list */
  apply(i) {
    const S = this.S;
    if (i.lang) S.lang = i.lang;
    if (i.theme) S.theme = i.theme;
    if (i.open) { const a = i.open === 'mine' ? S.apps[0] : newApp(i.open); if (i.open !== 'mine') S.apps.unshift(a); S.cur = a; S.page = 0; S.screen = 'editor'; }
    if (i.page != null && S.cur) S.page = i.page;
    if (i.sel != null && S.cur) S.sel = this.pg.els[i.sel]?.id || null;
    if (i.coach) S.coach = true;
    if (i.screen) S.screen = i.screen;
    if (i.onb) S.onb = i.onb;
    if (i.sheet) S.sheet = { ...i.sheet, id: i.sheet.id === '$0' ? S.apps[0].id : i.sheet.id };
    if (i.dialog) S.dialog = { ...i.dialog, id: i.dialog.id === '$0' ? S.apps[0].id : i.dialog.id };
    if (i.play) { const a = i.play === 'mine' ? S.apps[0] : (S.apps.find(x => x.tpl === i.play) || newApp(i.play)); this.startPlay(a, i.from || 'home', true); if (i.fired) this.later(() => this.trick('shake'), 600); return; }
    this.render(null);
  }

  /* ---------- render ---------- */
  render(anim = null) {
    this.clear();
    const S = this.S;
    this.screen.className = 'screen ' + S.theme;
    const dark = S.screen === 'play' || S.screen === 'launcher' || S.screen === 'splash' || (S.screen === 'import' && false);
    const sbColor = S.screen === 'launcher' ? '#fff' : S.screen === 'play' ? this.playFg() : S.screen === 'splash' ? '#fff' : 'var(--text)';
    let body = '';
    switch (S.screen) {
      case 'splash': body = this.vSplash(); break;
      case 'onb': body = this.vOnb(); break;
      case 'home': body = this.vHome(); break;
      case 'start': body = this.vStart(); break;
      case 'editor': body = this.vEditor(); break;
      case 'play': body = this.vPlay(); break;
      case 'launcher': body = this.vLauncher(); break;
      case 'import': body = this.vImport(); break;
      case 'settings': body = this.vSettings(); break;
    }
    this.screen.innerHTML = `<div class="sb" style="color:${sbColor}"><span>9:41</span><span class="cam"></span>${SB_ICONS}</div>${body}${this.vDialog()}<div class="gb" style="color:${sbColor}"></div>`;
    if (S.screen === 'play' && S.rt) { const opt = { rt: S.rt, data: DATA(S.rt.app), lang: S.lang, still: true }; this.pcache = {}; S.rt.app.pages[S.rt.page].els.forEach(el => { this.pcache[el.id] = elHTML(el, 'play', opt); }); }
    const v = this.screen.querySelector('.view');
    if (v && anim) v.style.animation = `${anim === 'back' ? 'fade' : 'rise'} 360ms var(--ease)`;
    this.live();
    this.opts.onRender && this.opts.onRender(this);
  }
  go(screen, extra = {}) { Object.assign(this.S, { sheet: null, dialog: null, ...extra, screen }); this.render('fwd'); }

  /* ---------- screens ---------- */
  vSplash() {
    if (this.opts.autoplay) this.later(() => this.go('onb', { onb: 1 }), 1800);
    return `<div data-a="onb" style="position:absolute;inset:0;background:${LOGO_THEMES.dark.tile};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer">
      <div>${LOGO(120, { anim: true })}</div>
      <div style="color:#fff;font-weight:700;font-size:40px;letter-spacing:-1.5px;animation:rise 600ms 400ms var(--ease) both">${BRAND.word}</div></div>`;
  }
  vOnb() {
    const n = this.S.onb, hi = this.S.lang === 'hi';
    const slides = {
      1: [hi ? 'अपना ऐप बनाओ' : 'Make your own app', hi ? 'शब्द, फ़ोटो और बटन जोड़ो। रंग और फ़ॉन्ट चुनो। बिल्कुल स्टेटस बनाने जैसा।' : 'Add words, photos and buttons. Pick colours and fonts. Just like making a status.',
        `<div class="art-phone" style="background:linear-gradient(160deg,#FBC2EB,#A6C1EE)"><div style="position:absolute;left:0;top:0;width:320px;height:540px;transform:scale(.594);transform-origin:0 0">${pageHTML(TPLS.birthday().pages[0], 'play')}</div></div>`],
      2: [hi ? 'जो बदलना है, उसे छुओ' : 'Tap anything to change it', hi ? 'खींचकर हटाओ, कोना खींचकर बड़ा करो। गलती हो जाए तो वापस दबाओ।' : 'Drag to move it. Pull the corner to make it bigger. Made a mistake? Tap undo.',
        `<div style="display:flex;flex-direction:column;align-items:center;gap:22px">
          <div style="position:relative;padding:8px 14px;font:700 34px Poppins;color:var(--text)">Happy Diwali 🪔<span style="position:absolute;inset:0;border:2px solid var(--accent);border-radius:8px"></span><span style="position:absolute;right:-12px;bottom:-12px;width:22px;height:22px;border-radius:50%;background:#fff;border:2px solid var(--accent)"></span><span class="el-tag" style="top:-28px;left:0">Text</span></div>
          <div style="display:flex;gap:4px;background:var(--bg);border-radius:18px;padding:6px;box-shadow:var(--shadow),0 0 0 1px var(--line)">${[['font', 'Font'], ['brush', 'Colour'], ['size', 'Size'], ['sparkle', 'Animate']].map(([i, l], k) => `<div class="tool" style="min-width:62px;height:64px;animation:rise 400ms ${200 + k * 90}ms var(--spring) both"><span class="tic">${ic(i)}</span>${l}</div>`).join('')}</div></div>`],
      3: [hi ? 'उसे कुछ करने दो' : 'Make it do things', hi ? 'चुनो कि छूने पर क्या हो। फिर चलाओ दबाओ और इस्तेमाल करो।' : 'Choose what happens when someone taps. Then press Play and use it.',
        `<div style="display:flex;flex-direction:column;align-items:center;gap:16px;width:260px">
          <div style="width:110px;height:110px;border-radius:55px;background:#E5484D;color:#fff;display:grid;place-items:center;font:400 44px 'Bebas Neue'" class="an-pulse">SOS</div>
          <div class="chain" style="margin:0;width:100%">${[{ k: 'vibrate', v: 'long' }, { k: 'flash' }, { k: 'call', to: 'Papa' }].map((a, k) => `${k ? `<div class="then">${this.t('then')}</div>` : ''}<div class="step" style="animation:rise 400ms ${k * 150}ms var(--spring) both">${aIcon(a.k, 32)}<b>${actLabel(a, this.S.lang)}</b></div>`).join('')}</div></div>`],
    }[n];
    return `<div class="onb">
      <div class="top"><div class="seg" style="width:170px"><button class="${this.S.lang === 'en' ? 'on' : ''}" data-a="lang:en">English</button><button class="${this.S.lang === 'hi' ? 'on' : ''}" data-a="lang:hi">हिंदी</button></div>
        ${n < 3 ? `<button class="link" style="color:var(--text-2)" data-a="home">${this.t('skip')}</button>` : ''}</div>
      <div class="art">${slides[2]}</div>
      <div class="copy"><div class="h-xl">${slides[0]}</div><p>${slides[1]}</p></div>
      <div class="foot"><div class="dots">${[1, 2, 3].map(i => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</div>
        <button class="btn pri" data-a="${n < 3 ? 'onbNext' : 'start'}">${n < 3 ? this.t('next') : this.t('start')}</button></div></div>`;
  }
  vHome() {
    const S = this.S;
    return `<div class="view">
      <div class="home-head"><div class="grow"><div class="t-2 sm" style="font-weight:500">${this.t('hello')} 👋</div><div class="h-xl">${BRAND.word}</div></div>
        <button class="ibtn" data-a="settings" aria-label="${this.t('settings')}">${ic('gear')}</button></div>
      <div class="new-card" data-a="start"><span class="plus">${ic('plus')}</span><div><div class="h-m">${this.t('makeNew')}</div><div class="t-2 sm">${this.t('makeNewSub')}</div></div></div>
      <div class="sect"><div class="h-m">${this.t('myApps')}</div><span class="t-3 sm">${S.apps.length}</span></div>
      <div class="apps">${S.apps.map(a => `<div class="app-tile ${S.newId === a.id ? 'new-one' : ''}" data-a="appmenu:${a.id}"><span class="app-ic" style="background:${a.iconBg}">${a.icon}${S.pinned.includes(a.id) ? `<span class="pinned">${ic('pin')}</span>` : ''}</span><span class="nm">${esc(a.name)}</span></div>`).join('')}</div>
      <div class="sect"><div class="h-m">${this.t('ideas')}</div><a data-a="start">${this.t('seeAll')}</a></div>
      <div class="tpl-row">${TPL_ORDER.map(k => { const a = TPLS[k](); return `<div class="tpl" data-a="create:${k}"><div class="thumb">${miniHTML(a, 128)}</div><div class="nm">${a.name}</div><div class="ds">${a.d[S.lang === 'hi' ? 1 : 0]}</div></div>`; }).join('')}</div>
      <div style="height:20px"></div></div>${this.vHomeSheet()}`;
  }
  vHomeSheet() {
    const sh = this.S.sheet; if (!sh) return '';
    const a = this.S.apps.find(x => x.id === sh.id); if (!a) return '';
    if (sh.k === 'appmenu') {
      const row = (act, icon, label, color = '') => `<div class="gi" data-a="${act}" style="${color ? `color:${color}` : ''}"><span class="gic" style="background:var(--fill)">${ic(icon, 'sm')}</span><span class="gt"><b>${label}</b></span></div>`;
      return `<div class="scrim" data-a="close"></div><div class="sheet"><div class="grab"></div>
        <div style="display:flex;gap:14px;align-items:center;padding:0 20px 18px"><span class="app-ic" style="background:${a.iconBg};width:56px;height:56px;font-size:28px">${a.icon}</span><div><div class="h-m">${esc(a.name)}</div><div class="t-2 sm">${a.pages.reduce((n, p) => n + p.els.length, 0)} parts · ${usesOf(a).length} actions</div></div></div>
        <div class="pad" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px"><button class="btn pri" data-a="playApp:${a.id}">${ic('play', 'sm')} ${this.t('openApp')}</button><button class="btn sec" data-a="editApp:${a.id}">${ic('edit', 'sm')} ${this.t('editApp')}</button></div>
        <div class="group">${row('pinAsk:' + a.id, 'pin', this.t('pin'))}${row('share:' + a.id, 'share', this.t('send'))}${row('delApp:' + a.id, 'trash', this.t('delApp'), 'var(--danger)')}</div></div>`;
    }
    if (sh.k === 'share') {
      return `<div class="scrim" data-a="close"></div><div class="sheet"><div class="grab"></div>
        <div class="sh-h"><div class="h-m">${this.t('send')}</div></div>
        <div class="pad" style="display:flex;gap:14px;align-items:center;margin-bottom:16px"><div style="width:84px;height:142px;border-radius:12px;overflow:hidden;position:relative;box-shadow:0 0 0 1px var(--line);flex:none">${miniHTML(a, 84)}</div>
          <div><div class="h-m">${esc(a.name)}</div><div class="t-2 sm" style="margin:2px 0 10px">A small file · 3 KB</div><div class="t-2 xs" style="display:flex;gap:6px;align-items:center">${LOGO(14)} Made with ${BRAND.name}</div></div></div>
        <div class="group" style="margin-bottom:18px"><div class="gi" data-a="tg"><span class="gt"><b>Friends can change it</b><span>They get their own copy to edit</span></span><span class="toggle on"></span></div></div>
        <div class="pad" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;font-size:12px;font-weight:500">
          ${[['#25D366', 'msg', 'WhatsApp'], ['#2563EB', 'send', 'Messages'], ['#E5484D', 'send', 'Email'], ['var(--fill)', 'copy', 'Copy link']].map(([c, i, n]) => `<div data-a="sent:${n}" style="display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer"><span style="width:56px;height:56px;border-radius:50%;background:${c};color:${c.startsWith('var') ? 'var(--text)' : '#fff'};display:grid;place-items:center">${ic(i)}</span>${n}</div>`).join('')}</div></div>`;
    }
    return '';
  }
  vDialog() {
    const d = this.S.dialog; if (!d) return '';
    if (this.vDialogMore) { const h = this.vDialogMore(d); if (h) return h; }
    if (d.k === 'pin') {
      const a = this.S.apps.find(x => x.id === d.id);
      return `<div class="scrim"></div><div class="dialog" style="text-align:left;background:#F3F3F6;color:#111">
        <div style="font-size:20px;font-weight:600;margin-bottom:16px">Add to Home screen?</div>
        <div style="display:flex;align-items:center;gap:14px;background:#fff;border-radius:16px;padding:14px"><span style="width:52px;height:52px;border-radius:50%;background:${a.iconBg};display:grid;place-items:center;font-size:26px;position:relative">${a.icon}<span class="badge" style="position:absolute;right:-3px;bottom:-3px;width:20px;height:20px;border-radius:50%;background:#111;display:grid;place-items:center;box-shadow:0 0 0 2px #fff">${LOGO(12, { theme: 'light' })}</span></span><b style="font-weight:600">${esc(a.name)}</b></div>
        <p style="font-size:13px;color:#666;margin:14px 2px 16px">Touch &amp; hold to place it, or tap Add.</p>
        <div style="display:flex;justify-content:flex-end;gap:6px;font-weight:600"><button style="padding:10px 14px;color:#3366FF" data-a="close">Cancel</button><button style="padding:10px 20px;border-radius:20px;background:#3366FF;color:#fff" data-a="pinDo:${a.id}">Add</button></div></div>`;
    }
    if (d.k === 'share') return `<div class="scrim" data-a="close"></div><div class="sheet" style="z-index:46;color:var(--text)"><div class="grab"></div><div class="sh-h"><div class="h-m">Share</div></div>
        <div class="pad"><div class="inp" style="min-height:0;margin-bottom:16px">${esc(d.text)}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;font-size:12px;font-weight:500">
        ${[['#25D366', 'msg', 'WhatsApp'], ['#2563EB', 'send', 'Messages'], ['#E5484D', 'send', 'Email'], ['var(--fill)', 'copy', 'Copy']].map(([c, i, n]) => `<div data-a="close" style="display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer"><span style="width:52px;height:52px;border-radius:50%;background:${c};color:${c.startsWith('var') ? 'var(--text)' : '#fff'};display:grid;place-items:center">${ic(i)}</span>${n}</div>`).join('')}</div></div></div>`;
    if (d.k === 'msg') return `<div class="scrim"></div><div class="dialog"><div style="font-size:30px;margin-bottom:6px">💬</div><div style="font-size:17px;font-weight:600;line-height:1.35;margin-bottom:18px">${esc(d.text)}</div><button class="btn pri full" data-a="close">OK</button></div>`;
    if (d.k === 'call') return `<div class="sys" style="background:linear-gradient(180deg,#1c2a3a,#0d141c);color:#fff;align-items:center;padding-top:110px;gap:10px;z-index:45">
        <div style="width:96px;height:96px;border-radius:50%;background:#2c3c52;display:grid;place-items:center;font-size:44px">${(CONTACTS.find(c => c[0] === d.to) || ['', '📞'])[1]}</div>
        <div style="font-size:28px;font-weight:500">${esc(d.to)}</div><div style="opacity:.6">Calling…</div>
        <div style="margin-top:auto;margin-bottom:70px;display:flex;flex-direction:column;align-items:center;gap:10px"><button data-a="close" style="width:68px;height:68px;border-radius:50%;background:#E5484D;color:#fff;display:grid;place-items:center;transform:rotate(135deg)">${ic('phone')}</button><span class="xs" style="opacity:.6">Your phone’s own dialer opens. ${BRAND.name} never calls by itself.</span></div></div>`;
    if (d.k === 'chat') return `<div class="sys" style="background:${d.wa ? '#EFE7DD' : '#F5F5F7'};color:#111;z-index:45">
        <div style="padding:48px 12px 12px;display:flex;align-items:center;gap:10px;background:${d.wa ? '#075E54' : '#fff'};color:${d.wa ? '#fff' : '#111'}"><button data-a="close" style="color:inherit">${ic('back')}</button><span style="width:36px;height:36px;border-radius:50%;background:#ccd;display:grid;place-items:center">${(CONTACTS.find(c => c[0] === d.to) || ['', '👤'])[1]}</span><b>${esc(d.to)}</b></div>
        <div style="flex:1;display:flex;align-items:flex-end;justify-content:center;padding:16px"><span style="font-size:12px;background:rgba(0,0,0,.65);color:#fff;padding:7px 12px;border-radius:10px">Ready to send. Tap send.</span></div>
        <div style="display:flex;gap:8px;padding:0 10px 34px;align-items:flex-end"><div style="flex:1;background:#fff;border-radius:22px;padding:12px 16px;font-size:15px">${esc(d.msg)}</div><button data-a="close" style="width:46px;height:46px;border-radius:50%;background:${d.wa ? '#25D366' : '#3366FF'};color:#fff;display:grid;place-items:center">${ic('send', 'sm')}</button></div></div>`;
    return '';
  }
  vStart() {
    const hi = this.S.lang === 'hi';
    return `<div class="view">
      <div style="padding:4px 10px"><button class="ibtn" data-a="home" aria-label="Back">${ic('back')}</button></div>
      <div style="padding:4px 20px 20px"><div class="h-xl">${this.t('whatMake')}</div><div class="t-2" style="margin-top:6px">${this.t('whatMakeSub')}</div></div>
      <div class="tgrid">
        <div class="tpl empty-tpl" data-a="create:empty"><div class="thumb"><span class="plus">${ic('plus')}</span></div><div class="nm">${this.t('empty')}</div><div class="ds">${hi ? 'शुरू से बनाओ' : 'Start from nothing'}</div></div>
        ${TPL_ORDER.map(k => { const a = TPLS[k](); return `<div class="tpl" data-a="create:${k}"><div class="thumb">${miniHTML(a, 158)}</div><div class="nm">${a.name}</div><div class="ds">${a.d[hi ? 1 : 0]}</div></div>`; }).join('')}
      </div><div style="height:24px"></div></div>`;
  }

  /* ---------- editor ---------- */
  vEditor() {
    const S = this.S, a = this.app;
    return `<div class="ed">
      <div class="ed-top" id="edTop">${this.vTop()}</div>
      <div class="cv-wrap ${S.sheet ? 'shrink' : ''}" id="cvWrap"><div class="cv" id="cv" style="${this.cvStyle()}">${this.vCanvasInner()}</div></div>
      ${a.pages.length > 1 ? `<div class="page-dots">${a.pages.map((_, i) => `<i class="${i === S.page ? 'on' : ''}"></i>`).join('')}</div>` : ''}
      ${S.coach && !S.sheet ? `<div class="coach" data-a="coachX">${ic('hand', 'sm')}<span>${this.t('coach')}</span><span class="x">${ic('close', 'xs')}</span></div>` : ''}
      <div class="tb" id="tb">${this.vTools()}</div><div class="tb-bottom-fill"></div>
      <div id="sheetHost">${this.vSheet()}</div></div>`;
  }
  vTop() {
    const a = this.app, S = this.S;
    return `<button class="ibtn" data-a="leave" aria-label="Back">${ic('back')}</button>
      <button class="ed-name" data-a="sheet:name"><span class="em" style="background:${a.iconBg}">${a.icon}</span><b>${esc(a.name)}</b>${ic('down', 'xs')}</button>
      <button class="ibtn" data-a="undo" ${S.undo.length ? '' : 'disabled'} aria-label="${this.t('undo')}">${ic('undo')}</button>
      <button class="ibtn" data-a="redo" ${S.redo.length ? '' : 'disabled'} aria-label="Redo">${ic('redo')}</button>
      <button class="play-btn" data-a="playCur">${ic('play')} ${this.t('play')}</button>`;
  }
  pgH(p = this.pg) { return p.h || (p.popup ? 320 : CH); }
  cvStyle() { return `${bgCSS(this.pg.bg)};height:${this.pgH()}px;--ph:${this.pgH()}px`; }
  vCanvasInner() {
    const S = this.S; if (this.editCtx) this.editCtx();
    const empty = !this.pg.els.length ? `<div class="empty-hint" style="color:${this.isDarkBg() ? 'rgba(255,255,255,.55)' : ''}"><span class="ring">${ic('plus')}</span><b style="${this.isDarkBg() ? 'color:#fff' : ''}">${this.t('emptyHint')}</b><span class="sm">${this.t('emptyHint2')}</span></div>` : '';
    return `${pageHTML(this.pg, 'edit', { sel: S.sel, replay: S.replay, lang: S.lang, data: DATA(this.app) })}${empty}<div class="guide v"></div><div class="guide h"></div>${this.cvChrome ? this.cvChrome() : ''}`;
  }
  isDarkBg() { return darkBg(this.pg.bg); }
  tool(act, icon, label, cls = '', inner = '') { return `<button class="tool ${cls}" data-a="${act}"><span class="tic">${inner || ic(icon)}</span>${label}</button>`; }
  vTools() {
    const el = this.el;
    if (!el) {
      return `<div class="tb-anim" style="display:flex;align-items:center">${this.tool('sheet:add', 'plus', this.t('add'), 'big')}<span class="tb-sep"></span>
        ${this.tool('sheet:bg', 'image', this.t('bg'))}${this.tool('sheet:data', 'box', this.t('remember'))}${this.tool('sheet:tricks', 'wand', this.t('auto'))}${this.tool('sheet:pages', 'pages', this.t('pages'))}${this.tool('sheet:appset', 'gear', this.S.lang === 'hi' ? 'ऐप' : 'App')}</div>`;
    }
    const dot = c => `<span class="dot" style="background:${c}"></span>`;
    const T = [], ty = el.type, isAsk = ASKS.includes(ty), has = (...l) => l.includes(ty);
    if (has('text', 'button')) T.push(this.tool('sheet:text', 'text', this.t('edit')));
    if (has('input', 'numIn', 'date', 'check', 'switch', 'slider', 'photoIn')) T.push(this.tool('sheet:text', 'text', this.t('label')));
    if (ty === 'choice') T.push(this.tool('sheet:options', 'choice', this.t('options')));
    if (isAsk) T.push(this.tool('sheet:savesIn', 'box', this.t('savesIn'), 'on'));
    if (has('progress', 'map')) T.push(this.tool('sheet:savesIn', 'box', this.t('shows'), 'on'));
    if (has('list', 'chart')) T.push(this.tool('sheet:shows', 'table', this.t('shows'), 'on'));
    if (has('slider', 'progress')) T.push(this.tool('sheet:range', 'slider', this.S.lang === 'hi' ? 'सीमा' : 'Range'));
    if (ty === 'image') T.push(this.tool('sheet:pics', 'swap', this.t('replace')));
    if (ty === 'sticker') T.push(this.tool('sheet:stickers', 'smile', this.t('change')));
    const main = has('button', 'shape', 'input', 'numIn', 'date', 'photoIn', 'list') ? 'bg' : has('check', 'switch', 'slider', 'choice') ? 'accent' : has('image', 'sticker', 'map') ? null : 'color';
    if (main) T.push(this.tool('sheet:color:' + main, '', this.t('colour'), '', dot(el[main])));
    if (has('button', 'input', 'numIn', 'date', 'check', 'switch', 'slider', 'choice', 'list', 'photoIn')) T.push(this.tool('sheet:color:color', '', this.t('textColour'), '', dot(el.color)));
    if (el.font) T.push(this.tool('sheet:font', 'font', this.t('font')));
    if (has('text', 'button', 'sticker', 'counter', 'timer', 'clock', 'input', 'numIn', 'date', 'check', 'switch', 'slider', 'choice', 'list')) T.push(this.tool('sheet:size', 'size', this.t('size')));
    if (ty === 'text') T.push(this.tool('sheet:style', 'bold', this.t('style')));
    if (el.radius != null) T.push(this.tool('sheet:corners', 'corners', this.t('corners')));
    if (ty === 'counter') T.push(this.tool('sheet:number', 'counter', this.t('startAt')));
    if (ty === 'timer') T.push(this.tool('sheet:number', 'timer', this.t('time')));
    T.push(this.tool('sheet:anim', 'sparkle', this.t('animate'), el.anim && el.anim !== 'none' ? 'on' : ''));
    if (isAsk && !has('stars', 'switch', 'slider')) T.push(this.tool('sheet:rules', 'shield', this.S.lang === 'hi' ? 'नियम' : 'Rules', el.rules && (el.rules.req || el.rules.kind || el.rules.min != null) ? 'on' : ''));
    if (!has('counter', 'timer', 'clock', 'compass')) T.push(this.tool('sheet:tap', 'zap', ty === 'list' ? (this.S.lang === 'hi' ? 'लाइन छूने पर' : 'Row tap') : isAsk ? this.t('onChange') : this.t('onTap'), el.acts.length ? 'on' : ''));
    if (!has('image', 'sticker', 'compass', 'map')) T.push(this.tool('sameLook', 'wand', this.S.lang === 'hi' ? 'सब ऐसे' : 'Same for all'));
    return `<div class="tb-anim" style="display:flex;align-items:center">${this.tool('deselect', 'check', this.t('done'))}<span class="tb-sep"></span>${T.join('')}<span class="tb-sep"></span>
      ${this.tool('dup', 'copy', this.t('copy'))}${this.tool('front', 'front', this.t('front'))}${this.tool('del', 'trash', this.t('del'), 'danger')}</div>`;
  }

  /* ---------- sheets ---------- */
  vSheet() {
    const sh = this.S.sheet; if (!sh || this.S.screen !== 'editor') return '';
    const el = this.el, hi = this.S.lang === 'hi', S = this.S;
    const head = (title, extra = '') => `<div class="grab"></div><div class="sh-h"><div class="h-m">${title}</div>${extra}<button class="sh-done" data-a="close">${this.t('done')}</button></div>`;
    const wrap = (inner, low = true) => `<div class="scrim clear" data-a="close"></div><div class="sheet ${low ? 'low' : ''} ${sh.still ? 'still' : ''}">${inner}</div>`;
    switch (sh.k) {
      case 'add': {
        if (sh.step === 'stickers') return wrap(head(this.t('sticker'), `<button class="ibtn" data-a="sheet:add">${ic('back', 'sm')}</button>`) + `<div class="emoji-grid">${EMOJIS.map(e => `<button data-a="addSticker:${e}">${e}</button>`).join('')}</div>`, false);
        if (sh.step === 'pics') return wrap(head(this.t('picture')) + this.picGrid('addPic'), false);
        const it = (k, icon, txt) => `<button class="add-it" data-a="add:${k}"><span class="aic ${txt ? 'txt' : ''}">${txt || ic(icon)}</span>${this.t(k === 'image' ? 'picture' : k)}</button>`;
        return wrap(`<div class="grab"></div><div class="sh-h"><div class="h-m">${this.t('add')}</div><button class="ibtn" data-a="close">${ic('close', 'sm')}</button></div>
          <div class="add-sect">${this.t('basics')}</div><div class="add-grid">${it('text', '', 'Aa')}${it('button', 'button')}${it('image', 'image')}${it('sticker', 'smile')}${it('shape', 'square')}</div>
          <div class="add-sect" style="margin-top:8px">${this.t('ask')} <span class="t-3">· ${hi ? 'जो लिखा या चुना, वो याद रहता है' : 'what people type or pick is remembered'}</span></div><div class="add-grid">${it('input', 'input')}${it('numIn', 'hash')}${it('check', 'checkbox')}${it('switch', 'toggle')}${it('slider', 'slider')}${it('choice', 'choice')}${it('date', 'calendar')}${it('stars', 'star')}${it('photoIn', 'camera')}</div>
          <div class="add-sect" style="margin-top:8px">${this.t('showData')}</div><div class="add-grid">${it('list', 'list')}${it('chart', 'chart')}${it('progress', 'progress')}</div>
          <div class="add-sect" style="margin-top:8px">${this.t('powers')}</div><div class="add-grid">${it('counter', 'counter')}${it('timer', 'timer')}${it('map', 'map')}${it('compass', 'compass')}${it('clock', 'clock')}</div>`, false);
      }
      case 'text': {
        const toks = tokensOf(DATA(this.app), S.lang), isAsk = ASKS.includes(el.type);
        return wrap(head(isAsk ? this.t('label') : this.t('edit')) + `<div class="pad">${isAsk ? `<p class="t-2 xs" style="margin:-4px 2px 10px">${hi ? 'खाली होने पर यही दिखेगा' : 'Shown before anyone fills it in'}</p>` : ''}<textarea class="inp" id="txt" rows="${isAsk ? 1 : 3}" data-in="text">${esc(el.text)}</textarea>
          ${!isAsk ? `<div class="chips" style="margin-top:12px">${['🎉', '❤️', '🙏', '😂', '🔥', '✨', '🪔'].map(e => `<button class="pill" data-a="emojiAdd:${e}">${e}</button>`).join('')}</div>` : ''}
          ${!isAsk && toks.length ? `<div class="lbl" style="margin-top:16px">${ic('box', 'xs')} ${this.t('insert')}</div><div class="chips">${toks.map(([k, n]) => `<button class="pill tokp" data-a="tokAdd:${esc(k)}">${esc(n)}</button>`).join('')}</div>` : ''}</div>`, !isAsk && toks.length ? false : true);
      }
      case 'color': {
        const prop = sh.prop, cur = el[prop];
        return wrap(head(prop === 'hl' ? this.t('highlight') : this.t(prop === 'color' && ['button', 'input', 'numIn', 'date', 'check', 'switch', 'slider', 'choice', 'list', 'photoIn'].includes(el.type) ? 'textColour' : 'colour')) + `<div class="sw-grid">
          ${prop === 'hl' ? `<span class="sw-c none ${!cur ? 'on' : ''}" data-a="set:${prop}:"></span>` : ''}
          ${COLORS.map(c => `<span class="sw-c ${c.toLowerCase() === String(cur).toLowerCase() ? 'on' : ''}" style="background:${c}" data-a="set:${prop}:${c}"></span>`).join('')}
          <label class="sw-c custom" title="Any colour"><input type="color" data-in="color:${prop}" value="${/^#[0-9a-f]{6}$/i.test(cur) ? cur : '#3366ff'}"></label></div>`);
      }
      case 'font': return wrap(head(this.t('font')) + `<div class="font-grid">${FONTS.map(f => `<button class="font-it ${el.font === f.id ? 'on' : ''}" data-a="set:font:${f.id}"><b style="font-family:${f.f};font-weight:${f.w[1]}">${f.id === 'desi' ? 'अ a' : 'Aa'}</b><span>${f.n}</span></button>`).join('')}</div>`);
      case 'size': {
        const isSt = el.type === 'sticker', v = isSt ? el.w : el.size, min = isSt ? 30 : 10, max = isSt ? 300 : 160;
        return wrap(head(this.t('size'), `<span class="t-2 sm" id="sizeV" style="margin-right:6px">${Math.round(v)}</span>`) + `<div class="pad" style="padding-top:20px"><input class="range" type="range" min="${min}" max="${max}" value="${v}" data-in="size" style="--p:${(v - min) / (max - min) * 100}%">
          <div style="display:flex;justify-content:space-between" class="t-3 xs"><span>A</span><span style="font-size:18px">A</span></div></div>`);
      }
      case 'style': return wrap(head(this.t('style')) + `<div class="pad" style="display:flex;flex-direction:column;gap:14px">
          <div class="seg">${[['left', 'alignL'], ['center', 'alignC'], ['right', 'alignR']].map(([v, i]) => `<button class="${el.align === v ? 'on' : ''}" data-a="set:align:${v}">${ic(i, 'sm')}</button>`).join('')}</div>
          <div class="group" style="margin:0"><div class="gi" data-a="set:bold:${!el.bold}"><span class="gic" style="background:var(--fill)">${ic('bold', 'sm')}</span><span class="gt"><b>${this.t('bold')}</b></span><span class="toggle ${el.bold ? 'on' : ''}"></span></div>
          <div class="gi" data-a="sheet:color:hl"><span class="gic" style="background:${el.hl || 'var(--fill)'}">${ic('highlight', 'sm')}</span><span class="gt"><b>${this.t('highlight')}</b><span>${el.hl ? '' : this.t('none')}</span></span>${ic('chev', 'sm')}</div></div></div>`);
      case 'corners': {
        const max = Math.min(el.w, el.h) / 2;
        return wrap(head(this.t('corners')) + `<div class="pad"><div class="seg" style="margin-bottom:18px">${[['0', 'Square'], [String(Math.round(max * .25)), 'Soft'], [String(Math.round(max)), 'Round']].map(([v, n]) => `<button data-a="set:radius:${v}">${n}</button>`).join('')}</div>
          <input class="range" type="range" min="0" max="${Math.round(max)}" value="${Math.min(el.radius, max)}" data-in="radius" style="--p:${Math.min(el.radius, max) / max * 100}%"></div>`);
      }
      case 'anim': return wrap(head(this.t('animate')) + `<div class="anim-grid">${ANIMS.map(([k, n, h]) => `<button class="anim-it ${(el.anim || 'none') === k ? 'on' : ''}" data-a="set:anim:${k}"><span class="demo ${k !== 'none' ? 'an-' + k : ''}" style="${k === 'none' ? 'opacity:.25' : ''};animation-iteration-count:infinite"></span>${hi ? h : n}</button>`).join('')}</div>`, false);
      case 'number': {
        const isT = el.type === 'timer';
        const opts = isT ? [[30, '30 sec'], [60, '1 min'], [180, '3 min'], [300, '5 min'], [600, '10 min']] : [[0, '0'], [1, '1'], [10, '10'], [100, '100']];
        return wrap(head(isT ? this.t('time') : this.t('startAt')) + `<div class="pad chips">${opts.map(([v, n]) => `<button class="pill ${(isT ? el.secs : el.start) === v ? 'on' : ''}" data-a="set:${isT ? 'secs' : 'start'}:${v}">${n}</button>`).join('')}</div>`);
      }
      case 'stickers': return wrap(head(this.t('sticker')) + `<div class="emoji-grid">${EMOJIS.map(e => `<button class="${el.emoji === e ? 'on' : ''}" data-a="set:emoji:${e}">${e}</button>`).join('')}</div>`, false);
      case 'pics': return wrap(head(this.t('picture')) + this.picGrid('setPic'), false);
      case 'bg': {
        const tab = sh.tab || 'c';
        const body = tab === 'c' ? `<div class="sw-grid">${COLORS.map(c => `<span class="sw-c ${this.pg.bg === c ? 'on' : ''}" style="background:${c}" data-a="bg:${c}"></span>`).join('')}<label class="sw-c custom"><input type="color" data-in="bg"></label></div>`
          : tab === 'g' ? `<div class="grad-row">${GRADS.map(g => `<span class="sw-c ${this.pg.bg === g ? 'on' : ''}" style="background:${g}" data-a="bg:${g}"></span>`).join('')}</div>`
          : this.picGrid('bgPic');
        return wrap(head(this.t('bg')) + `<div class="pad" style="margin-bottom:16px"><div class="seg">${[['c', 'colours'], ['g', 'gradients'], ['p', 'photo']].map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-a="bgTab:${k}">${this.t(n)}</button>`).join('')}</div></div>${body}`, false);
      }
      case 'name': {
        const a = this.app;
        return wrap(head(this.t('nameIcon')) + `<div class="pad"><label class="lbl">${this.t('appName')}</label><input class="inp" data-in="name" value="${esc(a.name)}" maxlength="24"></div>
          <div class="add-sect" style="margin-top:18px">${this.t('icon')}</div><div class="emoji-grid">${EMOJIS.slice(0, 21).map(e => `<button class="${a.icon === e ? 'on' : ''}" data-a="appIcon:${e}">${e}</button>`).join('')}</div>
          <div class="add-sect" style="margin-top:14px">${this.t('iconColour')}</div><div class="sw-grid" style="grid-template-columns:repeat(9,1fr)">${ICON_BGS.map(c => `<span class="sw-c ${a.iconBg === c ? 'on' : ''}" style="background:${c}" data-a="appBg:${c}"></span>`).join('')}</div>`, false);
      }
      case 'pages': {
        const a = this.app;
        return wrap(head(this.t('pages')) + `<div class="page-list">${a.pages.map((p, i) => `<div class="page-th ${i === S.page ? 'on' : ''}" data-a="page:${i}"><div class="th" style="${bgCSS(p.bg)}"><div class="mini" style="transform:scale(${84 / CW});${bgCSS(p.bg)}">${pageHTML(p, 'mini', { data: a.data })}</div></div>${hi ? 'पेज' : 'Page'} ${i + 1}</div>`).join('')}
          <div class="page-th" data-a="pageAdd"><div class="th add">${ic('plus')}</div>${hi ? 'नया पेज' : 'New page'}</div></div>
          ${this.pageSettings ? this.pageSettings() : ''}
          ${a.pages.length > 1 ? `<div class="pad" style="margin-top:14px"><button class="btn sec full" style="color:var(--danger)" data-a="pageDel">${ic('trash', 'sm')} ${hi ? 'यह पेज हटाओ' : 'Delete this page'}</button></div>` : ''}`, false);
      }
      case 'tricks': {
        const tr = this.app.tricks || {};
        const sub = k => k === 'every' ? ` · ${everyName(tr.everySecs || 3600, hi)}` : k === 'daily' ? ` · ${tr.dailyAt || '08:00'}` : '';
        const row = (k, icon) => `<div class="gi" data-a="sheet:tap:trick:${k}"><span class="gic" style="background:var(--accent-soft);color:var(--accent)">${ic(icon, 'sm')}</span><span class="gt"><b>${this.t(k)}${(tr[k] || []).length ? sub(k) : ''}</b><span>${(tr[k] || []).length ? tr[k].map(a => actLabel(a, S.lang)).join(' → ') : this.t('nothingYet')}</span></span>${ic('chev', 'sm')}</div>`;
        return wrap(head(this.t('auto')) + `<p class="t-2 sm pad" style="margin:-6px 4px 14px">${hi ? 'ये बिना छुए, अपने-आप होते हैं।' : 'These happen by themselves, without tapping anything.'}</p><div class="group">${row('open', 'play')}${row('shake', 'shake')}${row('every', 'repeat')}${row('daily', 'bell')}</div>`, false);
      }
      case 'data': return wrap(this.vDataSheet(), false);
      case 'savesIn': {
        const d = DATA(this.app), want = BOX_KIND[el.type], isAsk = ASKS.includes(el.type);
        const kn = k => this.t(k === 'num' ? 'number' : k === 'yes' ? 'yesno' : 'words');
        return wrap(head(isAsk ? this.t('savesIn') : this.t('shows')) + `<p class="t-2 sm pad" style="margin:-6px 4px 14px">${isAsk ? (hi ? 'जो लिखा या चुना जाएगा, वो इस डिब्बे में याद रहेगा।' : 'What someone puts here is remembered in this box.') : (hi ? 'किस डिब्बे की चीज़ दिखानी है?' : 'Which box should this show?')}</p>
          <div class="group">${d.boxes.map(b => `<div class="gi" data-a="set:box:${esc(b.name)}"><span class="gic" style="background:var(--fill)">${ic(b.kind === 'num' ? 'hash' : b.kind === 'yes' ? 'toggle' : 'text', 'sm')}</span><span class="gt"><b>${esc(b.name)}</b><span>${kn(b.kind)} · ${esc(String(boxVal(b, S.lang)) || '—')}</span></span>${el.box === b.name ? `<span style="color:var(--accent)">${ic('check', 'sm')}</span>` : ''}</div>`).join('')}
          <div class="gi" data-a="boxNewFor"><span class="gic" style="background:var(--accent-soft);color:var(--accent)">${ic('plus', 'sm')}</span><span class="gt"><b style="color:var(--accent)">${this.t('newBox')}</b><span>${kn(want)}</span></span></div></div>`, false);
      }
      case 'shows': {
        const d = DATA(this.app), l = listOf(d, el.list);
        const chips = (prop, cols, none) => `<div class="chips">${none ? `<button class="pill ${!el[prop] ? 'on' : ''}" data-a="set:${prop}:">${this.t('none')}</button>` : ''}${cols.map(c => `<button class="pill ${(el[prop] || (!none && cols[0] && cols[0].n)) === c.n ? 'on' : ''}" data-a="set:${prop}:${esc(c.n)}">${esc(c.n)}</button>`).join('')}</div>`;
        let more = '';
        if (l && el.type === 'list') more = `<div class="lbl" style="margin-top:18px">${hi ? 'बड़े अक्षर' : 'Big words'}</div>${chips('title', l.cols)}<div class="lbl" style="margin-top:14px">${hi ? 'दाईं ओर' : 'On the right'}</div>${chips('sub', l.cols, true)}
          <div class="group" style="margin:18px 0 0"><div class="gi" data-a="set:tick:${!el.tick}"><span class="gt"><b>${hi ? 'टिक करने का डिब्बा' : 'Tick boxes'}</b><span>${hi ? 'हो गया तो टिक' : 'Tick off what’s done'}</span></span><span class="toggle ${el.tick ? 'on' : ''}"></span></div>
          <div class="gi" data-a="set:del:${!el.del}"><span class="gt"><b>${hi ? 'हटाने का बटन' : 'Remove button'}</b><span>${hi ? 'लाइन हटा सकें' : 'People can remove a row'}</span></span><span class="toggle ${el.del ? 'on' : ''}"></span></div></div>`;
        if (l && el.type === 'chart') more = `<div class="lbl" style="margin-top:18px">${hi ? 'लंबाई किससे' : 'Bar length from'}</div>${chips('col', l.cols.filter(c => c.kind === 'num'))}<div class="lbl" style="margin-top:14px">${hi ? 'नाम किससे' : 'Names from'}</div>${chips('by', l.cols.filter(c => c.kind !== 'num'))}`;
        return wrap(head(this.t('shows')) + `<div class="pad"><div class="lbl">${hi ? 'कौन सी सूची?' : 'Which list?'}</div><div class="chips">${d.lists.map(x => `<button class="pill ${el.list === x.name ? 'on' : ''}" data-a="set:list:${esc(x.name)}">${ic('table', 'xs')} ${esc(x.name)}</button>`).join('')}<button class="pill" data-a="listNewFor">+ ${this.t('newList')}</button></div>${more}
          ${l && this.showsMore ? this.showsMore(el, l) : ''}
          ${l ? `<button class="btn sec full" style="margin-top:18px" data-a="dataList:${esc(l.name)}">${ic('table', 'sm')} ${hi ? 'सूची खोलो' : 'Open the list'}</button>` : ''}</div>`, false);
      }
      case 'options': return wrap(head(this.t('options')) + `<div class="pad"><p class="t-2 xs" style="margin:-4px 2px 10px">${hi ? 'हर लाइन पर एक विकल्प' : 'One option on each line'}</p><textarea class="inp" rows="4" data-in="options">${esc(el.options.join('\n'))}</textarea></div>`);
      case 'range': {
        const isP = el.type === 'progress';
        const pills = (prop, vals) => `<div class="chips">${vals.map(v => `<button class="pill ${+el[prop] === v ? 'on' : ''}" data-a="set:${prop}:${v}">${v}</button>`).join('')}</div>`;
        return wrap(head(hi ? 'सीमा' : 'Range') + `<div class="pad">${isP ? `<div class="lbl">${hi ? 'कितने पर पूरा भरे?' : 'Full when it reaches'}</div>${pills('max', [5, 8, 10, 20, 50, 100])}` : `<div class="lbl">${hi ? 'से' : 'From'}</div>${pills('min', [0, 1])}<div class="lbl" style="margin-top:14px">${hi ? 'तक' : 'To'}</div>${pills('max', [5, 10, 20, 100])}`}</div>`);
      }
      case 'tap': return wrap(this.vTapSheet(), false);
    }
    return this.vSheetMore ? this.vSheetMore(sh, wrap, head) : '';
  }
  picGrid(act) {
    return `<div class="pic-grid"><label class="pic-up">${ic('upload')}${this.t('fromPhone')}<input type="file" accept="image/*" data-in="file:${act}"></label>
      ${PICS.map(p => `<div style="background-image:url('${p}')" data-a="${act}:${p}"></div>`).join('')}</div>`;
  }
  /* ---------- remember: boxes + lists ---------- */
  vDataSheet() {
    const sh = this.S.sheet, d = DATA(this.app), S = this.S, hi = S.lang === 'hi';
    const kn = k => this.t(k === 'num' ? 'number' : k === 'yes' ? 'yesno' : 'words');
    const kic = k => ic(k === 'num' ? 'hash' : k === 'yes' ? 'toggle' : 'text', 'sm');
    const head = (title, back) => `<div class="grab"></div><div class="sh-h">${back ? `<button class="ibtn" data-a="${back}">${ic('back', 'sm')}</button>` : ''}<div class="h-m">${title}</div><button class="sh-done" data-a="close">${this.t('done')}</button></div>`;
    if (sh.box != null) {
      const b = boxOf(d, sh.box); if (!b) { sh.box = null; return this.vDataSheet(); }
      const users = []; this.walkEls(e => { if (e.box === b.name) users.push(this.t(e.type)); });
      return head(hi ? 'डिब्बा' : 'Box', 'dataHome') + `<div class="pad">
        <label class="lbl">${hi ? 'नाम' : 'Name'}</label><input class="inp" data-in="boxName" value="${esc(b.name)}" maxlength="20">
        <label class="lbl" style="margin-top:16px">${hi ? 'क्या याद रखेगा?' : 'What does it hold?'}</label>
        <div class="seg">${['num', 'text', 'yes'].map(k => `<button class="${b.kind === k ? 'on' : ''}" data-a="boxKind:${k}">${kn(k)}</button>`).join('')}</div>
        <label class="lbl" style="margin-top:16px">${this.t('startsAs')}</label>
        ${b.kind === 'yes' ? `<div class="group" style="margin:0"><div class="gi" data-a="boxYes"><span class="gt"><b>${boxVal(b, S.lang)}</b></span><span class="toggle ${b.v ? 'on' : ''}"></span></div></div>` : `<input class="inp" data-in="boxV" value="${esc(b.v ?? '')}" ${b.kind === 'num' ? 'inputmode="decimal"' : ''} placeholder="${hi ? 'खाली' : 'Empty'}">`}
        ${users.length ? `<p class="t-2 xs" style="margin:14px 2px 0;display:flex;gap:6px;align-items:center">${ic('check', 'xs')} ${hi ? 'इस्तेमाल' : 'Used by'}: ${[...new Set(users)].join(', ')}</p>` : ''}
        <button class="btn sec full" style="margin-top:20px;color:var(--danger)" data-a="boxDel">${ic('trash', 'sm')} ${hi ? 'डिब्बा हटाओ' : 'Delete box'}</button></div>`;
    }
    if (sh.list != null) {
      const l = listOf(d, sh.list); if (!l) { sh.list = null; return this.vDataSheet(); }
      const n = l.cols.length;
      return head(hi ? 'सूची' : 'List', 'dataHome') + `<div class="pad"><input class="inp" data-in="listName" value="${esc(l.name)}" maxlength="20" style="font-weight:700"></div>
        <div class="tbl-wrap"><div class="tbl" style="grid-template-columns:${l.tick ? '34px ' : ''}repeat(${n},minmax(96px,1fr)) 30px">
          ${l.tick ? '<span class="th"></span>' : ''}${l.cols.map((c, i) => `<span class="th"><input data-in="colName:${i}" value="${esc(c.n)}"><button class="kind" data-a="colKind:${i}" title="${kn(c.kind)}">${{ num: '#', date: '📅', photo: '🖼', link: '🔗 ' + esc(c.to || '') }[c.kind] || 'Aa'}</button></span>`).join('')}<span class="th"></span>
          ${l.rows.map(r => `${l.tick ? `<span class="td c"><span class="cb ${r.done ? 'on' : ''}" data-a="rowDone:${r.id}">${ic('check')}</span></span>` : ''}${l.cols.map(c => `<span class="td">${this.cellEdit ? this.cellEdit(l, r, c) : `<input data-in="cell:${r.id}:${esc(c.n)}" value="${esc(r[c.n] ?? '')}">`}</span>`).join('')}<span class="td c"><button data-a="rowDel:${r.id}">${ic('close', 'xs')}</button></span>`).join('')}
        </div></div>
        <div class="pad" style="display:flex;gap:8px;margin-top:12px"><button class="btn sec" style="flex:1" data-a="rowAdd">${ic('plus', 'sm')} ${hi ? 'लाइन' : 'Row'}</button><button class="btn sec" style="flex:1" data-a="colAdd">${ic('plus', 'sm')} ${hi ? 'खाना' : 'Column'}</button></div>
        ${this.listSheetMore ? this.listSheetMore(l) : ''}
        <div class="group" style="margin-top:14px"><div class="gi" data-a="listTick"><span class="gt"><b>${hi ? 'टिक वाली सूची' : 'Rows can be ticked'}</b><span>${hi ? 'जैसे काम की सूची' : 'Like a to-do list'}</span></span><span class="toggle ${l.tick ? 'on' : ''}"></span></div></div>
        <p class="t-2 xs pad" style="margin:12px 4px 0">${hi ? 'खाने के ऊपर वाला बटन दबाकर बदलो' : 'Tap the little button on a column to change it'}: Aa ${hi ? 'शब्द' : 'words'} · # ${hi ? 'नंबर (जोड़ बनता है)' : 'numbers (they add up)'} · 📅 ${hi ? 'तारीख' : 'date'} · 🖼 ${hi ? 'फ़ोटो' : 'photo'} · 🔗 ${hi ? 'दूसरी सूची से जुड़ा' : 'linked to another list'}.</p>
        <div class="pad"><button class="btn plain full" style="color:var(--danger);margin-top:6px" data-a="listDel">${ic('trash', 'sm')} ${hi ? 'सूची हटाओ' : 'Delete list'}</button></div>`;
    }
    return head(this.t('remember')) + `<p class="t-2 sm pad" style="margin:-6px 4px 16px">${this.t('staysNote')}</p>
      <div class="add-sect" style="display:flex;justify-content:space-between"><span>${this.t('boxes')}</span><a class="link" data-a="boxNew">+ ${this.t('newBox')}</a></div>
      ${d.boxes.length ? `<div class="group">${d.boxes.map(b => `<div class="gi" data-a="dataBox:${esc(b.name)}"><span class="gic" style="background:var(--fill)">${kic(b.kind)}</span><span class="gt"><b>${esc(b.name)}</b><span>${kn(b.kind)}</span></span><span class="val">${esc(String(boxVal(b, S.lang)) || '—')}</span>${ic('chev', 'sm')}</div>`).join('')}</div>` : ''}
      <p class="t-3 xs pad" style="margin:8px 4px 18px">${this.t('boxesSub')}</p>
      <div class="add-sect" style="display:flex;justify-content:space-between"><span>${this.t('lists')}</span><a class="link" data-a="listNew">+ ${this.t('newList')}</a></div>
      ${d.lists.length ? `<div class="group">${d.lists.map(l => `<div class="gi" data-a="dataList:${esc(l.name)}"><span class="gic" style="background:var(--fill)">${ic('table', 'sm')}</span><span class="gt"><b>${esc(l.name)}</b><span>${l.cols.map(c => c.n).join(' · ')}</span></span><span class="val">${l.rows.length} ${hi ? 'लाइन' : l.rows.length === 1 ? 'row' : 'rows'}</span>${ic('chev', 'sm')}</div>`).join('')}</div>` : ''}
      <p class="t-3 xs pad" style="margin:8px 4px 0">${this.t('listsSub')}</p>`;
  }
  walkEls(fn) { this.app.pages.forEach(p => p.els.forEach(fn)); }
  walkActs(fn) { const go = l => (l || []).forEach(a => { fn(a); Object.values(NEST).flat().forEach(k => a[k] && go(a[k])); }); this.walkEls(e => go(e.acts)); Object.values(this.app.tricks || {}).forEach(l => Array.isArray(l) && go(l)); }
  uniqueName(base, taken) { let n = base, i = 2; while (taken.includes(n)) n = `${base} ${i++}`; return n; }
  ensureBox(name, kind = 'text', v = kind === 'num' ? 0 : kind === 'yes' ? false : '') { const d = DATA(this.app); let b = boxOf(d, name); if (!b) { b = { name, kind, v }; d.boxes.push(b); } return b; }
  newBox(base, kind) { const d = DATA(this.app); return this.ensureBox(this.uniqueName(base, d.boxes.map(b => b.name)), kind); }
  newList(base = 'Notes', cols = [{ n: 'Note', kind: 'text' }], rows = []) { const d = DATA(this.app), name = this.uniqueName(base, d.lists.map(l => l.name)); const l = { name, cols, rows }; d.lists.push(l); return l; }
  renameBox(o, n) { if (!n || o === n) return; this.walkEls(e => { if (e.box === o) e.box = n; if (e.text) e.text = e.text.split(`{${o}}`).join(`{${n}}`); }); this.walkActs(a => { if (a.box === o) a.box = n; if (a.map) Object.keys(a.map).forEach(k => { if (a.map[k] === o) a.map[k] = n; }); ['v', 'msg'].forEach(k => { if (typeof a[k] === 'string') a[k] = a[k].split(`{${o}}`).join(`{${n}}`); }); }); }
  renameList(o, n) { if (!n || o === n) return; this.walkEls(e => { if (e.list === o) e.list = n; if (e.text) e.text = e.text.split(`{${o} · `).join(`{${n} · `); }); this.walkActs(a => { if (a.list === o) a.list = n; if (typeof a.box === 'string' && a.box.startsWith(o + ' · ')) a.box = n + a.box.slice(o.length); if (typeof a.v === 'string') a.v = a.v.split(`{${o} · `).join(`{${n} · `); }); }

  /* ---------- what happens: chains of steps, with Check / Repeat holding their own steps ---------- */
  tapBase() { const sh = this.S.sheet; if (sh.target === 'trick') { const tr = this.app.tricks || (this.app.tricks = {}); return tr[sh.trick] || (tr[sh.trick] = []); } return this.el.acts; }
  listAt(path) { let l = this.tapBase(); (path || '').split('/').filter(Boolean).forEach(seg => { const [i, br] = seg.split('.'); const a = l[+i]; l = a[br] || (a[br] = []); }); return l; }
  tapTarget() { return this.listAt(this.S.sheet.path); }
  chainHTML(list, path, depth = 0) {
    const lang = this.S.lang, hi = lang === 'hi';
    return list.map((a, i) => {
      const me = `${path}|${i}`, sub = br => (path ? path + '/' : '') + `${i}.${br}`;
      const branch = (br, cls, icon, title) => `<div class="branch ${cls}"><div class="bh">${ic(icon, 'xs')} ${title}</div>${(a[br] || []).length ? `<div class="chain">${this.chainHTML(a[br], sub(br), depth + 1)}</div>` : ''}<button class="add-step" data-a="tapAdd:${sub(br)}">${ic('plus', 'xs')} ${this.t('addStep')}</button></div>`;
      return `${i ? `<div class="then">${this.t('then')}</div>` : ''}<div class="step ${NEST[a.k] ? 'has-nest' : ''}">${aIcon(a.k, depth ? 30 : 36)}<b data-a="aEdit:${me}" style="cursor:pointer">${esc(actLabel(a, lang))}<span class="v">${esc(actDetail(a))}</span></b>${ACTS[a.k].p ? `<button class="ibtn" data-a="aEdit:${me}">${ic('edit', 'sm')}</button>` : ''}<button class="ibtn" data-a="aDel:${me}">${ic('close', 'sm')}</button></div>
        ${a.k === 'check' ? `<div class="nest">${branch('yes', 'yes', 'check', `${this.t('yes')}, ${this.t('doThese')}`)}${branch('no', 'no', 'close', this.t('otherwise'))}</div>` : ''}
        ${a.k === 'repeat' ? `<div class="nest">${branch('do', 'rep', 'repeat', hi ? 'हर बार' : 'Each time')}</div>` : ''}
        ${a.k === 'each' ? `<div class="nest">${branch('do', 'rep', 'list', hi ? 'हर लाइन के लिए (यह = वो लाइन)' : 'For each row (“this” = that row)')}</div>` : ''}
        ${a.k === 'confirm' ? `<div class="nest">${branch('yes', 'yes', 'check', hi ? 'अगर “हाँ” दबाएँ' : 'If they tap Yes')}${branch('no', 'no', 'close', hi ? 'अगर “नहीं”' : 'If they tap No')}</div>` : ''}`;
    }).join('');
  }
  vTapSheet() {
    const sh = this.S.sheet, list = this.tapTarget(), lang = this.S.lang, hi = lang === 'hi', d = DATA(this.app), tr = this.app.tricks || {};
    const el = this.el, isAsk = el && ASKS.includes(el.type);
    const title = sh.target === 'trick' ? this.t(sh.trick) : el && el.type === 'list' ? this.t('whenRow') : isAsk ? this.t('whenChanged') : this.t('whenTap');
    const head = (back) => `<div class="grab"></div><div class="sh-h">${back ? `<button class="ibtn" data-a="${back}">${ic('back', 'sm')}</button>` : ''}<div class="h-m" style="font-size:16px">${title}</div><button class="sh-done" data-a="${sh.target === 'trick' ? 'sheet:tricks' : 'close'}">${this.t('done')}</button></div>`;
    const base = this.tapBase();
    if (sh.step === 'pick' || (!base.length && sh.step !== 'param')) {
      return head(base.length ? 'tapList' : '') + `${sh.path ? `<p class="t-2 xs pad" style="margin:-6px 4px 10px">${hi ? 'अंदर वाला कदम जोड़ रहे हो' : 'Adding a step inside'} “${esc(actLabel(this.listAt(sh.path.split('/').slice(0, -1).join('/'))[+sh.path.split('/').pop().split('.')[0]], lang))}”</p>` : ''}`
        + ACT_GROUPS.map(([g, ks]) => `<div class="add-sect" style="margin-top:6px">${g[hi ? 1 : 0]}</div><div class="act-grid">${ks.map(k => `<button class="act-it" data-a="actPick:${k}">${aIcon(k)}${ACTS[k].n[hi ? 1 : 0]}<small>${ACTS[k].d[hi ? 1 : 0]}</small></button>`).join('')}</div>`).join('<div style="height:12px"></div>');
    }
    if (sh.step === 'param') {
      const a = list[sh.idx], A = ACTS[a.k];
      const boxChips = (prop, filt = () => true, extra = []) => `<div class="chips">${d.boxes.filter(filt).map(b => `<button class="pill ${a[prop] === b.name ? 'on' : ''}" data-a="aset:${prop}:${esc(b.name)}">${ic('box', 'xs')} ${esc(b.name)}</button>`).join('')}${extra.map(([k, n]) => `<button class="pill ${a[prop] === k ? 'on' : ''}" data-a="aset:${prop}:${esc(k)}">${ic('table', 'xs')} ${esc(n)}</button>`).join('')}<button class="pill" data-a="aBoxNew:${prop}">+ ${this.t('newBox')}</button></div>`;
      const listChips = () => `<div class="chips">${d.lists.map(l => `<button class="pill ${a.list === l.name ? 'on' : ''}" data-a="aset:list:${esc(l.name)}">${ic('table', 'xs')} ${esc(l.name)}</button>`).join('')}<button class="pill" data-a="aListNew">+ ${this.t('newList')}</button></div>`;
      const toks = () => { const t = tokensOf(d, lang); return t.length ? `<div class="chips" style="margin-top:8px">${t.map(([k, n]) => `<button class="pill tokp sm" data-a="aTok:${esc(k)}">${esc(n)}</button>`).join('')}</div>` : ''; };
      const lbl = (t, mt = 14) => `<label class="lbl" style="margin-top:${mt}px">${t}</label>`;
      let body = '';
      if (A.p === 'len') body = `<div class="seg">${[['short', hi ? 'छोटा' : 'Short'], ['long', hi ? 'लंबा' : 'Long']].map(([v, n]) => `<button class="${(a.v || 'short') === v ? 'on' : ''}" data-a="aset:v:${v}">${n}</button>`).join('')}</div>`;
      if (A.p === 'sound') body = `<div class="chips">${SOUNDS.map(([v, n, e]) => `<button class="pill ${(a.v || 'ding') === v ? 'on' : ''}" data-a="aset:v:${v}">${e} ${n}</button>`).join('')}</div>`;
      if (A.p === 'text') body = `<label class="lbl">${a.k === 'speak' ? (hi ? 'क्या बोले?' : 'What should it say?') : (hi ? 'मैसेज' : 'Message')}</label><textarea class="inp" rows="2" data-in="act:v">${esc(a.v || '')}</textarea>${toks()}`;
      if (A.p === 'contact' || A.p === 'contactMsg') body = `<label class="lbl">${hi ? 'किसे?' : 'Who?'}</label><div class="chips" style="margin-bottom:12px">${CONTACTS.map(([n, e]) => `<button class="pill ${a.to === n ? 'on' : ''}" data-a="aset:to:${n}">${e} ${n}</button>`).join('')}</div>
          <input class="inp" placeholder="${hi ? 'या नंबर लिखो' : 'Or type a number'}" data-in="act:to" value="${CONTACTS.some(c => c[0] === a.to) ? '' : esc(a.to || '')}" inputmode="tel">
          ${A.p === 'contactMsg' ? `<label class="lbl" style="margin-top:14px">${hi ? 'मैसेज' : 'Message'}</label><textarea class="inp" rows="2" data-in="act:msg">${esc(a.msg || '')}</textarea>` : ''}`;
      if (A.p === 'page') body = `<div class="chips">${this.app.pages.map((_, i) => `<button class="pill ${(a.v || 0) === i ? 'on' : ''}" data-a="aset:v:${i}">${hi ? 'पेज' : 'Page'} ${i + 1}</button>`).join('')}<button class="pill" data-a="pageAddFromAct">+ ${hi ? 'नया पेज' : 'New page'}</button></div>`;
      if (A.p === 'url') body = `<input class="inp" data-in="act:v" value="${esc(a.v || '')}" placeholder="example.com">`;
      if (A.p === 'boxOnly') body = lbl(hi ? 'किस डिब्बे में याद रखें?' : 'Remember it in', 0) + boxChips('box');
      if (A.p === 'setBox') {
        const b = boxOf(d, a.box), ops = b && b.kind === 'yes' ? [['set', '=', hi ? 'रखो' : 'Set to'], ['flip', '⇄', hi ? 'उलटो' : 'Flip']] : b && b.kind === 'num' ? [['set', '=', hi ? 'रखो' : 'Set to'], ['add', '+', hi ? 'जोड़ो' : 'Add'], ['sub', '−', hi ? 'घटाओ' : 'Take away']] : [['set', '=', hi ? 'रखो' : 'Set to']];
        body = lbl(hi ? 'कौन सा डिब्बा?' : 'Which box?', 0) + boxChips('box') + lbl(hi ? 'क्या करें?' : 'Do what?') + `<div class="seg">${ops.map(([k, s, n]) => `<button class="${(a.op || 'set') === k ? 'on' : ''}" data-a="aset:op:${k}"><b style="margin-right:4px">${s}</b>${n}</button>`).join('')}</div>`
          + (a.op === 'flip' ? '' : lbl(hi ? 'कितना / क्या?' : 'How much / what?') + `<input class="inp" data-in="act:v" value="${esc(a.v ?? '')}" ${b && b.kind === 'num' ? 'inputmode="decimal"' : ''}>${toks()}`);
      }
      if (A.p === 'addRow') {
        const l = listOf(d, a.list);
        body = lbl(hi ? 'किस सूची में?' : 'Which list?', 0) + listChips() + (l ? lbl(hi ? 'हर खाने में क्या जाए' : 'What goes in each column') + `<div class="map">${l.cols.map(c => `<div class="map-row"><b>${esc(c.n)}</b><span class="t-3">←</span><select class="inp sm" data-in="actmap:${esc(c.n)}"><option value="">${hi ? 'खाली' : 'Empty'}</option>${c.kind === 'link' ? `<option value="@this" ${(a.map || {})[c.n] === '@this' ? 'selected' : ''}>🔗 ${hi ? 'यह आइटम' : 'This item'}</option>` : ''}${c.kind === 'date' ? `<option value="@today" ${(a.map || {})[c.n] === '@today' ? 'selected' : ''}>📅 ${hi ? 'आज' : 'Today'}</option>` : ''}${c.kind === 'text' ? `<option value="@me" ${(a.map || {})[c.n] === '@me' ? 'selected' : ''}>👤 ${hi ? 'मैं (साइन-इन वाला)' : 'Me (who’s signed in)'}</option>` : ''}${d.boxes.map(b => `<option ${(a.map || {})[c.n] === b.name ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select></div>`).join('')}</div>
          <div class="group" style="margin:14px 0 0"><div class="gi" data-a="aset:clear:${!a.clear}"><span class="gt"><b>${hi ? 'फिर डिब्बे खाली करो' : 'Then empty those boxes'}</b><span>${hi ? 'ताकि अगली बार नया लिख सकें' : 'Ready for the next one'}</span></span><span class="toggle ${a.clear ? 'on' : ''}"></span></div></div>` : '');
      }
      if (A.p === 'listOnly') body = lbl(hi ? 'कौन सी सूची?' : 'Which list?', 0) + listChips();
      if (A.p === 'random') body = lbl(hi ? 'किस डिब्बे में?' : 'Into which box?', 0) + boxChips('box', b => b.kind === 'num') + lbl(hi ? 'कहाँ से कहाँ तक' : 'From – to') + `<div style="display:flex;gap:10px;align-items:center"><input class="inp" data-in="act:from" value="${esc(a.from)}" inputmode="numeric"><span class="t-3">–</span><input class="inp" data-in="act:to" value="${esc(a.to)}" inputmode="numeric"></div>`;
      if (A.p === 'check') {
        const b = boxOf(d, a.box), isYes = b && b.kind === 'yes';
        const ops = isYes ? ['is'] : b && b.kind === 'num' ? ['is', 'not', 'more', 'less'] : b ? ['is', 'not', 'empty', 'has'] : ['is', 'more', 'less'];
        const extra = d.lists.flatMap(l => [[tkey(l.name, 'count', lang).slice(1, -1), `${l.name} · ${TK.count[hi ? 1 : 0]}`], ...(l.tick ? [[tkey(l.name, 'left', lang).slice(1, -1), `${l.name} · ${TK.left[hi ? 1 : 0]}`]] : [])]);
        body = lbl(hi ? 'अगर…' : 'If…', 0) + boxChips('box', () => true, extra) + lbl('') + `<div class="chips">${ops.map(o => `<button class="pill ${a.op === o ? 'on' : ''}" data-a="aset:op:${o}">${OPS[o][hi ? 1 : 0]}</button>`).join('')}</div>`
          + (a.op === 'empty' ? '' : isYes ? `<div class="seg" style="margin-top:12px">${[['Yes', this.t('yes')], ['No', hi ? 'ना' : 'No']].map(([v, n]) => `<button class="${(a.v || 'Yes') === v ? 'on' : ''}" data-a="aset:v:${v}">${n}</button>`).join('')}</div>` : `<input class="inp" style="margin-top:12px" data-in="act:v" value="${esc(a.v ?? '')}" placeholder="${hi ? 'जैसे: New Delhi' : 'e.g. New Delhi'}">`)
          + `<div class="ex">${ic('branch', 'sm')}<span>${hi ? 'सच हुआ तो “हाँ” वाले कदम होंगे, नहीं तो “नहीं तो” वाले।' : 'If it’s true, the “Yes” steps happen. If not, the “Otherwise” steps.'}</span></div>`;
      }
      if (A.p === 'repeat') body = lbl(hi ? 'कितनी बार?' : 'How many times?', 0) + `<div class="chips">${[2, 3, 5, 10].map(v => `<button class="pill ${+a.v === v ? 'on' : ''}" data-a="aset:v:${v}">${v}×</button>`).join('')}</div>`;
      if (A.p === 'secs') body = lbl(hi ? 'कितनी देर?' : 'How long?', 0) + `<div class="chips">${[0.5, 1, 2, 5, 10].map(v => `<button class="pill ${+a.v === v ? 'on' : ''}" data-a="aset:v:${v}">${v} ${hi ? 'सेकंड' : 'sec'}</button>`).join('')}</div>`;
      if (A.p === 'showHide') {
        const els = this.app.pages[this.S.page].els.filter(e => e !== el);
        const nm = e => `${this.t(e.type === 'image' ? 'picture' : e.type)}${e.text ? ' · ' + String(e.text).split('\n')[0].slice(0, 16) : e.emoji ? ' ' + e.emoji : ''}`;
        const tgt = els.find(e => e.id === a.el);
        body = lbl(hi ? 'कौन सी चीज़?' : 'Which part?', 0) + `<div class="chips">${els.map(e => `<button class="pill ${a.el === e.id ? 'on' : ''}" data-a="aSetEl:${e.id}">${esc(nm(e))}</button>`).join('')}</div>`
          + lbl('') + `<div class="seg">${[['show', hi ? 'दिखाओ' : 'Show'], ['hide', hi ? 'छुपाओ' : 'Hide'], ['toggle', hi ? 'बदलो' : 'Switch']].map(([k, n]) => `<button class="${a.v === k ? 'on' : ''}" data-a="aset:v:${k}">${n}</button>`).join('')}</div>`
          + (tgt ? `<div class="group" style="margin:14px 0 0"><div class="gi" data-a="aHideStart"><span class="gt"><b>${hi ? 'शुरू में छुपा रहे' : 'Hidden at the start'}</b><span>${esc(nm(tgt))}</span></span><span class="toggle ${tgt.hidden ? 'on' : ''}"></span></div></div>` : '');
      }
      if (!body && this.paramMore) body = this.paramMore(a, A, { boxChips, listChips, toks, lbl });
      if (a.k === 'check' && this.checkMore) body += this.checkMore(a);
      return head('tapList') + `<div class="pad"><div style="display:flex;gap:12px;align-items:center;margin-bottom:16px">${aIcon(a.k)}<div><div class="h-m">${A.n[hi ? 1 : 0]}</div><div class="t-2 xs">${A.d[hi ? 1 : 0]}</div></div></div>${body}
        ${NEST[a.k] ? `<button class="btn pri full" style="margin-top:18px" data-a="tapList">${a.k === 'check' || a.k === 'confirm' ? (hi ? 'आगे: “हाँ” और “नहीं तो” में क्या हो' : 'Next: what happens for Yes and Otherwise') : (hi ? 'आगे: हर बार क्या हो' : 'Next: what happens each time')}</button>` : ''}</div>`;
    }
    const when = sh.target === 'trick' && sh.trick === 'every' ? `<div class="pad" style="margin-bottom:14px"><div class="chips">${[[10, '10 sec'], [60, '1 min'], [600, '10 min'], [3600, '1 hour'], [10800, '3 hours']].map(([v, n]) => `<button class="pill ${(tr.everySecs || 3600) === v ? 'on' : ''}" data-a="everySet:${v}">${n}</button>`).join('')}</div></div>`
      : sh.target === 'trick' && sh.trick === 'daily' ? `<div class="pad" style="margin-bottom:14px;display:flex;gap:10px;align-items:center"><span class="t-2 sm">${hi ? 'समय' : 'At'}</span><input type="time" class="inp" style="width:140px" data-in="dailyAt" value="${tr.dailyAt || '08:00'}"></div>` : '';
    return head('') + when + `<div class="chain">${this.chainHTML(list, '')}</div>
      <div class="pad" style="margin-top:14px"><button class="btn sec full" data-a="tapAdd:">${ic('plus', 'sm')} ${this.t('addWhat')}</button></div>
      <p class="t-3 xs pad" style="text-align:center;margin-top:12px">${hi ? 'ये ऊपर से नीचे, एक के बाद एक होंगे।' : 'They happen one after another, top to bottom.'}</p>`;
  }

  /* ---------- play ---------- */
  playFg() { const bg = this.S.rt ? this.S.rt.app.pages[this.S.rt.page].bg : '#fff'; return darkBg(bg) ? '#fff' : '#111'; }
  startPlay(app, from = 'editor', silent = false) {
    this.S.rt = { app, page: 0, counts: {}, timers: {}, hidden: {}, from, heading: 312 };
    this.S.sel = null; this.S.sheet = null; this.S.dialog = null; this.S.screen = 'play';
    this.render(silent ? null : 'fwd');
    const tr = app.tricks || {};
    if (tr.open && tr.open.length) this.later(() => this.run(tr.open), 700);
    if (tr.every && tr.every.length && (tr.everySecs || 3600) < 60) { const iv = setInterval(() => this.S.screen === 'play' && this.run(tr.every), tr.everySecs * 1000); this.S.rt.every = iv; }
  }
  vPlay() {
    const rt = this.S.rt, p = rt.app.pages[rt.page], tr = rt.app.tricks || {}, hi = this.S.lang === 'hi';
    const pret = [];
    if (tr.shake && tr.shake.length) pret.push(`<button data-a="shake">${ic('shake', 'sm')} ${this.t('pretendShake')}</button>`);
    if (tr.every && tr.every.length && (tr.everySecs || 3600) >= 60) pret.push(`<button data-a="pretend:every">${ic('repeat', 'sm')} ${hi ? 'मानो समय बीत गया' : 'Pretend ' + everyName(tr.everySecs || 3600, false).replace('every ', 'an ').replace('an minute', 'a minute') + ' passed'}</button>`);
    if (tr.daily && tr.daily.length) pret.push(`<button data-a="pretend:daily">${ic('bell', 'sm')} ${hi ? 'मानो ' + (tr.dailyAt || '08:00') + ' बजे' : 'Pretend it’s ' + (tr.dailyAt || '08:00')}</button>`);
    return `<div class="pl" style="${bgCSS(p.bg)}"><div class="pl-stage" id="stage">${pageHTML(p, 'play', { rt, data: DATA(rt.app), lang: this.S.lang })}</div>
      <div class="flash" id="flash"></div>
      <button class="pl-x" data-a="exitPlay" aria-label="Close">${ic('close', 'sm')}</button>
      ${pret.length ? `<div class="pl-pretend">${pret.join('')}</div>` : ''}</div>`;
  }
  async run(list, depth = 0, ctx) {
    for (const a of list || []) { if (this.S.screen !== 'play' || depth > 20) return; const r = await this.doAct(a, depth, ctx); if (r === STOP) return STOP; await new Promise(r => setTimeout(r, 200)); }
  }
  /* re-draw what changed on the page after the remembered things change */
  refreshPlay(force = false) {
    const rt = this.S.rt, st = this.screen.querySelector('#stage'); if (!rt || !st || this.refreshing) return;
    this.refreshing = true;
    const act = document.activeElement, opt = { rt, data: setCtx(DATA(rt.app), rt.item), lang: this.S.lang, still: true };
    if (force && act && st.contains(act)) act.blur();
    this.pcache = this.pcache || {};
    rt.app.pages[rt.page].els.forEach(el => {
      const n = st.querySelector(`.el[data-id="${el.id}"]`); if (!n) return;
      if (!force && act && n.contains(act) && act.tagName === 'INPUT' && act.type !== 'range') return;
      const html = elHTML(el, 'play', opt); if (this.pcache[el.id] === html && !force) return;
      this.pcache[el.id] = html; if (n.isConnected) n.outerHTML = html;
    });
    this.refreshing = false;
  }
  async doAct(a, depth = 0, ctx) {
    const rt = this.S.rt, sc = this.screen, d = DATA(rt.app), lang = this.S.lang;
    const W = ms => new Promise(r => setTimeout(r, ms));
    const F = t => fill(t || '', setCtx(d, ctx || rt.item), lang);
    setCtx(d, ctx || rt.item);
    switch (a.k) {
      case 'vibrate': { const ms = a.v === 'long' ? 900 : 250; sc.classList.add('buzzing'); try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} return W(ms).then(() => sc.classList.remove('buzzing')); }
      case 'flash': { const f = sc.querySelector('#flash'); if (!f) return; f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); return W(1200); }
      case 'sound': playSound(a.v || 'ding'); return W(400);
      case 'speak': { const txt = F(a.v).replace('{dir}', dirName(rt.heading)); speak(txt); this.bubble('🔊 ' + txt); return W(500); }
      case 'message': this.S.dialog = { k: 'msg', text: F(a.v) }; this.paintDialog(); return this.waitDialog();
      case 'call': this.S.dialog = { k: 'call', to: F(a.to) || 'Papa' }; this.paintDialog(); return W(100);
      case 'whatsapp': case 'sms': this.S.dialog = { k: 'chat', wa: a.k === 'whatsapp', to: F(a.to) || 'Papa', msg: F(a.msg) }; this.paintDialog(); return W(100);
      case 'page': { const to = Math.min(+a.v || 0, rt.app.pages.length - 1); (rt.stack || (rt.stack = [])).push(rt.page); if (rt.app.pages[to].popup) rt.under = rt.page; if (ctx) rt.item = ctx; rt.page = to; rt.bad = {}; this.pcache = {}; this.render(); return W(100); }
      case 'count': case 'reset': {
        rt.app.pages[rt.page].els.filter(e => e.type === 'counter').forEach(e => {
          rt.counts[e.id] = a.k === 'reset' ? e.start : (rt.counts[e.id] ?? e.start) + 1;
          const n = sc.querySelector(`[data-num="${e.id}"]`); if (n) { n.textContent = rt.counts[e.id]; n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }
        }); return W(50);
      }
      case 'timer': this.startTimers(); return W(50);
      case 'web': this.bubble('🌐 Opening ' + (a.v || 'website')); return W(400);
      case 'notify': this.notify(F(a.v)); return W(300);
      case 'share': this.S.dialog = { k: 'share', text: F(a.v) }; this.paintDialog(); return W(100);
      case 'place': { const b = boxOf(d, a.box); this.bubble('📍 Finding where you are…'); await W(900); if (b) b.v = 'Rampur, Uttar Pradesh'; this.refreshPlay(); return; }
      case 'setBox': {
        const b = boxOf(d, a.box); if (!b) return;
        const v = F(a.v);
        if (a.op === 'flip') b.v = !b.v;
        else if (a.op === 'add') b.v = (+b.v || 0) + (+v || 0);
        else if (a.op === 'sub') b.v = (+b.v || 0) - (+v || 0);
        else b.v = b.kind === 'num' ? (v === '' ? 0 : +v || 0) : b.kind === 'yes' ? /^(yes|true|हाँ|1)$/i.test(v) : v;
        this.refreshPlay(); return W(60);
      }
      case 'addRow': {
        const l = listOf(d, a.list); if (!l) return;
        if (this.validatePage && !this.validatePage()) return STOP;
        const row = { id: 'r' + nid() }, it = ctx || rt.item;
        l.cols.forEach(c => { const src = (a.map || {})[c.n]; if (src === '@this') { row[c.n] = it ? it.row.id : ''; return; } if (src === '@today') { row[c.n] = todayISO(); return; } if (src === '@me') { row[c.n] = (d._me || {}).Name || 'Me'; return; } const b = boxOf(d, src); const v = b ? b.v : ''; row[c.n] = c.kind === 'num' ? (+v || 0) : (b && b.kind === 'yes' ? boxVal(b, lang) : v); });
        l.rows.push(row);
        if (a.clear) Object.values(a.map || {}).forEach(n => { const b = boxOf(d, n); if (b) b.v = b.kind === 'num' ? '' : b.kind === 'yes' ? false : ''; });
        this.refreshPlay(true);
        const r = sc.querySelector(`[data-row$="|${row.id}"]`); if (r) r.classList.add('new');
        return W(80);
      }
      case 'clearList': { const l = listOf(d, a.list); if (l) l.rows = []; this.refreshPlay(); return W(60); }
      case 'random': { const b = boxOf(d, a.box); if (!b) return; const lo = +a.from || 0, hi = +a.to || 6; b.v = lo + Math.floor(Math.random() * (hi - lo + 1)); this.refreshPlay(); sc.querySelectorAll('#stage .e-text').forEach(n => { n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }); return W(60); }
      case 'check': return this.run(test(a, d, lang) ? a.yes : a.no, depth + 1, ctx);
      case 'repeat': for (let i = 0; i < Math.min(+a.v || 1, 20); i++) if (await this.run(a.do, depth + 1, ctx) === STOP) return STOP; return;
      case 'wait': return W((+a.v || 1) * 1000);
      default: return this.doMore ? this.doMore(a, depth, ctx, W, F) : undefined;
      case 'showHide': { const el = rt.app.pages[rt.page].els.find(e => e.id === a.el); if (!el) return; const now = a.el in rt.hidden ? rt.hidden[a.el] : !!el.hidden; rt.hidden[a.el] = a.v === 'show' ? false : a.v === 'hide' ? true : !now; this.refreshPlay(true); if (!rt.hidden[a.el]) { const n = sc.querySelector(`#stage .el[data-id="${a.el}"] .in`); if (n) n.classList.add('an-pop'); } return W(60); }
    }
  }
  waitDialog() { return new Promise(r => { const iv = setInterval(() => { if (!this.S.dialog || this.S.screen !== 'play') { clearInterval(iv); r(); } }, 120); this.cleanups.push(() => { clearInterval(iv); r(); }); }); }
  notify(txt) {
    const rt = this.S.rt, n = document.createElement('div'); n.className = 'notif';
    n.innerHTML = `<span class="ni" style="background:${rt.app.iconBg}">${rt.app.icon}</span><div><b>${esc(rt.app.name)} <span>now</span></b><span>${esc(txt)}</span></div>`;
    this.screen.appendChild(n); try { navigator.vibrate && navigator.vibrate(120); } catch (_) {} playSound('ding'); setTimeout(() => n.remove(), 3600);
  }
  startTimers() {
    const rt = this.S.rt;
    rt.app.pages[rt.page].els.filter(e => e.type === 'timer').forEach(e => {
      const t = rt.timers[e.id];
      if (t && t.iv) { clearInterval(t.iv); t.iv = null; return; }
      const st = rt.timers[e.id] = { left: t && t.left > 0 ? t.left : e.secs };
      st.iv = setInterval(() => {
        st.left = Math.max(0, st.left - 1);
        const n = this.screen.querySelector(`[data-timer="${e.id}"]`); if (n) n.textContent = fmtT(st.left);
        if (!st.left) { clearInterval(st.iv); st.iv = null; playSound('ding'); this.bubble('⏰ Time’s up!'); }
      }, 1000);
      this.cleanups.push(() => clearInterval(st.iv));
    });
  }
  bubble(txt) { const b = document.createElement('div'); b.className = 'bubble'; b.textContent = txt; this.screen.appendChild(b); setTimeout(() => b.remove(), 2400); }
  paintDialog() { const old = this.screen.querySelectorAll('.dialog, .sys, .scrim:not(.clear), .pl ~ .sheet'); old.forEach(o => o.remove()); this.screen.insertAdjacentHTML('beforeend', this.vDialog()); }
  trick(k) {
    if (this.S.screen !== 'play') { const a = this.S.cur || this.S.apps[0]; this.startPlay(a, this.S.cur ? 'editor' : 'home'); return this.later(() => this.trick(k), 500); }
    const l = this.S.rt.app.tricks && this.S.rt.app.tricks[k]; if (!l || !l.length) return this.bubble(k === 'shake' ? 'This app does nothing when shaken yet' : 'Nothing set for this yet');
    if (k === 'shake') { this.phone.classList.remove('shaking'); void this.phone.offsetWidth; this.phone.classList.add('shaking'); }
    this.later(() => this.run(l), 350);
  }

  /* ---------- launcher / import / settings ---------- */
  vLauncher() {
    const S = this.S;
    const sys = [['phone', 'Phone'], ['msg', 'Messages'], ['camera', 'Camera'], ['image', 'Gallery'], ['clock', 'Clock'], ['gear', 'Settings']];
    const pins = S.apps.filter(a => S.pinned.includes(a.id));
    return `<div class="launcher"><div class="clock">9:41</div><div class="date">Saturday, 12 December</div>
      <div class="lgrid" style="margin-top:${pins.length > 2 ? 160 : 230}px">${sys.map(([i, n]) => `<div class="lapp"><span class="c">${ic(i)}</span>${n}</div>`).join('')}
        ${pins.map(a => `<div class="lapp pin" data-a="playApp:${a.id}:launcher"><span class="c" style="background:${a.iconBg};${S.justPinned === a.id ? '' : 'animation:none'}">${a.icon}<span class="badge">${LOGO(12, { theme: 'light' })}</span></span>${esc(a.name)}</div>`).join('')}</div>
      <div class="lsearch">${ic('search', 'sm')} Search</div>
      <button style="position:absolute;top:50px;right:16px;color:#fff;font-weight:600;font-size:13px;background:rgba(255,255,255,.25);padding:7px 12px;border-radius:16px" data-a="home">Open ${BRAND.name}</button></div>`;
  }
  vImport() {
    const a = this.S.incoming || (this.S.incoming = newApp('birthday', { name: 'Happy Birthday Card', icon: '🎂', iconBg: '#FFE1EC' })), hi = this.S.lang === 'hi';
    const uses = usesOf(a);
    return `<div class="view" style="display:flex;flex-direction:column">
      <div style="padding:4px 10px"><button class="ibtn" data-a="home">${ic('close')}</button></div>
      <div style="text-align:center;padding:0 24px">
        <div class="pill" style="background:#E7F8EE;color:#0B7A43;margin-bottom:16px">${ic('msg', 'xs')} Rahul sent this on WhatsApp</div>
        <div style="width:140px;height:236px;margin:0 auto 14px;border-radius:18px;overflow:hidden;position:relative;box-shadow:var(--shadow),0 0 0 1px var(--line)">${miniHTML(a, 140)}</div>
        <div class="h-l">${esc(a.name)}</div></div>
      <div class="add-sect" style="margin-top:20px">${hi ? 'यह ऐप ये कर सकता है' : 'This app can'}</div>
      <div class="group">${uses.map(k => `<div class="gi">${aIcon(k, 32)}<span class="gt"><b>${ACTS[k].n[hi ? 1 : 0]}</b></span>${ic('check', 'sm')}</div>`).join('')}</div>
      <p class="t-2 xs pad" style="margin:10px 4px 0;display:flex;gap:6px;align-items:center">${ic('shield', 'xs')} ${hi ? 'इसके अलावा कुछ नहीं कर सकता।' : 'It can’t do anything else.'}</p>
      <div style="margin-top:auto;padding:18px 16px 8px;display:flex;flex-direction:column;gap:4px"><button class="btn pri full" data-a="importOpen">${hi ? 'खोलो' : 'Open it'}</button><button class="btn plain full" data-a="home">${hi ? 'अभी नहीं' : 'Not now'}</button></div></div>`;
  }
  vSettings() {
    const S = this.S;
    return `<div class="view" style="background:var(--bg-2)">
      <div style="padding:4px 10px;display:flex;align-items:center"><button class="ibtn" data-a="home">${ic('back')}</button></div>
      <div class="h-xl" style="padding:0 20px 20px">${this.t('settings')}</div>
      <div class="add-sect">${this.t('lang')}</div><div class="pad"><div class="seg"><button class="${S.lang === 'en' ? 'on' : ''}" data-a="lang:en">English</button><button class="${S.lang === 'hi' ? 'on' : ''}" data-a="lang:hi">हिंदी</button></div></div>
      <div class="add-sect" style="margin-top:22px">${this.t('look')}</div><div class="pad"><div class="seg"><button class="${S.theme === 'light' ? 'on' : ''}" data-a="theme:light">${ic('sun', 'sm')} ${this.t('light')}</button><button class="${S.theme === 'dark' ? 'on' : ''}" data-a="theme:dark">${ic('moon', 'sm')} ${this.t('dark')}</button></div></div>
      <div class="add-sect" style="margin-top:22px">&nbsp;</div>
      <div class="group">${[['vibrate', 'Vibrate when I tap', true], ['sound', 'Little sounds', false]].map(([i, n, on]) => `<div class="gi" data-a="tg"><span class="gic" style="background:var(--fill)">${ic(i, 'sm')}</span><span class="gt"><b>${n}</b></span><span class="toggle ${on ? 'on' : ''}"></span></div>`).join('')}</div>
      <div class="group" style="margin-top:16px">${[['download', 'Open an app file'], ['help', 'How to use ' + BRAND.name], ['shield', 'Privacy']].map(([i, n], k) => `<div class="gi" ${k === 0 ? 'data-a="import"' : ''}><span class="gic" style="background:var(--fill)">${ic(i, 'sm')}</span><span class="gt"><b>${n}</b></span><span class="t-3">${ic('chev', 'sm')}</span></div>`).join('')}</div>
      <p class="t-3 xs" style="text-align:center;margin-top:24px">${BRAND.name} ${BRAND.version} · works without internet</p></div>`;
  }

  /* ---------- live bits: compass, clock ---------- */
  live() {
    const sc = this.screen;
    if (this.S.screen === 'play') {
      const comp = sc.querySelector('[data-compass] .ring');
      if (comp) {
        let target = this.S.rt.heading, cur = target, auto = !this.opts.mouse, t0 = performance.now();
        const mv = e => { const r = this.phone.getBoundingClientRect(); target = (((e.clientX - r.left) / r.width) * 360 + 360) % 360; };
        if (this.opts.mouse) this.listen(window, 'mousemove', mv); else this.listen(this.phone, 'mousemove', e => { auto = false; mv(e); });
        const tick = now => {
          if (auto) target = 310 + Math.sin((now - t0) / 1600) * 40;
          const d = ((target - cur + 540) % 360) - 180; cur = (cur + d * .08 + 360) % 360; this.S.rt.heading = cur;
          const r = sc.querySelector('[data-compass] .ring'); if (!r) return; r.style.transform = `rotate(${-cur}deg)`;
          this.raf = requestAnimationFrame(tick);
        };
        this.raf = requestAnimationFrame(tick);
      }
    }
    if (sc.querySelector('[data-clock]')) { const iv = setInterval(() => sc.querySelectorAll('[data-clock]').forEach(c => c.textContent = nowT()), 5000); this.cleanups.push(() => clearInterval(iv)); }
  }
  listen(t, ev, fn) { t.addEventListener(ev, fn); this.cleanups.push(() => t.removeEventListener(ev, fn)); }
  later(fn, ms) { const t = setTimeout(fn, ms); this.timers.push(t); return t; }
  clear() { cancelAnimationFrame(this.raf); this.cleanups.forEach(f => f()); this.cleanups = []; this.timers.forEach(clearTimeout); this.timers = []; }

  /* ---------- editor painting (partial, to keep drags smooth) ---------- */
  paint(parts = 'all') {
    if (this.S.screen !== 'editor') return this.render();
    const q = id => this.screen.querySelector('#' + id);
    if (parts === 'all' || parts.includes('top')) q('edTop').innerHTML = this.vTop();
    if (parts === 'all' || parts.includes('cv')) { const cv = q('cv'); cv.setAttribute('style', this.cvStyle()); cv.innerHTML = this.vCanvasInner(); }
    if (parts === 'all' || parts.includes('tb')) q('tb').innerHTML = this.vTools();
    if (!this.S.coach) { const c = this.screen.querySelector('.coach'); if (c) c.remove(); }
    if (parts === 'all' || parts.includes('sheet')) { q('sheetHost').innerHTML = this.vSheet(); q('cvWrap').classList.toggle('shrink', !!this.S.sheet); const c = this.screen.querySelector('.coach'); if (c) c.style.display = this.S.sheet ? 'none' : ''; }
  }
  snap() { this.S.undo.push(JSON.stringify(this.app)); if (this.S.undo.length > 60) this.S.undo.shift(); this.S.redo = []; }
  restore(json) { const a = JSON.parse(json); const i = this.S.apps.indexOf(this.S.cur); Object.keys(this.S.cur).forEach(k => delete this.S.cur[k]); Object.assign(this.S.cur, a); if (i < 0) return; this.S.page = Math.min(this.S.page, this.app.pages.length - 1); if (this.S.sel && !this.el) this.S.sel = null; }
  toast(msg, undo) {
    this.screen.querySelectorAll('.toast').forEach(t => t.remove());
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<span>${msg}</span>${undo ? `<button data-a="undo">${this.t('undo')}</button>` : ''}`;
    this.screen.appendChild(t); setTimeout(() => t.remove(), 2600);
  }
  replay(id) { this.S.replay = id; this.paint('cv'); setTimeout(() => { if (this.S.replay === id) this.S.replay = null; }, 1200); }

  /* ---------- input: clicks ---------- */
  onClick(e) {
    const t = e.target.closest('[data-a]'); if (!t || !this.screen.contains(t)) return;
    if (this.justDragged) { this.justDragged = false; return; }
    const [a, ...rest] = t.dataset.a.split(':'); const arg = rest.join(':');
    this.act(a, arg, t, e);
  }
  act(a, arg, t) {
    const S = this.S, el = this.el;
    const sheet = (k, extra = {}) => { const was = !!S.sheet; S.sheet = { k, ...extra, still: was }; this.paint(['sheet', 'tb']); };
    switch (a) {
      case 'onb': return this.go('onb', { onb: 1 });
      case 'onbNext': S.onb++; return this.render('fwd');
      case 'home': return this.go('home', { cur: null, sel: null, rt: null });
      case 'start': return this.go('start');
      case 'settings': return this.go('settings');
      case 'import': S.incoming = null; return this.go('import');
      case 'lang': S.lang = arg; return this.render();
      case 'theme': S.theme = arg; return this.render();
      case 'tg': { const tg = t.querySelector('.toggle') || t; tg.classList.toggle('on'); return; }
      case 'close':
        if (S.dialog) { S.dialog = null; if (S.screen === 'play') { this.screen.querySelectorAll('.dialog, .sys, .scrim, .sheet').forEach(o => o.remove()); return; } return this.render(); }
        if (S.screen === 'editor') { S.sheet = null; return this.paint(['sheet', 'tb']); }
        S.sheet = null; return this.render();
      case 'create': {
        const app = newApp(arg); if (arg === 'empty') app.name = (S.lang === 'hi' ? 'मेरा ऐप ' : 'My app ') + (S.apps.length + 1);
        S.apps.unshift(app); Object.assign(S, { cur: app, page: 0, sel: null, sheet: null, undo: [], redo: [], coach: true });
        return this.go('editor');
      }
      case 'appmenu': S.sheet = { k: 'appmenu', id: arg }; return this.render();
      case 'editApp': { const app = S.apps.find(x => x.id === arg); Object.assign(S, { cur: app, page: 0, sel: null, undo: [], redo: [] }); return this.go('editor'); }
      case 'playApp': { const [id, from] = arg.split(':'); return this.startPlay(S.apps.find(x => x.id === id), from || 'home'); }
      case 'pinAsk': S.sheet = null; S.dialog = { k: 'pin', id: arg }; return this.render();
      case 'pinDo': if (!S.pinned.includes(arg)) S.pinned.push(arg); S.justPinned = arg; S.dialog = null; this.go('launcher'); return this.toast(S.lang === 'hi' ? 'होम स्क्रीन पर लग गया' : 'Added to Home screen');
      case 'share': S.sheet = { k: 'share', id: arg }; return this.render();
      case 'sent': S.sheet = null; this.render(); return this.toast(`Sent on ${arg}`);
      case 'delApp': { const i = S.apps.findIndex(x => x.id === arg); const [gone] = S.apps.splice(i, 1); S.sheet = null; S.trash = [i, gone]; this.render(); return this.toast(this.t('deleted'), true); }
      case 'importOpen': { const app = JSON.parse(JSON.stringify(S.incoming)); app.id = 'a' + nid(); S.apps.unshift(app); S.newId = app.id; return this.startPlay(app, 'home'); }

      /* editor */
      case 'leave': S.newId = S.cur && S.cur.id; this.go('home', { cur: null, sel: null }); return this.toast(this.t('saved'));
      case 'playCur': return this.startPlay(this.app, 'editor');
      case 'exitPlay': {
        const rt = S.rt; Object.values(rt.timers).forEach(t => clearInterval(t.iv)); clearInterval(rt.every); this.pcache = {}; try { speechSynthesis.cancel(); } catch (_) {}
        if (rt.from === 'editor') { S.cur = rt.app; return this.go('editor'); }
        return this.go(rt.from === 'launcher' ? 'launcher' : 'home', { justPinned: null });
      }
      case 'shake': return this.trick('shake');
      case 'pretend': return this.trick(arg);
      case 'coachX': S.coach = false; { const c = this.screen.querySelector('.coach'); if (c) c.remove(); } return;
      case 'undo':
        if (S.screen !== 'editor') { if (S.trash) { S.apps.splice(S.trash[0], 0, S.trash[1]); S.trash = null; this.render(); } return; }
        if (!S.undo.length) return; S.redo.push(JSON.stringify(this.app)); this.restore(S.undo.pop()); return this.paint('all');
      case 'redo': if (!S.redo.length) return; S.undo.push(JSON.stringify(this.app)); this.restore(S.redo.pop()); return this.paint('all');
      case 'deselect': S.sel = null; S.sheet = null; return this.paint('all');
      case 'sheet': {
        S.coach = false; const [k, p1, p2] = arg.split(':');
        if (k === 'color') return sheet('color', { prop: p1 });
        if (k === 'tap') return p1 === 'trick' ? sheet('tap', { target: 'trick', trick: p2, path: '' }) : sheet('tap', { target: 'el', path: '' });
        return sheet(k);
      }
      case 'add': {
        if (arg === 'sticker') return sheet('add', { step: 'stickers' });
        if (arg === 'image') return sheet('add', { step: 'pics' });
        this.snap(); const n = mk(arg, this.defaultsFor(arg)); this.wire(n); this.place(n); this.pg.els.push(n); S.sel = n.id; S.sheet = null; S.coach = false;
        this.paint('all'); this.pop(n.id);
        if (arg === 'text') { S.sheet = { k: 'text' }; this.paint(['sheet', 'tb']); this.focusTxt(); }
        return;
      }
      case 'addSticker': { this.snap(); const n = mk('sticker', { emoji: arg }); this.place(n); this.pg.els.push(n); S.sel = n.id; S.sheet = null; this.paint('all'); return this.pop(n.id); }
      case 'addPic': { this.snap(); const n = mk('image', { src: arg }); this.place(n); this.pg.els.push(n); S.sel = n.id; S.sheet = null; this.paint('all'); return this.pop(n.id); }
      case 'setPic': this.snap(); el.src = arg; return this.paint(['cv']);
      case 'bgPic': this.snap(); this.pg.bg = `url('${arg}')`; return this.paint(['cv', 'sheet']);
      case 'bg': this.snap(); this.pg.bg = arg; S.sheet.still = true; return this.paint(['cv', 'sheet']);
      case 'bgTab': S.sheet.tab = arg; S.sheet.still = true; return this.paint('sheet');
      case 'set': {
        const [prop, ...v] = arg.split(':'); let val = v.join(':');
        if (['radius', 'secs', 'start', 'size', 'min', 'max'].includes(prop)) val = +val;
        if (['bold', 'tick', 'del', 'search'].includes(prop)) val = val === 'true';
        if (prop === 'sub' && !val) val = null;
        if (prop === 'hl' && !val) val = null;
        this.snap(); el[prop] = val; S.sheet.still = true;
        if (prop === 'anim') { this.paint(['sheet', 'tb']); return this.replay(el.id); }
        if (prop === 'hl') { S.sheet = { k: 'style', still: true }; }
        if (prop === 'list') { el.title = null; el.sub = null; el.col = null; el.by = null; }
        return this.paint(['cv', 'sheet', 'tb']);
      }
      case 'emojiAdd': this.snap(); el.text += ' ' + arg; { const ta = this.screen.querySelector('#txt'); if (ta) ta.value = el.text; } return this.paint('cv');
      case 'dup': { this.snap(); const n = JSON.parse(JSON.stringify(el)); n.id = nid(); n.x = Math.min(n.x + 18, CW - 30); n.y = Math.min(n.y + 18, CH - 30); n.acts = n.acts || []; this.pg.els.push(n); S.sel = n.id; this.paint('all'); return this.pop(n.id); }
      case 'front': { this.snap(); const i = this.pg.els.indexOf(el); this.pg.els.splice(i, 1); this.pg.els.push(el); return this.paint('cv'); }
      case 'del': this.snap(); this.pg.els = this.pg.els.filter(x => x !== el); S.sel = null; S.sheet = null; this.paint('all'); return this.toast(this.t('deleted'), true);
      case 'appIcon': this.snap(); this.app.icon = arg; S.sheet.still = true; return this.paint(['top', 'sheet']);
      case 'appBg': this.snap(); this.app.iconBg = arg; S.sheet.still = true; return this.paint(['top', 'sheet']);
      case 'page': S.page = +arg; S.sel = null; S.sheet.still = true; return this.paint('all');
      case 'pageAdd': case 'pageAddFromAct': {
        this.snap(); this.app.pages.push({ bg: '#FFFFFF', els: [] });
        if (a === 'pageAddFromAct') { const l = this.tapTarget(); l[S.sheet.idx].v = this.app.pages.length - 1; S.sheet.still = true; return this.paint('sheet'); }
        S.page = this.app.pages.length - 1; S.sel = null; S.sheet.still = true; return this.paint('all');
      }
      case 'pageDel': this.snap(); this.app.pages.splice(S.page, 1); S.page = Math.max(0, S.page - 1); S.sheet.still = true; return this.paint('all');
      /* on-tap chains */
      case 'tapAdd': S.sheet.step = 'pick'; S.sheet.path = arg || ''; S.sheet.still = true; return this.paint('sheet');
      case 'tapList': S.sheet.step = null; S.sheet.path = ''; S.sheet.still = true; return this.paint(['sheet', 'tb', 'cv']);
      case 'actPick': {
        this.snap(); const l = this.tapTarget(); const nA = { k: arg }; this.actDefaults(nA);
        if (arg === 'vibrate') nA.v = 'short'; if (arg === 'sound') nA.v = 'ding'; if (arg === 'call') nA.to = 'Papa';
        if (arg === 'whatsapp' || arg === 'sms') { nA.to = 'Papa'; nA.msg = S.lang === 'hi' ? 'मैं पहुँच गया' : 'I reached safely'; }
        if (arg === 'speak') nA.v = el && el.text ? el.text.replace(/\n/g, ' ') : 'Hello!'; if (arg === 'message') nA.v = S.lang === 'hi' ? 'शाबाश! 👏' : 'Well done! 👏';
        if (arg === 'page') nA.v = 0; if (arg === 'web') nA.v = 'wikipedia.org';
        l.push(nA); S.sheet.idx = l.length - 1; S.sheet.step = ACTS[arg].p && arg !== 'vibrate' && arg !== 'sound' ? 'param' : null; S.sheet.still = true;
        if (!S.sheet.step) S.sheet.path = '';
        return this.paint(['sheet', 'tb', 'cv']);
      }
      case 'aEdit': { const [path, i] = arg.split('|'); S.sheet.path = path; S.sheet.idx = +i; S.sheet.step = 'param'; S.sheet.still = true; return this.paint('sheet'); }
      case 'aDel': { const [path, i] = arg.split('|'); this.snap(); this.listAt(path).splice(+i, 1); S.sheet.still = true; return this.paint(['sheet', 'tb', 'cv']); }
      case 'aset': {
        const [p, ...v] = arg.split(':'); this.snap(); const x = this.tapTarget()[S.sheet.idx]; let val = v.join(':');
        if (p === 'v' && ACTS[x.k].p === 'page') val = +val;
        if (p === 'clear') val = val === 'true';
        x[p] = val;
        if (x.k === 'setBox' && p === 'box') { const b = boxOf(DATA(this.app), val); x.op = b && b.kind === 'num' ? 'add' : b && b.kind === 'yes' ? 'flip' : 'set'; x.v = b && b.kind === 'num' ? '1' : ''; }
        if (x.k === 'check' && p === 'box') { const b = boxOf(DATA(this.app), val); x.op = b && b.kind === 'yes' ? 'is' : x.op; if (b && b.kind === 'yes') x.v = 'Yes'; }
        if (x.k === 'addRow' && p === 'list') x.map = this.autoMap(val);
        S.sheet.still = true; this.paint('sheet'); if (x.k === 'sound') playSound(x.v); return;
      }
      case 'aTok': { this.snap(); const x = this.tapTarget()[S.sheet.idx]; x.v = (x.v || '') + arg; S.sheet.still = true; return this.paint('sheet'); }
      case 'aSetEl': { this.snap(); const x = this.tapTarget()[S.sheet.idx], e = this.pg.els.find(q => q.id === arg); x.el = arg; x.name = e ? (e.text ? String(e.text).split('\n')[0].slice(0, 14) : e.emoji || this.t(e.type)) : ''; S.sheet.still = true; return this.paint('sheet'); }
      case 'aHideStart': { this.snap(); const x = this.tapTarget()[S.sheet.idx], e = this.pg.els.find(q => q.id === x.el); if (e) e.hidden = !e.hidden; S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'aBoxNew': { this.snap(); const x = this.tapTarget()[S.sheet.idx]; const b = this.newBox(x.k === 'place' ? 'Place' : x.k === 'random' ? 'Number' : 'Score', x.k === 'place' ? 'text' : 'num'); x[arg] = b.name; if (x.k === 'setBox') { x.op = 'add'; x.v = '1'; } S.sheet.still = true; return this.paint('sheet'); }
      case 'aListNew': { this.snap(); const x = this.tapTarget()[S.sheet.idx]; const l = this.newList(); x.list = l.name; if (x.k === 'addRow') x.map = this.autoMap(l.name); S.sheet.still = true; return this.paint('sheet'); }
      case 'everySet': this.snap(); this.app.tricks.everySecs = +arg; S.sheet.still = true; return this.paint('sheet');
      /* remember: boxes + lists */
      case 'dataHome': S.sheet = { k: 'data', still: true }; return this.paint('sheet');
      case 'dataBox': S.sheet = { k: 'data', box: arg, still: true }; return this.paint(['sheet', 'tb']);
      case 'dataList': S.sheet = { k: 'data', list: arg, still: true }; return this.paint(['sheet', 'tb']);
      case 'boxNew': { this.snap(); const b = this.newBox(S.lang === 'hi' ? 'डिब्बा' : 'Box', 'num'); S.sheet = { k: 'data', box: b.name, still: true }; return this.paint('sheet'); }
      case 'listNew': { this.snap(); const l = this.newList(S.lang === 'hi' ? 'सूची' : 'List', [{ n: 'Name', kind: 'text' }, { n: 'Amount', kind: 'num' }], [{ id: 'r' + nid(), Name: '', Amount: '' }]); S.sheet = { k: 'data', list: l.name, still: true }; return this.paint('sheet'); }
      case 'boxKind': { this.snap(); const b = boxOf(DATA(this.app), S.sheet.box); b.kind = arg; b.v = arg === 'num' ? (+b.v || 0) : arg === 'yes' ? !!b.v && b.v !== '0' : String(b.v ?? ''); S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'boxYes': { this.snap(); const b = boxOf(DATA(this.app), S.sheet.box); b.v = !b.v; S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'boxDel': { this.snap(); const d = DATA(this.app); d.boxes = d.boxes.filter(b => b.name !== S.sheet.box); S.sheet = { k: 'data', still: true }; this.paint(['sheet', 'cv']); return this.toast(this.t('deleted'), true); }
      case 'listDel': { this.snap(); const d = DATA(this.app); d.lists = d.lists.filter(l => l.name !== S.sheet.list); S.sheet = { k: 'data', still: true }; this.paint(['sheet', 'cv']); return this.toast(this.t('deleted'), true); }
      case 'listTick': { this.snap(); const l = listOf(DATA(this.app), S.sheet.list); l.tick = !l.tick; S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'rowDone': { this.snap(); const l = listOf(DATA(this.app), S.sheet.list), r = l.rows.find(x => x.id === arg); r.done = !r.done; S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'rowDel': { this.snap(); const l = listOf(DATA(this.app), S.sheet.list); l.rows = l.rows.filter(x => x.id !== arg); S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'rowAdd': { this.snap(); const l = listOf(DATA(this.app), S.sheet.list); l.rows.push({ id: 'r' + nid() }); S.sheet.still = true; this.paint(['sheet', 'cv']); const ins = this.screen.querySelectorAll('.tbl .td input'); const last = [...ins].slice(-l.cols.length)[0]; if (last) last.focus(); return; }
      case 'colAdd': { this.snap(); const l = listOf(DATA(this.app), S.sheet.list); l.cols.push({ n: this.uniqueName(S.lang === 'hi' ? 'खाना' : 'Column', l.cols.map(c => c.n)), kind: 'text' }); S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'colKind': { this.snap(); const d = DATA(this.app), l = listOf(d, S.sheet.list), c = l.cols[+arg], others = d.lists.filter(x => x !== l); const order = ['text', 'num', 'date', 'photo', ...(others.length ? ['link'] : [])]; c.kind = order[(order.indexOf(c.kind) + 1) % order.length]; if (c.kind === 'link') c.to = others[0].name; else delete c.to; S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'boxNewFor': { this.snap(); const base = String(el.text || this.t(el.type)).replace(/[…?.:#₹]/g, '').trim().split(/\s+/).slice(0, 2).join(' ') || 'Box'; const b = this.newBox(base, BOX_KIND[el.type]); el.box = b.name; S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      case 'listNewFor': { this.snap(); const l = el.type === 'chart' ? this.newList('Money', [{ n: 'Item', kind: 'text' }, { n: 'Rupees', kind: 'num' }], [{ id: 'r' + nid(), Item: 'Tea', Rupees: 40 }, { id: 'r' + nid(), Item: 'Milk', Rupees: 60 }]) : this.newList(); el.list = l.name; el.title = el.sub = el.col = el.by = null; S.sheet.still = true; return this.paint(['sheet', 'cv']); }
      default: return this.actMore ? this.actMore(a, arg, t) : undefined;
      case 'tokAdd': { this.snap(); el.text += arg; const ta = this.screen.querySelector('#txt'); if (ta) ta.value = el.text; return this.paint('cv'); }
    }
  }
  defaultsFor(type) {
    const dark = this.isDarkBg(), c = dark ? '#FFFFFF' : '#111114';
    if (type === 'text') return { color: c, text: this.S.lang === 'hi' ? 'यहाँ लिखो' : 'Your words' };
    if (type === 'button') return dark ? { bg: '#FFFFFF', color: '#111114' } : {};
    if (['counter', 'timer', 'clock', 'compass', 'check', 'switch', 'slider'].includes(type)) return { color: c };
    if (['input', 'numIn', 'date', 'choice'].includes(type)) return dark ? { color: '#FFFFFF', bg: 'rgba(255,255,255,.14)' } : {};
    if (type === 'list') return dark ? { bg: 'rgba(255,255,255,.1)', color: '#FFFFFF' } : { bg: '#F5F5F7' };
    if (type === 'chart') return dark ? { color: '#5BC0BE' } : {};
    return {};
  }
  /* new parts come connected: an Ask part gets its own box, a List/Chart gets a list */
  wire(n) {
    const d = DATA(this.app), hi = this.S.lang === 'hi';
    if (ASKS.includes(n.type)) { const base = { input: hi ? 'लिखा' : 'Words', numIn: hi ? 'रकम' : 'Amount', check: hi ? 'टिक' : 'Ticked', switch: hi ? 'चालू' : 'On', slider: hi ? 'लेवल' : 'Level', choice: hi ? 'चुना' : 'Choice', date: hi ? 'तारीख' : 'Date', stars: hi ? 'स्टार' : 'Stars', photoIn: hi ? 'फ़ोटो' : 'Photo' }[n.type]; n.box = this.newBox(base, BOX_KIND[n.type]).name; }
    if (n.type === 'progress') n.box = (d.boxes.find(b => b.kind === 'num') || this.newBox('Score', 'num')).name;
    if (n.type === 'map') n.box = (boxOf(d, 'Place') || this.ensureBox('Place', 'text')).name;
    if (n.type === 'list') n.list = (d.lists[0] || this.newList(hi ? 'नोट्स' : 'Notes', [{ n: 'Note', kind: 'text' }], [{ id: 'r' + nid(), Note: hi ? 'पहला नोट' : 'First note' }, { id: 'r' + nid(), Note: hi ? 'दूसरा नोट' : 'Second note' }])).name;
    if (n.type === 'chart') n.list = (d.lists.find(l => l.cols.some(c => c.kind === 'num')) || this.newList('Money', [{ n: 'Item', kind: 'text' }, { n: 'Rupees', kind: 'num' }], [{ id: 'r' + nid(), Item: 'Tea', Rupees: 40 }, { id: 'r' + nid(), Item: 'Milk', Rupees: 60 }, { id: 'r' + nid(), Item: 'Bread', Rupees: 30 }])).name;
  }
  autoMap(listName) { const d = DATA(this.app), l = listOf(d, listName), m = {}; if (l) l.cols.forEach(c => { const b = boxOf(d, c.n); if (b) m[c.n] = b.name; }); return m; }
  actDefaults(a) {
    const d = DATA(this.app), hi = this.S.lang === 'hi', num = d.boxes.find(b => b.kind === 'num');
    if (a.k === 'notify') a.v = hi ? 'पानी पीने का समय 💧' : 'Time for a break ☕';
    if (a.k === 'share') a.v = hi ? 'देखो मैंने क्या बनाया!' : 'Look what I made!';
    if (a.k === 'place') a.box = (boxOf(d, 'Place') || this.ensureBox('Place', 'text')).name;
    if (a.k === 'setBox') { const b = num || d.boxes[0] || this.newBox('Score', 'num'); a.box = b.name; a.op = b.kind === 'num' ? 'add' : b.kind === 'yes' ? 'flip' : 'set'; a.v = b.kind === 'num' ? '1' : ''; }
    if (a.k === 'addRow') { const l = d.lists[0] || this.newList(); a.list = l.name; a.map = this.autoMap(l.name); if (!Object.keys(a.map).length && d.boxes[0]) a.map[l.cols[0].n] = d.boxes[0].name; a.clear = true; }
    if (a.k === 'clearList') a.list = (d.lists[0] || this.newList()).name;
    if (a.k === 'random') { a.box = (num || this.newBox('Number', 'num')).name; a.from = 1; a.to = 6; }
    if (a.k === 'check') { const b = (this.el && this.el.box && boxOf(d, this.el.box)) || d.boxes[0] || this.newBox('Score', 'num'); a.box = b.name; a.op = b.kind === 'num' ? 'more' : 'is'; a.v = b.kind === 'num' ? '5' : b.kind === 'yes' ? 'Yes' : ''; a.yes = []; a.no = []; }
    if (a.k === 'repeat') { a.v = 3; a.do = []; }
    if (a.k === 'wait') a.v = 1;
    if (this.actDefaultsMore) this.actDefaultsMore(a);
    if (a.k === 'showHide') { const e = this.pg.els.find(q => q !== this.el); a.el = e ? e.id : null; a.name = e ? (e.text ? String(e.text).split('\n')[0].slice(0, 14) : e.emoji || this.t(e.type)) : ''; a.v = 'toggle'; }
  }
  place(n) { // new things go under what's already there (like writing down a page); if full, near the middle
    const h = n.h || 50, els = this.pg.els;
    const bottom = els.length ? Math.max(...els.map(e => e.y + (e.type === 'text' ? Math.max(40, e.size * 1.3 * (String(e.text).split('\n').length)) : e.h))) : 40;
    n.x = Math.round((CW - n.w) / 2);
    const PH = this.pgH() - (this.app.tabs && !this.pg.popup ? 64 : 0);
    if (bottom + 14 + h <= PH - 12) n.y = Math.round(bottom + 14);
    else { const k = els.length % 4; n.x += k % 2 ? 10 : 0; n.y = Math.max(20, Math.round((PH - h) / 2) - 40 + k * 14); }
  }
  pop(id) { const e = this.screen.querySelector(`.el[data-id="${id}"] .in`); if (e) { e.classList.add('an-pop'); setTimeout(() => e.classList.remove('an-pop'), 700); } }
  focusTxt() { setTimeout(() => { const ta = this.screen.querySelector('#txt'); if (ta) { ta.focus(); ta.select(); } }, 60); }

  /* ---------- input: typing, sliders, files ---------- */
  onInput(e) {
    if (this.S.screen === 'play') return this.playInput(e, false);
    const k = e.target.dataset.in; if (!k) return; const el = this.el, v = e.target.value;
    if (!this.typing) { this.snap(); this.typing = true; clearTimeout(this.tyT); }
    clearTimeout(this.tyT); this.tyT = setTimeout(() => { this.typing = false; this.paint('top'); }, 600);
    if (k === 'text') { el.text = v; return this.paint('cv'); }
    if (k === 'size') { const r = e.target; r.style.setProperty('--p', (v - r.min) / (r.max - r.min) * 100 + '%'); this.screen.querySelector('#sizeV').textContent = v;
      if (el.type === 'sticker') { const c = { x: el.x + el.w / 2, y: el.y + el.h / 2 }; el.w = el.h = +v; el.x = c.x - v / 2; el.y = c.y - v / 2; } else el.size = +v; return this.paint('cv'); }
    if (k === 'radius') { const r = e.target; r.style.setProperty('--p', v / r.max * 100 + '%'); el.radius = +v; return this.paint('cv'); }
    if (k.startsWith('color:')) { el[k.slice(6)] = v; return this.paint(['cv', 'tb']); }
    if (k === 'bg') { this.pg.bg = v; return this.paint('cv'); }
    if (k === 'name') { this.app.name = v || 'My app'; return; }
    if (k.startsWith('act:')) { this.tapTarget()[this.S.sheet.idx][k.slice(4)] = v; return; }
    if (k.startsWith('actmap:')) { const x = this.tapTarget()[this.S.sheet.idx]; (x.map || (x.map = {}))[k.slice(7)] = v; return; }
    if (k === 'options') { el.options = v.split('\n').map(o => o.trim()).filter(Boolean).slice(0, 6); if (!el.options.length) el.options = ['Option 1']; el.h = Math.max(el.h, el.options.length * 52); return this.paint('cv'); }
    if (k === 'dailyAt') { this.app.tricks.dailyAt = v; return; }
    const d = DATA(this.app), sh = this.S.sheet;
    if (k === 'boxV') { const b = boxOf(d, sh.box); b.v = b.kind === 'num' ? (v === '' ? '' : +v || 0) : v; return this.paint('cv'); }
    if (k.startsWith('cell:')) { const [, rid, ...cn] = k.split(':'), col = cn.join(':'), l = listOf(d, sh.list), r = l.rows.find(x => x.id === rid), c = l.cols.find(x => x.n === col); r[col] = c && c.kind === 'num' && v !== '' ? +v || 0 : v; return this.paint('cv'); }
    if (this.inputMore) return this.inputMore(k, v, e);
  }
  playInput(e, committed) {
    const t = e.target, id = t.dataset.pid, rt = this.S.rt; if (!rt) return;
    if (this.playInputMore && this.playInputMore(e, committed)) return;
    if (rt.bad && id) delete rt.bad[id];
    if (t.dataset.pfile) {
      const f = t.files && t.files[0]; if (!f || !committed) return; const el = rt.app.pages[rt.page].els.find(x => x.id === t.dataset.pfile);
      const b = boxOf(DATA(rt.app), el.box); if (b) b.v = URL.createObjectURL(f); this.refreshPlay(true); return this.run(el.acts);
    }
    if (!id) return; const el = rt.app.pages[rt.page].els.find(x => x.id === id); if (!el) return;
    const b = boxOf(DATA(rt.app), el.box) || (DATA(rt.app).boxes.push({ name: el.box, kind: BOX_KIND[el.type], v: '' }), boxOf(DATA(rt.app), el.box));
    const v = t.value;
    if (el.type === 'slider') { b.v = +v; t.style.setProperty('--p', (v - el.min) / (el.max - el.min) * 100 + '%'); const lb = t.parentNode.querySelector('.row b'); if (lb) lb.textContent = nfmt(v); }
    else if (el.type === 'numIn') b.v = v === '' ? '' : (isFinite(+v) ? +v : v);
    else b.v = v;
    if (el.type === 'date') { this.refreshPlay(true); }
    else this.refreshPlay();
    if (committed && el.acts.length) this.run(el.acts);
  }
  onChange(e) {
    if (this.S.screen === 'play') return this.playInput(e, true);
    const k = e.target.dataset.in || '';
    if (k === 'boxName') { const sh = this.S.sheet, n = e.target.value.trim(); if (n && !boxOf(DATA(this.app), n)) { this.snap(); boxOf(DATA(this.app), sh.box).name = n; this.renameBox(sh.box, n); sh.box = n; } sh.still = true; return this.paint(['sheet', 'cv']); }
    if (k === 'listName') { const sh = this.S.sheet, n = e.target.value.trim(); if (n && !listOf(DATA(this.app), n)) { this.snap(); listOf(DATA(this.app), sh.list).name = n; this.renameList(sh.list, n); sh.list = n; } sh.still = true; return this.paint(['sheet', 'cv']); }
    if (k.startsWith('colName:')) { const sh = this.S.sheet, l = listOf(DATA(this.app), sh.list), c = l.cols[+k.slice(8)], o = c.n, n = e.target.value.trim(); if (n && !l.cols.some(x => x.n === n)) { this.snap(); c.n = n; l.rows.forEach(r => { r[n] = r[o]; delete r[o]; }); this.walkEls(el => { if (el.list === l.name) ['title', 'sub', 'col', 'by'].forEach(p => { if (el[p] === o) el[p] = n; }); }); this.walkActs(a => { if (a.list === l.name && a.map && o in a.map) { a.map[n] = a.map[o]; delete a.map[o]; } }); } sh.still = true; return this.paint(['sheet', 'cv']); }
    if (k === 'name') this.paint('top');
    if (k.startsWith('file:')) {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const url = URL.createObjectURL(f); this.act(k.slice(5), url);
    }
  }
  onDbl(e) { const n = e.target.closest('.el'); if (!n || this.S.screen !== 'editor') return; const el = this.pg.els.find(x => x.id === n.dataset.id); if (el && (el.type === 'text' || el.type === 'button')) { this.S.sel = el.id; this.S.sheet = { k: 'text' }; this.paint('all'); this.focusTxt(); } }

  /* ---------- input: drag + resize on the canvas; taps in play ---------- */
  onDown(e) {
    const S = this.S;
    if (S.screen === 'play') {
      const n = e.target.closest('.el'); if (!n || S.dialog) return;
      const rt = S.rt, d = DATA(rt.app), el = rt.app.pages[rt.page].els.find(x => x.id === n.dataset.id); if (!el) return;
      const t = e.target;
      if (t.closest('input, label, select')) return; // the phone's own keyboard / picker handles these
      const ae = document.activeElement; if (ae && this.screen.contains(ae) && ae.tagName === 'INPUT') ae.blur(); // keyboard closes first, like on a phone
      const tick = t.closest('[data-ptick]'), del = t.closest('[data-pdel]');
      if (tick || del) {
        const [, rid] = (tick || del).dataset[tick ? 'ptick' : 'pdel'].split('|'), l = listOf(d, el.list); if (!l) return;
        if (tick) { const r = l.rows.find(x => x.id === rid); r.done = !r.done; try { navigator.vibrate && navigator.vibrate(10); } catch (_) {} if (r.done) playSound('ding'); }
        else { const row = (del).closest('.row'); if (row) row.classList.add('gone'); return setTimeout(() => { l.rows = l.rows.filter(x => x.id !== rid); this.refreshPlay(true); }, 220); }
        return this.refreshPlay(true);
      }
      const pid = t.closest('[data-pid]');
      if (rt.bad) delete rt.bad[el.id];
      if (pid && this.tapPart && this.tapPart(el, pid)) return;
      const rowEl = t.closest('[data-row]');
      if (rowEl && el.type === 'list') { if (!el.acts.length) return; const l = listOf(d, el.list), row = l && l.rows.find(x => x.id === rowEl.dataset.row.split('|')[1]); if (row) { rowEl.classList.add('tapped'); this.run(el.acts, 0, { list: l, row }); } return; }
      if (pid && ['check', 'switch', 'choice', 'stars'].includes(el.type)) {
        const b = boxOf(d, el.box) || (d.boxes.push({ name: el.box, kind: BOX_KIND[el.type], v: '' }), boxOf(d, el.box));
        if (el.type === 'check' || el.type === 'switch') b.v = !b.v;
        else if (el.type === 'choice') b.v = pid.dataset.opt;
        else b.v = +pid.dataset.opt;
        try { navigator.vibrate && navigator.vibrate(8); } catch (_) {}
        this.refreshPlay(true);
        if (el.acts.length) this.run(el.acts);
        return;
      }
      if (el.acts && el.acts.length) this.run(el.acts);
      return;
    }
    if (S.screen !== 'editor') return;
    const cv = e.target.closest('#cv'); if (!cv || e.target.closest('.tabs, .cv-top')) return;
    const scale = cv.getBoundingClientRect().width / CW;
    const node = e.target.closest('.el');
    if (!node) { if (S.sel || S.sheet) { S.sel = null; S.sheet = null; this.paint('all'); } return; }
    const el = this.pg.els.find(x => x.id === node.dataset.id); if (!el) return;
    e.preventDefault();
    const resizing = !!e.target.closest('[data-rs]');
    const wasSel = S.sel === el.id;
    if (!wasSel) {
      S.sel = el.id; S.coach = false;
      if (S.sheet && !['tap', 'anim', 'color', 'font', 'size'].includes(S.sheet.k)) S.sheet = null;
      if (S.sheet) S.sheet.still = true;
      this.screen.querySelectorAll('#cv .el').forEach(x => x.classList.remove('sel'));
      this.paint(['cv', 'tb', 'sheet']); const c = this.screen.querySelector('.coach'); if (c) c.remove();
    }
    const start = { x: e.clientX, y: e.clientY, ex: el.x, ey: el.y, ew: el.w, eh: el.h, size: el.size };
    let moved = false, snapped = false;
    const gv = () => this.screen.querySelector('#cv .guide.v'), gh = () => this.screen.querySelector('#cv .guide.h');
    const nodeNow = () => this.screen.querySelector(`#cv .el[data-id="${el.id}"]`);
    const mv = ev => {
      const dx = (ev.clientX - start.x) / scale, dy = (ev.clientY - start.y) / scale;
      if (!moved && Math.hypot(dx, dy) < 3) return;
      if (!moved) { this.snap(); moved = true; }
      const nd = nodeNow(); if (!nd) return;
      if (resizing) {
        if (el.type === 'sticker') { const s = Math.max(24, Math.max(start.ew + dx, start.eh + dy)); el.w = el.h = s; }
        else if (el.type === 'text') { const w = Math.max(40, start.ew + dx); el.size = Math.max(8, Math.round(start.size * w / start.ew)); el.w = w; }
        else { el.w = Math.max(24, start.ew + dx); el.h = Math.max(24, start.eh + dy); if (start.size) el.size = Math.max(8, Math.round(start.size * Math.min(el.w / start.ew, el.h / start.eh))); }
        nd.outerHTML = elHTML(el, 'edit', { sel: el.id, lang: S.lang, data: DATA(this.app) });
      } else {
        let x = start.ex + dx, y = start.ey + dy;
        const h = el.type === 'text' ? nd.offsetHeight : el.h;
        const cx = x + el.w / 2, cy = y + h / 2;
        const sx = Math.abs(cx - CW / 2) < 6, sy = Math.abs(cy - CH / 2) < 6;
        if (sx) x = CW / 2 - el.w / 2; if (sy) y = CH / 2 - h / 2;
        gv().classList.toggle('show', sx); gh().classList.toggle('show', sy);
        if ((sx || sy) && !snapped) { try { navigator.vibrate && navigator.vibrate(8); } catch (_) {} }
        snapped = sx || sy;
        x = Math.max(-el.w + 30, Math.min(CW - 30, x)); y = Math.max(-h + 30, Math.min(this.pgH() - 30, y));
        el.x = Math.round(x); el.y = Math.round(y);
        nd.style.left = el.x + 'px'; nd.style.top = el.y + 'px';
      }
    };
    const up = () => {
      window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
      gv() && gv().classList.remove('show'); gh() && gh().classList.remove('show');
      if (moved) { this.justDragged = true; setTimeout(() => this.justDragged = false, 50); this.paint(['top', 'cv']); }
    };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
  }
}
