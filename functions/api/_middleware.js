import { fail } from '../_lib/auth.js';
export async function onRequest({ request, env, next }) {
  if (request.method === 'POST') {
    // Chặn trang khác gửi yêu cầu thay người dùng.
    if (request.headers.get('Origin') !== new URL(request.url).origin) return fail(403, 'Yêu cầu không hợp lệ.');
    if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) return fail(415, 'Yêu cầu không hợp lệ.');
  }
  if (!env.DB) return fail(503, 'Phần tài khoản chưa mở. Hãy thử lại sau.');
  try { return await next(); }
  catch (e) { console.error(e); return fail(500, 'Máy chủ đang lỗi. Hãy thử lại sau ít phút.'); }
}
