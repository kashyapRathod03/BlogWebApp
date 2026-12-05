import React from "react";
import { Link } from "react-router-dom";
import { FiLinkedin, FiMail } from "react-icons/fi";
import Logo from "../UI/Logo";
import "../../Css/Footer.css";

const Footer = () => (
  <footer className="to-footer">
    <div className="to-container">
      <div className="to-footer__grid">
        <div>
          <Link to="/" aria-label="TechOrcas Home">
            <Logo />
          </Link>
          <p className="to-footer__desc">
            Full-service technology, AI engineering, n8n automation, and technical SEO growth
            agency engineered for clarity, production reliability, and measurable ROI.
          </p>
          <div className="to-footer__socials">
            <a
              href="https://www.linkedin.com/company/techorcas"
              target="_blank"
              rel="noreferrer"
              className="to-footer__social-btn"
              aria-label="TechOrcas on LinkedIn"
            >
              <FiLinkedin size={17} />
            </a>
            <a
              href="mailto:partners@techorcas.com"
              className="to-footer__social-btn"
              aria-label="Email TechOrcas"
            >
              <FiMail size={17} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="to-footer__heading">Company</h4>
          <ul className="to-footer__list">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/solutions">Solutions</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/tools/ai-visibility-checker">AI Visibility Tool</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="to-footer__heading">Agency Pillars</h4>
          <ul className="to-footer__list">
            <li><Link to="/services/ai-based-systems">AI-Based Systems &amp; RAG</Link></li>
            <li><Link to="/services/ai-harness-engineering">AI Harness Engineering</Link></li>
            <li><Link to="/services/n8n-workflow-automation">n8n Workflow Automation</Link></li>
            <li><Link to="/services/software-and-web-development">Software &amp; Web Development</Link></li>
            <li><Link to="/services/seo-and-ai-visibility">SEO &amp; AI Visibility (GEO)</Link></li>
            <li><Link to="/services/digital-and-growth-marketing">Digital &amp; Growth Marketing</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="to-footer__heading">Contact</h4>
          <ul className="to-footer__list">
            <li><a href="mailto:partners@techorcas.com">partners@techorcas.com</a></li>
            <li style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>
              Surat, Gujarat 395010, IN
            </li>
            <li><Link to="/contact">Contact Page</Link></li>
            <li>
              <a href="https://www.linkedin.com/company/techorcas" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="to-footer__bottom">
        <span>© {new Date().getFullYear()} TechOrcas. All rights reserved.</span>
        <div className="to-footer__legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
