const express = require("express");
const { extractMessage } = require("../services/whatsapp");
const { sendWhatsAppMessage } = require("../services/whatsapp");
// Part 2 will replace this stub with the real Claude handler
const handleConversation = require("../services/aiHandler");

const router = express.Router();

// ─────────────────────────────────────────────
// GET /webhook  — Meta webhook verification
// ─────────────────────────────────────────────
// Meta calls this once when you register the webhook URL in the
// developer portal. It sends three query params and expects the
// challenge value echoed back if the token matches.
router.get("/", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.VERIFY_TOKEN) {
    console.log("✅ Webhook verified by Meta");
    // Must respond with the raw challenge string (not JSON)
    return res.status(200).send(challenge);
  }

  console.warn("❌ Webhook verification failed — token mismatch or wrong mode");
  return res.status(403).send("Forbidden");
});

// ─────────────────────────────────────────────
// POST /webhook  — Incoming WhatsApp messages
// ─────────────────────────────────────────────
// Meta sends every incoming message here. The payload is nested:
//   body.entry[].changes[].value.messages[]
// We only process "text" type messages for now.
router.post("/", async (req, res) => {
  // Always ACK immediately — Meta retries if it doesn't get 200 within 20s
  res.status(200).send("EVENT_RECEIVED");

  try {
    const body = req.body;

    // Guard: make sure this is a WhatsApp Business Account event
    if (body.object !== "whatsapp_business_account") return;

    const entry = body.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;

    // Ignore status updates (delivered, read, etc.) — only handle messages
    if (!value?.messages) return;

    const msg = extractMessage(value);
    if (!msg) return; // not a text message we can handle

    console.log(`📨 Message from ${msg.phone}: "${msg.text}"`);

    // Get AI reply (stub for now, full logic in Part 2)
    const reply = await handleConversation(msg.phone, msg.text);

    // Send response back to the customer via WhatsApp Cloud API
    await sendWhatsAppMessage(msg.phone, reply);
    console.log(`📤 Replied to ${msg.phone}: "${reply}"`);
  } catch (err) {
    // Log but don't crash — we already sent 200 to Meta
    console.error("Error processing webhook:", err.message);
  }
});

module.exports = router;
