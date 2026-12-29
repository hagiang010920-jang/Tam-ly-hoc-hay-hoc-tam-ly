// Tiến độ, điều hướng và các trang.
// S.c[id] = [hộp 0–5, ngày đến hạn, lần sửa cuối]; S.r[bài] = lúc đọc xong; S.b[trò] = kỷ lục; S.z = lần xoá gần nhất
const KEY = 'gocre-v1', GAP = [0, 1, 3, 7, 14, 30], num = x => Number.isFinite(+x) ? +x : 0;
const obj = x => x && typeof x === 'object' ? x : {};
function clean(d) { d = obj(d); const s = { c: {}, r: {}, b: {}, z: num(d.z) };
  for (const c of CARDS) { const v = obj(d.c)[c[0]]; if (Array.isArray(v) && num(v[2]) > s.z) s.c[c[0]] = [Math.max(0, Math.min(5, num(v[0]) | 0)), num(v[1]), num(v[2])]; }
  for (const l of LESSONS) if (num(obj(d.r)[l.n]) > s.z) s.r[l.n] = num(d.r[l.n]);
  for (const g of Object.keys(GAMES)) { const v = obj(d.b)[g]; if (Array.isArray(v) && num(v[1]) > s.z) s.b[g] = [num(v[0]), num(v[1])]; }
  return s; }
function merge(a, b) { const z = Math.max(a.z, b.z), o = { c: { ...a.c }, r: { ...a.r }, b: { ...a.b }, z };
  for (const k in b.c) if (!o.c[k] || b.c[k][2] > o.c[k][2]) o.c[k] = b.c[k];
  for (const k in b.r) o.r[k] = Math.max(o.r[k] || 0, b.r[k]);
  for (const k in b.b) if (!o.b[k] || b.b[k][0] > o.b[k][0]) o.b[k] = b.b[k];
  return clean(o); }
let S; try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { S = clean(null); }

let ref = null, remote = '', timer = 0, busy = false, dirty = false;
const note = t => { $('#sync').textContent = t; };
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} dirty = true; clearTimeout(timer); timer = setTimeout(push, 1200); }
async function push() { if (!ref || busy || !dirty) return; const body = clean(S), j = JSON.stringify(body); if (j === remote) { dirty = false; return; }
  busy = true; dirty = false; try { await ref.set(body); remote = j; note('Tiến độ đã lưu vào tài khoản, mở máy nào cũng thấy.'); } catch { dirty = true; note('Chưa lưu được vào tài khoản. Tiến độ vẫn nằm trong trình duyệt này.'); } busy = false; if (dirty) { clearTimeout(timer); timer = setTimeout(push, 8000); } }
(async () => { const local = () => note('Tiến độ đang lưu trong trình duyệt này.'); local();
  try { const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]), id = await user?.id(); if (!db || !id) return;
    const r = db.doc(`data/users/${id}/progress`);
    r.onSnapshot(s => { if (s.metadata.fromCache || s.metadata.hasPendingWrites) return; const got = clean(s.data()); remote = s.exists ? JSON.stringify(got) : ''; ref = r;
      const before = JSON.stringify(S); S = merge(S, got); const now = JSON.stringify(S); try { localStorage.setItem(KEY, now); } catch {}
      note('Tiến độ được lưu vào tài khoản, mở máy nào cũng thấy.');
      if (now !== before && ['vuon', 'tro-choi'].includes(route())) go(false);
      if (now !== remote && (Object.keys(S.c).length || Object.keys(S.r).length || S.z)) { dirty = true; push(); } }, local); } catch { local(); } })();

const boxOf = id => S.c[id]?.[0] || 0;
const dayPlus = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return +d; };
const dueCards = () => CARDS.filter(c => S.c[c[0]] && S.c[c[0]][1] <= Date.now());
// Đúng thì lên hộp, nhưng chỉ khi thẻ đã đến hạn: chơi dồn một buổi không thay được ôn rải ra
function mark(id, ok) { const [b, due] = S.c[id] || [0, 0], now = Date.now(); if (ok && b && due > now) return;
  const nb = ok ? Math.min(5, b + 1) : Math.min(1, Math.max(0, b - 1)); S.c[id] = [nb, ok ? dayPlus(GAP[nb]) : now, now]; save(); }
function saveBest(g, v) { const o = S.b[g]; if (o && o[0] >= v) return false; S.b[g] = [v, Date.now()]; save(); return !!o; }
const prog = n => { const cs = CARDS.filter(c => c[1] === n); return (S.r[n] ? .25 : 0) + .75 * avg(cs.map(c => Math.min(boxOf(c[0]), 3) / 3)); };
const state = id => !S.c[id] ? '' : boxOf(id) >= 3 ? 'Vững' : boxOf(id) ? 'Đang nhớ' : 'Cần ôn';
const md = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');

// Biểu tượng nét mảnh, màu lấy từ CSS (.li)
const ICON = [,
 '<circle cx="60" cy="68" r="40"/><circle class="g" cx="60" cy="68" r="31"/><path d="M50 14H70M60 14V28M60 68V46M60 68L75 77M92 34L99 27"/>',
 '<path class="g" d="M6 52H28M94 52H114M14 62H22M100 62H108"/><path d="M32 52L46 24L58 10L78 28L90 52Z"/><path d="M58 10L64 32L54 52M26 52L32 78L50 96L68 110L92 80L98 52"/><path class="g" d="M54 52L62 76L50 96M62 76L92 80"/>',
 '<path d="M24 112V90C8 64 12 12 62 10C102 10 112 44 106 60L114 78L103 82V96Q100 104 84 102V112"/><path class="g" d="M34 54C28 34 44 22 60 26C76 18 94 32 90 48C92 64 76 70 64 64C50 74 34 68 34 54ZM46 36Q56 42 50 54M66 30Q64 42 76 46M62 64Q62 54 74 56"/>',
 '<path d="M60 4V16M28 50C28 28 42 16 60 16S92 28 92 50ZM51 50A9 9 0 0 0 69 50"/><path class="g" d="M32 62L14 108M88 62L106 108M60 70V108M46 68L38 108M74 68L82 108"/>',
 '<path d="M6 62Q60 8 114 62Q60 116 6 62Z"/><circle cx="60" cy="62" r="24"/><circle class="g" cx="60" cy="62" r="10"/><path class="g" d="M22 32L14 22M42 20L37 8M78 20L83 8M98 32L106 22"/>',
 '<path class="g" d="M34 100L16 96L30 26L44 29"/><rect x="38" y="18" width="70" height="82" rx="5" transform="rotate(6 73 59)"/><path d="M47 66L62 48L75 63L84 55L100 72M46 76L98 81"/><circle class="g" cx="86" cy="40" r="7"/>',
 '<path d="M60 108C10 74 4 48 14 30C26 10 52 14 60 34C68 14 94 10 106 30C116 48 110 74 60 108Z"/><path class="g" d="M6 62H36L46 44L58 80L70 54L77 62H114"/>',
 '<circle cx="34" cy="70" r="15"/><path d="M8 112C8 96 18 90 34 90S60 96 60 112"/><circle cx="86" cy="70" r="15"/><path d="M62 112C64 96 72 90 86 90S112 96 112 112"/><path class="g" d="M16 8H48Q56 8 56 16V28Q56 36 48 36H40L32 45V36H16Q8 36 8 28V16Q8 8 16 8ZM74 18H104Q112 18 112 26V34Q112 42 104 42H94L86 50V42H74Q66 42 66 34V26Q66 18 74 18Z"/>'];
const icon = n => `<svg class="li" viewBox="0 0 120 120" aria-hidden="true">${ICON[n]}</svg>`;

// Cây: mỗi bài là một quả, bảy hạt quanh vòng sáng dần theo tiến độ
function tree() { const P = [[318, 84], [198, 116], [438, 116], [112, 206], [528, 206], [250, 226], [386, 226], [318, 172]].map((p, i) => [...p, prog(i + 1), i + 1]);
  const all = avg(P.map(p => p[2]));
  const qua = ([x, y, p, n]) => { const f = Math.round(p * 7);
    return `<a href="#bai-${n}" aria-label="Bài ${n}: ${LESSONS[n - 1].name}"><g transform="translate(${x} ${y})"><circle class="qua${p > .02 ? ' da' : ''}" r="42"/><svg x="-23" y="-23" width="46" height="46" viewBox="0 0 120 120">${ICON[n]}</svg>${[...Array(7)].map((_, i) => { const t = (-90 + i * 360 / 7) * Math.PI / 180; return `<circle class="hat${i < f ? ' sang' : ''}" cx="${(42 * Math.cos(t)).toFixed(1)}" cy="${(42 * Math.sin(t)).toFixed(1)}" r="${i < f ? 4.6 : 3.2}"/>`; }).join('')}</g></a>`; };
  return `<svg class="li cay" viewBox="0 0 640 520" role="group" aria-label="Cây kiến thức, đã lớn ${Math.round(all * 100)} phần trăm"><circle class="nen" cx="318" cy="222" r="212"/><circle class="trang" cx="474" cy="58" r="34"/>
  <path class="enso" d="M196 48A212 212 0 1 0 392 24"/><circle class="g cham" cx="318" cy="222" r="236"/>
  <path class="than" d="M304 440C312 392 308 350 284 318C262 290 232 284 198 158M332 440C326 392 330 350 354 318C376 290 408 284 438 158M318 440V214M296 336C244 312 156 300 112 248M342 336C394 312 484 300 528 248M284 318C270 300 256 286 250 268M354 318C368 300 380 286 386 268M318 214V126"/>
  ${P.map(qua).join('')}
  <g transform="translate(318 470)"><path d="M0-34c12 13 12 27 0 39-12-12-12-26 0-39z"/><path d="M0 5c-11-7-23-22-21-35 13 5 20 18 21 35zM0 5c11-7 23-22 21-35-13 5-20 18-21 35zM0 5c-20 2-40-6-49-20 19-4 37 4 49 20zM0 5c20 2 40-6 49-20-19-4-37 4-49 20z"/><path class="g" d="M-150 18H150M-96 28H96M-46 38H46"/></g></svg>`; }

let scope = 0;
const nextL = () => LESSONS.find(l => !S.r[l.n]);
const PAGES = {
  home(el) { const n = nextL(), any = Object.keys(S.r).length;
    el.innerHTML = `${skyHtml()}
    <section class="band"><div class="wrap"><h2>Phòng thí nghiệm</h2><p style="margin-top:12px;max-width:62ch">Làm lại sáu thí nghiệm kinh điển trên chính mình: đoán trước, tự đo, rồi so với nghiên cứu gốc.</p>${tiles()}</div></section>
    <section class="soil band"><div class="wrap"><div class="goc"><div><h2>Tám chiếc rễ nuôi cái cây</h2><p style="margin-top:12px;max-width:56ch">Muốn với tới sao thì phải có rễ. Mỗi bài là một chiếc rễ: đọc ngắn, thử ngay trên chính mình, rồi chơi để nhớ. Bạn đã đọc ${any}/8 bài.</p></div>${tree()}</div><div class="roots">${LESSONS.map(l => `<a class="root" href="#bai-${l.n}"><div class="row" style="flex-wrap:nowrap;margin-bottom:10px"><span style="flex:0 0 54px">${icon(l.n)}</span><h3 style="margin:0">${l.n}. ${l.name}</h3></div><p>${l.ask}</p><span class="bar" aria-hidden="true"><i style="width:${Math.round(prog(l.n) * 100)}%"></i></span><small>${S.r[l.n] ? 'Đã đọc' : 'Chưa đọc'}, vững ${CARDS.filter(c => c[1] === l.n && boxOf(c[0]) >= 3).length}/${CARDS.filter(c => c[1] === l.n).length} khái niệm</small></a>`).join('')}</div><p style="margin:26px 0 0"><a class="btn onsoil" href="#mon-hoc">Xem kiến thức theo từng môn trong chương trình đại học</a></p><p style="margin:14px 0 0"><a href="#dich">Dịch tài liệu tiếng Anh theo thuật ngữ trong giáo trình</a></p></div></section>
    <section class="band"><div class="wrap"><h2>Một buổi học 45 phút</h2><div class="plan">${[[5, 'Ôn thẻ đến hạn', '#on-tap', '#ecebe7'], [20, 'Đọc một bài và làm thí nghiệm "Thử ngay"', '#bai-' + (n || LESSONS[0]).n, '#e7dcc8'], [15, 'Chơi hai trò với bài vừa đọc', '#tro-choi', '#f1ebdf'], [5, 'Kể lại bằng lời của mình', '#so-tay', '#dfe2e4']].map(p => `<a href="${p[2]}" style="flex:${p[0]} 1 118px;background:${p[3]}"><b>${p[0]} phút</b>${p[1]}</a>`).join('')}</div>${warn('Cách chia thời gian này là gợi ý của trang, không lấy từ nghiên cứu. Bạn có thể đổi cho hợp với mình.')}</div></section>`; sky(el); },

  lesson(el, n) { const l = LESSONS[n - 1]; scope = n; const qs = weakFirst(CASES.filter(q => q[0] === n), q => q[1], 3), nx = LESSONS[n];
    el.innerHTML = `<section class="sky lhead band"><div class="wrap"><div><h1>${l.name}</h1><p class="q">${l.ask}</p></div>${icon(n)}</div></section>
    <section class="band"><div class="wrap"><div class="secs">${l.secs.map((s, i) => `<article><h2>${s[0]}</h2>${s.slice(1).map(p => `<p>${md(p)}</p>`).join('')}<p class="sm mut">Nguồn: ${cite(SEC_REF[n][i])}</p></article>`).join('')}</div>${l.note ? `<div class="note"><b>Lưu ý khi đối chiếu nguồn.</b> ${l.note}</div>` : ''}<p class="sm mut" style="margin:26px 0 0">Phần đọc ở trên được tóm lược từ: ${l.src}. <a href="#nguon">Xem danh sách nguồn</a></p></div></section>
    <section class="soil band"><div class="wrap"><h2>${LABS[l.lab].title}</h2><div class="lab"><div id="lab"></div>${warn(`Hoạt động này do trang tự thiết kế, dựa trên ${LAB_REF[l.lab]}.`)}</div></div></section>
    <section class="pinkb band"><div class="wrap">${warn(`Hai gợi ý dưới đây không trích từ sách. Chúng là suy luận từ ${USE_REF[n]}, chưa có nghiên cứu nào được dẫn để chứng minh trong lớp yoga hay công việc. Hãy xem như giả thuyết để tự thử và tìm hiểu thêm.`)}<div class="use"><div><h2>Mang vào lớp yoga</h2><p style="margin-top:8px">${l.yoga}</p></div><div><h2>Mang vào công việc</h2><p style="margin-top:8px">${l.work}</p></div></div></div></section>
    <section class="band"><div class="wrap"><h2>Tự kiểm tra trước khi rời bài</h2><div class="qs"></div><div class="row" style="margin-top:20px"><button class="btn" id="read">${S.r[n] ? 'Đã đọc xong bài này' : 'Đánh dấu đã đọc xong'}</button><a class="btn alt" href="#tro-choi">Chơi với bài này</a>${nx ? `<a class="btn ghost" href="#bai-${n + 1}">Bài sau: ${nx.name}</a>` : ''}</div></div></section>`;
    LABS[l.lab].run($('#lab', el));
    qs.forEach(q => { const d = document.createElement('div'); $('.qs', el).append(d); ask(d, q, () => {}); });
    const b = $('#read', el); b.disabled = !!S.r[n]; b.addEventListener('click', () => { S.r[n] = Date.now(); save(); b.textContent = 'Đã đọc xong bài này'; b.disabled = true; }); },

  games(el) { el.innerHTML = `<section class="band"><div class="wrap"><h1>Trò chơi luyện nhớ</h1><p style="margin:10px 0 16px;max-width:62ch">Mỗi ván ưu tiên những khái niệm bạn còn yếu. Trả lời sai không mất gì, thẻ đó chỉ quay lại sớm hơn.</p><p class="warn" style="max-width:80ch"><b>Đọc trước khi chơi.</b> Định nghĩa được viết gọn từ sách và có ghi số trang. Phần lớn tình huống là tự soạn để luyện tập, có nhãn ngay trong trò chơi, và chưa được chuyên gia thẩm định.</p>${pick()}<div class="tiles">${Object.entries(GAMES).map(([k, g]) => `<a class="tile" href="#${k}" style="background:${g.bg}">${ART[k]}<h2>${g.name}</h2><p>${g.how}</p><small>${g.time}${S.b[k] ? `. Kỷ lục: ${S.b[k][0]}${k === 'phan-loai' ? ' đúng' : '%'}` : ''}</small></a>`).join('')}</div></div></section>`; bindPick(el); },

  game(el, k) { const g = GAMES[k]; el.innerHTML = `<section class="band" style="background:${g.bg};color:#2f3336;flex:1"><div class="wrap" style="max-width:940px"><div class="row" style="justify-content:space-between"><h1>${g.name}</h1><a class="btn ghost" href="#tro-choi">Đổi trò chơi</a></div><div class="onpastel" style="margin-top:10px">${pick()}</div><div class="stage"></div></div></section>`; bindPick(el); g.run($('.stage', el), scope); },

  review(el) { el.innerHTML = `<section class="pinkb band"><div class="wrap" style="max-width:900px"><h1>Ôn hôm nay</h1><p style="margin-top:8px">Tự nhớ lại trước, rồi mới lật thẻ. Thẻ nhớ được sẽ giãn ra dần, thẻ quên sẽ quay lại sớm.</p>${warn('Việc ôn rải ra và tự nhớ lại có trong sách (H 93–94, G 197–200). Riêng các mốc 1, 3, 7, 14, 30 ngày và mức "Vững" là lựa chọn của trang.')}<div class="stage"></div></div></section>`; review($('.stage', el)); },

  courses(el) { const total = COURSES.length, has = COURSES.filter(c => c.p.length), pts = COURSES.reduce((a, c) => a + c.p.length, 0), nm = Object.fromEntries(COURSES.map(c => [c.k, c.name]));
    const ref = (k, p) => `${REFS[k][0]}${/^\d/.test(p) ? ', tr. ' : ', '}${p}`;
    const row = (c, i) => { const ids = c.c(), ok = ids.filter(x => boxOf(x) >= 3).length, ls = [...new Set(ids.map(x => byId[x][1]))].sort();
      return `<details class="course" id="mon-${c.k}"><summary><span class="no">${i}</span><span class="nm">${c.name}</span><span class="ct">${c.p.length ? `${c.p.length} ý chính` : 'Chưa có nội dung'}</span><span class="ct">${ids.length ? `Vững ${ok}/${ids.length} khái niệm` : 'Chưa có thẻ ôn'}</span></summary><div class="in">
      <p class="sm mut">${c.tc} tín chỉ${c.pre ? `. Học sau môn ${nm[c.pre]}` : ''}</p>
      ${c.p.length ? `<ul class="pts">${c.p.map(p => `<li>${md(p[0])} <span class="src">${ref(p[1], p[2])}</span></li>`).join('')}</ul>` : ''}
      ${c.gap ? `<p class="gap">${c.gap}</p>` : ''}${c.note ? `<p class="gap"><b>Lưu ý của trang.</b> ${c.note}</p>` : ''}
      ${c.toc ? `<h3>Các phần trong sách</h3><p class="sm mut">${REFS[c.toc[0]][1]}</p><ol class="toc">${c.toc.slice(1).map(t => `<li><span>${t[0]}</span><span>tr. ${t[1]}</span></li>`).join('')}</ol>` : ''}
      
      ${ids.length ? `<h3>Khái niệm có thẻ ôn trên trang</h3><p>${ids.length > 40 ? `Cả ${ids.length} khái niệm của tám bài học.` : ids.map(x => byId[x][2]).join(', ') + '.'}</p><div class="row">${ls.length === 8 ? '<a class="btn ghost" href="#vuon">Mở tám bài học</a>' : ls.map(n => `<a class="btn ghost" href="#bai-${n}">Bài ${n}: ${LESSONS[n - 1].name}</a>`).join('')}</div>` : ''}</div></details>`; };
    let i = 0;
    el.innerHTML = `<section class="sky band"><div class="wrap"><h1>Kiến thức theo môn học</h1><p style="margin:12px 0 0;max-width:68ch">Xếp đúng thứ tự trong chương trình đào tạo ngành Tâm lý học của HUTECH, hệ từ xa, khoá 2025. Bấm vào một môn để xem ý chính, các phần trong sách và khái niệm có thẻ ôn.</p>
    <dl class="nums"><div><dt>môn chuyên ngành</dt><dd>${total}</dd></div><div><dt>môn đã có ý chính</dt><dd>${has.length}</dd></div><div><dt>ý chính, đều ghi số trang</dt><dd>${pts}</dd></div><div><dt>môn có sách để học sâu</dt><dd>${COURSES.filter(c => c.toc).length}</dd></div></dl></div></section>
    <section class="band"><div class="wrap"><p class="sm mut" style="max-width:80ch">Nguồn thứ tự môn: <a href="${PROGRAM.url}">${PROGRAM.name}</a>. Văn bản không chia theo học kỳ, nên đây là thứ tự liệt kê, không phải lịch học.</p>
    ${warn('Việc xếp ý chính và khái niệm vào từng môn là do trang tự làm, dựa trên tên môn và mục lục sách. Đây không phải đề cương chính thức. Các ý được viết gọn lại từ sách, số trang ghi ngay bên cạnh.')}
    <div class="row" style="margin:18px 0 0"><button class="btn ghost" id="all">Mở tất cả các môn</button></div>
    ${Object.entries(GROUPS).map(([g, t]) => `<h2 class="gh">${t}</h2>${g === 'tv' ? '<p class="sm mut">Sinh viên chọn một trong ba nhóm tự chọn.</p>' : ''}<div>${COURSES.filter(c => c.g === g).map(c => row(c, ++i)).join('')}</div>`).join('')}
    <h2 class="gh">Kiến thức đại cương</h2><p class="sm mut">Mười sáu môn chung, ${GENERAL.reduce((a, x) => a + x[1], 0)} tín chỉ, được liệt kê trước khối chuyên ngành. Trang không tóm tắt các môn này.</p><p>${GENERAL.map(x => x[0]).join(', ')}.</p></div></section>`;
    const b = $('#all', el); let open = false; b.addEventListener('click', () => { open = !open; $$('details', el).forEach(d => { d.open = open; }); b.textContent = open ? 'Thu gọn tất cả' : 'Mở tất cả các môn'; }); },

  sources(el) { el.innerHTML = `<section class="band"><div class="wrap"><h1>Nguồn và mức độ tin cậy</h1><p style="margin:12px 0 26px;max-width:70ch">Trang này do Claude, một AI, soạn từ các sách dưới đây. Chưa có chuyên gia tâm lý nào thẩm định. Khi cần trích dẫn hay áp dụng, hãy mở sách gốc theo số trang đã ghi.</p><div class="secs">
    <article><h2>Lấy từ sách</h2><p>Phần đọc trong tám bài và 93 định nghĩa. Câu chữ đã được viết gọn lại, nên có thể mất bớt sắc thái so với bản gốc. Mỗi mục đều ghi số trang.</p></article>
    <article><h2>Tự soạn, chưa kiểm chứng</h2><p>Phần lớn tình huống trong trò chơi, ví dụ phân loại, gợi ý cho lớp yoga và công việc, thiết kế các thí nghiệm nhỏ, việc xếp kiến thức vào từng môn học, việc ghép tiếng Anh cho một số thuật ngữ trong mục Dịch, hình chòm sao và cách tính độ sáng, bản rút gọn của sáu thí nghiệm, mốc ngày ôn thẻ và khung 45 phút. Những chỗ này có nhãn ngay bên cạnh.</p></article>
    <article><h2>Sách</h2><p><b>HUTECH</b>: Nguyễn Ánh Hồng, <i>Tâm lí học đại cương</i>, Đại học Công nghệ TP.HCM, 2017.</p><p><b>DK</b>: Jo Hemmings (cố vấn), <i>How Psychology Works – Hiểu hết về tâm lý học</i>, bản tiếng Việt.</p><p><b>Goldstein</b>: E. Bruce Goldstein, <i>Cognitive Psychology</i>, ấn bản 5.</p><p><b>Feist</b>: Feist và cộng sự, <i>Theories of Personality</i>, ấn bản 10.</p></article>
    <article><h2>Sách dùng cho mục Môn học và mục Dịch</h2>${Object.keys(REFS).filter(k => !['DC', 'DK', 'GO', 'FE'].includes(k)).map(k => `<p>${REFS[k][1]}.</p>`).join('')}</article>
    <article><h2>Trang mạng</h2><p><a href="${PROGRAM.url}">HUTECH: chương trình đào tạo ngành Tâm lý học</a></p><p><a href="https://www.apa.org/monitor/2013/11/right-brained">Hiệp hội Tâm lý học Hoa Kỳ: về "não trái, não phải"</a></p><p><a href="https://nccih.nih.gov/health/stress/relaxation.htm">NCCIH, Viện Y tế Hoa Kỳ: các kỹ thuật thư giãn</a></p><p><a href="https://science.nasa.gov/ems/09_visiblelight">NASA: ánh sáng nhìn thấy</a></p></article>
    <article><h2>Nghiên cứu gốc của Phòng thí nghiệm</h2>${Object.values(TN).map(t => `<p><b>${t.ten}</b>: ${t.nguon}.</p>`).join('')}</article>
    <article><h2>Giới hạn của nguồn</h2><p>Giáo trình HUTECH viết theo tâm lý học hoạt động. Các trường phái khác có thể định nghĩa ý thức, nhân cách hay tình cảm theo cách khác. Trang dùng để học, không dùng để chẩn đoán, tư vấn hay trị liệu.</p></article></div></div></section>`; },

  book(el) { el.innerHTML = `<section class="band"><div class="wrap"><h1>Sổ tay khái niệm</h1><p style="margin:10px 0 16px">${CARDS.length} khái niệm của cả tám bài. Thử che định nghĩa và kể lại bằng lời của mình.</p><input class="find" id="find" type="search" placeholder="Tìm, ví dụ: tri giac" aria-label="Tìm khái niệm"><div id="list"></div><div class="row" style="margin-top:34px"><button class="btn ghost" id="wipe">Xoá tiến độ và học lại từ đầu</button></div></div></section>`;
    const pl = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    const draw = () => { const f = pl($('#find', el).value.trim()); const h = LESSONS.map(l => { const c = CARDS.filter(c => c[1] === l.n && (!f || pl(c[2] + ' ' + c[3]).includes(f))); return c.length ? `<h2 style="margin-top:32px"><a href="#bai-${l.n}">${l.name}</a></h2><dl class="terms">${c.map(c => `<div><dt>${c[2]}<span class="tag ${boxOf(c[0]) >= 3 ? 'ok' : ''}">${state(c[0])}</span></dt><dd>${c[3]} <span class="tag">${pg(c[0])}</span></dd></div>`).join('')}</dl>` : ''; }).join(''); $('#list', el).innerHTML = h || '<p style="margin-top:20px">Không thấy khái niệm nào khớp. Thử một từ ngắn hơn.</p>'; };
    $('#find', el).addEventListener('input', draw); draw();
    const w = $('#wipe', el); let sure = false; w.addEventListener('click', () => { if (!sure) { sure = true; w.textContent = 'Bấm lần nữa để xoá hẳn, không khôi phục được'; w.className = 'btn'; return; } S = clean({ z: Date.now() }); save(); w.textContent = 'Đã xoá tiến độ'; w.disabled = true; draw(); }); }
};
const pick = () => `<label class="row"><span style="font-weight:600">Luyện nội dung</span><select id="scope"><option value="0">Tất cả các bài</option>${LESSONS.map(l => `<option value="${l.n}"${l.n === scope ? ' selected' : ''}>${l.n}. ${l.name}</option>`).join('')}</select></label>`;
const bindPick = el => $('#scope', el).addEventListener('change', e => { scope = +e.target.value; if (GAMES[route()]) { stop(); GAMES[route()].run($('.stage', el), scope); } });

const route = () => location.hash.slice(1) || 'vuon';
const stop = () => { while (cleanups.length) cleanups.pop()(); };
function go(move = true) { stop(); const el = $('#app'), r = route(), m = r.match(/^bai-([1-8])$/); let tab = 'vuon';
  if (m) PAGES.lesson(el, +m[1]); else if (GAMES[r]) { PAGES.game(el, r); tab = 'tro-choi'; }
  else if (r === 'tro-choi') { PAGES.games(el); tab = r; } else if (r === 'on-tap') { PAGES.review(el); tab = r; } else if (r === 'nguon') { PAGES.sources(el); tab = r; } else if (r === 'mon-hoc') { PAGES.courses(el); tab = r; } else if (r === 'thi-nghiem') { labPage(el); tab = r; } else if (TN[r.slice(3)] && r.startsWith('tn-')) { labRun(el, r.slice(3)); tab = 'thi-nghiem'; } else if (r === 'dich') { translatePage(el); tab = r; } else if (r === 'so-tay') { PAGES.book(el); tab = r; } else PAGES.home(el);
  $$('nav a').forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (move) { scrollTo(0, 0); el.focus({ preventScroll: true }); } }
addEventListener('hashchange', () => go()); go(false);
