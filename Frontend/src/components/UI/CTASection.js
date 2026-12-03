import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "./Button";
import MagneticButton from "../common/MagneticButton";
import "./ui.css";

const CTASection = ({
  title = "Have an Idea? Let's Build Something Great.",
  description = "Whether you're starting a new digital product or improving an existing business process, let's explore how technology can help.",
  primaryLabel = "Start a Conversation",
  primaryTo = "/contact",
  secondaryLabel = "Explore Our Services",
  secondaryTo = "/services",
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="to-section">
      <div className="to-container">
        <motion.div
          className="to-cta-box"
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="to-cta-box__content">
            <h2 className="to-cta-box__title">{title}</h2>
            <p className="to-cta-box__desc">{description}</p>
          </div>
          <div className="to-cta-box__actions">
            <MagneticButton>
              <Button to={primaryTo} variant="primary" size="lg">
                {primaryLabel}
              </Button>
            </MagneticButton>
            {secondaryLabel && secondaryTo && (
              <MagneticButton strength={4}>
                <Button to={secondaryTo} variant="secondary" size="lg">
                  {secondaryLabel}
                </Button>
              </MagneticButton>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
