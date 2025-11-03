import express from "express";
import bodyParser from "body-parser";
import { config } from "./config.js";
import { sendTextMessage, sendMainMenu } from "./utils/whatsapp.js";
import { courses } from "./utils/courses.js";
import { createPaymentLink } from "./utils/razorpay.js";

const app = express();
app.use(bodyParser.json());

// 🧠 Temporary in-memory user session storage
const userSessions = {}; // for production, replace with DB (e.g., Firebase or MongoDB)

import razorpayWebhook from "./routes/razorpayWebhook.js";
app.use("/", razorpayWebhook);


// ✅ Webhook verification (Meta requirement)
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === config.verifyToken) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// ✅ Main webhook endpoint — receives WhatsApp messages
app.post("/webhook", async (req, res) => {
  try {
    const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (!message) return res.sendStatus(200);

    const from = message.from; // user's phone number
    const text = message.text?.body?.toLowerCase() || message.interactive?.button_reply?.id;

    // STEP 1️⃣ — Register button pressed
    if (text === "register_course") {
      userSessions[from] = { step: "awaiting_name_email" };
      await sendTextMessage(
        from,
        "Please enter your *name* and *email* (e.g., John Doe, john@gmail.com)"
      );
    }

    // STEP 2️⃣ — Capture name + email
    else if (
      userSessions[from]?.step === "awaiting_name_email" &&
      text.includes(",") &&
      text.includes("@")
    ) {
      const [name, email] = text.split(",").map((s) => s.trim());
      userSessions[from] = { name, email, step: "awaiting_course_selection" };

      const courseList = courses
        .map((c) => `${c.id}. ${c.name} - ₹${c.fee}`)
        .join("\n");
      await sendTextMessage(
        from,
        `Thanks ${name} 👋\nPlease choose a course by number:\n\n${courseList}`
      );
    }

    // STEP 3️⃣ — Capture course selection
    else if (
      userSessions[from]?.step === "awaiting_course_selection" &&
      /^\d+$/.test(text)
    ) {
      const selected = courses.find((c) => c.id == text);
      if (selected) {
        const { name, email } = userSessions[from];
        const link = await createPaymentLink(name, email, selected.fee);
        userSessions[from] = {
          ...userSessions[from],
          course: selected.name,
          fee: selected.fee,
          paymentLink: link,
        };

        // 🗂️ Save registration to Google Sheets
        import("./utils/sheets.js").then(({ addRegistrationRow }) => {
          addRegistrationRow(
            name,
            email,
            selected.name,
            selected.fee,
            link,
            "Pending"
          );
        });

        await sendTextMessage(
          from,
          `✅ Course: *${selected.name}*\n💰 Fee: ₹${selected.fee}\n\nClick to pay 👉 ${link}`
        );

        // 🧹 clear user session after registration
        delete userSessions[from];
      } else {
        await sendTextMessage(
          from,
          "⚠️ Invalid course number. Please enter a valid number from the list."
        );
      }
    }

    // STEP 4️⃣ — Any other message → show menu
    else {
      await sendMainMenu(from);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error("❌ Webhook error:", err);
    res.sendStatus(500);
  }
});

// ✅ Start the server
app.listen(config.port, () =>
  console.log(`✅ Orena Bot running on port ${config.port}`)
);
