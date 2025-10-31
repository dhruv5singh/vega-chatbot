const express = require("express");
const bodyParser = require("body-parser");
const { MessagingResponse } = require("twilio").twiml;

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

const PORT = 3000;

// ✅ WhatsApp webhook endpoint
app.post("/whatsapp", (req, res) => {
  const message = req.body.Body ? req.body.Body.toLowerCase() : "";

  console.log("📩 Message from WhatsApp:", message);

  const twiml = new MessagingResponse();
  let reply;

  if (message.includes("hi") || message.includes("hello")) {
    reply = "Hey there! 👋 How can I help you today?";
  } else if (message.includes("price")) {
    reply = "Our prices start at ₹499. Would you like to see the full list?";
  } else if (message.includes("contact")) {
    reply = "You can reach us at 📞 +91 9876543210 or email support@vegachat.com";
  } else if (message.includes("hours") || message.includes("timing")) {
    reply = "We’re open Monday–Saturday, 9 AM to 8 PM!";
  } else {
    reply = "Sorry, I didn’t understand that. Type 'help' to see what I can do!";
  }

  console.log("🤖 Replying with:", reply);
  twiml.message(reply);

  res.type("text/xml");
  res.send(twiml.toString());
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ WhatsApp bot running on port ${PORT}`);
});
