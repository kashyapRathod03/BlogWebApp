const nodemailer = require("nodemailer");

const PLACEHOLDER_VALUES = new Set([
  "your_email_app_password",
  "your_password",
  "your_hostinger_email_password",
  "example@gmail.com",
]);

const isMissingOrPlaceholder = (value) => {
  if (!value || typeof value !== "string") return true;
  const trimmed = value.trim();
  return !trimmed || PLACEHOLDER_VALUES.has(trimmed);
};

const sendEmail = async (mailOptions) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, EMAIL_USERNAME, EMAIL_PASS } = process.env;

  if (isMissingOrPlaceholder(SMTP_HOST)) {
    throw new Error("SMTP configuration error: SMTP_HOST is not configured.");
  }
  if (isMissingOrPlaceholder(EMAIL_USERNAME)) {
    throw new Error("SMTP configuration error: EMAIL_USERNAME is not configured.");
  }
  if (isMissingOrPlaceholder(EMAIL_PASS)) {
    throw new Error("SMTP configuration error: EMAIL_PASS is not configured (still empty or placeholder).");
  }

  const port = Number.parseInt(SMTP_PORT, 10) || 587;
  const secure = SMTP_SECURE !== undefined ? SMTP_SECURE === "true" : port === 465;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST.trim(),
    port,
    secure,
    auth: {
      user: EMAIL_USERNAME.trim(),
      pass: EMAIL_PASS,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    tls: { rejectUnauthorized: false },
  });

  const info = await transporter.sendMail(mailOptions);

  console.log(`Message sent: ${info.messageId}`);
  return info;
};

module.exports = sendEmail;


