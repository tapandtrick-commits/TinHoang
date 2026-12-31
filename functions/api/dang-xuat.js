import { endSession, json } from '../_lib/auth.js';
export const onRequestPost = async ({ request, env }) => json({ ok: true }, 200, await endSession(request, env.DB));
