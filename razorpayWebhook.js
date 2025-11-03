// routes/razorpayWebhook.js
import express from "express";
import crypto from "crypto";
import { config } from "../config.js";

const router = express.Router();

// ✅ Webhook endpoint for Razorpay payment confirmation
router.post("/razorpay-webhook", express.json({ type: "application/json" }), async (req, res) => {
  try {
    const secret = config.razorpayWebhookSecret;
    const signature = req.headers["x-razorpay-signature"];
    const body = JSON.stringify(req.body);

    // Verify signature
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body)
      .digest("hex");

    if (signature !== expectedSignature) {
      console.log("❌ Invalid Razorpay signature");
      return res.status(400).send("Invalid signature");
    }

    const event = req.body.event;
    const payload = req.body.payload.payment?.entity;

    if (event === "payment.captured") {
      const name = payload.notes.name;
      const email = payload.notes.email;
      const course = payload.notes.course;

      // Update Google Sheet to mark "Paid"
      const { updatePaymentStatus } = await import("../utils/sheets.js");
      await updatePaymentStatus(email, "Paid");

      console.log(`✅ Payment received: ${name} (${email}) - ${course}`);
    }

    res.status(200).send("OK");
  } catch (err) {
    console.error("⚠️ Razorpay webhook error:", err);
    res.status(500).send("Server error");
  }
});

export default router;
