
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/answers", async (req, res) => {
  try {
    const answers = req.body.answers;

    if (!Array.isArray(answers)) {
      return res.status(400).json({ success: false });
    }

    const message = answers
      .map((item, index) => {
        return `${index + 1}. ${item.question}\n${item.answer}`;
      })
      .join("\n\n");

    const response = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.CHAT_ID,
          text: "💗 Новые ответы!\n\n" + message
        })
      }
    );

    if (!response.ok) {
      throw new Error("Telegram error");
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
