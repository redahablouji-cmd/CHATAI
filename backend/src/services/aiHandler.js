// ─────────────────────────────────────────────
// AI Handler — Part 1 STUB
// ─────────────────────────────────────────────
// This is a placeholder so the webhook works end-to-end right now.
// Part 2 will replace this with real Claude API calls and Supabase
// conversation history.
//
// @param {string} phone   - Sender phone number
// @param {string} message - Incoming message text
// @returns {string}       - Reply to send back
async function handleConversation(phone, message) {
  console.log(`🤖 [STUB] handleConversation called for ${phone}`);
  // Echo the message back so we can confirm the full round-trip works
  return `✅ Got your message: "${message}" — AI agent coming soon!`;
}

module.exports = handleConversation;
