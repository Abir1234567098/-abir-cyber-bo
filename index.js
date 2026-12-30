const express = require("express");

const app = express();
app.use(express.json());

const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
const PAGE_ACCESS_TOKEN = process.env.PAGE_ACCESS_TOKEN;

app.get("/", (req, res) => {
  res.send("Abir Cyber Bot is running! 🤖");
});

app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  res.sendStatus(403);
});

app.post("/webhook", async (req, res) => {
  res.sendStatus(200);

  const events = req.body.entry || [];

  for (const entry of events) {
    for (const event of entry.messaging || []) {
      if (!event.message || !event.sender?.id) continue;

      const sender = event.sender.id;
      const message = event.message.text?.toLowerCase() || "";

      let reply = "Welcome to Abir Cyber Bot! 🤖❤️";

      if (message === "hi" || message === "hello") {
        reply = "Hello! Welcome to our group! ❤️";
      } else if (message === "help") {
        reply = "Bot Commands:\nhelp - Show commands\ninfo - Bot information\nadmin - Admin information";
      } else if (message === "info") {
        reply = "I am Abir Cyber Bot 🤖";
      } else if (message === "admin") {
        reply = "Bot Owner: Abir ❤️";
      }

      try {
        await fetch(
          `https://graph.facebook.com/${process.env.GRAPH_API_VERSION}/me/messages?access_token=${PAGE_ACCESS_TOKEN}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              recipient: { id: sender },
              message: { text: reply }
            })
          }
        );
      } catch (error) {
        console.error(error);
      }
    }
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Abir Cyber Bot Started 🤖");
});
