// Backend for the website assistant. The Gemini key stays here: chat is proxied,
// and voice calls get a short-lived, single-use token locked to our settings.
import { knowledge } from './knowledge.js';

const API = 'https://generativelanguage.googleapis.com/v1beta';
const CHAT_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];
const VOICE_MODEL = 'gemini-4-live';
const VOICE_NAME = 'Kore';
const VOICE_CALL_MS = 10 * 60 * 1000;

const MAX_BODY = 64 * 1024;
const MAX_MESSAGES = 24;
const MAX_CHARS = 2000;

const HOUR = 60 * 60 * 1000;
const limits = {
  chat: { perVisitor: 60, perDay: Number(process.env.ASSISTANT_DAILY_CHATS) || 1500 },
  voice: { perVisitor: 6, perDay: Number(process.env.ASSISTANT_DAILY_CALLS) || 100 }
};
const visitors = new Map();
const daily = { day: '', chat: 0, voice: 0 };

function withinLimits(kind, ip) {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (daily.day !== today) Object.assign(daily, { day: today, chat: 0, voice: 0 });
  for (const [key, entry] of visitors) if (entry.resetAt <= now) visitors.delete(key);

  const key = `${kind}:${ip}`;
  const entry = visitors.get(key) || { count: 0, resetAt: now + HOUR };
  if (entry.count >= limits[kind].perVisitor || daily[kind] >= limits[kind].perDay) return false;
  entry.count += 1;
  daily[kind] += 1;
  visitors.set(key, entry);
  return true;
}

function sendJson(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new Error('Body too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function toContents(messages) {
  if (!Array.isArray(messages) || messages.length === 0) return null;
  const recent = messages.slice(-MAX_MESSAGES);
  const valid = recent.every((m) =>
    m && ['user', 'assistant'].includes(m.role) && typeof m.text === 'string' && m.text.trim());
  if (!valid || recent.at(-1).role !== 'user') return null;
  return recent.map((m) => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text.slice(0, MAX_CHARS) }]
  }));
}

function gemini(path, body, signal) {
  return fetch(`${API}/${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify(body),
    signal
  });
}

async function chat(req, res) {
  let contents = null;
  try {
    contents = toContents((await readJson(req)).messages);
  } catch { /* handled below */ }
  if (!contents) return sendJson(res, 400, { error: 'bad_request' });

  const abort = new AbortController();
  res.on('close', () => abort.abort());
  const signal = AbortSignal.any([abort.signal, AbortSignal.timeout(45000)]);

  let upstream;
  for (const model of CHAT_MODELS) {
    upstream = await gemini(`models/${model}:streamGenerateContent?alt=sse`, {
      systemInstruction: { parts: [{ text: `${knowledge}\n\nThis is a text chat. Use plain text with no markdown, and keep replies under 80 words.` }] },
      contents,
      generationConfig: { maxOutputTokens: 1024 }
    }, signal);
    if (upstream.ok) break;
    console.error(`[assistant] ${model} returned ${upstream.status}`);
  }
  if (!upstream.ok) return sendJson(res, 502, { error: 'unavailable' });

  res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
  const decoder = new TextDecoder();
  let buffer = '';
  for await (const chunk of upstream.body) {
    buffer += decoder.decode(chunk, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop();
    for (const line of lines) {
      if (!line.startsWith('data:')) continue;
      const parts = JSON.parse(line.slice(5)).candidates?.[0]?.content?.parts || [];
      for (const part of parts) if (part.text && !part.thought) res.write(part.text);
    }
  }
  res.end();
}

async function voiceToken(res) {
  const now = Date.now();
  const upstream = await gemini('auth_tokens', {
    uses: 1,
    newSessionExpireTime: new Date(now + 60 * 1000).toISOString(),
    expireTime: new Date(now + VOICE_CALL_MS).toISOString(),
    bidiGenerateContentSetup: {
      model: `models/${VOICE_MODEL}`,
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          languageCode: 'en-IN',
          voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_NAME } }
        }
      },
      systemInstruction: { parts: [{ text: `${knowledge}\n\nThis is a live voice call. Speak warmly and naturally, one to three short sentences at a time, then let the visitor talk.` }] },
      inputAudioTranscription: {},
      outputAudioTranscription: {}
    }
  }, AbortSignal.timeout(15000));
  if (!upstream.ok) {
    console.error(`[assistant] voice token returned ${upstream.status}`);
    return sendJson(res, 502, { error: 'unavailable' });
  }
  const { name } = await upstream.json();
  return sendJson(res, 200, { token: name, model: VOICE_MODEL, maxMs: VOICE_CALL_MS });
}

// The live website is hosted separately from this server, so it is allowed by name
const SITE_ORIGINS = ['https://harvid.in', 'https://www.harvid.in'];

function isAllowedOrigin(req) {
  if (SITE_ORIGINS.includes(req.headers.origin)) return true;
  try {
    return new URL(req.headers.origin).host === req.headers.host;
  } catch {
    return false;
  }
}

/** Handles /api/assistant/* and returns false for any other path. */
export async function handleAssistant(req, res) {
  const path = req.url.split('?')[0];
  const kind = { '/api/assistant/chat': 'chat', '/api/assistant/voice': 'voice' }[path];
  if (!kind) return false;

  if (SITE_ORIGINS.includes(req.headers.origin)) {
    res.setHeader('access-control-allow-origin', req.headers.origin);
    res.setHeader('vary', 'Origin');
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'access-control-allow-methods': 'POST',
        'access-control-allow-headers': 'content-type',
        'access-control-max-age': '86400'
      }).end();
      return true;
    }
  }

  try {
    if (req.method !== 'POST') sendJson(res, 405, { error: 'method_not_allowed' });
    else if (!isAllowedOrigin(req)) sendJson(res, 403, { error: 'forbidden' });
    else if (!process.env.GEMINI_API_KEY) sendJson(res, 503, { error: 'unavailable' });
    else if (!withinLimits(kind, req.headers['cf-connecting-ip'] || req.socket.remoteAddress)) {
      sendJson(res, 429, { error: 'limit' });
    } else if (kind === 'chat') await chat(req, res);
    else await voiceToken(res);
  } catch (error) {
    if (!res.destroyed) console.error('[assistant]', error.name, error.message);
    if (!res.headersSent) sendJson(res, 502, { error: 'unavailable' });
    else res.destroy();
  }
  return true;
}
