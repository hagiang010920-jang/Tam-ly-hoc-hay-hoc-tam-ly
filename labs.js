// Tám "Thử ngay": mỗi hàm nhận một phần tử trống và tự dựng thí nghiệm vào đó.
// leave(fn) đăng ký việc dọn dẹp (tắt đồng hồ) khi người học rời trang.
const cleanups = [];
const leave = fn => cleanups.push(fn);
const wait = (fn, ms) => { const t = setTimeout(fn, ms); leave(() => clearTimeout(t)); return t; };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const avg = a => a.reduce((x, y) => x + y, 0) / a.length;

const LABS = {
react: { title: 'Tự làm một thực nghiệm: đo thời gian phản ứng', run(el) {
  const times = []; let state = 'idle', t0, timer;
  el.innerHTML = `<p>Bấm bắt đầu, chờ ô chuyển sang <b>màu vàng</b> rồi chạm thật nhanh. Làm 5 lần, vì một thực nghiệm phải lặp lại được.</p><button class="pad" id="react-pad">Chạm để bắt đầu</button><p id="react-out" role="status" style="margin-top:14px"></p>`;
  const pad = $('.pad', el), out = $('#react-out', el);
  const arm = () => { state = 'wait'; pad.className = 'pad'; pad.textContent = 'Chờ màu vàng…'; timer = wait(() => { state = 'go'; pad.className = 'pad go'; pad.textContent = 'Chạm!'; t0 = performance.now(); }, 1200 + Math.random() * 2200); };
  pad.addEventListener('click', () => {
    if (state === 'wait') { clearTimeout(timer); state = 'idle'; pad.textContent = 'Hơi sớm. Chạm để thử lại lần này'; return; }
    if (state !== 'go') { if (times.length === 5) times.length = 0; return arm(); }
    times.push(Math.round(performance.now() - t0)); state = 'idle'; pad.className = 'pad';
    if (times.length < 5) { pad.textContent = `${times.at(-1)} mili giây. Chạm cho lần ${times.length + 1}`; out.textContent = 'Các lần đo: ' + times.join(' · '); return; }
    pad.textContent = `Trung bình ${Math.round(avg(times))} mili giây. Chạm để đo lại`;
    out.innerHTML = `Năm lần đo: ${times.join(' · ')}. Chênh nhau ${Math.max(...times) - Math.min(...times)} mili giây dù vẫn là bạn. Giáo trình cũng yêu cầu tiến hành một số lần thì kết quả mới khách quan. Muốn thành thực nghiệm đúng nghĩa, hãy đổi <b>một</b> điều kiện (ví dụ bật nhạc) rồi đo lại và so sánh.`;
  });
}},

views: { title: 'Một tình huống, sáu cách giải thích', run(el) {
  const V = [
    ['Phân tâm', 'Nỗi sợ có thể che một xung đột cũ, chẳng hạn ký ức bị chê cười đã dồn nén. Né tránh giúp chị bớt lo mà không biết vì sao.'],
    ['Hành vi', 'Lần trước nói vấp và bị cười, nên "đứng trước đám đông" đã gắn với xấu hổ. Mỗi lần tránh được thì nhẹ người, và sự né tránh được củng cố.'],
    ['Nhân bản', 'Chị muốn mình là người tự tin, nhưng thấy mình vụng về. Khoảng cách giữa hai hình ảnh ấy làm chị khổ sở.'],
    ['Nhận thức', 'Chị nghĩ "mọi người sẽ thấy mình dở", chú ý vào một gương mặt cau có và bỏ qua mười người đang gật đầu.'],
    ['Sinh học', 'Hạch hạnh nhân báo động, cơ thể tiết adrenaline: tim nhanh, huyết áp tăng, cơ căng lên.'],
    ['Hoạt động', 'Chị ít có dịp nói trước nhóm. Kỹ năng và sự tự tin hình thành qua chính việc nói, bắt đầu từ nhóm nhỏ.']];
  el.innerHTML = `<p class="case">Chị Lan làm việc giỏi nhưng luôn từ chối thuyết trình. Nghĩ đến chuyện đứng lên nói, chị run tay và tim đập nhanh.</p><p>Chọn một trường phái để nghe cách giải thích. Trước khi bấm, thử tự đoán.</p><div class="tabs">${V.map((v, i) => `<button aria-pressed="false" data-i="${i}">${v[0]}</button>`).join('')}</div><p class="fb" role="status" style="min-height:84px">Bạn sẽ bắt đầu từ góc nhìn nào?</p>`;
  $$('button', el).forEach(b => b.addEventListener('click', () => { $$('button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.fb', el).textContent = V[b.dataset.i][1]; }));
}},

brain: { title: 'Chạm vào não để khám phá', run(el) {
  const R = {
    tran: ['Thuỳ trán', 'Lập kế hoạch, lập luận, tự kiểm soát. Dải sau cùng của thuỳ này điều khiển vận động có chủ ý.', '#cdb08a', 'M60 190C40 130 80 60 170 45C195 41 205 45 214 52L190 165C160 185 110 200 60 190Z', [118, 118]],
    dinh: ['Thuỳ đỉnh', 'Nhận và xử lý cảm giác từ cơ thể, như chạm, áp lực và đau.', '#e7dcc8', 'M214 52C270 45 320 75 340 120L290 172C255 165 220 165 190 165Z', [258, 112]],
    cham: ['Thuỳ chẩm', 'Xử lý hình ảnh: màu sắc, chuyển động, hình dạng.', '#a9b0b6', 'M340 120C370 160 372 205 345 225L300 217L290 172Z', [326, 178]],
    duong: ['Thuỳ thái dương', 'Âm thanh, ngôn ngữ và trí nhớ.', '#d3d7da', 'M100 205C130 195 165 185 190 167C220 167 260 167 290 172L300 217C260 235 220 262 165 262C125 262 95 235 100 205Z', [180, 238]],
    tieu: ['Tiểu não', 'Giữ thăng bằng, tư thế và phối hợp động tác.', '#b8946a', 'M262 240C290 225 325 222 345 232C355 262 325 292 290 288C265 284 252 262 262 240Z', [304, 260]],
    than: ['Thân não', 'Lo các chức năng sống còn như thở và nuốt.', '#8f979d', 'M215 257C235 252 250 247 262 242C258 265 272 290 276 325L236 325C236 295 230 275 215 257Z', [250, 310]],
    broca: ['Vùng Broca', 'Nằm ở thuỳ trán, bán cầu trái. Giúp nói thành lời trôi chảy.', '#6b5136', '', [122, 172]],
    wer: ['Vùng Wernicke', 'Nằm ở thuỳ thái dương. Giúp hiểu lời nói.', '#8c6c48', '', [262, 192]],
    hanh: ['Hạch hạnh nhân', 'Thuộc hệ viền, nằm bên dưới vỏ não. Đánh giá đe doạ và cảm xúc rất nhanh.', '#2f3336', '', [172, 208]],
    haima: ['Hồi hải mã', 'Thuộc hệ viền, nằm bên dưới vỏ não. Chuyển ký ức ngắn hạn thành dài hạn.', '#2f3336', '', [212, 208]] };
  const short = { tran: 'Trán', dinh: 'Đỉnh', cham: 'Chẩm', duong: 'Thái dương', tieu: 'Tiểu não' };
  el.innerHTML = `<div class="two"><svg viewBox="30 30 350 305" role="img" aria-label="Não nhìn từ bên trái, mặt hướng về bên trái">${Object.entries(R).map(([k, r]) => r[3] ? `<path class="region" data-k="${k}" d="${r[3]}" fill="${r[2]}"/>` : `<circle class="region" data-k="${k}" cx="${r[4][0]}" cy="${r[4][1]}" r="13" fill="${r[2]}"/>`).join('')}${Object.entries(short).map(([k, s]) => `<text x="${R[k][4][0]}" y="${R[k][4][1]}" text-anchor="middle" font-size="16" font-weight="700" fill="#2f3336" pointer-events="none">${s}</text>`).join('')}</svg><div><div class="tabs">${Object.entries(R).map(([k, r]) => `<button data-k="${k}" aria-pressed="false">${r[0]}</button>`).join('')}</div><div class="fb" role="status" style="min-height:110px"></div></div></div>`;
  const pick = k => { $$('[data-k]', el).forEach(x => { x.classList.toggle('on', x.dataset.k === k); if (x.tagName === 'BUTTON') x.setAttribute('aria-pressed', x.dataset.k === k); }); $('.fb', el).innerHTML = `<h3>${R[k][0]}</h3>${R[k][1]}`; };
  $$('[data-k]', el).forEach(x => x.addEventListener('click', () => pick(x.dataset.k))); pick('tran');
}},

stroop: { title: 'Thử nghiệm Stroop: khi thói quen đọc cản đường', run(el) {
  const C = [['ĐỎ', '#e0301e'], ['VÀNG', '#edc95c'], ['TÍM', '#a45fe0'], ['HỒNG', '#ff9fc0']]; let list, k, t0, rec;
  const intro = () => { el.innerHTML = `<p>Bạn sẽ thấy một chữ. Hãy chọn <b>màu mực</b> của nó, đừng để ý nghĩa của chữ. Có 16 lượt.</p><button class="btn">Bắt đầu</button>`; $('.btn', el).addEventListener('click', start); };
  const start = () => { list = shuffle([...Array(16)].map((_, i) => { const w = i % 4; return i < 8 ? [w, w] : [w, (w + 1 + (i % 3)) % 4]; })); k = 0; rec = { same: [], diff: [], err: 0 }; next(); };
  const next = () => {
    if (k === 16) { const a = Math.round(avg(rec.same)), b = Math.round(avg(rec.diff));
      el.innerHTML = `<div class="two"><div><h3>Chữ khớp màu</h3><div class="big">${a}</div>mili giây mỗi lượt</div><div><h3>Chữ lệch màu</h3><div class="big">${b}</div>mili giây mỗi lượt</div></div><p style="margin-top:16px">${b > a ? `Bạn chậm hơn ${b - a} mili giây khi chữ và màu lệch nhau.` : 'Lần này bạn không chậm đi khi chữ lệch màu. Mười sáu lượt là ít, thử lại xem sao.'} Chọn nhầm ${rec.err} lần. Theo Goldstein, đọc chữ đã được luyện đến mức tự động, nên nghĩa của chữ cạnh tranh và làm chậm việc gọi tên màu.</p><button class="btn ghost">Làm lại</button>`;
      return $('.btn', el).addEventListener('click', start); }
    const [w, c] = list[k];
    el.innerHTML = `<div class="hud"><span>Lượt ${k + 1}/16</span></div><div class="fall" style="background:#2f3336"><b style="font-size:56px;color:${C[c][1]}">${C[w][0]}</b></div><p style="margin:14px 0 0">Màu mực là:</p><div class="opts" style="grid-template-columns:repeat(2,minmax(0,1fr))">${C.map((x, i) => `<button class="opt" data-i="${i}">${x[0].charAt(0) + x[0].slice(1).toLowerCase()}</button>`).join('')}</div>`;
    t0 = performance.now();
    $$('.opt', el).forEach(b => b.addEventListener('click', () => { if (+b.dataset.i !== c) { rec.err++; b.classList.add('no'); return; } rec[w === c ? 'same' : 'diff'].push(performance.now() - t0); k++; next(); }));
  };
  intro();
}},

illus: { title: 'Đo ảo ảnh của chính mình', run(el) {
  el.innerHTML = `<div class="two"><div><h3>Hai đoạn thẳng</h3><p>Kéo thanh trượt cho đến khi đoạn dưới trông <b>dài bằng</b> đoạn trên.</p><svg viewBox="0 0 320 130" id="ml" role="img" aria-label="Ảo ảnh Müller-Lyer"></svg><input type="range" id="mlr" min="90" max="230" value="105" aria-label="Độ dài đoạn dưới"><button class="btn alt" data-a="ml">Đo thử</button><p class="fb" id="mlo" role="status" hidden style="margin-top:12px"></p></div><div><h3>Hai hình tròn cam</h3><p>Kéo cho đến khi hình tròn bên phải trông <b>to bằng</b> hình bên trái.</p><svg viewBox="0 0 320 170" id="eb" role="img" aria-label="Ảo ảnh Ebbinghaus"></svg><input type="range" id="ebr" min="10" max="32" step=".25" value="13" aria-label="Độ lớn hình tròn bên phải"><button class="btn alt" data-a="eb">Đo thử</button><p class="fb" id="ebo" role="status" hidden style="margin-top:12px"></p></div></div><p style="margin-top:18px">Giáo trình xem sai lệch này có tính quy luật, vì nó xảy ra ở tất cả mọi người bình thường.</p>`;
  const L = 160, ln = (y, len, d) => { const a = 160 - len / 2, b = 160 + len / 2; return `<path d="M${a} ${y}H${b}M${a + d} ${y - 16}L${a} ${y}L${a + d} ${y + 16}M${b - d} ${y - 16}L${b} ${y}L${b - d} ${y + 16}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`; };
  const ml = () => $('#ml', el).innerHTML = ln(32, L, 18) + ln(94, +$('#mlr', el).value, -18);
  const ring = (cx, cy, n, R, r) => [...Array(n)].map((_, i) => `<circle cx="${cx + R * Math.cos(i * 2 * Math.PI / n)}" cy="${cy + R * Math.sin(i * 2 * Math.PI / n)}" r="${r}" fill="light-dark(#a9b0b6,#7d868d)"/>`).join('');
  const eb = () => { const r = +$('#ebr', el).value; $('#eb', el).innerHTML = ring(88, 85, 6, 55, 25) + `<circle cx="88" cy="85" r="20" fill="#b8946a"/>` + ring(248, 85, 8, r + 12, 6) + `<circle cx="248" cy="85" r="${r}" fill="#b8946a"/>`; };
  $('#mlr', el).addEventListener('input', ml); $('#ebr', el).addEventListener('input', eb); ml(); eb();
  const say = (id, v, base, what) => { const p = Math.round((v / base - 1) * 100), o = $(id, el); o.hidden = false; o.textContent = Math.abs(p) <= 2 ? `Gần như chính xác (lệch ${Math.abs(p)}%). Lần này mắt bạn không bị lừa nhiều.` : `Thật ra ${what} của bạn đang ${p < 0 ? 'nhỏ' : 'lớn'} hơn ${Math.abs(p)}%. Đó là độ lớn của ảo ảnh ở bạn lúc này.`; };
  $('[data-a=ml]', el).addEventListener('click', () => say('#mlo', +$('#mlr', el).value, L, 'đoạn dưới'));
  $('[data-a=eb]', el).addEventListener('click', () => say('#ebo', +$('#ebr', el).value, 20, 'đường kính hình bên phải'));
}},

span: { title: 'Trí nhớ làm việc của bạn giữ được mấy số?', run(el) {
  let len, best, miss;
  const intro = () => { el.innerHTML = `<p>Các chữ số hiện lần lượt. Khi hết, hãy nhập lại đúng thứ tự. Bắt đầu với 4 số, đúng thì dài thêm một số, sai hai lần thì dừng.</p><button class="btn">Bắt đầu</button>`; $('.btn', el).addEventListener('click', () => { len = 4; best = 0; miss = 0; show(); }); };
  const show = () => { let s = ''; while (s.length < len) { const d = String(Math.random() * 10 | 0); if (d !== s.at(-1)) s += d; } let i = 0;
    el.innerHTML = `<div class="hud"><span>Chuỗi ${len} số</span></div><div class="digit" aria-live="assertive"></div>`; const box = $('.digit', el);
    const step = () => { if (i === s.length) return ask(s); box.textContent = s[i++]; wait(() => { box.textContent = ''; wait(step, 200); }, 750); }; wait(step, 600); };
  const ask = s => { let v = '';
    el.innerHTML = `<div class="hud"><span>Nhập lại ${len} số</span></div><div class="digit" style="font-size:44px;min-height:76px;letter-spacing:6px">·</div><div class="keys" style="max-width:420px;margin:auto;grid-template-columns:repeat(5,1fr)">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(d => `<button>${d}</button>`).join('')}</div><p style="text-align:center;margin-top:12px"><button class="btn ghost">Xoá số cuối</button></p>`;
    const put = () => { $('.digit', el).textContent = v || '·'; if (v.length === s.length) { if (v === s) { best = len; miss = 0; len++; } else miss++; if (miss === 2 || len > 12) return done(); el.innerHTML = `<p class="fb ${v === s ? 'ok' : 'no'}">${v === s ? 'Đúng rồi. Thêm một số nữa.' : `Chưa đúng, chuỗi là ${s}. Thử lại một chuỗi khác cùng độ dài.`}</p>`; wait(show, 1500); } };
    $$('.keys button', el).forEach(b => b.addEventListener('click', () => { if (v.length < s.length) { v += b.textContent; put(); } })); $('.ghost', el).addEventListener('click', () => { v = v.slice(0, -1); put(); }); };
  const done = () => { el.innerHTML = `<div class="big">${best ? best + ' số' : 'Dưới 4 số'}</div><p>Theo Goldstein, dung lượng trung bình đo bằng dãy số khoảng 5 đến 9 mục; các cách đo mới hơn cho con số thấp hơn, khoảng 4.</p><p>Giờ thử nhớ dãy <b>1 9 7 5 2 0 2 6 1 0 1 0</b>, rồi thử nhớ <b>1975 – 2026 – 1010</b>. Vẫn 12 chữ số, nhưng chỉ còn 3 nhóm có nghĩa. Đó là việc gom nhóm (chunking).</p><button class="btn ghost">Đo lại</button>`; $('.btn', el).addEventListener('click', intro); };
  intro();
}},

breath: { title: 'Một phút quan sát cảm xúc qua hơi thở', run(el) {
  let before = null;
  const rate = (q, cb) => { el.innerHTML = `<p class="case">${q}</p><div class="tabs">${['1 · rất thư giãn', '2', '3', '4', '5 · rất căng'].map((x, i) => `<button data-i="${i + 1}">${x}</button>`).join('')}</div><p class="sm mut">Nếu thấy chóng mặt hay khó chịu, hãy dừng lại và thở bình thường.</p>`; $$('.tabs button', el).forEach(b => b.addEventListener('click', () => cb(+b.dataset.i))); };
  const go = () => { let n = 0; const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    el.innerHTML = `<p style="text-align:center">Hít vào 4 giây, thở ra 6 giây, làm 6 nhịp. Để ý vai, hàm và bụng của bạn.</p><div class="air"><span></span></div><p style="text-align:center"><button class="btn ghost">Dừng sớm</button></p>`;
    const a = $('.air', el), s = $('span', a); $('.btn', el).addEventListener('click', () => { n = 99; end(); });
    const cyc = () => { if (n >= 6) return n < 99 && end(); n++; s.innerHTML = `Hít vào<br>nhịp ${n}/6`; if (!still) { a.style.transition = 'transform 4s ease-in-out'; a.style.transform = 'scale(1.1)'; }
      wait(() => { if (n > 6) return; s.innerHTML = `Thở ra<br>nhịp ${n}/6`; if (!still) { a.style.transition = 'transform 6s ease-in-out'; a.style.transform = 'scale(.7)'; } wait(cyc, 6000); }, 4000); }; wait(cyc, 300); };
  const end = () => rate('Bây giờ bạn thấy căng ở mức nào?', x => { const d = before - x; el.innerHTML = `<div class="big">${before} → ${x}</div><p>${d > 0 ? 'Bạn thấy nhẹ hơn trước.' : d < 0 ? 'Bạn thấy căng hơn trước. Điều này có thể xảy ra. Nếu khó chịu, hãy dừng bài tập.' : 'Mức căng không đổi.'}</p><p>Bạn vừa <b>tự quan sát</b>: gọi tên trạng thái, làm một việc, rồi quan sát lại. Một lần thử chưa chứng minh được tác dụng của bài thở; ghi lại vài ngày sẽ đáng tin hơn.</p><button class="btn ghost">Làm lại</button>`; $('.btn', el).addEventListener('click', start); });
  const start = () => rate('Ngay lúc này, bạn thấy căng ở mức nào?', x => { before = x; go(); });
  start();
}},

self: { title: 'Mình bây giờ và mình mong muốn', run(el) {
  const T = ['Bình tĩnh', 'Tự tin', 'Kỷ luật', 'Cởi mở', 'Kiên nhẫn'];
  el.innerHTML = `<p>Theo Carl Rogers, ta thấy mình có giá trị hơn khi <b>hình ảnh bản thân</b> và <b>cái tôi lý tưởng</b> gần nhau. Kéo các thanh từ 0 đến 10 xem hai vòng tròn của bạn ra sao.</p><div class="two"><div>${T.map((t, i) => `<h3 style="margin-top:8px">${t}</h3><label class="sm">Bây giờ<input type="range" id="now${i}" min="0" max="10" value="${[5, 6, 4, 7, 5][i]}"></label><label class="sm">Mong muốn<input type="range" id="want${i}" min="0" max="10" value="8"></label>`).join('')}</div><div><svg viewBox="0 0 320 190" role="img" aria-label="Độ trùng của hai vòng tròn"></svg><p class="fb" role="status"></p></div></div><p class="sm mut">Đây là bài suy ngẫm, không phải trắc nghiệm đã chuẩn hoá. Các con số không được lưu.</p>`;
  const draw = () => { const g = T.map((_, i) => $('#want' + i, el).value - $('#now' + i, el).value), m = avg(g.map(Math.abs)) / 10, d = 14 + m * 150, k = g.reduce((b, x, i) => Math.abs(x) > Math.abs(g[b]) ? i : b, 0);
    $('svg', el).innerHTML = `<circle cx="${160 - d / 2}" cy="95" r="76" fill="#d8c19c" fill-opacity=".85"/><circle cx="${160 + d / 2}" cy="95" r="76" fill="#a9b0b6" fill-opacity=".7"/><text x="${160 - d / 2 - 70}" y="186" font-size="15" font-weight="700" fill="var(--ink)">Bây giờ</text><text x="${160 + d / 2 + 70}" y="186" text-anchor="end" font-size="15" font-weight="700" fill="var(--ink)">Mong muốn</text>`;
    $('.fb', el).textContent = g[k] ? `Khoảng cách lớn nhất nằm ở "${T[k].toLowerCase()}". Bạn nghĩ gì về khoảng cách ấy?` : 'Hai hình ảnh đang trùng nhau theo các con số bạn chọn.'; };
  $$('input', el).forEach(x => x.addEventListener('input', draw)); draw();
}}
};
