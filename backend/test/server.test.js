import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../src/server.js';
import { validateContactPayload } from '../src/validation.js';

async function startTestServer(botOverrides = {}, rateLimitOptions) {
  const sentMessages = [];
  const bot = {
    isReady: () => true,
    sendContactMessage: async (payload) => {
      sentMessages.push(payload);
      return { messageId: '123456789' };
    },
    ...botOverrides,
  };

  const app = createApp({
    corsOrigins: ['http://localhost:5173'],
    bot,
    rateLimitOptions,
  });

  const server = await new Promise((resolve) => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  return {
    baseUrl,
    sentMessages,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

test('validateContactPayload lehnt leere Pflichtfelder ab', () => {
  const res = validateContactPayload({
    name: 'Max',
    contact: '',
    subject: 'Sponsoring',
    message: 'Hallo',
  });
  assert.equal(res.ok, false);
});

test('validateContactPayload erkennt Honeypot-Feld als Spam', () => {
  const res = validateContactPayload({
    name: 'Bot',
    contact: 'bot@example.com',
    subject: 'Spam',
    message: 'Buy stuff',
    website: 'https://spam.example',
  });
  assert.equal(res.ok, true);
  assert.equal(res.spam, true);
});

test('GET /api/health liefert Bot-Status', async () => {
  const ctx = await startTestServer({ isReady: () => true });
  try {
    const res = await fetch(`${ctx.baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.deepEqual(data, { ok: true, botReady: true });
  } finally {
    await ctx.close();
  }
});

test('POST /api/contact sendet gültige Anfrage über den Bot', async () => {
  const ctx = await startTestServer();
  try {
    const res = await fetch(`${ctx.baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bella',
        contact: 'bella#1234',
        subject: 'Tryout Anfrage',
        message: 'Ich möchte mich für das Valorant-Team bewerben.',
      }),
    });

    assert.equal(res.status, 201);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(ctx.sentMessages.length, 1);
    assert.equal(ctx.sentMessages[0].name, 'Bella');
    assert.equal(ctx.sentMessages[0].contact, 'bella#1234');
  } finally {
    await ctx.close();
  }
});

test('POST /api/contact gibt 503 zurück wenn Bot nicht bereit ist', async () => {
  const ctx = await startTestServer({
    isReady: () => false,
    sendContactMessage: async () => {
      const error = new Error('Discord Bot ist aktuell nicht verbunden.');
      error.statusCode = 503;
      throw error;
    },
  });

  try {
    const res = await fetch(`${ctx.baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bella',
        contact: 'bella@example.com',
        subject: 'Test',
        message: 'Nachricht',
      }),
    });

    assert.equal(res.status, 503);
    const data = await res.json();
    assert.equal(data.ok, false);
  } finally {
    await ctx.close();
  }
});

test('POST /api/contact greift bei Rate-Limit mit 429', async () => {
  const ctx = await startTestServer({}, { windowMs: 60_000, maxRequests: 2 });
  try {
    const payload = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bella',
        contact: 'bella@example.com',
        subject: 'Test',
        message: 'Hallo',
      }),
    };

    const res1 = await fetch(`${ctx.baseUrl}/api/contact`, payload);
    const res2 = await fetch(`${ctx.baseUrl}/api/contact`, payload);
    const res3 = await fetch(`${ctx.baseUrl}/api/contact`, payload);

    assert.equal(res1.status, 201);
    assert.equal(res2.status, 201);
    assert.equal(res3.status, 429);
  } finally {
    await ctx.close();
  }
});
