// Trình duyệt đã kéo giãn mật khẩu (PBKDF2 600.000 vòng, xem public/tai-khoan/index.html)
// vì gói Cloudflare miễn phí chỉ cho 10 ms CPU mỗi lượt. Máy chủ băm thêm với salt riêng
// từng người, nên không bao giờ nhận hay lưu mật khẩu gốc.
const DAY = 86400000, SESSION_MS = 30 * DAY, WINDOW = 15 * 60000;
const COOKIE = '__Host-phien';
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
export const rand = n => hex(crypto.getRandomValues(new Uint8Array(n)));
export const sha = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
export const hashKey = (salt, key) => sha(salt + ':' + key);
export function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
export const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });
export const fail = (status, error, field) => json({ error, field }, status);

const readCookie = req => {
  const m = (req.headers.get('Cookie') || '').match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([0-9a-f]{64})'));
  return m && m[1];
};
const setCookie = (v, age) => `${COOKIE}=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;

export async function startSession(db, userId) {
  const token = rand(32), now = Date.now();
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now),
    db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').bind(await sha(token), userId, now + SESSION_MS),
  ]);
  return { 'Set-Cookie': setCookie(token, SESSION_MS / 1000) };
}
export async function currentUser(req, db) {
  const t = readCookie(req);
  if (!t) return null;
  return db.prepare('SELECT u.id, u.name, u.email FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?')
    .bind(await sha(t), Date.now()).first();
}
export async function endSession(req, db) {
  const t = readCookie(req);
  if (t) await db.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha(t)).run();
  return { 'Set-Cookie': setCookie('', 0) };
}

// Ghi một lượt thử rồi báo có vượt giới hạn trong 15 phút không.
// Ghi trước khi đếm để nhiều yêu cầu gửi cùng lúc không lọt qua.
export async function limited(db, keys) {
  const now = Date.now(), ks = await Promise.all(keys.map(async ([k, max]) => [await sha(k), max]));
  await db.batch([
    db.prepare('DELETE FROM attempts WHERE at < ?').bind(now - WINDOW),
    ...ks.map(([k]) => db.prepare('INSERT INTO attempts (key, at) VALUES (?, ?)').bind(k, now)),
  ]);
  const rs = await db.batch(ks.map(([k]) => db.prepare('SELECT COUNT(*) AS n FROM attempts WHERE key = ?').bind(k)));
  return rs.some((r, i) => r.results[0].n > ks[i][1]);
}
export const clearAttempts = async (db, k) => db.prepare('DELETE FROM attempts WHERE key = ?').bind(await sha(k)).run();
export const ipOf = req => req.headers.get('CF-Connecting-IP') || 'local';

export async function readBody(req) {
  try { const b = await req.json(); return b && typeof b === 'object' ? b : {}; } catch { return {}; }
}
export const cleanEmail = v => String(v ?? '').trim().toLowerCase();
export const okEmail = e => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
export const okKey = k => typeof k === 'string' && /^[0-9a-f]{64}$/.test(k);
