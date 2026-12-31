import { cleanEmail, fail, hashKey, ipOf, json, limited, okEmail, okKey, rand, readBody, startSession } from '../_lib/auth.js';
export async function onRequestPost({ request, env }) {
  const b = await readBody(request), email = cleanEmail(b.email), name = String(b.name ?? '').trim();
  if (!name || name.length > 80) return fail(400, 'Nhập họ tên, tối đa 80 ký tự.', 'name');
  if (!okEmail(email)) return fail(400, 'Email chưa đúng, ví dụ đúng: ten@gmail.com.', 'email');
  if (!okKey(b.key)) return fail(400, 'Mật khẩu chưa hợp lệ.', 'password');
  if (await limited(env.DB, [['dk|' + ipOf(request), 10]])) return fail(429, 'Bạn đã thử nhiều lần. Đợi 15 phút rồi thử lại.');
  const id = crypto.randomUUID(), salt = rand(16);
  const r = await env.DB.prepare('INSERT INTO users (id, email, name, salt, hash, created_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING')
    .bind(id, email, name, salt, await hashKey(salt, b.key), Date.now()).run();
  if (!r.meta.changes) return fail(409, 'Email này đã có tài khoản. Hãy đăng nhập.', 'email');
  return json({ ok: true }, 201, await startSession(env.DB, id));
}
