
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const { username } = JSON.parse(event.body || "{}");
    const clean = String(username || "").trim().replace(/^@/, "");

    if (!/^[A-Za-z0-9._]{1,30}$/.test(clean)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Invalid username" })
      };
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      throw new Error("Telegram environment variables are missing");
    }

    const time = new Date().toLocaleString("en-GB", {
      timeZone: "Africa/Algiers",
      dateStyle: "medium",
      timeStyle: "short"
    });

    const message =
      `🌷 New visitor on My Little World\n` +
      `Instagram: @${clean}\n` +
      `Time: ${time}`;

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      console.error("Telegram error:", result);
      throw new Error(result.description || "Telegram notification failed");
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true })
    };

  } catch (error) {
    console.error("Visit function error:", error.message);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};
