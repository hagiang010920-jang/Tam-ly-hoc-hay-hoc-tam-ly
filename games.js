// Viết đủ tên nguồn từ ký hiệu: "H 5–6, D 12" → "HUTECH tr. 5–6, DK tr. 12"
const cite = s => s.replace(/\b([HDGF]) (?=\d)/g, (_, k) => BOOKS[k] + ' tr. ');
const warn = t => `<p class="warn"><b>Chưa kiểm chứng.</b> ${cite(t)}</p>`;
const pg = id => cite(PAGES_OF[id]);
// Năm trò chơi và phần ôn thẻ. Mỗi trò: run(el, bài) với bài = 0 là tất cả.
const face = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#2f3336"><circle cx="-9" cy="0" r="3.4"/><circle cx="9" cy="0" r="3.4"/><path d="M-7 8Q0 15 7 8" fill="none" stroke="#2f3336" stroke-width="3" stroke-linecap="round"/></g>`;
const ART = {
'noi-cap': `<svg class="li" viewBox="0 0 280 130" aria-hidden="true"><circle cx="74" cy="66" r="40"/><circle class="g" cx="74" cy="66" r="30"/><circle cx="206" cy="66" r="40"/><circle class="g" cx="206" cy="66" r="30"/><path d="M74 66C112 20 168 112 206 66"/><circle class="v" cx="74" cy="66" r="6"/><circle class="v" cx="206" cy="66" r="6"/><path class="g" d="M20 118H260"/></svg>`,
'tham-tu': `<svg class="li" viewBox="0 0 280 130" aria-hidden="true"><circle cx="146" cy="56" r="42"/><circle class="g" cx="146" cy="56" r="33"/><path d="M176 86L212 120M118 56Q146 30 174 56Q146 82 118 56Z"/><circle class="v" cx="146" cy="56" r="8"/><path class="g" d="M40 32H88M40 48H80M40 64H84M40 80H76M210 32H240M216 48H240"/></svg>`,
'phan-loai': `<svg class="li" viewBox="0 0 280 130" aria-hidden="true">${[36, 116, 196].map((x, i) => `<path d="M${x} 82H${x + 48}L${x + 41} 120H${x + 7}Z"/><path class="g" d="M${x + 24} 82V54"/><path d="M${x + 24} 62C${x + 8} 60 ${x + 6} 44 ${x + 8} 38C${x + 20} 40 ${x + 26} 48 ${x + 24} 62ZM${x + 24} 58C${x + 40} 56 ${x + 42} 40 ${x + 40} 34C${x + 28} 36 ${x + 22} 44 ${x + 24} 58Z"/>${i === 1 ? `<circle class="v" cx="${x + 24}" cy="20" r="6"/>` : ''}`).join('')}<path class="g" d="M20 122H260"/></svg>`,
'o-chu': `<svg class="li" viewBox="0 0 280 130" aria-hidden="true">${['T', 'Â', '?', 'L', 'Ý'].map((c, i) => `<rect class="${i === 2 ? 'v' : ''}" x="${18 + i * 50}" y="${[48, 40, 34, 40, 48][i]}" width="42" height="52" rx="9"/><text x="${39 + i * 50}" y="${[84, 76, 70, 76, 84][i]}" text-anchor="middle" class="${i === 2 ? 'tr' : ''}">${c}</text>`).join('')}<path class="g" d="M18 116H262"/></svg>`,
'xep-thu-tu': `<svg class="li" viewBox="0 0 280 130" aria-hidden="true"><path d="M20 118V98H78V78H136V58H194V38H260"/><path class="g" d="M20 118H260V38M78 118V98M136 118V78M194 118V58"/><circle class="v" cx="49" cy="86" r="6"/><circle cx="107" cy="66" r="6"/><circle cx="165" cy="46" r="6"/><path d="M228 38V8L250 16L228 24"/></svg>`
};
const byId = Object.fromEntries(CARDS.map(c => [c[0], c]));
const inL = (l, n) => !n || l === n;
const weakFirst = (list, id, n) => [...list].map(x => [boxOf(id(x)) + Math.random() * 2.5, x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);

function hud(el, left, frac, right = '') { return `<div class="hud"><span>${left}</span><span class="bar" aria-hidden="true"><i style="width:${Math.round(frac * 100)}%"></i></span><span>${right}</span></div>`; }

function finish(el, key, score, total, wrong, again) {
  const isBest = saveBest(key, total ? Math.round(score / total * 100) : score), w = [...new Set(wrong)].map(i => byId[i]);
  el.innerHTML = `<div class="big">${total ? `${score}/${total}` : score + ' đúng'}</div><h2>${w.length ? 'Đây là những điều nên xem lại' : 'Trọn vẹn, không sai câu nào'}</h2>${isBest ? '<p class="mut">Kỷ lục mới của bạn ở trò này.</p>' : ''}
  ${w.length ? `<dl class="terms">${w.map(c => `<div><dt>${c[2]} <a class="tag" href="#bai-${c[1]}">Xem bài ${c[1]}</a></dt><dd>${c[3]} <span class="tag">${pg(c[0])}</span></dd></div>`).join('')}</dl>` : ''}
  <div class="row" style="margin-top:22px"><button class="btn" id="again">Chơi ván mới</button><a class="btn ghost" href="#tro-choi">Đổi trò chơi</a></div>`;
  $('#again', el).addEventListener('click', again); el.scrollIntoView({ block: 'nearest' });
}

// Một câu trắc nghiệm, dùng chung cho Thám tử và phần tự kiểm tra cuối bài
function ask(el, q, done) {
  const right = q[3][0];
  el.innerHTML = `<p class="warn">${q[5] ? '<b>Nội dung có trong sách</b>, có thể đã viết gọn lại.' : '<b>Tình huống tự soạn</b> để minh hoạ, không phải ca thật. Đáp án là suy luận từ định nghĩa trong sách.'}</p><p class="case">${q[2]}</p><div class="opts">${shuffle(q[3]).map(o => `<button class="opt">${o}</button>`).join('')}</div><div role="status"></div>`;
  $$('.opt', el).forEach(b => b.addEventListener('click', () => {
    const ok = b.textContent === right; mark(q[1], ok);
    $$('.opt', el).forEach(x => { x.disabled = true; if (x.textContent === right) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
    $('[role=status]', el).innerHTML = `<p class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? 'Đúng.' : `Chưa đúng, đáp án là "${right}".`}</b> ${q[4]}<br><span class="sm">Khái niệm "${byId[q[1]][2]}": ${pg(q[1])}.</span></p>`; done(ok);
  }));
}

const GAMES = {
'tham-tu': { name: 'Thám tử tình huống', bg: '#f1ebdf', how: 'Đọc một chuyện đời thường và gọi đúng tên hiện tượng đứng sau nó.', time: '8 vụ, khoảng 4 phút', run(el, l) {
  const list = weakFirst(CASES.filter(q => inL(q[0], l)), q => q[1], 8), wrong = []; let k = 0, ok = 0;
  const next = () => { if (k === list.length) return finish(el, 'tham-tu', ok, k, wrong, () => this.run(el, l));
    el.innerHTML = hud(el, `Vụ ${k + 1}/${list.length}`, k / list.length, `${ok} đúng`) + '<div class="q"></div>';
    ask($('.q', el), list[k], r => { r ? ok++ : wrong.push(list[k][1]); k++; const b = document.createElement('button'); b.className = 'btn'; b.textContent = k === list.length ? 'Xem kết quả' : 'Vụ tiếp theo'; b.addEventListener('click', next); el.append(b); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); }); };
  next(); } },

'noi-cap': { name: 'Nối cặp khái niệm', bg: '#e7dcc8', how: 'Chạm một thuật ngữ rồi chạm định nghĩa của nó. Có hai lượt, mỗi lượt năm cặp.', time: '10 cặp, khoảng 3 phút', run(el, l) {
  const list = weakFirst(CARDS.filter(c => inL(c[1], l)), c => c[0], 10), wrong = []; let r = 0, first = 0;
  const round = () => { const set = list.slice(r * 5, r * 5 + 5); if (!set.length) return finish(el, 'noi-cap', first, list.length, wrong, () => this.run(el, l));
    const missed = new Set(); let sel = {}, left = set.length;
    const col = (a, i, s) => `<div>${a.map(c => `<button class="opt" data-s="${s}" data-id="${c[0]}">${c[i]}</button>`).join('')}</div>`;
    el.innerHTML = hud(el, `Lượt ${r + 1}/${Math.ceil(list.length / 5)}`, r / 2, '<span id="say" role="status">Chọn một cặp</span>') + `<div class="pairs">${col(shuffle(set), 2, 't')}${col(shuffle(set), 3, 'd')}</div>`;
    $$('.opt', el).forEach(b => b.addEventListener('click', () => {
      $$(`.opt[data-s=${b.dataset.s}]`, el).forEach(x => x.classList.remove('on')); $$('.no', el).forEach(x => x.classList.remove('no'));
      b.classList.add('on'); sel[b.dataset.s] = b; if (!sel.t || !sel.d) return;
      const { t, d } = sel, ok = t.dataset.id === d.dataset.id; sel = {}; [t, d].forEach(x => { x.classList.remove('on'); x.classList.add(ok ? 'ok' : 'no'); if (ok) x.disabled = true; });
      $('#say', el).textContent = ok ? 'Đúng cặp' : 'Chưa khớp';
      if (!ok) { if (!missed.has(t.dataset.id)) { missed.add(t.dataset.id); wrong.push(t.dataset.id); mark(t.dataset.id, false); } return; }
      if (!missed.has(t.dataset.id)) { first++; mark(t.dataset.id, true); }
      if (!--left) { r++; const n = document.createElement('button'); n.className = 'btn'; n.style.marginTop = '16px'; n.textContent = r * 5 < list.length ? 'Lượt tiếp theo' : 'Xem kết quả'; n.addEventListener('click', round); el.append(n); n.focus(); }
    })); };
  round(); } },

'phan-loai': { name: 'Phân loại 60 giây', bg: '#dfe2e4', how: 'Đọc từng ví dụ và bỏ vào đúng chậu trước khi hết giờ.', time: '60 giây', run(el, l) {
  const sets = SORTS.filter(s => inL(s.l, l)), s = sets[Math.random() * sets.length | 0], col = ['#e7dcc8', '#dfe2e4', '#dfe2e4', '#f1ebdf'];
  el.innerHTML = `<h2>${s.t}</h2><p>Bạn có 60 giây. Chạm vào chậu đúng, hoặc bấm phím 1 đến ${s.b.length}.</p>${warn(`Tên các nhóm lấy từ ${SORT_REF[s.l]}. Phần lớn ví dụ là tự soạn và được xếp nhóm bằng suy luận từ định nghĩa. Thấy mục nào đáng ngờ, hãy mở lại trang sách.`)}<button class="btn">Bắt đầu</button>`;
  $('.btn', el).addEventListener('click', () => {
    let left = 60, ok = 0, all = 0, bag = [], cur, over = false; const wrong = [], tally = s.b.map(() => [0, 0]);
    el.innerHTML = `<h2 style="margin-bottom:10px">${s.t}</h2>` + hud(el, '<span id="tl">60 giây</span>', 1, '<span id="sc">0 đúng</span>') + `<div class="fall"><b></b></div><p id="say" role="status" class="fb" style="margin:12px 0 0">Mục này thuộc nhóm nào?</p><div class="buckets">${s.b.map((b, i) => `<button style="background:${col[i]}">${b}</button>`).join('')}</div>${warn(`Ví dụ phần lớn tự soạn, suy luận từ ${SORT_REF[s.l]}.`)}`;
    const next = () => { if (!bag.length) bag = shuffle(s.i); cur = bag.pop(); $('.fall b', el).textContent = cur[0]; };
    const put = i => { if (over || !s.b[i]) return; const good = i === cur[1]; all++; tally[cur[1]][good ? 0 : 1]++; if (good) ok++; else wrong.push(s.c[cur[1]]);
      const m = $('#say', el); m.className = 'fb ' + (good ? 'ok' : 'no'); m.textContent = good ? `Đúng: ${cur[0]} → ${s.b[i]}` : `Chưa đúng: "${cur[0]}" thuộc ${s.b[cur[1]]}`; $('#sc', el).textContent = ok + ' đúng'; next(); };
    $$('.buckets button', el).forEach((b, i) => b.addEventListener('click', () => put(i)));
    const key = e => { if (/^[1-4]$/.test(e.key)) put(e.key - 1); }; addEventListener('keydown', key); const off = () => { over = true; clearInterval(iv); removeEventListener('keydown', key); };
    const end0 = Date.now() + 60000, iv = setInterval(() => { left = Math.max(0, Math.ceil((end0 - Date.now()) / 1000)); $('#tl', el).textContent = left + ' giây'; $('.hud .bar i', el).style.width = left / .6 + '%'; if (!left) { off(); tally.forEach(([g, b], i) => { if (g + b) mark(s.c[i], g > b * 3); }); finish(el, 'phan-loai', ok, 0, wrong, () => this.run(el, l)); } }, 250);
    leave(off); next(); });
} },

'o-chu': { name: 'Ô chữ bí ẩn', bg: '#ecebe7', how: 'Đọc định nghĩa rồi đoán từng chữ cái của thuật ngữ. Sai sáu lần thì hoa rụng hết cánh.', time: '4 từ, khoảng 4 phút', run(el, l) {
  const plain = c => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('đ', 'd');
  const list = weakFirst(CARDS.filter(c => inL(c[1], l) && c[2].length < 23), c => c[0], 4), wrong = []; let k = 0, ok = 0, press = null;
  const kd = e => { if (press && /^[a-zđ]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) press(plain(e.key)); }; addEventListener('keydown', kd); leave(() => removeEventListener('keydown', kd));
  const next = () => { if (k === list.length) return finish(el, 'o-chu', ok, k, wrong, () => { removeEventListener('keydown', kd); this.run(el, l); });
    const c = list[k], term = c[2], need = new Set([...term].map(plain).filter(x => /[a-z]/.test(x))), got = new Set(); let life = 6;
    const flower = () => `<svg viewBox="0 0 150 150" style="width:130px" role="img" aria-label="Còn ${life} cánh"><path d="M75 75V150" stroke="#8a9096" stroke-width="8"/>${[...Array(6)].map((_, i) => i < life ? `<ellipse cx="75" cy="38" rx="17" ry="25" fill="${i % 2 ? '#b8946a' : '#d8c19c'}" transform="rotate(${i * 60} 75 70)"/>` : '').join('')}<circle cx="75" cy="70" r="21" fill="#e7dcc8"/>${face(75, 67, .8)}</svg>`;
    el.innerHTML = hud(el, `Từ ${k + 1}/${list.length}`, k / list.length, `${ok} đúng`) + `<div class="row" style="flex-wrap:nowrap"><div id="fl" style="flex:none"></div><p class="case">${c[3]}</p></div><div class="word"></div><div class="keys">${[...'abcdeghiklmnopqrstuvwxy'].map(x => `<button data-k="${x}">${x.toUpperCase()}</button>`).join('')}</div><div id="end" role="status" style="margin-top:14px"><p class="sm mut">Chữ không dấu là đủ: chọn A sẽ mở cả Ă, Â, Á… và D mở cả Đ.</p></div>`;
    const draw = all => { $('#fl', el).innerHTML = flower(); $('.word', el).innerHTML = term.split(' ').map(w => `<span>${[...w].map(x => `<i>${all || got.has(plain(x)) || !/[a-z]/.test(plain(x)) ? x.toUpperCase() : ''}</i>`).join('')}</span>`).join(''); };
    press = x => { const b = $(`[data-k="${x}"]`, el); if (!b || b.disabled) return; b.disabled = true; const hit = need.has(x); b.classList.add(hit ? 'ok' : 'no'); hit ? got.add(x) : life--;
      const win = [...need].every(n => got.has(n)); draw(!life); if (!win && life) return; press = null; $$('.keys button', el).forEach(z => z.disabled = true); win ? ok++ : wrong.push(c[0]); mark(c[0], win); k++;
      $('#end', el).innerHTML = `<p class="fb ${win ? 'ok' : 'no'}"><b>${win ? 'Đúng rồi:' : 'Hết cánh hoa. Đáp án:'} ${term}.</b> <span class="sm">${pg(c[0])}</span></p><button class="btn">${k === list.length ? 'Xem kết quả' : 'Từ tiếp theo'}</button>`; const n = $('#end .btn', el); n.addEventListener('click', next); n.focus(); };
    $$('.keys button', el).forEach(b => b.addEventListener('click', () => press && press(b.dataset.k))); draw(); };
  next(); } },

'xep-thu-tu': { name: 'Xếp đúng thứ tự', bg: '#ebe3d3', how: 'Chạm các mốc theo đúng trình tự: lịch sử ngành, đường đi của ký ức, một hành động ý chí.', time: '3 chuỗi, khoảng 3 phút', run(el, l) {
  const list = shuffle(ORDERS.filter(o => inL(o.l, l))).slice(0, 3), wrong = []; let k = 0, ok = 0;
  const next = () => { if (k === list.length) return finish(el, 'xep-thu-tu', ok, k, wrong, () => this.run(el, l));
    const o = list[k]; let at = 0, miss = 0;
    el.innerHTML = hud(el, `Chuỗi ${k + 1}/${list.length}`, k / list.length, `${ok} đúng`) + `<h2>${o.t}</h2><ol class="seq">${o.i.map((_, i) => `<li class="gap">Bước ${i + 1}</li>`).join('')}</ol><p id="say" role="status">Chạm vào bước đầu tiên.</p><div class="opts">${shuffle(o.i).map(x => `<button class="opt">${x}</button>`).join('')}</div>`;
    $$('.opt', el).forEach(b => b.addEventListener('click', () => { const s = $('#say', el); $$('.no', el).forEach(x => x.classList.remove('no'));
      if (b.textContent !== o.i[at]) { miss++; b.classList.add('no'); s.textContent = 'Chưa phải bước này. Nghĩ xem điều gì phải xảy ra trước.'; return; }
      const li = $$('.seq li', el)[at++]; li.className = ''; li.textContent = `${at}. ${b.textContent}`; b.remove(); s.textContent = 'Đúng. Tiếp theo là gì?';
      if (at < o.i.length) return; const good = !miss; good ? ok++ : wrong.push(o.c); mark(o.c, good); k++;
      $('.opts', el).remove(); s.className = 'fb ok'; s.textContent = `${good ? 'Đúng ngay từ đầu.' : `Hoàn thành, có ${miss} lần chọn nhầm.`} ${o.w} Nguồn của trình tự: ${cite(ORDER_REF[ORDERS.indexOf(o)])}. Câu chữ từng bước do trang viết gọn lại.`;
      const n = document.createElement('button'); n.className = 'btn'; n.textContent = k === list.length ? 'Xem kết quả' : 'Chuỗi tiếp theo'; n.addEventListener('click', next); el.append(n); n.focus(); })); };
  next(); } }
};

// Ôn hôm nay: thẻ đến hạn trước, rồi tối đa 8 thẻ mới của những bài đã đọc
function review(el) {
  const readL = LESSONS.filter(l => S.r[l.n]).map(l => l.n), from = readL.length ? readL : [1];
  let q = [...shuffle(dueCards()), ...CARDS.filter(c => !S.c[c[0]] && from.includes(c[1])).slice(0, 8)].slice(0, 20);
  const total = q.length; let done = 0, ok = 0; const again = new Set();
  if (!total) { const n = LESSONS.find(l => !S.r[l.n]); el.innerHTML = `<h2>Hôm nay không còn thẻ nào đến hạn</h2><p>Các thẻ đã nhớ sẽ quay lại sau 1, 3, 7, 14 rồi 30 ngày. Giáo trình cũng khuyên ôn tập kết hợp với nghỉ ngơi hợp lý (HUTECH tr. 94).</p><div class="row"><a class="btn" href="${n ? '#bai-' + n.n : '#tro-choi'}">${n ? 'Đọc bài mới: ' + n.name : 'Chơi một ván'}</a></div>`; return; }
  const next = () => { if (!q.length) { el.innerHTML = `<div class="big">${ok}/${total}</div><h2>thẻ nhớ được ngay lần đầu</h2><p>${again.size ? `${again.size} thẻ còn lại vẫn đến hạn, bạn có thể ôn thêm bất cứ lúc nào.` : 'Các thẻ này sẽ tự quay lại đúng ngày cần ôn.'}</p><div class="row"><a class="btn" href="#tro-choi">Chơi một ván</a><a class="btn ghost" href="#vuon">Về trang bài học</a></div>`; return; }
    const c = q.shift(), rev = Math.random() < .5, second = again.has(c[0]);
    el.innerHTML = hud(el, `Thẻ ${Math.min(done + 1, total)}/${total}`, done / total, `<span class="tag">Bài ${c[1]}</span>`) + `<button class="flash"><span class="${rev ? 'd' : 'big'}">${rev ? c[3] : c[2]}</span><span class="sm">${rev ? 'Đây là khái niệm nào?' : 'Nói thành lời định nghĩa của bạn'} Chạm để lật thẻ.</span></button><div id="act" class="row" style="margin-top:14px;min-height:48px"></div>`;
    $('.flash', el).addEventListener('click', () => { if ($('#act', el).children.length) return; $('.flash', el).innerHTML = `<span class="big">${c[2]}</span><span class="d">${c[3]}</span><span class="sm">${pg(c[0])}</span>`;
      $('#act', el).innerHTML = `<button class="btn ghost" data-r="0">Chưa nhớ</button><button class="btn alt" data-r="1">Nhớ được</button>`;
      $$('#act button', el).forEach(b => b.addEventListener('click', () => { const r = b.dataset.r === '1'; if (!second) { mark(c[0], r); done++; if (r) ok++; else { again.add(c[0]); q.push(c); } } next(); })); }); };
  next();
}
