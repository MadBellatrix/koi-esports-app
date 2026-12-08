import cors from 'cors';
import express from 'express';
import { validateContactPayload } from './validation.js';

/**
 * Creates a simple in-memory sliding-window rate limiter middleware.
 * @param {{ windowMs?: number, maxRequests?: number }} [options]
 */
export function createRateLimiter({ windowMs = 60_000, maxRequests = 5 } = {}) {
  const hits = new Map();

  return function rateLimit(req, res, next) {
    const now = Date.now();
    const key = req.ip || req.socket?.remoteAddress || 'unknown';
    const timestamps = (hits.get(key) || []).filter((ts) => now - ts < windowMs);

    if (timestamps.length >= maxRequests) {
      res.status(429).json({
        ok: false,
        error: 'Zu viele Anfragen. Bitte warte einen Moment und versuche es erneut.',
      });
      return;
    }

    timestamps.push(now);
    hits.set(key, timestamps);

    if (hits.size > 1000) {
      for (const [entryKey, entryTimestamps] of hits.entries()) {
        if (entryTimestamps.every((ts) => now - ts >= windowMs)) {
          hits.delete(entryKey);
        }
      }
    }

    next();
  };
}

/**
 * Builds the Express HTTP application.
 * @param {{
 *   corsOrigins: string[],
 *   bot: { isReady: () => boolean, sendContactMessage: (payload: any) => Promise<{ messageId: string }> },
 *   rateLimitOptions?: { windowMs?: number, maxRequests?: number }
 * }} deps
 */
export function createApp({ corsOrigins, bot, rateLimitOptions }) {
  const app = express();
  const contactRateLimiter = createRateLimiter(rateLimitOptions);

  app.set('trust proxy', 1);
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Origin not allowed by CORS'));
      },
    })
  );
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      botReady: bot.isReady(),
    });
  });

  app.post('/api/contact', contactRateLimiter, async (req, res) => {
    const validation = validateContactPayload(req.body);

    if (!validation.ok) {
      res.status(400).json({ ok: false, error: validation.error });
      return;
    }

    if (validation.spam) {
      res.status(201).json({
        ok: true,
        message: 'Nachricht erfolgreich gesendet.',
      });
      return;
    }

    try {
      await bot.sendContactMessage(validation.data);
      res.status(201).json({
        ok: true,
        message: 'Deine Nachricht wurde erfolgreich an unser Discord-Team gesendet.',
      });
    } catch (error) {
      const statusCode = error?.statusCode || 500;
      console.error('[API] Fehler beim Senden an Discord:', error);
      res.status(statusCode).json({
        ok: false,
        error:
          statusCode === 503
            ? 'Der Discord-Bot ist aktuell nicht verfügbar. Bitte nutze alternativ unseren Discord-Server oder E-Mail.'
            : 'Die Nachricht konnte leider nicht an Discord zugestellt werden.',
      });
    }
  });

  app.use((err, _req, res, _next) => {
    if (err?.message === 'Origin not allowed by CORS') {
      res.status(403).json({ ok: false, error: 'Anfrage von dieser Origin nicht erlaubt.' });
      return;
    }
    if (err?.type === 'entity.parse.failed') {
      res.status(400).json({ ok: false, error: 'Ungültiges JSON-Format.' });
      return;
    }
    console.error('[API] Unerwarteter Fehler:', err);
    res.status(500).json({ ok: false, error: 'Interner Serverfehler.' });
  });

  return app;
}
