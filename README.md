# My Little World — publish guide

This is a small, responsive personal website with a cream/vintage look. Visitors can browse the page and optionally submit their Instagram username. Each successful submission sends a Telegram message to you.

## Privacy and accuracy
- Instagram does not provide the website with the visitor's Instagram identity automatically.
- The visitor types their username themselves. It is not verified as belonging to them.
- This starter sends a Telegram notification for each submitted username. It does not silently identify everyone who merely opens the page.
- Tell visitors clearly why you collect their username, and only collect what you need.

## 1) Create your Telegram bot
1. Open Telegram and search for `@BotFather`.
2. Send `/newbot`, follow the prompts, and copy the bot token. Keep it secret.
3. Open your new bot and press Start (or send `/start`).
4. To get your chat ID, open this URL in a browser after sending `/start` to your bot:
   `https://api.telegram.org/botYOUR_TOKEN/getUpdates`
5. Find the `chat` → `id` value in the response. Do not share the token or the response publicly.

## 2) Deploy to Netlify
Netlify Functions need a deploy that includes the function folder; a plain drag-and-drop of only the HTML is not enough.
1. Create a GitHub account if you do not have one.
2. Create a new GitHub repository and upload the files in this folder, keeping the structure:
   - `index.html`
   - `netlify.toml`
   - `netlify/functions/visit.js`
3. In Netlify, choose **Add new site** → **Import an existing project**, connect GitHub, and select the repository.
4. Build settings: leave the build command empty; publish directory is `.`. Deploy.
5. In Netlify: **Site configuration** → **Environment variables**, add:
   - `TELEGRAM_BOT_TOKEN` = your BotFather token
   - `TELEGRAM_CHAT_ID` = your Telegram chat ID
6. Trigger a new deploy after adding the variables.
7. Open your Netlify site URL and test the form with your own Instagram username. You should receive a Telegram message.

## 3) Add it to Instagram
1. Copy your live Netlify URL (for example `https://your-site-name.netlify.app`).
2. Instagram → Edit profile → Links → Add external link.
3. Paste the URL and set the title to **My Little World ♡**.
4. Save.

## Customize
Edit `index.html` to change the title, descriptions, sections, quote, and emoji placeholders. Replace the decorative cards with your own images only if you are comfortable making them public.

## Important
Do not put the Telegram bot token in `index.html` or any public file. Keep it only in Netlify environment variables. This starter is a simple personal guestbook, not an analytics or identity-tracking system.
Updated to redeploy My Little World.