import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendEmail = async (to, subject, templateName) => {
  const templatePath = path.join(__dirname, "..", "emails", templateName);
  const html = fs.readFileSync(templatePath, "utf-8");

  await transporter.sendMail({
    from: `"Newsletter" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html
  });
};
