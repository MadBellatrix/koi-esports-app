import 'dotenv/config';

/**
 * Reads and normalizes runtime configuration from environment variables.
 * @param {NodeJS.ProcessEnv} [env=process.env]
 */
export function loadConfig(env = process.env) {
  const port = Number.parseInt(env.PORT || '3001', 10);
  const corsOrigins = (env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    port: Number.isFinite(port) && port > 0 ? port : 3001,
    discordToken: (env.DISCORD_BOT_TOKEN || '').trim(),
    discordChannelId: (env.DISCORD_CHANNEL_ID || '').trim(),
    corsOrigins,
  };
}
