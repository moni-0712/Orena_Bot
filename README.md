Great — thanks for sharing the repo link. 🎉
I’ll generate an updated **README.md** tailored for your project at:
`https://github.com/moni-0712/Orena_Bot`

Here’s the file ready for you to paste into your repo:

---

```markdown
# 🤖 Orena Bot

> Interactive WhatsApp bot for **Orena Tech Solutions**, enabling course registration and payment via WhatsApp.

---

## 🚀 Features

- Receive and respond to WhatsApp messages in real-time  
- Provide a list of available courses with fees  
- Generate payment links via Razorpay and track payment status  
- Record registrations automatically to a Google Sheet  
- Simple conversation flow: register → choose course → pay  
- Secure environment configuration with `.env`

---

## 🧠 Tech Stack

| Technology         | Role                                      |
|--------------------|-------------------------------------------|
| Node.js            | Backend runtime                           |
| Express.js         | Server & routing                          |
| WhatsApp Cloud API | Messaging & interactive buttons           |
| Razorpay API       | Payment link creation & confirmation      |
| Google Sheets API  | Log registrations and payment statuses    |
| `dotenv`           | Manage environment variables               |
| Ngrok (for dev)    | Expose local server for webhooks          |

---
<img width="674" height="418" alt="image" src="https://github.com/user-attachments/assets/fb4c77a0-9429-4b9a-9c88-4f82784dbcdf" />

## 📁 Project Structure

```

orena-bot/
├── index.js                # Main server entry point
├── config.js               # Environment configuration (API keys, tokens)
├── package.json            # Project metadata & dependencies
├── utils/
│   ├── whatsapp.js         # WhatsApp messenger functions
│   ├── razorpay.js         # Razorpay payment link logic
│   └── courses.js          # Sample course list & fees
└── .env                    # Environment variables (never commit!)

````

---

## ⚙️ Setup Guide

### 1. Clone the repository  
```bash
git clone https://github.com/moni-0712/Orena_Bot.git
cd Orena_Bot
````

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

In the project root, create a file named `.env` and add the following values:

```env
PORT=3000
VERIFY_TOKEN=orena_verify_token

# WhatsApp Cloud API
WHATSAPP_TOKEN=<your_whatsapp_access_token>
WHATSAPP_PHONE_ID=<your_whatsapp_phone_id>

# Razorpay
RAZORPAY_KEY_ID=<your_razorpay_key_id>
RAZORPAY_KEY_SECRET=<your_razorpay_key_secret>
RAZORPAY_WEBHOOK_SECRET=<your_webhook_secret>
PAYMENT_CALLBACK_URL=https://<your-ngrok-domain>/payment-success

# Google Sheets
SHEET_ID=<your_google_sheet_id>
GOOGLE_APPLICATION_CREDENTIALS=credentials.json
```

> **Important:** Do *not* commit `.env` or `credentials.json` to GitHub. These files hold sensitive keys and secrets.

### 4. Start the server

```bash
node index.js
```

You should see:

```
✅ Orena Bot running on port 3000
```

### 5. Expose local server for webhooks

Run in another terminal:

```bash
ngrok http 3000
```

Note the HTTPS forwarding URL (e.g., `https://abcd1234.ngrok-free.dev`). Use that in the WhatsApp & Razorpay webhook setups.

---

## 🧪 Webhook Setup

### WhatsApp Cloud API

* Callback URL: `https://<your-ngrok-domain>/webhook`
* Verify Token: `orena_verify_token`
* Subscribe to fields:

  * `messages`
  * `message_template_status_update`

### Razorpay

* Webhook URL: `https://<your-ngrok-domain>/razorpay-webhook`
* Secret: Same value as `RAZORPAY_WEBHOOK_SECRET`
* Event: `payment.captured`

---

## ✅ Test the Flow

1. In WhatsApp, send `register_course`.
2. Provide your name and email as prompted.
3. Choose a course from the list.
4. Click the Razorpay payment link and complete a test payment.
5. Confirm entry appears in your Google Sheet with status “Pending” then updates to “Paid” after payment confirmation.

---

## 🔮 Future Improvements

* Persist sessions and user data in a database (e.g., MongoDB or Firebase)
* Add conversation branching (e.g., support or FAQ flows)
* Deploy to production (e.g., Heroku, Render, AWS) instead of ngrok
* Add analytics and reporting for courses & payments
* Integrate with a CRM or email tool for follow-up

---

## 🧑‍💻 Author

**Monisha Mukherjee**
GitHub: [moni-0712](https://github.com/moni-0712)
Email: (optional: add your email)

---

## 🪪 License

This project is licensed under the **MIT License**.
Feel free to use, modify, and distribute it.

