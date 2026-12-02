// Linh kiện chung cho A/B/C: màn tin nhắn (bối cảnh), form điền tay, màn hình xác nhận, PIN, kết quả,
// ghi chú điều phối. Mỗi option chỉ tự dựng phần tương tác then chốt (30%).
(function () {
  const P = new URLSearchParams(location.search);
  const HAS_ORDER = !!P.get('order');
  const ORDER = (P.get('order') || 'ABC').toUpperCase().replace(/[^ABC]/g, '') || 'ABC';

  /* ---------- Bộ nhớ an toàn (artifact/private window có thể chặn storage) ---------- */
  function store(kind) {
    try { const s = window[kind]; s.setItem('tt-probe', '1'); s.removeItem('tt-probe'); return s; } catch (e) { return null; }
  }
  const LS = store('localStorage'), SS = store('sessionStorage');
  const mem = {};
  const sget = k => (SS ? SS.getItem(k) : mem[k] == null ? null : mem[k]);
  const sset = (k, v) => { if (SS) SS.setItem(k, v); else mem[k] = v; };

  /* ---------- Chế độ người điều phối: ?note=1, hoặc bấm phím D (nhớ trong phiên) ---------- */
  if (P.get('note') === '1') sset('tt-note', '1');
  let NOTE = sget('tt-note') === '1';
  function applyNote() { document.body.classList.toggle('note', NOTE); }
  document.addEventListener('DOMContentLoaded', applyNote);
  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    if (e.key === 'd' || e.key === 'D') { NOTE = !NOTE; sset('tt-note', NOTE ? '1' : '0'); applyNote(); }
  });

  function qs(extra) {
    const p = new URLSearchParams();
    if (HAS_ORDER) p.set('order', ORDER);
    Object.entries(extra || {}).forEach(([k, v]) => p.set(k, v));
    const s = p.toString();
    return s ? '?' + s : '';
  }
  function optionUrl(letter) { return 'option-' + letter.toLowerCase() + '.html' + qs(); }
  function homeUrl() { return 'index.html' + qs(); }
  function nextAfter(letter) {
    if (!HAS_ORDER) return null;
    const i = ORDER.indexOf(letter);
    return i >= 0 && i < ORDER.length - 1 ? ORDER[i + 1] : null;
  }

  const fmt = n => (Number(n) || 0).toLocaleString('vi-VN') + 'đ';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const digits = s => String(s == null ? '' : s).replace(/\D/g, '');
  const group4 = s => digits(s).replace(/(\d{4})(?=\d)/g, '$1 ');
  const initials = name => name.split(' ').slice(-1)[0][0].toUpperCase();
  function acctHtml(acct) {
    const head = acct.slice(0, -4).replace(/(\d{4})(?=\d)/g, '$1 ');
    return '<span class="acct">' + esc(head) + ' <b>' + esc(acct.slice(-4)) + '</b></span>';
  }
  function findByAcct(acct, bank) {
    const a = digits(acct);
    return Object.values(FX.people).find(p => p.acct === a && (!bank || p.bank === bank)) || null;
  }
  function personBadge(p) {
    return p.last ? '<span class="badge">Đã chuyển ' + esc(p.last) + '</span>'
                  : '<span class="badge new">Chưa từng chuyển cho người này</span>';
  }

  /* ---------- Sao chép tin nhắn (giữ qua các trang trong cùng phiên) ---------- */
  function copy(text) {
    sset('tt-clip', text);
    try { navigator.clipboard && navigator.clipboard.writeText(text).catch(() => {}); } catch (e) {}
  }
  const clip = () => sget('tt-clip') || '';

  /* ---------- Nhật ký thao tác cho người điều phối (Fact-First) ---------- */
  const T0 = Date.now();
  const events = [];
  function log(msg) {
    events.push('[' + ((Date.now() - T0) / 1000).toFixed(1) + 's] ' + msg);
    const el = document.getElementById('tt-log');
    if (el) el.textContent = events.join('\n');
  }

  let toastTimer;
  function toast(msg, action) {
    const host = document.querySelector('.phone') || document.body;
    let t = host.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); host.appendChild(t); }
    t.innerHTML = '<span>' + esc(msg) + '</span>' + (action ? '<button type="button">' + esc(action.label) + '</button>' : '');
    t.hidden = false;
    if (action) t.querySelector('button').onclick = () => { t.hidden = true; action.run(); };
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), action ? 6000 : 2600);
  }

  /* ---------- MÀN HÌNH 1: bối cảnh chung — cuộc trò chuyện với Minh ---------- */
  function chatHTML(footer) {
    return `
      <div class="bar chat">
        <div class="avatar" style="width:38px;height:38px;font-size:14px;background:linear-gradient(135deg,#ffd8a8,#ffa94d);color:#7a3d00">M</div>
        <div>${esc(FX.message.from)}<small>● Đang hoạt động</small></div>
      </div>
      <div class="content chat-body">
        <div class="chat-time">Hôm nay 12:58</div>
        <div class="bubble-row"><div class="avatar">M</div><div class="bubble">Cơm trưa nay ngon ghê, lần sau đi tiếp nha 😋</div></div>
        <div class="chat-time">Hôm nay ${esc(FX.message.time)}</div>
        <div class="bubble-row"><div class="avatar">M</div><div class="bubble">${esc(FX.message.text)}</div></div>
        <button type="button" class="link" data-tt="copy" style="align-self:flex-start;margin-left:38px">⧉ Sao chép tin nhắn</button>
        <div style="flex:1"></div>
        ${footer || ''}
      </div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-tt="copy"]');
    if (!b) return;
    copy(FX.message.text); log('Sao chép tin nhắn của Minh'); toast('Đã sao chép tin nhắn');
  });

  /* ---------- Thanh tiến độ + đường quay về (Reset Path) ---------- */
  function progress(letter) {
    if (!HAS_ORDER) return `Phương án ${letter}`;
    const i = ORDER.indexOf(letter);
    return `Phương án ${letter} · ${i + 1}/${ORDER.length}`;
  }
  function renderProgress(el, letter) {
    el.innerHTML = `<span>${esc(progress(letter))}</span><a class="link" href="${homeUrl()}">↺ Làm lại / chọn phương án khác</a>`;
  }

  /* ---------- Kết quả từng lượt (người điều phối xem ở màn bắt đầu) ---------- */
  function results() { try { return JSON.parse((LS && LS.getItem('trontron-results')) || '[]'); } catch (e) { return []; } }
  function logResult(option, draft) {
    const all = results();
    all.push({ option, person: draft.person.id, amount: draft.amount, note: draft.note,
      correct: draft.person.id === FX.expected.person && draft.amount === FX.expected.amount,
      secs: Math.round((Date.now() - T0) / 1000), at: new Date().toLocaleTimeString('vi-VN') });
    if (LS) LS.setItem('trontron-results', JSON.stringify(all));
  }
  function renderResults(el) {
    const all = results();
    el.innerHTML = all.length ? all.map(r => `<li>${r.at} · <b>${r.option}</b>: ${esc(FX.people[r.person].holder)} · ${fmt(r.amount)} · ${r.secs || '?'} giây ${r.correct ? '✅' : '❌ sai người/số tiền'}</li>`).join('') : '<li>Chưa có lượt nào</li>';
  }
  function reset() { if (LS) LS.removeItem('trontron-results'); }

  /* ---------- Form điền tay (fallback ở mọi option) ---------- */
  function renderManual(el, prefill, opts) {
    prefill = prefill || {};
    const p0 = prefill.person || null;
    el.innerHTML = `
      <div class="label">Điền tay</div>
      ${opts.banner ? `<div class="hint"><span>✨</span><span>${opts.banner}</span></div>` : ''}
      <div class="field"><span class="muted">Chọn nhanh từ danh sách đã lưu</span>
        <select data-k="saved"><option value="">— Không chọn —</option>
          ${FX.saved.map(id => `<option value="${id}">${esc(FX.people[id].display)} · ${esc(FX.people[id].bank)} ****${FX.people[id].acct.slice(-4)}</option>`).join('')}
        </select></div>
      <div class="field"><span class="muted">Ngân hàng</span>
        <select data-k="bank">${FX.banks.map(b => `<option${p0 && p0.bank === b ? ' selected' : ''}>${b}</option>`).join('')}</select></div>
      <div class="field"><span class="muted">Số tài khoản</span>
        <input data-k="acct" inputmode="numeric" autocomplete="off" value="${esc(p0 ? p0.acct : '')}" placeholder="Nhập số tài khoản"></div>
      <div class="muted" data-k="holder"></div>
      <div class="field"><span class="muted">Số tiền</span>
        <input data-k="amount" inputmode="numeric" autocomplete="off" value="${prefill.amount ? Number(prefill.amount).toLocaleString('vi-VN') : ''}" placeholder="0"></div>
      <div class="field"><span class="muted">Nội dung</span>
        <input data-k="note" autocomplete="off" value="${esc(prefill.note || '')}" placeholder="Nội dung chuyển tiền"></div>
      <div class="err" data-k="err" role="alert"></div>
      <button class="btn" data-k="next">Tiếp tục</button>
      <button class="btn ghost" data-k="cancel">Huỷ</button>`;
    const $ = k => el.querySelector('[data-k="' + k + '"]');
    let touched = false;
    const touch = what => { if (!touched) { touched = true; log('Sửa form điền tay (' + what + ')'); } };
    function lookup() {
      const p = findByAcct($('acct').value, $('bank').value);
      $('holder').innerHTML = p ? 'Chủ tài khoản: <b>' + esc(p.holder) + '</b>'
        : (digits($('acct').value).length >= 8 ? '<span class="err">Không tìm thấy tài khoản ở ngân hàng này</span>' : '');
      return p;
    }
    lookup();
    $('acct').addEventListener('input', () => { touch('số tài khoản'); lookup(); });
    $('bank').addEventListener('change', () => { touch('ngân hàng'); lookup(); });
    $('amount').addEventListener('input', e => { touch('số tiền'); const d = digits(e.target.value).slice(0, 9); e.target.value = d ? Number(d).toLocaleString('vi-VN') : ''; });
    $('note').addEventListener('input', () => touch('nội dung'));
    $('saved').addEventListener('change', e => {
      const p = FX.people[e.target.value]; if (!p) return;
      $('bank').value = p.bank; $('acct').value = p.acct; lookup(); log('Chọn người đã lưu: ' + p.display);
    });
    $('next').addEventListener('click', () => {
      const person = lookup();
      const amount = parseInt(digits($('amount').value), 10) || 0;
      const err = !person ? 'Chưa tìm thấy tài khoản người nhận. Kiểm tra ngân hàng và số tài khoản.'
        : !amount ? 'Bạn chưa nhập số tiền.' : amount > FX.balance ? 'Số dư không đủ.' : '';
      $('err').textContent = err;
      if (err) { log('Tiếp tục → lỗi: ' + err); return; }
      log(`Form → xác nhận: ${person.holder} · ${fmt(amount)}`);
      opts.onNext({ person, amount, note: $('note').value.trim() || 'Chuyển tiền' });
    });
    $('cancel').addEventListener('click', () => { log('Huỷ form điền tay'); opts.onCancel(); });
  }

  /* ---------- MÀN HÌNH 3: Xác nhận → PIN → Kết quả (chung cho cả 3 option) ---------- */
  function renderConfirm(el, draft, opts) {
    const p = draft.person;
    el.innerHTML = `
      <div class="label">Xác nhận chuyển tiền</div>
      <div class="card" style="text-align:center;padding:20px 16px">
        <div class="muted">Số tiền chuyển</div>
        <div class="big" style="font-size:34px;color:var(--brand)">${fmt(draft.amount)}</div>
        <div class="muted" style="margin-top:4px">“${esc(draft.note)}”</div></div>
      <div class="card"><div class="label">Người nhận</div>
        <div class="person"><div class="avatar">${initials(p.holder)}</div>
        <div><div><b>${esc(p.holder)}</b></div>
        <div class="muted">${esc(p.bank)} · ${acctHtml(p.acct)}</div>
        <div style="margin-top:6px">${personBadge(p)}</div></div></div></div>
      <div class="muted" style="text-align:center">Số dư sau khi chuyển: <b>${fmt(FX.balance - draft.amount)}</b></div>
      <div style="flex:1"></div>
      <button class="btn" data-k="ok">Xác nhận</button>
      <button class="btn secondary" data-k="back">Quay lại sửa</button>`;
    el.querySelector('[data-k="back"]').onclick = () => { log('Quay lại sửa từ màn xác nhận'); opts.onBack(); };
    el.querySelector('[data-k="ok"]').onclick = () => { log('Bấm Xác nhận → nhập PIN'); renderPin(el, draft, opts); };
  }

  function renderPin(el, draft, opts) {
    let pin = '';
    el.innerHTML = `
      <div style="text-align:center;margin-top:12px"><div style="font-size:18px;font-weight:700">Nhập mã PIN</div>
      <div class="muted">Chuyển ${fmt(draft.amount)} cho ${esc(draft.person.holder)}</div>
      <div class="muted" style="font-size:12px">Bản mô phỏng: 6 số bất kỳ</div></div>
      <div class="pin-dots">${'<span></span>'.repeat(6)}</div>
      <div class="keypad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k => `<button type="button" ${k === '' ? 'disabled style="visibility:hidden"' : ''}>${k}</button>`).join('')}</div>
      <button class="btn ghost" data-k="back">Huỷ, quay lại</button>`;
    const dots = el.querySelectorAll('.pin-dots span');
    el.querySelectorAll('.keypad button').forEach(b => b.onclick = () => {
      if (pin.length === 6) return;
      if (b.textContent === '⌫') pin = pin.slice(0, -1); else pin += b.textContent;
      dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
      if (pin.length === 6) setTimeout(() => renderDone(el, draft, opts), 300);
    });
    el.querySelector('[data-k="back"]').onclick = () => renderConfirm(el, draft, opts);
  }

  function renderDone(el, draft, opts) {
    logResult(opts.option, draft);
    const ok = draft.person.id === FX.expected.person, okAmt = draft.amount === FX.expected.amount;
    log(`HOÀN THÀNH: ${draft.person.holder} · ${fmt(draft.amount)} → người nhận ${ok ? 'đúng' : 'SAI'}, số tiền ${okAmt ? 'đúng' : 'SAI'}`);
    const nxt = nextAfter(opts.option);
    el.innerHTML = `
      <div style="height:28px"></div>
      <div class="ok-icon">✓</div>
      <div style="text-align:center"><div style="font-size:20px;font-weight:800">Chuyển tiền thành công</div>
        <div class="big" style="color:var(--brand);margin-top:6px">${fmt(draft.amount)}</div></div>
      <div class="card"><div class="label">Người nhận</div>
        <div class="person"><div class="avatar">${initials(draft.person.holder)}</div>
        <div><b>${esc(draft.person.holder)}</b>
        <div class="muted">${esc(draft.person.bank)} · ${acctHtml(draft.person.acct)}</div></div></div>
        <div class="muted" style="margin-top:10px">Nội dung: ${esc(draft.note)}</div></div>
      <div class="card" style="text-align:center">Bạn đã xong <b>phương án ${opts.option}</b>.</div>
      <div style="flex:1"></div>
      ${nxt ? `<a class="btn" href="${optionUrl(nxt)}">Sang phương án tiếp theo</a>` : ''}
      <a class="btn ${nxt ? 'secondary' : ''}" href="${homeUrl()}">Về màn hình chọn phương án</a>`;
  }

  window.TT = { ORDER, HAS_ORDER, qs, optionUrl, homeUrl, nextAfter, fmt, esc, digits, group4, acctHtml, findByAcct, personBadge, initials,
    copy, clip, log, toast, chatHTML, renderManual, renderConfirm, progress, renderProgress, renderResults, results, reset,
    get NOTE() { return NOTE; } };
})();
