import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import {
  buildHardenedSystemPrompt,
  checkRateLimit,
  getInjectionRefusal,
  getVerifiedServerContext,
  isPromptInjection,
  sanitizeHistory,
} from './server/thinhbot-security.mjs';

function thinhBotDevProxy(serverEnv) {
  const rootDir = process.cwd();
  return {
    name: 'thinhbot-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/thinhbot', async (req, res, next) => {
        if (req.method !== 'POST') return next();

        const clientIp = req.socket?.remoteAddress || 'local';
        if (!checkRateLimit(clientIp)) {
          res.statusCode = 429;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Too many requests' }));
          return;
        }

        const apiKey = serverEnv.GEMINI_API_KEY;
        const model = serverEnv.GEMINI_MODEL || 'gemini-3.5-flash-lite';
        if (!apiKey) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Service unavailable' }));
          return;
        }

        try {
          const chunks = [];
          let totalBytes = 0;
          for await (const chunk of req) {
            totalBytes += chunk.length;
            if (totalBytes > 8192) {
              res.statusCode = 413;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Payload too large' }));
              return;
            }
            chunks.push(chunk);
          }

          // SECURITY: Only accept question, lang, history — NEVER accept `context` from client!
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
          const lang = ['vi', 'en', 'jp'].includes(body.lang) ? body.lang : 'vi';
          const question = String(body.question || '').trim().slice(0, 300);

          if (!question) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Empty question' }));
            return;
          }

          if (isPromptInjection(question)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ reply: getInjectionRefusal(lang) }));
            return;
          }

          const serverContext = getVerifiedServerContext(rootDir);
          const systemPrompt = buildHardenedSystemPrompt(lang, serverContext);
          const contents = [
            ...sanitizeHistory(body.history),
            { role: 'user', parts: [{ text: `<user_question>${question}</user_question>` }] },
          ];

          const geminiRes = await fetch(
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

          const data = await geminiRes.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (!geminiRes.ok || !reply) {
            res.statusCode = 502;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Upstream unavailable' }));
            return;
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ reply }));
        } catch {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Internal error' }));
        }
      });
    },
  };
}

export default defineConfig(({ command, mode }) => {
  // Server-side only env (for dev proxy middleware — never leaked to client bundle)
  const serverEnv = loadEnv(mode, process.cwd(), '');

  return {
    base: command === 'build' ? './' : '/',
    plugins: [react(), ...(command === 'serve' ? [thinhBotDevProxy(serverEnv)] : [])],
    esbuild:
      command === 'build'
        ? {
            drop: ['console', 'debugger'],
            legalComments: 'none',
          }
        : undefined,
    build: {
      sourcemap: false,
      minify: 'esbuild',
      cssMinify: true,
      target: 'es2020',
      rollupOptions: {
        output: {
          entryFileNames: 'assets/[hash].js',
          chunkFileNames: 'assets/[hash].js',
          assetFileNames: 'assets/[hash][extname]',
        },
      },
    },
  };
});
