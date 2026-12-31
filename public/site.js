// ĐIỀN THÔNG TIN THẬT Ở ĐÂY. Ô nào để trống sẽ hiện khung nét đứt trên trang.
const THONG_TIN = {
  thuonghieu: '',   // Tên dịch vụ, ví dụ tên cửa hàng hoặc tên bạn
  ten: '',          // Họ tên người làm
  sdt: '',          // Số điện thoại, ví dụ 09xx xxx xxx
  zalo: '',         // Số Zalo
  khuvuc: '',       // Khu vực nhận việc
  kinhnghiem: '',   // Số năm và loại công trình đã làm
  chungchi: '',     // Chứng chỉ nghề, nơi cấp
  anh: '',          // Đường dẫn ảnh, đặt file tại public/nguoi-lam.jpg rồi ghi /nguoi-lam.jpg
};
const NHAN = {
  thuonghieu: 'Tên dịch vụ', ten: 'Họ tên', sdt: 'Số điện thoại', zalo: 'Số Zalo', khuvuc: 'Khu vực nhận việc',
  kinhnghiem: 'Số năm kinh nghiệm, loại công trình đã làm', chungchi: 'Chứng chỉ nghề và nơi cấp', anh: 'Ảnh người làm, nên chụp tại công trình',
};
document.querySelectorAll('[data-dien]').forEach(e => {
  const k = e.dataset.dien, v = THONG_TIN[k];
  if (v && k === 'anh') { const i = new Image(); i.src = v; i.alt = THONG_TIN.ten || 'Người làm'; e.replaceChildren(i); }
  else e.textContent = v || `[${NHAN[k]}]`;
  e.classList.toggle('trong', !v);
});
document.querySelectorAll('a[data-goi]').forEach(a => {
  if (THONG_TIN.sdt) a.href = 'tel:' + THONG_TIN.sdt.replace(/[^\d+]/g, '');
});
