import { currentUser, fail, json } from '../_lib/auth.js';
export async function onRequestGet({ request, env }) {
  const u = await currentUser(request, env.DB);
  return u ? json({ name: u.name, email: u.email }) : fail(401, 'Chưa đăng nhập.');
}
