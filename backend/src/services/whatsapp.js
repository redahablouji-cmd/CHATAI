const axios = require("axios");

const GRAPH_API_BASE = "https://graph.facebook.com/v18.0";

// ─────────────────────────────────────────────
// sendWhatsAppMessage
// ─────────────────────────────────────────────
// Sends a plain text message to a WhatsApp number via the
// WhatsApp Business Cloud API.
//
// @param {string} to      - Recipient phone number in E.164 format (e.g. "212612345678")
// @param {string} message - The text body to send
async function sendWhatsAppMessage(to, message) {
  const url = `${GRAPH_API_BASE}/${process.env.PHONE_NUMBER_ID}/messages`;

  const payload = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to,
    type: "text",
    text: {
      preview_url: false,
      body: message,
    },
  };

  const response = await axios.post(url, payload, {
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  return response.data;
}

// ─────────────────────────────────────────────
// extractMessage
// ─────────────────────────────────────────────
// Pulls the sender phone, message text, and timestamp out of the
// nested Meta webhook payload. Returns null for non-text messages
// (images, audio, stickers) — we will handle those in a later step.
//
// @param {object} value - The value object from entry.changes[0].value
// @returns {{ phone: string, text: string, timestamp: number } | null}
function extractMessage(value) {
  const message = value.messages[0];

  // Only handle plain text for Part 1
  if (message.type !== "text") {
    console.log(`ℹ️  Skipping non-text message type: ${message.type}`);
    return null;
  }

  return {
    phone: message.from,          // E.164 number, e.g. "212612345678"
    text: message.text.body,      // The actual message content
    timestamp: Number(message.timestamp), // Unix timestamp (seconds)
  };
}

module.exports = { sendWhatsAppMessage, extractMessage };
