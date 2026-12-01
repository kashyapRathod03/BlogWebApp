const nodemailer = require("nodemailer");

const PLACEHOLDER_VALUES = new Set([
  "your_email_app_password",
  "your_password",
  "your_hostinger_email_password",
  "example@gmail.com",
  "your_email@gmail.com",
]);

const isMissingOrPlaceholder = (value) => {
  if (!value || typeof value !== "string") return true;
  const trimmed = value.trim();
  return !trimmed || PLACEHOLDER_VALUES.has(trimmed.toLowerCase());
};

const resolveSmtpConfig = () => {
  const configuredHost = (process.env.SMTP_HOST || process.env.EMAIL_HOST || "").trim();
  const host = configuredHost || "smtp.hostinger.com";
  const user = (
    process.env.EMAIL_USERNAME ||
    process.env.SMTP_USER ||
    process.env.EMAIL_USER ||
    ""
  ).trim();
  let pass = (
    process.env.EMAIL_PASS ||
    process.env.SMTP_PASS ||
    process.env.EMAIL_PASSWORD ||
    ""
  ).trim();
  if (host.toLowerCase().includes("gmail") && /^[a-z0-9]{4}(?:\s[a-z0-9]{4}){3}$/i.test(pass)) {
    pass = pass.replace(/\s+/g, "");
  }
  const defaultPort = host.toLowerCase() === "smtp.hostinger.com" ? 465 : 587;
  const port = Number.parseInt(process.env.SMTP_PORT || process.env.EMAIL_PORT, 10) || defaultPort;
  const rawSecure = process.env.SMTP_SECURE;
  const secure =
    typeof rawSecure === "string" && rawSecure.trim() !== ""
      ? rawSecure.trim().toLowerCase() === "true"
      : port === 465;

  return { host, port, secure, user, pass };
};

const sendEmail = async (mailOptions) => {
  const { host, port, secure, user, pass } = resolveSmtpConfig();

  if (isMissingOrPlaceholder(host)) {
    const err = new Error("SMTP configuration error: SMTP_HOST is not configured.");
    err.code = "SMTP_NOT_CONFIGURED";
    throw err;
  }
  if (isMissingOrPlaceholder(user)) {
    const err = new Error("SMTP configuration error: EMAIL_USERNAME is not configured.");
    err.code = "SMTP_NOT_CONFIGURED";
    throw err;
  }
  if (isMissingOrPlaceholder(pass)) {
    const err = new Error("SMTP configuration error: EMAIL_PASS is not configured (still empty or placeholder).");
    err.code = "SMTP_NOT_CONFIGURED";
    throw err;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure && port === 587,
    family: 4,
    auth: {
      user,
      pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    tls: { rejectUnauthorized: false },
  });

  const finalMailOptions = {
    ...mailOptions,
    from: mailOptions.from || `"TechOrcas" <${user}>`,
  };

  const info = await transporter.sendMail(finalMailOptions);

  console.log(`Message sent: ${info.messageId}`);
  return info;
};

module.exports = sendEmail;
module.exports.resolveSmtpConfig = resolveSmtpConfig;
