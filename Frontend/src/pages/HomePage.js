import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiCheckCircle, FiSearch } from "react-icons/fi";
import {
  TRUST_LABELS,
  HOME_SERVICES_BENTO,
  WHY_TECHORCAS,
  FEATURED_SOLUTIONS_SUMMARY,
  TECH_STACK_CATEGORIES,
  DEVELOPMENT_PROCESS,
  PORTFOLIO_PROJECTS,
  HOME_FAQS,
} from "../data/siteData";
import Button from "../components/UI/Button";
import SectionHeading from "../components/UI/SectionHeading";
import ServiceCard from "../components/UI/ServiceCard";
import IconResolver from "../components/UI/IconResolver";
import TechnologyBadge from "../components/UI/TechnologyBadge";
import ProjectCard from "../components/UI/ProjectCard";
import BlogCard from "../components/UI/BlogCard";
import CTASection from "../components/UI/CTASection";
import EmptyState from "../components/UI/EmptyState";
import LoadingState from "../components/UI/LoadingState";
import SEOHead from "../components/UI/SEOHead";
import TechorcasRobot from "../components/common/TechorcasRobot";
import MagneticButton from "../components/common/MagneticButton";
import AnimatedCounter from "../components/common/AnimatedCounter";
import "../Css/Pages.css";

const HERO_HEADLINE_LINES = [
  { text: "Building Intelligent", accent: false },
  { text: "Digital Solutions for a", accent: false },
  { text: "Smarter Future.", accent: true },
];

const APPLE_EASE = [0.22, 1, 0.36, 1];

const HomePage = () => {
  const [latestStories, setLatestStories] = useState([]);
  const [storiesLoading, setStoriesLoading] = useState(true);
  const [homeSearch, setHomeSearch] = useState("");
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  useEffect(() => {
    let active = true;
    const fetchLatest = async () => {
      try {
        const { data } = await axios.get("/story/getAllStories?limit=3&page=1");
        if (active) {
          setLatestStories(data.data || []);
        }
      } catch (err) {
        if (active) setLatestStories([]);
      } finally {
        if (active) setStoriesLoading(false);
      }
    };
    fetchLatest();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <SEOHead
        title="Spring AI, React & Node.js Engineering Studio | TechOrcas"
        description="Custom AI software development company in Surat, Gujarat building Spring AI RAG systems, React TypeScript web apps, and Node.js platforms globally."
        canonicalPath="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Organization", "LocalBusiness"],
              "@id": "https://techorcas.com/#organization",
              name: "TechOrcas",
              url: "https://techorcas.com",
              logo: "https://techorcas.com/logo192.png",
              email: "partners@techorcas.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Surat",
                addressRegion: "Gujarat",
                postalCode: "395010",
                addressCountry: "IN",
              },
              sameAs: [
                "https://github.com/kashyapRathod03/BlogWebApp",
                "https://www.linkedin.com/company/techorcas",
                "https://x.com/techorcas",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://techorcas.com/#website",
              url: "https://techorcas.com",
              name: "TechOrcas",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://techorcas.com/blog?search={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "FAQPage",
              "@id": "https://techorcas.com/#faq",
              mainEntity: HOME_FAQS.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.a,
                },
              })),
            },
          ],
        }}
      />

      {/* Section 1: Hero with Kinetic Masked Headline, Multi-Layer Depth Parallax & Silver Metallic Robot */}
      <section ref={heroRef} className="to-hero">
        <div className="to-container to-hero__grid">
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { y: heroTextY, willChange: "transform" }
            }
          >
            <motion.span
              className="to-eyebrow"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: APPLE_EASE }}
            >
              Software Engineering &amp; AI Solutions
            </motion.span>

            <h1 className="to-hero__title">
              {HERO_HEADLINE_LINES.map((line, index) => (
                <span key={line.text} className="to-mask-line">
                  <motion.span
                    className={`to-mask-line__inner ${line.accent ? "to-gradient-text" : ""}`}
                    initial={shouldReduceMotion ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.62,
                      delay: index * 0.06,
                      ease: APPLE_EASE,
                    }}
                  >
                    {line.text}
                  </motion.span>
                  {index < HERO_HEADLINE_LINES.length - 1 ? " " : null}
                </span>
              ))}
            </h1>

            <div className="to-mask-line" style={{ display: "block" }}>
              <motion.p
                className="to-hero__desc"
                initial={shouldReduceMotion ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.62,
                  delay: 0.22,
                  ease: APPLE_EASE,
                }}
              >
                From custom enterprise software and full-stack React, Java Spring Boot &amp; Node.js
                web applications to grounded Spring AI / RAG workflow automation, we turn ideas into
                impactful digital experiences from Surat, Gujarat for clients across India and globally.
              </motion.p>
            </div>

            <motion.div
              className="to-hero__actions"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: APPLE_EASE }}
            >
              <MagneticButton>
                <Button to="/services" variant="primary" size="lg">
                  <span>Explore Our Services</span>
                  <FiArrowRight size={17} aria-hidden="true" />
                </Button>
              </MagneticButton>
              <MagneticButton strength={4}>
                <Button to="/contact" variant="secondary" size="lg">
                  Let&apos;s Discuss Your Project
                </Button>
              </MagneticButton>
            </motion.div>
          </motion.div>

          <div className="to-hero__mascot-col" aria-label="TechOrcas AI Mascot & Architecture">
            <TechorcasRobot heroRef={heroRef} />

            <motion.div
              className="to-hero__telemetry"
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: APPLE_EASE }}
            >
              <span className="to-badge to-badge--teal">Spring AI + RAG</span>
              <span className="to-badge to-badge--purple">React + Node.js</span>
              <span className="to-badge">MongoDB · Docker</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust / Expertise Strip */}
      <section className="to-trust-strip" aria-label="Core Capabilities">
        <div className="to-container">
          <div className="to-trust-strip__list">
            {TRUST_LABELS.map((label, idx) => (
              <motion.div
                key={label}
                className="to-trust-strip__item"
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: APPLE_EASE }}
              >
                <span className="to-trust-strip__dot" aria-hidden="true" />
                <span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: What We Do (Bento Grid) */}
      <section className="to-section">
        <div className="to-container">
          <SectionHeading
            eyebrow="What We Do"
            title="Technology That Moves Your Business Forward."
            subtitle="Modular engineering capabilities designed to ship resilient web platforms, internal software, and intelligent automation."
          />

          <div className="to-bento-grid">
            {HOME_SERVICES_BENTO.map((service, idx) => (
              <motion.div
                key={service.slug}
                className={service.size === "wide" ? "to-bento-wide" : "to-bento-standard"}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.46,
                  delay: Math.min(idx, 5) * 0.07,
                  ease: APPLE_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Why TechOrcas */}
      <section className="to-section to-section--secondary">
        <div className="to-container">
          <SectionHeading
            eyebrow="Why TechOrcas"
            eyebrowTone="purple"
            title="More Than Development. We Build Business Advantage."
            subtitle="Focused on measurable operational clarity, maintainable system architecture, and long-term engineering reliability."
          />

          <div className="to-grid-4">
            {WHY_TECHORCAS.map((item, idx) => (
              <motion.article
                key={item.title}
                className="to-card"
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.44, delay: idx * 0.07, ease: APPLE_EASE }}
              >
                <div className="to-icon-box">
                  <IconResolver name={item.icon} size={20} />
                </div>
                <h3 style={{ fontSize: "1.12rem", marginBottom: 10 }}>{item.title}</h3>
                <p style={{ fontSize: "0.92rem", marginBottom: 0 }}>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Featured Solutions */}
      <section className="to-section">
        <div className="to-container">
          <SectionHeading
            eyebrow="Featured Solutions"
            title="Purpose-Built Systems for Real Operational Challenges."
            subtitle="From unified internal platforms to grounded AI applications, explore how we structure software around business outcomes."
          />

          <div className="to-grid-3">
            {FEATURED_SOLUTIONS_SUMMARY.map((sol, idx) => (
              <motion.article
                key={sol.id}
                className="to-card to-card--interactive to-card--motion"
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: APPLE_EASE }}
                whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.01 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
              >
                <span className="to-badge to-badge--purple" style={{ alignSelf: "flex-start" }}>
                  {sol.category}
                </span>
                <h3 style={{ fontSize: "1.18rem", marginBottom: 0 }}>{sol.title}</h3>
                <p style={{ fontSize: "0.92rem", marginBottom: 0 }}>{sol.outcome}</p>
                <div className="to-tech-row" style={{ marginTop: "auto", paddingTop: 8 }}>
                  {sol.tech.map((t) => (
                    <TechnologyBadge key={t} name={t} />
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          <div style={{ marginTop: 32 }}>
            <Button to="/solutions" variant="secondary">
              <span>Explore All Business Solutions</span>
              <FiArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Section 6: Technology Stack */}
      <section className="to-section to-section--elevated">
        <div className="to-container">
          <SectionHeading
            eyebrow="Technology Stack"
            title="Built With Modern Technologies."
            subtitle="A focused, production-tested stack across frontend interfaces, enterprise backends, databases, AI orchestration, and infrastructure."
          />

          <div className="to-stack-grid">
            {TECH_STACK_CATEGORIES.map((group, idx) => (
              <motion.div
                key={group.category}
                className="to-card"
                style={{ padding: 24 }}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.44, delay: idx * 0.07, ease: APPLE_EASE }}
              >
                <h3
                  style={{
                    fontSize: "0.95rem",
                    fontFamily: "var(--font-mono)",
                    color:
                      group.accent === "purple"
                        ? "var(--accent-secondary)"
                        : "var(--accent-primary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: 16,
                  }}
                >
                  {group.category}
                </h3>
                <div className="to-tech-row">
                  {group.items.map((tech) => (
                    <TechnologyBadge
                      key={tech}
                      name={tech}
                      tone={group.accent === "purple" ? "purple" : "default"}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Development Process */}
      <section id="process" className="to-section">
        <div className="to-container">
          <SectionHeading
            eyebrow="Engineering Workflow"
            title="From Idea to Production."
            subtitle="A transparent four-stage delivery cadence built to eliminate ambiguity early and keep systems dependable after launch."
          />

          <div className="to-process-timeline">
            {DEVELOPMENT_PROCESS.map((stage, idx) => (
              <motion.div
                key={stage.step}
                className="to-process-step"
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.44, delay: idx * 0.07, ease: APPLE_EASE }}
              >
                <span className="to-process-step__num">
                  <FiCheckCircle size={15} aria-hidden="true" />
                  STEP <AnimatedCounter value={Number(stage.step) || idx + 1} duration={0.5} />
                </span>
                <h3 style={{ fontSize: "1.2rem", marginBottom: 8 }}>{stage.title}</h3>
                <p style={{ fontSize: "0.92rem", marginBottom: 0 }}>{stage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Featured Projects */}
      <section className="to-section to-section--secondary">
        <div className="to-container">
          <SectionHeading
            eyebrow="Portfolio & Architectures"
            eyebrowTone="purple"
            title="Ideas Turned Into Digital Products."
            subtitle="Explore our live publishing platform and engineering reference architectures built with the TechOrcas stack."
          />

          <div className="to-grid-3">
            {PORTFOLIO_PROJECTS.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: APPLE_EASE }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>

          <div style={{ marginTop: 32 }}>
            <Button to="/portfolio" variant="secondary">
              <span>View All Projects</span>
              <FiArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Section 9: Blog Preview */}
      <section className="to-section">
        <div className="to-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 20,
              marginBottom: 40,
            }}
          >
            <div>
              <span className="to-eyebrow">TechOrcas Insights</span>
              <h2 style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.6rem)", marginBottom: 8 }}>
                Insights From the World of Technology.
              </h2>
              <p style={{ marginBottom: 0, maxWidth: 600 }}>
                Latest articles published directly from the TechOrcas engineering knowledge base.
              </p>
            </div>
            <Button to="/blog" variant="secondary">
              <span>Explore All Articles</span>
              <FiArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>

          <form
            className="to-search-bar"
            toolname="search_techorcas_articles"
            tooldescription="Search articles and engineering guides on TechOrcas"
            style={{ marginBottom: 32 }}
            onSubmit={(e) => {
              e.preventDefault();
              const q = homeSearch.trim();
              navigate(q ? `/blog?search=${encodeURIComponent(q)}` : "/blog");
            }}
          >
            <FiSearch size={18} color="#7C859E" aria-hidden="true" />
            <input
              type="search"
              name="query"
              placeholder="Search engineering articles and AI guides..."
              aria-label="Search engineering articles"
              value={homeSearch}
              onChange={(e) => setHomeSearch(e.target.value)}
            />
            <Button type="submit" variant="primary" size="sm">
              Search
            </Button>
          </form>

          {storiesLoading ? (
            <LoadingState message="Loading latest articles..." />
          ) : latestStories.length > 0 ? (
            <div className="to-grid-3">
              {latestStories.map((story, idx) => (
                <BlogCard key={story._id} story={story} index={idx} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No articles published yet"
              description="Our engineering blog is connected to MongoDB Atlas and ready for your first article."
              actionLabel="Go to Blog"
              actionTo="/blog"
            />
          )}
        </div>
      </section>

      {/* Section 10: Buyer-Intent Homepage FAQ (Synced with FAQPage Schema) */}
      <section className="to-section to-section--elevated" id="faq">
        <div className="to-container" style={{ maxWidth: 920 }}>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            eyebrowTone="purple"
            title="Engineering & AI Engagement Answers."
            subtitle="Direct answers on our technology stack, MVP delivery timelines, custom CRM/ERP ownership, and Spring AI data privacy."
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {HOME_FAQS.map((faq) => (
              <article key={faq.q} className="to-card">
                <h3 style={{ fontSize: "1.12rem", marginBottom: 8 }}>{faq.q}</h3>
                <p style={{ marginBottom: 0, fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                  {faq.a}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Final CTA */}
      <CTASection />
    </main>
  );
};

export default HomePage;
