// Linh kiện chung: điều hướng theo thứ tự luân phiên, form điền tay, màn hình xác nhận, PIN, kết quả.
(function () {
  const P = new URLSearchParams(location.search);
  const HAS_ORDER = !!P.get('order');
  const ORDER = (P.get('order') || 'ABC').toUpperCase().replace(/[^ABC]/g, '') || 'ABC';
  const NOTE = P.get('note') === '1';
  if (NOTE) document.addEventListener('DOMContentLoaded', () => document.body.classList.add('note'));

  function qs(extra) {
    const p = new URLSearchParams();
    p.set('order', ORDER);
    if (NOTE) p.set('note', '1');
    Object.entries(extra || {}).forEach(([k, v]) => p.set(k, v));
    return '?' + p.toString();
  }
  function optionUrl(letter) { return 'option-' + letter.toLowerCase() + '.html' + qs(); }
  function homeUrl() { return 'index.html' + qs(); }
  function nextAfter(letter) {
    if (!HAS_ORDER) return null; // mở lẻ một option: không dẫn sang option khác
    const i = ORDER.indexOf(letter);
    return i >= 0 && i < ORDER.length - 1 ? ORDER[i + 1] : null;
  }

  const fmt = n => (Number(n) || 0).toLocaleString('vi-VN') + 'đ';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const initials = name => name.split(' ').slice(-1)[0][0].toUpperCase();
  function acctHtml(acct) {
    const head = acct.slice(0, -4).replace(/(\d{4})(?=\d)/g, '$1 ');
    return '<span class="acct">' + esc(head) + ' <b>' + esc(acct.slice(-4)) + '</b></span>';
  }
  function findByAcct(acct) {
    const a = String(acct || '').replace(/\D/g, '');
    return Object.values(FX.people).find(p => p.acct === a) || null;
  }
  function personBadge(p) {
    return p.last ? '<span class="badge">Đã chuyển ' + esc(p.last) + '</span>'
                  : '<span class="badge new">Chưa từng chuyển cho người này</span>';
  }

  // Ghi kết quả để người điều phối xem (chỉ hiện ở chế độ ?note=1)
  function logResult(option, draft) {
    const all = JSON.parse(localStorage.getItem('trontron-results') || '[]');
    all.push({ option, person: draft.person.id, amount: draft.amount, note: draft.note,
      correct: draft.person.id === FX.expected.person && draft.amount === FX.expected.amount, at: new Date().toLocaleTimeString('vi-VN') });
    localStorage.setItem('trontron-results', JSON.stringify(all));
  }

  /* ---------- Form điền tay (dùng làm fallback ở mọi option) ---------- */
  function renderManual(el, prefill, opts) {
    prefill = prefill || {};
    const p0 = prefill.person || null;
    el.innerHTML = `
      <div class="label">Điền tay</div>
      <div class="field"><span class="muted">Chọn nhanh từ danh sách đã lưu</span>
        <select data-k="saved"><option value="">— Không chọn —</option>
          ${FX.saved.map(id => `<option value="${id}">${esc(FX.people[id].display)} · ${esc(FX.people[id].bank)} ****${FX.people[id].acct.slice(-4)}</option>`).join('')}
        </select></div>
      <div class="field"><span class="muted">Ngân hàng</span>
        <select data-k="bank">${FX.banks.map(b => `<option${p0 && p0.bank === b ? ' selected' : ''}>${b}</option>`).join('')}</select></div>
      <div class="field"><span class="muted">Số tài khoản</span>
        <input data-k="acct" inputmode="numeric" value="${esc(p0 ? p0.acct : '')}" placeholder="Nhập số tài khoản"></div>
      <div class="muted" data-k="holder">${p0 ? 'Chủ tài khoản: <b>' + esc(p0.holder) + '</b>' : ''}</div>
      <div class="field"><span class="muted">Số tiền</span>
        <input data-k="amount" inputmode="numeric" value="${prefill.amount || ''}" placeholder="0"></div>
      <div class="field"><span class="muted">Nội dung</span>
        <input data-k="note" value="${esc(prefill.note || '')}" placeholder="Nội dung chuyển tiền"></div>
      <button class="btn" data-k="next">Tiếp tục</button>
      <button class="btn ghost" data-k="cancel">Huỷ</button>`;
    const $ = k => el.querySelector('[data-k="' + k + '"]');
    function lookup() {
      const p = findByAcct($('acct').value);
      $('holder').innerHTML = p ? 'Chủ tài khoản: <b>' + esc(p.holder) + '</b>'
        : ($('acct').value.trim() ? 'Không tìm thấy tài khoản' : '');
      return p;
    }
    $('acct').addEventListener('input', lookup);
    $('saved').addEventListener('change', e => {
      const p = FX.people[e.target.value]; if (!p) return;
      $('bank').value = p.bank; $('acct').value = p.acct; lookup();
    });
    $('next').addEventListener('click', () => {
      const person = lookup();
      const amount = parseInt(String($('amount').value).replace(/\D/g, ''), 10) || 0;
      if (!person) { alert('Số tài khoản chưa đúng. Kiểm tra lại số tài khoản.'); return; }
      if (!amount) { alert('Bạn chưa nhập số tiền.'); return; }
      opts.onNext({ person, amount, note: $('note').value.trim() || 'Chuyển tiền' });
    });
    $('cancel').addEventListener('click', opts.onCancel);
  }

  /* ---------- Xác nhận → PIN → Kết quả (chung cho cả 3 option) ---------- */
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
    el.querySelector('[data-k="back"]').onclick = opts.onBack;
    el.querySelector('[data-k="ok"]').onclick = () => renderPin(el, draft, opts);
  }

  function renderPin(el, draft, opts) {
    let pin = '';
    el.innerHTML = `
      <div style="text-align:center;margin-top:12px"><div style="font-size:18px;font-weight:700">Nhập mã PIN</div>
      <div class="muted">Chuyển ${fmt(draft.amount)} cho ${esc(draft.person.holder)}</div></div>
      <div class="pin-dots">${'<span></span>'.repeat(6)}</div>
      <div class="keypad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k => `<button ${k === '' ? 'disabled style="visibility:hidden"' : ''}>${k}</button>`).join('')}</div>
      <button class="btn ghost" data-k="back">Huỷ, quay lại</button>`;
    const dots = el.querySelectorAll('.pin-dots span');
    el.querySelectorAll('.keypad button').forEach(b => b.onclick = () => {
      if (b.textContent === '⌫') pin = pin.slice(0, -1); else if (pin.length < 6) pin += b.textContent;
      dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
      if (pin.length === 6) setTimeout(() => renderDone(el, draft, opts), 300);
    });
    el.querySelector('[data-k="back"]').onclick = () => renderConfirm(el, draft, opts);
  }

  function renderDone(el, draft, opts) {
    logResult(opts.option, draft);
    const nxt = nextAfter(opts.option);
    el.innerHTML = `
      <div style="height:40px"></div>
      <div class="ok-icon">✓</div>
      <div style="text-align:center"><div style="font-size:20px;font-weight:800">Chuyển tiền thành công</div>
        <div class="big" style="color:var(--brand);margin-top:6px">${fmt(draft.amount)}</div></div>
      <div class="card"><div class="label">Người nhận</div>
        <div class="person"><div class="avatar">${initials(draft.person.holder)}</div>
        <div><b>${esc(draft.person.holder)}</b>
        <div class="muted">${esc(draft.person.bank)} · ${acctHtml(draft.person.acct)}</div></div></div>
        <div class="muted" style="margin-top:10px">Nội dung: ${esc(draft.note)}</div></div>
      <div style="flex:1"></div>
      ${nxt ? `<a class="btn" href="${optionUrl(nxt)}">Sang phương án tiếp theo</a>` : (HAS_ORDER ? '<div class="card" style="text-align:center">Bạn đã thử xong cả 3 phương án. Cảm ơn bạn!</div>' : '')}
      <a class="btn secondary" href="${homeUrl()}">Về màn hình bắt đầu</a>`;
  }

  /* ---------- Thanh tiến độ + ghi chú điều phối ---------- */
  function progress(letter) {
    if (!HAS_ORDER) return `Phương án ${letter}`;
    const i = ORDER.indexOf(letter);
    return `Phương án ${letter} · ${i + 1}/${ORDER.length}`;
  }
  function renderResults(el) {
    const all = JSON.parse(localStorage.getItem('trontron-results') || '[]');
    el.innerHTML = all.length ? all.map(r => `<li>${r.at} · ${r.option}: ${esc(FX.people[r.person].holder)} · ${fmt(r.amount)} ${r.correct ? '✅' : '❌ sai người/số tiền'}</li>`).join('') : '<li>Chưa có lượt nào</li>';
  }
  function reset() { localStorage.removeItem('trontron-results'); }

  window.TT = { ORDER, NOTE, qs, optionUrl, homeUrl, nextAfter, fmt, esc, acctHtml, findByAcct, personBadge, initials,
    renderManual, renderConfirm, progress, renderResults, reset };
})();
