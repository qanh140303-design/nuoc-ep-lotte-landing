/* Chọn vị, cách đóng gói, số lượng và thanh mua dính. Bàn xoay 3D ở hero.js báo vị đang đứng trước qua sự kiện "chai".
   Mua: trên polome.vn thì cho đúng phân loại vào giỏ (localStorage "cart", [{id, v, q}]) rồi mở /gio-hang; nơi khác thì mở trang sản phẩm. */
(() => {
  const D = window.LT, $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)], tien = (n) => n.toLocaleString('vi-VN') + '₫';
  const that = /(^|\.)polome\.vn$/.test(location.hostname);
  let vi = 0, goi = 0, sl = 1, tuMua = false;     // vi: 0 xanh, 1 hồng, 2 cam, 3 mix ba vị; goi: 0 hộp 10 gói, 1 thùng 30 gói
  const nhom = (g, i) => $$('button', g).forEach((b, k) => { b.setAttribute('aria-checked', k === i); b.tabIndex = k === i ? 0 : -1; });
  const bienThe = () => (vi === 3 ? D.mixV : goi ? D.chai[vi].vThung : D.chai[vi].vHop), gia = () => (vi === 3 || goi ? D.giaThung : D.giaHop);

  function hienTruoc(i) {           // màn đầu và thanh dính theo vị đang đứng trước
    const c = D.chai[i]; nhom($('#bang [data-nhom]'), i); $$('[data-ten]').forEach((e) => { e.textContent = c.ten; }); $('[data-kcal]').textContent = `Gói 80ml · ${c.kcal} kcal`; $('[data-dung]').textContent = c.dung; $('[data-xem]').href = '#' + c.ma;
    $$('[data-mua]').forEach((a) => { a.dataset.v = c.vHop; a.textContent = a.closest('#dinh') ? 'Mua' : 'Mua hộp ' + tien(D.giaHop); a.setAttribute('aria-label', `Mua hộp 10 gói ${c.ten}, ${tien(D.giaHop)}`); });
    if (!tuMua) hienMua(i);
  }
  function hienMua(i) {
    vi = i; if (vi === 3) goi = 1; nhom($('#mua [data-nhom=vi]'), vi); nhom($('#mua [data-nhom=goi]'), goi);
    const hop = $('#mua [data-nhom=goi] [data-i="0"]'); hop.disabled = vi === 3; hop.title = vi === 3 ? 'Mix ba vị chỉ bán theo thùng 30 gói' : '';
    const t = gia() * sl, con = D.freeshipTu - t; $('[data-sl]').textContent = sl; $('[data-tong]').textContent = tien(t);
    $('[data-giao]').textContent = con <= 0 ? 'Đơn này được miễn phí giao.' : `Thêm ${tien(con)} nữa là được miễn phí giao.`;
    const a = $('[data-mua-to]'); a.dataset.v = bienThe(); a.dataset.q = sl;
    a.setAttribute('aria-label', `Thêm ${sl} ${goi ? 'thùng 30 gói' : 'hộp 10 gói'} ${vi === 3 ? 'mix ba vị' : D.chai[vi].ten} vào giỏ, ${tien(t)}`);
  }
  addEventListener('chai', (e) => hienTruoc(e.detail));
  $$('[data-nhom]').forEach((g) => {
    const loai = g.dataset.nhom, lam = (i) => { if (loai === 'goi') { if (vi === 3 && i === 0) return; goi = i; hienMua(vi); } else if (loai === 'vi') { tuMua = true; hienMua(i); } else { tuMua = false; if (D.toi) D.toi(i); else hienTruoc(i); } };
    g.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b && !b.disabled) lam(+b.dataset.i); });
    g.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const L = $$('button:not(:disabled)', g), n = (L.indexOf(document.activeElement) + k + L.length) % L.length; L[n].focus(); lam(+L[n].dataset.i); });
  });
  $$('[data-luong]').forEach((b) => b.addEventListener('click', () => { sl = Math.min(20, Math.max(1, sl + +b.dataset.luong)); hienMua(vi); }));
  hienTruoc(0);

  /* nút mua: trên polome.vn cho vào giỏ rồi mở giỏ; giữ món khách đã có, chỉ cộng thêm */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('a[data-v]'); if (!b || !that || e.ctrlKey || e.metaKey) return;
    try { const v = +b.dataset.v, q = +(b.dataset.q || 1), L = JSON.parse(localStorage.getItem('cart') || '[]'), co = L.find((x) => x.id == D.id && x.v == v); if (co) co.q += q; else L.push({ id: String(D.id), v, q }); localStorage.setItem('cart', JSON.stringify(L)); e.preventDefault(); location.href = '/gio-hang'; } catch { /* để link mở trang sản phẩm */ }
  });

  /* ảnh khách gửi có mặt trẻ em: chỉ hiện ở bản xem thử, hoặc trên polome.vn khi shop đã xác nhận */
  if (!that || D.anhKhachDuyet) $$('[data-anh-khach]').forEach((e) => { e.hidden = false; });
  if (!that) $$('[data-xem-thu]').forEach((e) => { e.hidden = false; });   // ghi chú cho người duyệt, chỉ có ở bản xem thử

  /* thanh mua dính: theo vị đang đọc, ẩn khi đã thấy nút mua khác */
  const dinh = $('#dinh'), thay = new Map(), q = new IntersectionObserver((L) => { L.forEach((x) => thay.set(x.target, x.isIntersecting)); dinh.classList.toggle('len', ![...thay.values()].some(Boolean)); }); [$('#san'), $('#mua'), $('#tu-van'), $('.chan')].forEach((e) => q.observe(e));
  const doc = new IntersectionObserver((L) => L.forEach((x) => { if (!x.isIntersecting) return; const i = D.chai.findIndex((c) => c.ma === x.target.id), c = D.chai[i]; $('[data-ten]', dinh).textContent = c.ten; const a = $('.nut', dinh); a.dataset.v = c.vHop; a.setAttribute('aria-label', `Mua hộp 10 gói ${c.ten}, ${tien(D.giaHop)}`); if (!tuMua) hienMua(i); }), { rootMargin: '-45% 0px -45% 0px' }); $$('.ct').forEach((e) => doc.observe(e));
})();
