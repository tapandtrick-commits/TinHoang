// ĐIỀN THÔNG TIN THẬT Ở ĐÂY. Ô nào để trống sẽ hiện khung nét đứt trên trang.
const THONG_TIN = {
  thuonghieu: '',   // Tên dịch vụ, ví dụ tên cửa hàng hoặc tên bạn
  ten: '',          // Họ tên người làm
  sdt: '',          // Số điện thoại, ví dụ 09xx xxx xxx
  zalo: '',         // Số Zalo
  khuvuc: '',       // Khu vực nhận việc
  kinhnghiem: '',   // Số năm và loại công trình đã làm
  chungchi: '',     // Chứng chỉ nghề, nơi cấp
  truoc: '',        // Ảnh một công trình trước khi làm, ví dụ /truoc.jpg
  sau: '',          // Ảnh chính công trình đó sau khi làm, ví dụ /sau.jpg
  anh: '',          // Đường dẫn ảnh, đặt file tại public/nguoi-lam.jpg rồi ghi /nguoi-lam.jpg
};
const NHAN = {
  thuonghieu: 'Tên dịch vụ', ten: 'Họ tên', sdt: 'Số điện thoại', zalo: 'Số Zalo', khuvuc: 'Khu vực nhận việc',
  kinhnghiem: 'Số năm kinh nghiệm, loại công trình đã làm', chungchi: 'Chứng chỉ nghề và nơi cấp', anh: 'Ảnh người làm', truoc: 'Ảnh tủ điện trước khi làm', sau: 'Ảnh tủ điện sau khi làm',
};
document.querySelectorAll('[data-dien]').forEach(e => {
  const k = e.dataset.dien, v = THONG_TIN[k];
  if (v && ['anh', 'truoc', 'sau'].includes(k)) { const i = new Image(); i.src = v; i.alt = k === 'anh' ? THONG_TIN.ten || 'Người làm' : NHAN[k]; e.replaceChildren(i); }
  else e.textContent = v || `[${NHAN[k]}]`;
  e.classList.toggle('trong', !v);
});
document.querySelectorAll('a[data-goi]').forEach(a => {
  if (THONG_TIN.sdt) a.href = 'tel:' + THONG_TIN.sdt.replace(/[^\d+]/g, '');
});
