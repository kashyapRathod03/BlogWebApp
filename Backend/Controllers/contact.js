const asyncErrorWrapper = require("express-async-handler");
const ContactMessage = require("../Models/contact");
const CustomError = require("../Helpers/error/CustomError");

const submitContact = asyncErrorWrapper(async (req, res, next) => {
  const { fullName, email, company, service, pillars, intent, budget, timeline, description, website } = req.body;

  // Simple honeypot spam check
  if (website && website.trim() !== "") {
    return next(new CustomError("Submission rejected", 400));
  }

  const parsedPillars = Array.isArray(pillars)
    ? pillars.map((p) => String(p).trim()).filter(Boolean)
    : [];
  const effectiveService =
    (service && String(service).trim()) ||
    (parsedPillars.length > 0 ? parsedPillars.join(", ") : "");

  if (!fullName || !email || !effectiveService || !description) {
    return next(new CustomError("Please fill in all required fields", 400));
  }

  const inquiry = await ContactMessage.create({
    fullName,
    email,
    company,
    service: effectiveService,
    pillars: parsedPillars,
    intent: intent ? String(intent).trim() : "",
    budget,
    timeline,
    description,
  });

  return res.status(201).json({
    success: true,
    message: "Your inquiry has been received. Our engineering team will review and respond shortly.",
    data: {
      id: inquiry._id,
      createdAt: inquiry.createdAt,
    },
  });
});

module.exports = { submitContact };
