import {
  buildHardenedSystemPrompt,
  checkRateLimit,
  getInjectionRefusal,
  getVerifiedServerContext,
  isPromptInjection,
  sanitizeHistory,
} from '../server/thinhbot-security.mjs';

const ALLOWED_STATIC_ORIGINS = new Set([
  'https://shinnei.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);

function isAllowedOrigin(origin, host) {
  if (!origin) return false;
  if (ALLOWED_STATIC_ORIGINS.has(origin)) return true;
  if (host && (origin === `https://${host}` || origin === `http://${host}`)) return true;
  if (/^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) return true;
  return false;
}

export default async function handler(req, res) {
  const origin = req.headers.origin || '';
  const host = req.headers.host || '';

  if (origin && !isAllowedOrigin(origin, host)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  if (!origin) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = (Array.isArray(forwarded) ? forwarded[0] : String(forwarded || '')).split(',')[0].trim() || 'unknown';
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({ error: 'Too many requests' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const model = (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'Service unavailable' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const lang = ['vi', 'en', 'jp'].includes(body.lang) ? body.lang : 'vi';
    const question = String(body.question || '').trim().slice(0, 300);

    if (!question) {
      return res.status(400).json({ error: 'Empty question' });
    }

    if (isPromptInjection(question)) {
      return res.status(200).json({ reply: getInjectionRefusal(lang) });
    }

    // SECURITY: Always load archive context strictly server-side (never from client body!)
    const serverContext = getVerifiedServerContext(process.cwd());
    const systemPrompt = buildHardenedSystemPrompt(lang, serverContext);
    const contents = [
      ...sanitizeHistory(body.history),
      { role: 'user', parts: [{ text: `<user_question>${question}</user_question>` }] },
    ];

    const geminiResp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 1536,
          },
        }),
      }
    );

    const data = await geminiResp.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!geminiResp.ok || !reply) {
      return res.status(502).json({ error: 'Upstream unavailable' });
    }

    return res.status(200).json({ reply });
  } catch {
    return res.status(500).json({ error: 'Internal error' });
  }
}
