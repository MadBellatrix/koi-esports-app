# KOI Esports – Discord Bot & Kontakt-API

Dieser Service verbindet das Kontaktformular aus `frontend/` mit einem echten Discord-Bot (`discord.js`), der eingehende Anfragen als formatiertes Embed inklusive Status-Buttons (**In Bearbeitung** / **Erledigt**) in einen Discord-Kanal postet.

## 1. Discord Bot einrichten

1. Öffne das [Discord Developer Portal](https://discord.com/developers/applications) und klicke auf **New Application**.
2. Wechsle im Menü links zu **Bot**:
   - Klicke auf **Reset Token** und kopiere das Token (`DISCORD_BOT_TOKEN`).
   - *Hinweis:* Für dieses Setup werden keine privilegierten Intents benötigt (`Guilds` reicht aus).
3. Wechsle zu **OAuth2 → URL Generator**:
   - Wähle unter **Scopes**: `bot`
   - Wähle unter **Bot Permissions**: `View Channels`, `Send Messages`, `Embed Links`
   - Öffne die generierte URL und lade den Bot auf deinen Discord-Server ein.
4. Kopiere die **Channel-ID** des Zielkanals (in Discord: *Einstellungen → Erweitert → Entwicklermodus* aktivieren, dann Rechtsklick auf den Kanal → *Kanal-ID kopieren*).

## 2. Konfiguration

```bash
cd backend
cp .env.example .env
```

Trage in `backend/.env` deine Werte ein:

```env
DISCORD_BOT_TOKEN=dein_token
DISCORD_CHANNEL_ID=deine_channel_id
PORT=3001
CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
```

## 3. Starten

```bash
# Backend (Discord Bot + Express API auf Port 3001)
cd backend
npm install
npm run dev

# In einem zweiten Terminal: Frontend (Vite leitet /api an Port 3001 weiter)
cd frontend
npm run dev
```

## 4. Tests ausführen

```bash
cd backend
npm test
```
