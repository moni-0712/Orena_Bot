// utils/razorpay.js
import Razorpay from "razorpay";
import { config } from "../config.js";

// 🔑 Initialize Razorpay client
const razorpay = new Razorpay({
  key_id: config.razorpayKeyId,
  key_secret: config.razorpayKeySecret,
});

/**
 * Create a Razorpay Payment Link for course registration.
 * @param {string} name - User's name
 * @param {string} email - User's email
 * @param {number} amount - Course fee (in INR)
 * @param {string} course - Course name
 * @returns {Promise<string>} short payment URL
 */
export async function createPaymentLink(name, email, amount, course) {
  try {
    const payment = await razorpay.paymentLink.create({
      amount: amount * 100, // convert INR → paise
      currency: "INR",
      description: `Course Registration - ${course}`,
      customer: { name, email },
      notify: { sms: true, email: true },
      notes: {
        name,
        email,
        course,
      },
      callback_url: config.paymentCallbackURL || "https://yourdomain.com/payment-success",
      callback_method: "get",
    });

    return payment.short_url;
  } catch (err) {
    console.error("❌ Error creating payment link:", err);
    throw err;
  }
}
