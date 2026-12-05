import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { ALL_SERVICES } from "../../data/siteData";
import { CONTACT_INTENTS, CONTACT_PILLAR_OPTIONS } from "../../data/agencyConfig";
import Button from "./Button";
import "./ui.css";

const EMAIL_RE = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/;

const ContactForm = ({ defaultService = "" }) => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const intentKey = (params.get("intent") || "").toLowerCase();
  const serviceParam = (params.get("service") || "").toLowerCase();
  const matchedIntent = CONTACT_INTENTS[intentKey] || null;

  const matchedServiceObj = serviceParam
    ? ALL_SERVICES.find(
        (s) => s.slug.toLowerCase() === serviceParam || s.title.toLowerCase() === serviceParam
      )
    : null;

  const resolvedDefaultService =
    matchedServiceObj?.title ||
    matchedIntent?.defaultService ||
    defaultService ||
    ALL_SERVICES[0].title;

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    company: "",
    service: resolvedDefaultService,
    pillars: matchedIntent?.defaultPillars || [],
    intent: matchedIntent ? intentKey : "",
    budget: "",
    timeline: "",
    description: "",
    website: "", // honeypot
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const nextParams = new URLSearchParams(location.search);
    const nextIntentKey = (nextParams.get("intent") || "").toLowerCase();
    const nextServiceParam = (nextParams.get("service") || "").toLowerCase();
    const nextIntent = CONTACT_INTENTS[nextIntentKey] || null;
    const nextServiceObj = nextServiceParam
      ? ALL_SERVICES.find(
          (s) =>
            s.slug.toLowerCase() === nextServiceParam ||
            s.title.toLowerCase() === nextServiceParam
        )
      : null;

    if (nextIntent || nextServiceObj) {
      setForm((prev) => ({
        ...prev,
        service: nextServiceObj?.title || nextIntent?.defaultService || prev.service,
        pillars:
          nextIntent?.defaultPillars ||
          (nextServiceObj && CONTACT_PILLAR_OPTIONS.find((p) => nextServiceObj.title.includes(p))
            ? [CONTACT_PILLAR_OPTIONS.find((p) => nextServiceObj.title.includes(p))]
            : prev.pillars),
        intent: nextIntent ? nextIntentKey : prev.intent,
      }));
    }
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const togglePillar = (pillar) => {
    setForm((prev) => {
      const exists = prev.pillars.includes(pillar);
      const nextPillars = exists
        ? prev.pillars.filter((p) => p !== pillar)
        : [...prev.pillars, pillar];
      return { ...prev, pillars: nextPillars };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.fullName.trim()) {
      return setError("Please enter your full name.");
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      return setError("Please provide a valid business email address.");
    }
    if (!form.service && form.pillars.length === 0) {
      return setError("Please select at least one agency service or pillar.");
    }
    if (form.description.trim().length < 10) {
      return setError("Please provide a brief project description (at least 10 characters).");
    }

    setLoading(true);
    try {
      const payload = {
        ...form,
        service: form.service || form.pillars.join(", "),
      };
      const { data } = await axios.post("/api/contact", payload);
      setSuccess(
        data.message ||
          "Your inquiry has been received. Our engineering team will follow up shortly."
      );
      setForm({
        fullName: "",
        email: "",
        company: "",
        service: resolvedDefaultService,
        pillars: matchedIntent?.defaultPillars || [],
        intent: matchedIntent ? intentKey : "",
        budget: "",
        timeline: "",
        description: "",
        website: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "We could not submit your inquiry right now. Please try again or email partners@techorcas.com."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="to-card"
      toolname="contact_techorcas"
      tooldescription="Submit a software engineering, AI harness, n8n automation, or SEO/growth project inquiry to TechOrcas"
      onSubmit={handleSubmit}
      noValidate
    >
      <h3 style={{ fontSize: "1.35rem", marginBottom: 6 }}>
        {matchedIntent ? matchedIntent.label : "Start a Project or Audit Discussion"}
      </h3>
      <p style={{ fontSize: "0.92rem", marginBottom: 18 }}>
        {matchedIntent
          ? "Pre-configured from your selected engagement sprint. Adjust pillars or timeline details below."
          : "Share your requirements and our engineering & growth leadership will respond with concrete next steps."}
      </p>

      {matchedIntent && (
        <div className="to-badge to-badge--teal" style={{ marginBottom: 18 }}>
          Selected Sprint: {matchedIntent.label}
        </div>
      )}

      {error && <div className="to-alert to-alert--error">{error}</div>}
      {success && <div className="to-alert to-alert--success">{success}</div>}

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        style={{ position: "absolute", left: "-9999px", opacity: 0 }}
        aria-hidden="true"
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 16,
        }}
      >
        <div className="to-field">
          <label className="to-label" htmlFor="contact-fullName">
            Full Name *
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            className="to-input"
            placeholder="Alex Morgan"
            required
            value={form.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="to-field">
          <label className="to-label" htmlFor="contact-email">
            Business Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className="to-input"
            placeholder="alex@company.com"
            required
            value={form.email}
            onChange={handleChange}
          />
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 16,
        }}
      >
        <div className="to-field">
          <label className="to-label" htmlFor="contact-company">
            Company Name
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            className="to-input"
            placeholder="Your organization"
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <div className="to-field">
          <label className="to-label" htmlFor="contact-service">
            Service Interested In *
          </label>
          <select
            id="contact-service"
            name="service"
            className="to-select"
            value={form.service}
            onChange={handleChange}
            required
          >
            {ALL_SERVICES.map((srv) => (
              <option key={srv.slug} value={srv.title}>
                {srv.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 16,
        }}
      >
        <div className="to-field">
          <label className="to-label" htmlFor="contact-budget">
            Project Budget (Optional)
          </label>
          <select
            id="contact-budget"
            name="budget"
            className="to-select"
            value={form.budget}
            onChange={handleChange}
          >
            <option value="">Select range (optional)</option>
            <option value="Under $10k">Under $10k</option>
            <option value="$10k – $25k">$10k – $25k</option>
            <option value="$25k – $50k">$25k – $50k</option>
            <option value="$50k+">$50k+</option>
          </select>
        </div>

        <div className="to-field">
          <label className="to-label" htmlFor="contact-timeline">
            Project Timeline (Optional)
          </label>
          <select
            id="contact-timeline"
            name="timeline"
            className="to-select"
            value={form.timeline}
            onChange={handleChange}
          >
            <option value="">Select timeline (optional)</option>
            <option value="Immediate (1–2 weeks)">Immediate (1–2 weeks)</option>
            <option value="1–3 months">1–3 months</option>
            <option value="3–6 months">3–6 months</option>
            <option value="Exploratory">Exploratory</option>
          </select>
        </div>
      </div>

      <div className="to-field" style={{ marginBottom: 18 }}>
        <span className="to-label">Agency Practices Needed (Optional multi-select)</span>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 10,
          }}
        >
          {CONTACT_PILLAR_OPTIONS.map((pillar) => {
            const checked = form.pillars.includes(pillar);
            return (
              <label
                key={pillar}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "10px 12px",
                  borderRadius: "var(--radius-sm)",
                  background: checked ? "rgba(56, 189, 248, 0.12)" : "rgba(255, 255, 255, 0.03)",
                  border: `1px solid ${checked ? "var(--border-accent)" : "var(--border-subtle)"}`,
                  color: checked ? "var(--text-primary)" : "var(--text-secondary)",
                  fontSize: "0.86rem",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => togglePillar(pillar)}
                  style={{ accentColor: "var(--accent-primary)" }}
                />
                <span>{pillar}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="to-field" style={{ marginBottom: 22 }}>
        <label className="to-label" htmlFor="contact-description">
          Project Description *
        </label>
        <textarea
          id="contact-description"
          name="description"
          className="to-textarea"
          rows={5}
          required
          placeholder={
            matchedIntent?.placeholder ||
            "Tell us about your AI system, n8n workflow, custom software, or SEO/growth goals..."
          }
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={loading}>
        {loading ? "Submitting Inquiry..." : "Send Message"}
      </Button>
    </form>
  );
};

export default ContactForm;
