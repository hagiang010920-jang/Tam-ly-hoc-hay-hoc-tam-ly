// Bầu trời tâm trí: 93 khái niệm là 93 ngôi sao trên một quả cầu thiên văn. Mỗi bài là một chòm sao mang hình biểu tượng của bài.
// Sao sáng theo số lần nhớ đúng (S.c), mờ dần khi quá hạn ôn. Hình chòm và cách xếp do trang tự nghĩ ra, có nhãn trên trang.
// CHOM[bài] = { ten, p: [[x, y]…] đúng thứ tự thẻ trong CARDS, e: các cặp nối }
const ring = (n, a = 0) => Array.from({ length: n }, (_, i) => [i, (i + 1) % n].map(x => x + a));
const line = (...p) => p.slice(1).map((x, i) => [p[i], x]);
const CHOM = [,
{ ten: 'Đồng Hồ', p: [[0, .8], [.57, .57], [.8, 0], [.57, -.57], [0, -.8], [-.57, -.57], [-.8, 0], [-.57, .57], [0, 1.25], [0, 0]], e: [...ring(8), [0, 8], [9, 0], [9, 2]] },
{ ten: 'Tảng Băng', p: [[0, 1.1], [.38, .62], [-.42, .5], [-.95, 0], [-.35, 0], [.3, 0], [.95, 0], [.72, -.5], [-.7, -.55], [.3, -1.15], [-.28, -.95], [0, -.5]], e: [[0, 1], [0, 2], [2, 3], [1, 6], [3, 4], [4, 5], [5, 6], [6, 7], [7, 9], [9, 10], [10, 8], [8, 3], [4, 11], [11, 5], [11, 9]] },
{ ten: 'Mái Đầu', p: [[-.5, -1.1], [-.55, -.55], [-.9, .05], [-.7, .75], [-.05, 1.1], [.6, .8], [.8, .2], [1.08, -.28], [.78, -.45], [.62, -.85], [.15, -1.1], [-.02, .3]], e: [...line(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10), [11, 3], [11, 5], [11, 6]] },
{ ten: 'Ngọn Đèn', p: [[0, 1.25], [0, .85], [-.75, .2], [.75, .2], [0, .02], [-1.05, -.85], [-.52, -1], [0, -1.08], [.52, -1], [1.05, -.85]], e: [[0, 1], [1, 2], [1, 3], [2, 4], [4, 3], [2, 5], [4, 7], [3, 9], [4, 6], [4, 8]] },
{ ten: 'Con Mắt', p: [[-1.2, 0], [-.65, .5], [0, .68], [.65, .5], [1.2, 0], [.65, -.5], [0, -.66], [-.65, -.5], [0, 0], [-.35, 1.15], [.42, 1.15]], e: [...ring(8), [1, 9], [3, 10], [8, 2], [8, 6]] },
{ ten: 'Trang Ký Ức', p: [[-1, .75], [-.3, 1], [0, .72], [.3, 1], [1, .75], [1, -.7], [.3, -.45], [0, -.72], [-.3, -.45], [-1, -.7], [-.6, .2], [.6, .2], [0, 0]], e: [...line(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0), [2, 12], [12, 7], [10, 12], [12, 11]] },
{ ten: 'Trái Tim', p: [[0, .5], [.35, .95], [.85, .9], [1.1, .4], [.85, -.15], [.45, -.65], [0, -1.1], [-.45, -.65], [-.85, -.15], [-1.1, .4], [-.85, .9], [-.35, .95]], e: ring(12) },
{ ten: 'Đôi Bạn', p: [[-.6, .55], [-.3, .22], [-.6, -.1], [-.9, .22], [-1.1, -.95], [-.15, -.95], [.6, .55], [.9, .22], [.6, -.1], [.3, .22], [1.1, -.95], [.15, -.95], [0, 1.15]], e: [...ring(4), [2, 4], [2, 5], ...ring(4, 6), [8, 10], [8, 11], [0, 12], [6, 12]] }];

const V3 = { dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm: a => { const l = Math.hypot(...a); return a.map(x => x / l); } };
const TAM = CHOM.map((c, i) => { if (!c) return; const lon = (i - 1) * Math.PI / 4, lat = (i % 2 ? .4 : -.4); return { lon, lat, v: [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)] }; });
const SAO = LESSONS.flatMap(l => { const c = CHOM[l.n], t = TAM[l.n], u = V3.norm(V3.cross([0, 1, 0], t.v)), w = V3.cross(t.v, u);
  return CARDS.filter(x => x[1] === l.n).map((x, i) => ({ id: x[0], n: l.n, i, v: V3.norm(t.v.map((k, j) => k + .29 * (c.p[i][0] * u[j] + c.p[i][1] * w[j]))) })); });
const SAO_BY = Object.fromEntries(SAO.map(s => [s.id, s]));
// Độ sáng 0..1: hộp nhớ càng cao càng sáng; quá hạn ôn thì mờ dần trong hai tuần
const sang = id => { const c = S.c[id]; if (!c) return 0; const late = Math.max(0, (Date.now() - c[1]) / 864e5); return (.25 + .15 * c[0]) * (1 - .55 * Math.min(1, late / 14)); };

function skyHtml() { const d = dueCards().length, n = nextL(), any = Object.keys(S.r).length;
  return `<section class="troi" aria-label="Bầu trời tâm trí"><canvas id="cau" aria-hidden="true"></canvas><div class="wrap"><div class="loi"><h1>Trong đầu bạn có cả <i>một bầu trời</i></h1>
  <p>93 khái niệm tâm lý học là 93 ngôi sao. Nhớ được khái niệm nào, ngôi sao ấy sáng lên. Lâu không ôn, nó mờ dần.</p>
  <div class="row">${n ? `<a class="btn" href="#bai-${n.n}">${any ? `Học tiếp bài ${n.n}` : 'Bắt đầu bài 1'}</a>` : ''}${d ? `<a class="btn alt" href="#on-tap">Ôn ${d} sao sắp mờ</a>` : `<button class="btn alt" id="thap">Chơi Thắp sao</button>`}</div><p class="sm" id="dem"></p></div>
  <div class="the" id="the" role="status" hidden></div>
  <div class="choms" role="group" aria-label="Chọn chòm sao">${LESSONS.map(l => `<button data-n="${l.n}" aria-pressed="false">${CHOM[l.n].ten}</button>`).join('')}</div><p class="chu">Tên và hình chòm sao do trang tự đặt cho dễ nhớ, không phải chòm sao thật trên trời. Độ sáng tính theo số lần bạn nhớ đúng và ngày hẹn ôn.</p></div></section>`; }

function sky(el) {
  const cv = $('#cau', el), box = $('.troi', el), g = cv.getContext('2d'), card = $('#the', el), chips = $$('.choms button', el), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W, H, R, cx, cy, yaw = .35, pitch = -.12, zoom = 1, aim = null, focus = 0, pick = null, hover = null, drag = null, vy = 0, game = null, raf = 0, seen = true, shown = [], last = 0, flash = {};
  // Bụi sao nền: ngẫu nhiên nhưng cố định, chỉ để trang trí
  let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647; const BUI = Array.from({ length: 420 }, () => { const z = rnd() * 2 - 1, a = rnd() * 6.283, r = Math.sqrt(1 - z * z); return { v: [r * Math.cos(a), z, r * Math.sin(a)], s: .4 + rnd() * .9, k: .8 + rnd() * .75 }; });
  const size = () => { const b = box.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = W > 860; R = wide ? Math.min(W * .27, H * .39) : Math.min(W * .43, 230); cx = wide ? W * .69 : W / 2; cy = wide ? H * .48 : box.classList.contains('gan') ? Math.min(W * .4, 170) + 14 : $('.loi', el).offsetTop + $('.loi', el).offsetHeight + R * 1.16; kick(); };
  const rot = v => { const c = Math.cos(yaw), s = Math.sin(yaw), x = v[0] * c - v[2] * s, z = v[0] * s + v[2] * c, d = Math.cos(pitch), t = Math.sin(pitch); return [x, v[1] * d - z * t, v[1] * t + z * d]; };
  const pj = v => { const [x, y, z] = rot(v), k = R * zoom * (1 + z * .16); return { x: cx + x * k, y: cy - y * k, z }; };
  const circle = (fn, st, w, dash) => { g.lineWidth = w; let on = false, back = null; for (const side of [0, 1]) { g.beginPath(); on = false; for (let i = 0; i <= 96; i++) { const p = pj(fn(i / 96 * 6.28319)); if ((p.z > 0) === !!side) { on ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); on = true; } else on = false; } g.strokeStyle = st; g.globalAlpha = side ? .5 : .16; g.setLineDash(dash || []); g.stroke(); } g.setLineDash([]); g.globalAlpha = 1; };
  const GOLD = '#d3b48d', IVORY = '#f3efe6', SILVER = '#9ba3a9';
  function draw(t) { g.clearRect(0, 0, W, H);
    const gl = g.createRadialGradient(cx, cy, 0, cx, cy, R * zoom * 1.35); gl.addColorStop(0, '#39352f'); gl.addColorStop(.72, '#272829'); gl.addColorStop(1, '#17191b00'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    for (const b of BUI) { const p = pj(b.v.map(x => x * b.k)); g.globalAlpha = p.z > 0 ? .5 : .2; g.fillStyle = SILVER; g.fillRect(p.x, p.y, b.s, b.s); } g.globalAlpha = 1;
    // Khung cầu thiên văn
    circle(a => [Math.sin(a), 0, Math.cos(a)], SILVER, .8); circle(a => [Math.sin(a) * .92, Math.sin(a) * .39, Math.cos(a)], GOLD, 1); for (const m of [0, 1, 2, 3]) circle(a => [Math.sin(a) * Math.sin(m * .7854), Math.cos(a), Math.sin(a) * Math.cos(m * .7854)], SILVER, .45, [1, 5]);
    g.strokeStyle = GOLD; g.globalAlpha = .75; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, R * zoom * 1.12, 0, 7); g.stroke(); g.globalAlpha = .4; g.lineWidth = .8; g.beginPath(); for (let i = 0; i < 72; i++) { const a = i / 72 * 6.28319, q = R * zoom * 1.12, l = i % 9 ? 5 : 11; g.moveTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); g.lineTo(cx + Math.cos(a) * (q + l), cy + Math.sin(a) * (q + l)); } g.stroke(); g.globalAlpha = 1;
    const P = SAO.map(s => ({ s, ...pj(s.v), b: sang(s.id) })), at = {}; P.forEach(p => { (at[p.s.n] ||= [])[p.s.i] = p; });
    for (const l of LESSONS) { const A = at[l.n], z = pj(TAM[l.n].v).z, f = focus === l.n; for (const [a, b] of CHOM[l.n].e) { const p = A[a], q = A[b], lit = Math.min(p.b, q.b); g.strokeStyle = lit > .3 ? GOLD : SILVER; g.globalAlpha = (z > 0 ? (f ? .75 : focus ? .2 : .42) : .1); g.lineWidth = lit > .3 ? 1.2 : .8; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); } }
    g.globalAlpha = 1; shown = [];
    for (const p of [...P].sort((a, b) => a.z - b.z)) { const c = S.c[p.s.id], due = c && c[1] <= Date.now(), near = p.z > 0, dim = near ? (focus && focus !== p.s.n ? .35 : 1) : .18, tw = still ? 1 : 1 + .16 * Math.sin(t / 620 + p.s.i * 2 + p.s.n), r = (1.9 + p.b * 2.4) * (zoom > 1.2 ? 1.5 : 1) * tw;
      if (near) shown.push(p);
      if (p.b > 0 || flash[p.s.id] === 1) { const h = r * (4 + p.b * 5), q = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, h); q.addColorStop(0, '#e9cfa6'); q.addColorStop(.25, '#d3b48d88'); q.addColorStop(1, '#d3b48d00'); g.globalAlpha = dim * (.35 + p.b * .65); g.fillStyle = q; g.beginPath(); g.arc(p.x, p.y, h, 0, 7); g.fill(); g.globalAlpha = dim; g.fillStyle = IVORY; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill(); }
      else { g.globalAlpha = dim; g.fillStyle = '#25282a'; g.strokeStyle = near ? '#c9cdcf' : SILVER; g.lineWidth = 1.1; g.beginPath(); g.arc(p.x, p.y, r + .9, 0, 7); g.fill(); g.stroke(); }
      if (due && near) { g.globalAlpha = dim * .8; g.strokeStyle = GOLD; g.lineWidth = 1; g.beginPath(); g.arc(p.x, p.y, r + 6, 0, 7); g.stroke(); }
      if (p.s.id === pick || p.s.id === hover) { g.globalAlpha = 1; g.strokeStyle = IVORY; g.lineWidth = 1.3; g.beginPath(); g.arc(p.x, p.y, r + 9, 0, 7); g.stroke(); } }
    g.globalAlpha = 1; g.textAlign = 'center';
    if (!focus && !game) for (const l of LESSONS) { const p = pj(TAM[l.n].v), low = Math.max(...at[l.n].map(q => q.y)); if (p.z < .3) continue; g.globalAlpha = Math.min(1, (p.z - .3) * 3); g.fillStyle = IVORY; g.font = `italic 500 ${W > 860 ? 21 : 18}px "Cormorant Garamond",Georgia,serif`; g.fillText(CHOM[l.n].ten, p.x, low + 24); }
    g.globalAlpha = 1; g.font = '400 13px "Be Vietnam Pro",sans-serif'; const put = [], label = (p, txt, strong) => { const w = g.measureText(txt).width; let y = p.y - 14; const x = Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, p.x)), hit = yy => put.some(b => Math.abs(b.x - x) < (b.w + w) / 2 + 6 && Math.abs(b.y - yy) < 17); if (hit(y)) y = p.y + 25; if (hit(y) && !strong) return; put.push({ x, y, w }); if (strong) { g.fillStyle = '#17191bdd'; g.beginPath(); g.roundRect(x - w / 2 - 8, y - 15, w + 16, 22, 11); g.fill(); } g.fillStyle = strong ? IVORY : '#d9d6cf'; g.fillText(txt, x, y); };
    const say = game ? game.opt : focus ? SAO.filter(s => s.n === focus).map(s => s.id) : [], H1 = [pick, hover].filter(x => x && !(game && !game.opt.includes(x)));
    for (const id of new Set([...H1, ...say])) { const p = P.find(q => q.s.id === id); if (p.z > .1) label(p, byId[id][2], H1.includes(id) || !!game); } }
  const near = d => ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  function tick(t) { raf = 0; const dt = Math.min(50, t - last || 16); last = t; let move = !still;
    if (aim) { const k = still ? 1 : 1 - Math.exp(-dt / 190), dy = near(aim.yaw - yaw); yaw += dy * k; pitch += (aim.pitch - pitch) * k; zoom += (aim.zoom - zoom) * k; if (Math.abs(dy) + Math.abs(aim.pitch - pitch) + Math.abs(aim.zoom - zoom) < .003) aim = null; move = true; }
    else if (!drag && !focus && !pick && !game) { yaw += vy * dt; vy *= .95; if (!still && Math.abs(vy) < .0001) yaw -= dt * .00006; }
    draw(t); if (move && seen) kick(); }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const face = (v, z) => { aim = { yaw: Math.atan2(v[0], v[2]), pitch: Math.asin(v[1]), zoom: z }; kick(); };
  const big = () => W > 860 ? 1.9 : 1.75;
  const mode = () => { chips.forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === focus)); const on = !!(focus || game), was = box.classList.contains('gan'); box.classList.toggle('gan', on); if (on && !was && W <= 860) box.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); };
  const count = () => { const k = SAO.filter(s => S.c[s.id]?.[0]).length, due = dueCards().length; $('#dem', el).textContent = `${k}/93 sao đã sáng${due ? `, ${due} sao cần ôn` : ''}. Kéo để xoay bầu trời, chạm vào sao để đọc.`; };
  const close = () => { card.hidden = true; pick = null; game = null; focus = 0; aim = { yaw, pitch: -.12, zoom: 1 }; mode(); kick(); };
  function chom(n) { game = null; focus = n; pick = null; face(TAM[n].v, big()); mode(); const l = LESSONS[n - 1], cs = SAO.filter(s => s.n === n), ok = cs.filter(s => boxOf(s.id)).length;
    card.hidden = false; card.innerHTML = `<h2>${CHOM[n].ten}</h2><p>Bài ${n}: ${l.name}. ${ok}/${cs.length} sao đã sáng.</p><div class="row"><a class="btn" href="#bai-${n}">Vào bài ${n}</a><button class="btn alt" data-a="thap">Thắp sao</button><button class="lk" data-a="dau">Đọc từng sao</button><button class="lk" data-a="x">Nhìn cả bầu trời</button></div>`; }
  function star(id) { game = null; const s = SAO_BY[id], c = byId[id], cs = SAO.filter(x => x.n === s.n); pick = id; focus = s.n; face(TAM[s.n].v, big()); mode(); const st = state(id);
    card.hidden = false; card.innerHTML = `<h2>${c[2]}</h2><p>${c[3]}</p><p class="sm">${pg(id)}. ${st || 'Chưa gặp'}, thuộc bài ${s.n}.</p><div class="row"><button class="btn alt" data-a="tr" data-id="${cs[(s.i + cs.length - 1) % cs.length].id}">Sao trước</button><button class="btn alt" data-a="tr" data-id="${cs[(s.i + 1) % cs.length].id}">Sao sau</button><a class="lk" href="#bai-${s.n}">Đọc bài ${s.n}</a><button class="lk" data-a="x">Nhìn cả bầu trời</button></div>`; }
  // Thắp sao: đọc định nghĩa, chạm đúng ngôi sao trong bốn sao được gọi tên
  function thap(n) { const pool = weakFirst(SAO.filter(s => !n || s.n === n), s => s.id, 8); let i = 0, ok = 0;
    const next = () => { flash = {}; if (i >= pool.length) { game = null; pick = null; card.innerHTML = `<h2>${ok}/${pool.length} sao vừa sáng</h2><p>${ok === pool.length ? 'Bạn nhớ đúng cả lượt.' : 'Những sao chưa sáng sẽ quay lại sớm trong phần Ôn tập.'}</p><div class="row"><button class="btn" data-a="thap" data-n="${n || 0}">Chơi tiếp</button><button class="lk" data-a="x">Nhìn cả bầu trời</button></div>`; $('button', card).focus({ preventScroll: true }); count(); kick(); return; }
      const s = pool[i], opt = shuffle([s.id, ...shuffle(SAO.filter(x => x.n === s.n && x.id !== s.id)).slice(0, 3).map(x => x.id)]); game = { opt, s, done: false }; pick = null; focus = s.n; face(TAM[s.n].v, big()); mode(); card.hidden = false;
      card.innerHTML = `<p class="sm">Sao ${i + 1}/${pool.length}</p><p class="hoi">${byId[s.id][3]}</p><div class="bon">${opt.map(o => `<button class="btn alt" data-a="chon" data-id="${o}">${byId[o][2]}</button>`).join('')}</div><button class="lk" data-a="x">Dừng chơi</button>`; };
    thap.pick = id => { if (!game || game.done || !game.opt.includes(id)) return; game.done = true; const s = game.s, yes = id === s.id; mark(s.id, yes); if (yes) ok++; i++; flash = yes ? { [s.id]: 1 } : {}; pick = s.id; count(); kick();
      card.innerHTML = `<h2>${yes ? 'Sao đã sáng' : 'Chưa phải sao này'}</h2><p><b>${byId[s.id][2]}</b>: ${byId[s.id][3]}</p><p class="sm">${pg(s.id)}</p><div class="row"><button class="btn" data-a="tiep">Sao tiếp theo</button><button class="lk" data-a="x">Dừng chơi</button></div>`; $('button', card).focus({ preventScroll: true }); };
    thap.next = next; next(); }
  card.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, n = focus;
    if (a === 'x') { close(); chips[0].focus({ preventScroll: true }); } else if (a === 'thap') thap(b.dataset.n ? +b.dataset.n : n); else if (a === 'dau') star(SAO.find(s => s.n === n).id); else if (a === 'tr') { star(b.dataset.id); } else if (a === 'chon') thap.pick(b.dataset.id); else if (a === 'tiep') thap.next();
    if (!card.contains(document.activeElement) && !card.hidden) $('button,a', card)?.focus({ preventScroll: true }); });
  chips.forEach(b => b.addEventListener('click', () => +b.dataset.n === focus && !game && !pick ? close() : chom(+b.dataset.n)));
  $('#thap', el)?.addEventListener('click', () => thap(0));
  const xy = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const hitAt = (x, y, r) => { let best = null, d = r; for (const p of shown) { if (game && !game.opt.includes(p.s.id)) continue; const q = Math.hypot(p.x - x, p.y - y); if (q < d) { d = q; best = p.s.id; } } return best; };
  cv.addEventListener('pointerdown', e => { const [x, y] = xy(e); drag = { x, y, yaw, pitch, x0: x, t: e.timeStamp, far: false }; vy = 0; });
  const mv = e => { const [x, y] = xy(e); if (!drag) { const h = e.target === cv ? hitAt(x, y, 18) : null; if (h !== hover) { hover = h; cv.style.cursor = h ? 'pointer' : 'grab'; kick(); } return; }
    if (Math.abs(x - drag.x) > 6 || Math.abs(y - drag.y) > 6) drag.far = true; if (!drag.far) return; aim = null; const k = 1 / (R * zoom); yaw = drag.yaw - (x - drag.x) * k; if (e.pointerType === 'mouse') pitch = Math.max(-1.1, Math.min(1.1, drag.pitch + (y - drag.y) * k)); vy = Math.max(-.004, Math.min(.004, -(x - drag.x0) * k / Math.max(8, e.timeStamp - drag.t))); drag.x0 = x; drag.t = e.timeStamp; kick(); };
  const up = e => { if (!drag) return; const d = drag; drag = null; if (d.far || e.type === 'pointercancel') { kick(); return; } const [x, y] = xy(e), id = hitAt(x, y, e.pointerType === 'mouse' ? 20 : 30);
    if (game) { if (id) thap.pick(id); return; } if (id && (focus || W > 860)) return star(id); if (id) return chom(SAO_BY[id].n);
    const c = LESSONS.map(l => [l.n, pj(TAM[l.n].v)]).filter(q => q[1].z > .3).sort((a, b) => Math.hypot(a[1].x - x, a[1].y - y) - Math.hypot(b[1].x - x, b[1].y - y))[0]; if (!focus && c && Math.hypot(c[1].x - x, c[1].y - y) < R * .34) chom(c[0]); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  const ro = new ResizeObserver(size); ro.observe(box); const io = new IntersectionObserver(x => { seen = x[0].isIntersecting; if (seen) kick(); }); io.observe(box);
  leave(() => { cancelAnimationFrame(raf); raf = 1; ro.disconnect(); io.disconnect(); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); });
  count(); size(); document.fonts?.ready.then(kick);
}
