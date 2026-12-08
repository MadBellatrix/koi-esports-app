import { createDiscordBot } from './bot.js';
import { loadConfig } from './config.js';
import { createApp } from './server.js';

const config = loadConfig();
const bot = createDiscordBot(config);
const app = createApp({
  corsOrigins: config.corsOrigins,
  bot,
});

const server = app.listen(config.port, () => {
  console.log(`[API] Server läuft auf http://localhost:${config.port}`);
});

try {
  await bot.start();
} catch (error) {
  console.error('[Startup] Discord Bot konnte nicht gestartet werden:', error.message);
  console.error(
    '[Startup] Bitte prüfe backend/.env (DISCORD_BOT_TOKEN und DISCORD_CHANNEL_ID).'
  );
}

async function shutdown(signal) {
  console.log(`[Shutdown] Signal ${signal} empfangen, fahre herunter...`);
  server.close();
  await bot.stop();
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
