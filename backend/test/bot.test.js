import assert from 'node:assert/strict';
import test from 'node:test';
import { buildContactEmbed, buildStatusRow, createDiscordBot } from '../src/bot.js';

test('buildContactEmbed erstellt ein gültiges Discord-Embed', () => {
  const embed = buildContactEmbed({
    name: 'Bella',
    contact: 'bella@koi-esports.de',
    subject: 'Sponsoring',
    message: 'Wir möchten Partner werden.',
  });

  const json = embed.toJSON();
  assert.equal(json.title, 'Neue Kontaktanfrage: Sponsoring');
  assert.equal(json.description, 'Wir möchten Partner werden.');
  assert.equal(json.fields.length, 3);
  assert.equal(json.fields[0].value, 'Bella');
  assert.equal(json.fields[1].value, 'bella@koi-esports.de');
  assert.equal(json.fields[2].value, '🟡 Offen');
});

test('buildStatusRow deaktiviert Buttons passend zum Status', () => {
  const openRow = buildStatusRow('open').toJSON();
  assert.equal(openRow.components.length, 2);
  assert.equal(openRow.components[0].disabled, false);
  assert.equal(openRow.components[1].disabled, false);

  const inProgressRow = buildStatusRow('in_progress').toJSON();
  assert.equal(inProgressRow.components[0].disabled, true);
  assert.equal(inProgressRow.components[1].disabled, false);

  const doneRow = buildStatusRow('done').toJSON();
  assert.equal(doneRow.components[0].disabled, true);
  assert.equal(doneRow.components[1].disabled, true);
});

test('createDiscordBot wirft klare Fehlermeldung ohne Token', async () => {
  const bot = createDiscordBot({ discordToken: '', discordChannelId: '123' });
  await assert.rejects(() => bot.start(), /DISCORD_BOT_TOKEN fehlt/);
  await bot.stop();
});
