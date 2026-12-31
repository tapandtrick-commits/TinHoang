import { cleanEmail, clearAttempts, fail, hashKey, ipOf, json, limited, okEmail, okKey, readBody, same, startSession } from '../_lib/auth.js';
export async function onRequestPost({ request, env }) {
  const b = await readBody(request), email = cleanEmail(b.email);
  if (!okEmail(email)) return fail(400, 'Email chưa đúng, ví dụ đúng: ten@gmail.com.', 'email');
  if (!okKey(b.key)) return fail(400, 'Mật khẩu chưa hợp lệ.', 'password');
  const ip = ipOf(request), who = `dn|${email}|${ip}`;
  if (await limited(env.DB, [[who, 8], ['dn|' + ip, 40], ['dn|' + email, 60]])) return fail(429, 'Bạn đã thử nhiều lần. Đợi 15 phút rồi thử lại.');
  const u = await env.DB.prepare('SELECT id, salt, hash FROM users WHERE email = ?').bind(email).first();
  const h = await hashKey(u ? u.salt : '0'.repeat(32), b.key);
  if (!u || !same(h, u.hash)) return fail(401, 'Email hoặc mật khẩu không đúng.', 'password');
  await clearAttempts(env.DB, who);
  return json({ ok: true }, 200, await startSession(env.DB, u.id));
}
