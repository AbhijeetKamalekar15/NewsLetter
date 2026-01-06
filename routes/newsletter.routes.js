import express from "express";
import Subscriber from "../models/Subscriber.js";
import { sendEmail } from "../services/mailer.js";

const router = express.Router();

/**
 * SUBSCRIBE USER + SEND WELCOME MAIL
 */
router.post("/subscribe", async (req, res) => {
  try {
    const { email } = req.body;

    const exists = await Subscriber.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "Already subscribed" });
    }

    await Subscriber.create({ email });

    await sendEmail(
      email,
      "Welcome to our Newsletter 🎉",
      "welcome.html"
    );

    return res.status(201).json({ message: "Subscribed successfully" });

  } catch (err) {
    console.error("SUBSCRIBE ERROR:", err); // 🔥 IMPORTANT
    return res.status(500).json({ message: "Email sending failed" });
  }
});


/**
 * SEND NEWSLETTER TO ALL SUBSCRIBERS
 */
router.post("/send", async (req, res) => {
  try {
    const subscribers = await Subscriber.find({}, "email");

    for (const user of subscribers) {
      await sendEmail(
        user.email,
        "Latest Newsletter 🚀",
        "newsletter.html"
      );
    }

    res.json({ message: "Newsletter sent to all subscribers" });
  } catch (err) {
    res.status(500).json({ message: "Failed to send newsletter" });
  }
});

export default router;
