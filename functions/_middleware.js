import { currentUser } from './_lib/auth.js';
// Mọi đường dẫn đều cần đăng nhập, trừ /api/ và các trang công khai.
// Không so khớp "/app" vì các cách viết như /%61pp/ hay //app/ sẽ lọt qua.
// Trang tĩnh công khai mới phải thêm vào "exclude" trong public/_routes.json.
const PUBLIC = new Set(['/tai-khoan', '/tai-khoan/index', '/tai-khoan/index.html']);
export async function onRequest({ request, env, next }) {
  const path = new URL(request.url).pathname;
  if (path.startsWith('/api/') || PUBLIC.has(path)) return next();
  let u = null;
  try { u = env.DB && await currentUser(request, env.DB); } catch (e) { console.error(e); }
  if (!u) return new Response(null, { status: 302, headers: { Location: '/tai-khoan/#dang-nhap', 'Cache-Control': 'no-store' } });
  const r = await next(), out = new Response(r.body, r);
  out.headers.set('Cache-Control', 'private, no-cache');
  return out;
}
