import axios from "axios";
import { config } from "../config.js";

const apiUrl = `https://graph.facebook.com/v19.0/${config.phoneNumberId}/messages`;

export async function sendTextMessage(to, text) {
  await axios.post(apiUrl, {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body: text },
  }, {
    headers: {
      Authorization: `Bearer ${config.whatsappToken}`,
      "Content-Type": "application/json",
    },
  });
}

export async function sendMainMenu(to) {
  const data = {
    messaging_product: "whatsapp",
    to,
    type: "interactive",
    interactive: {
      type: "button",
      body: { text: "👋 Welcome to *Orena Tech Solutions*! What would you like to do?" },
      action: {
        buttons: [
          { type: "reply", reply: { id: "register_course", title: "🧾 Register Course" } },
          { type: "reply", reply: { id: "view_courses", title: "📚 View Courses" } },
          { type: "reply", reply: { id: "payment_status", title: "💳 Check Payment Status" } },
          { type: "reply", reply: { id: "contact_support", title: "🎧 Contact Support" } },
        ],
      },
    },
  };

  await axios.post(apiUrl, data, {
    headers: {
      Authorization: `Bearer ${config.whatsappToken}`,
      "Content-Type": "application/json",
    },
  });
}
