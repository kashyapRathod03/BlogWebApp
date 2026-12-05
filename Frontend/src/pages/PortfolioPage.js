import React, { useState } from "react";
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES } from "../data/siteData";
import PageHero from "../components/UI/PageHero";
import ProjectCard from "../components/UI/ProjectCard";
import CTASection from "../components/UI/CTASection";
import SEOHead from "../components/UI/SEOHead";
import "../Css/Pages.css";

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <main>
      <SEOHead
        title="Software Engineering Portfolio & Reference Blueprints"
        description="Explore live TechOrcas platforms and reference architectures covering Spring AI RAG orchestrators, multi-tenant SaaS, React, Node.js, and MongoDB."
        canonicalPath="/portfolio"
      />

      <PageHero
        eyebrow="Portfolio & Leadership Systems"
        title="Live Platforms, Leadership Builds & Blueprints."
        description="Explore RestroHub, enterprise LDAP/SAML platforms built by TechOrcas leadership, our unified Node.js 22 architecture, AI harness systems, and multi-tenant SaaS blueprints."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Portfolio" }]}
      />

      <section className="to-section">
        <div className="to-container">
          <div className="to-filter-bar" style={{ marginBottom: 32 }} role="tablist" aria-label="Project Categories">
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`to-filter-pill ${activeCategory === category ? "to-filter-pill--active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="to-grid-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to Build Something Similar for Your Organization?"
        description="Let's review your architecture requirements and tailor a solution to your business."
        primaryLabel="Discuss a Project"
        primaryTo="/contact"
        secondaryLabel="Explore Our Services"
        secondaryTo="/services"
      />
    </main>
  );
};

export default PortfolioPage;
