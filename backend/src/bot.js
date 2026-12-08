import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Client,
  EmbedBuilder,
  Events,
  GatewayIntentBits,
} from 'discord.js';

const STATUS_COLORS = {
  open: 0xd4a94f, // KOI Gold
  in_progress: 0x2dd4bf, // KOI Teal
  done: 0x22c55e, // Emerald
};

const CUSTOM_IDS = {
  inProgress: 'contact:in_progress',
  done: 'contact:done',
};

/**
 * Builds the action row with status buttons for a contact embed.
 * @param {'open' | 'in_progress' | 'done'} status
 */
export function buildStatusRow(status = 'open') {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId(CUSTOM_IDS.inProgress)
      .setLabel('In Bearbeitung')
      .setStyle(ButtonStyle.Primary)
      .setDisabled(status === 'in_progress' || status === 'done'),
    new ButtonBuilder()
      .setCustomId(CUSTOM_IDS.done)
      .setLabel('Erledigt')
      .setStyle(ButtonStyle.Success)
      .setDisabled(status === 'done')
  );
}

/**
 * Builds the Discord embed for a contact submission.
 * @param {{ name: string, contact: string, subject: string, message: string }} payload
 */
export function buildContactEmbed({ name, contact, subject, message }) {
  return new EmbedBuilder()
    .setColor(STATUS_COLORS.open)
    .setTitle(`Neue Kontaktanfrage: ${subject}`)
    .setDescription(message)
    .addFields(
      { name: 'Absender', value: name, inline: true },
      { name: 'Kontakt (E-Mail / Discord)', value: contact, inline: true },
      { name: 'Status', value: '🟡 Offen', inline: true }
    )
    .setFooter({ text: 'KOI Esports Kontaktformular' })
    .setTimestamp();
}

/**
 * Creates and manages the Discord bot client.
 * @param {{ discordToken: string, discordChannelId: string }} config
 */
export function createDiscordBot(config) {
  const client = new Client({
    intents: [GatewayIntentBits.Guilds],
  });

  client.once(Events.ClientReady, (readyClient) => {
    console.log(`[Discord Bot] Eingeloggt als ${readyClient.user.tag}`);
  });

  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isButton()) return;
    if (
      interaction.customId !== CUSTOM_IDS.inProgress &&
      interaction.customId !== CUSTOM_IDS.done
    ) {
      return;
    }

    const existingEmbed = interaction.message.embeds[0];
    if (!existingEmbed) {
      await interaction.reply({
        content: 'Das zugehörige Embed wurde nicht gefunden.',
        ephemeral: true,
      });
      return;
    }

    const nextStatus = interaction.customId === CUSTOM_IDS.done ? 'done' : 'in_progress';
    const statusLabel =
      nextStatus === 'done'
        ? `🟢 Erledigt (von <@${interaction.user.id}>)`
        : `🔵 In Bearbeitung (von <@${interaction.user.id}>)`;

    const updatedEmbed = EmbedBuilder.from(existingEmbed).setColor(STATUS_COLORS[nextStatus]);
    const fields = [...(updatedEmbed.data.fields || [])];
    const statusIndex = fields.findIndex((field) => field.name === 'Status');

    if (statusIndex >= 0) {
      fields[statusIndex] = { ...fields[statusIndex], value: statusLabel };
    } else {
      fields.push({ name: 'Status', value: statusLabel, inline: true });
    }
    updatedEmbed.setFields(fields);

    await interaction.update({
      embeds: [updatedEmbed],
      components: [buildStatusRow(nextStatus)],
    });
  });

  client.on(Events.Error, (error) => {
    console.error('[Discord Bot] Client-Fehler:', error);
  });

  /**
   * Logs the bot into Discord.
   */
  async function start() {
    if (!config.discordToken) {
      throw new Error('DISCORD_BOT_TOKEN fehlt in der Umgebungskonfiguration (.env).');
    }
    if (!config.discordChannelId) {
      throw new Error('DISCORD_CHANNEL_ID fehlt in der Umgebungskonfiguration (.env).');
    }
    await client.login(config.discordToken);
  }

  /**
   * Sends a formatted contact form entry to the configured Discord channel.
   * @param {{ name: string, contact: string, subject: string, message: string }} payload
   */
  async function sendContactMessage(payload) {
    if (!client.isReady()) {
      const error = new Error('Discord Bot ist aktuell nicht verbunden.');
      error.statusCode = 503;
      throw error;
    }

    const channel = await client.channels.fetch(config.discordChannelId);
    if (!channel || !channel.isTextBased()) {
      const error = new Error(
        'Der konfigurierte Discord-Kanal wurde nicht gefunden oder ist kein Textkanal.'
      );
      error.statusCode = 502;
      throw error;
    }

    const sent = await channel.send({
      embeds: [buildContactEmbed(payload)],
      components: [buildStatusRow('open')],
    });

    return { messageId: sent.id };
  }

  function isReady() {
    return client.isReady();
  }

  async function stop() {
    await client.destroy();
  }

  return {
    client,
    start,
    stop,
    isReady,
    sendContactMessage,
  };
}
