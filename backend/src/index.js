require("dotenv").config();
const express = require("express");
const cors = require("cors");
const webhookRouter = require("./routes/webhook");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
// Raw body needed for WhatsApp webhook signature verification (future use)
app.use(express.json());

// Health check — Railway uses this to confirm the service is alive
app.get("/", (req, res) => {
  res.json({ status: "ok", service: "WhatsApp AI Agent" });
});

app.use("/webhook", webhookRouter);

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📡 Webhook URL: http://localhost:${PORT}/webhook`);
});
