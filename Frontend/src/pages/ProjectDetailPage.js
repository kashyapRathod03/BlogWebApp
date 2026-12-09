import React from "react";
import { useParams } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { PORTFOLIO_PROJECTS } from "../data/siteData";
import PageHero from "../components/UI/PageHero";
import Button from "../components/UI/Button";
import TechnologyBadge from "../components/UI/TechnologyBadge";
import ProjectCard from "../components/UI/ProjectCard";
import CTASection from "../components/UI/CTASection";
import SEOHead from "../components/UI/SEOHead";
import NotFound from "../components/GeneralScreens/NotFound";
import RelatedClusterLinks from "../components/UI/RelatedClusterLinks";
import "../Css/Pages.css";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <NotFound />;
  }

  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <main>
      <SEOHead
        title={`${project.title} | TechOrcas Case Study`}
        description={project.shortDesc}
        canonicalPath={`/portfolio/${project.slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            project.slug === "restrohub-restaurant-ordering-platform"
              ? {
                  "@type": "SoftwareApplication",
                  "@id": `https://techorcas.com/portfolio/${project.slug}#software`,
                  name: project.title,
                  description: project.shortDesc,
                  url: `https://techorcas.com/portfolio/${project.slug}`,
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Web",
                  featureList: project.features,
                  author: { "@type": "Organization", "@id": "https://techorcas.com/#organization", name: "TechOrcas", url: "https://techorcas.com" },
                }
              : {
                  "@type": "CreativeWork",
                  "@id": `https://techorcas.com/portfolio/${project.slug}#work`,
                  name: project.title,
                  description: project.shortDesc,
                  url: `https://techorcas.com/portfolio/${project.slug}`,
                  creator: { "@type": "Organization", "@id": "https://techorcas.com/#organization", name: "TechOrcas", url: "https://techorcas.com" },
                },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://techorcas.com/" },
                { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://techorcas.com/portfolio" },
                { "@type": "ListItem", position: 3, name: project.title, item: `https://techorcas.com/portfolio/${project.slug}` },
              ],
            },
          ],
        }}
      />

      <PageHero
        eyebrow={`${project.category} · ${project.badge}`}
        title={project.title}
        description={project.shortDesc}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Portfolio", to: "/portfolio" },
          { label: project.title },
        ]}
      >
        {project.liveUrl && (
          <Button to={project.liveUrl} variant="primary" size="lg">
            <span>Explore Live Platform</span>
            <FiArrowRight size={16} aria-hidden="true" />
          </Button>
        )}
        <Button to="/contact?intent=blueprint-sprint" variant={project.liveUrl ? "secondary" : "primary"} size="lg">
          Request Similar Architecture
        </Button>
      </PageHero>

      <section className="to-section">
        <div className="to-container to-grid-2">
          <div className="to-card">
            <span className="to-solution-card__block-label">Project Overview</span>
            <h2 style={{ fontSize: "1.35rem", marginBottom: 12 }}>Architecture Scope</h2>
            <p style={{ marginBottom: 20 }}>{project.overview}</p>

            <span className="to-solution-card__block-label">Business Challenge</span>
            <p style={{ marginBottom: 20 }}>{project.challenge}</p>

            <span className="to-solution-card__block-label">Solution Developed</span>
            <p style={{ marginBottom: 0 }}>{project.solution}</p>
          </div>

          <div className="to-card" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <span className="to-solution-card__block-label">Key Functionalities</span>
              <h2 style={{ fontSize: "1.35rem", marginBottom: 14 }}>Implemented Capabilities</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11 }}>
                {project.functionalities.map((fn) => (
                  <li key={fn} style={{ display: "flex", gap: 10, color: "var(--text-secondary)" }}>
                    <FiCheckCircle size={17} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: "auto" }}>
              <span className="to-solution-card__block-label" style={{ marginBottom: 10 }}>
                Technology Stack
              </span>
              <div className="to-tech-row">
                {project.technologies.map((tech) => (
                  <TechnologyBadge key={tech} name={tech} tone="teal" />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="to-container" style={{ marginTop: 32 }}>
          <div className="to-card" style={{ marginBottom: 24 }}>
            <span className="to-eyebrow">System Architecture Diagram</span>
            <h2 style={{ fontSize: "1.35rem", marginBottom: 14 }}>
              Request &amp; Data Flow Blueprint
            </h2>
            <svg
              viewBox="0 0 820 170"
              role="img"
              aria-label={`${project.title} architecture diagram`}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                background: "rgba(5, 8, 22, 0.72)",
                borderRadius: 12,
                border: "1px solid rgba(148, 163, 184, 0.18)",
              }}
            >
              <rect x="24" y="45" width="165" height="80" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="106" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">Client &amp; Crawlers</text>
              <text x="106" y="102" textAnchor="middle" fill="#94A3B8" fontSize="11">{project.technologies[0] || "React / UI"}</text>

              <line x1="189" y1="85" x2="232" y2="85" stroke="#38BDF8" strokeWidth="2" />
              <polygon points="232,80 242,85 232,90" fill="#38BDF8" />

              <rect x="242" y="45" width="175" height="80" rx="10" fill="#0F172A" stroke="#A78BFA" strokeWidth="1.5" />
              <text x="329" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">API &amp; SSR Gateway</text>
              <text x="329" y="102" textAnchor="middle" fill="#94A3B8" fontSize="11">{project.technologies[1] || "Node.js / Java"}</text>

              <line x1="417" y1="85" x2="460" y2="85" stroke="#A78BFA" strokeWidth="2" />
              <polygon points="460,80 470,85 460,90" fill="#A78BFA" />

              <rect x="470" y="45" width="165" height="80" rx="10" fill="#0F172A" stroke="#34D399" strokeWidth="1.5" />
              <text x="552" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">Domain Services</text>
              <text x="552" y="102" textAnchor="middle" fill="#94A3B8" fontSize="11">{project.category}</text>

              <line x1="635" y1="85" x2="672" y2="85" stroke="#34D399" strokeWidth="2" />
              <polygon points="672,80 682,85 672,90" fill="#34D399" />

              <rect x="682" y="45" width="115" height="80" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="739" y="80" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">Data &amp; CDN</text>
              <text x="739" y="102" textAnchor="middle" fill="#94A3B8" fontSize="11">DB + Edge Assets</text>
            </svg>
          </div>

          <div className="to-card">
            <span className="to-eyebrow to-eyebrow--purple">Technical Specification Matrix</span>
            <h2 style={{ fontSize: "1.35rem", marginBottom: 14 }}>Stack &amp; Layer Breakdown</h2>
            <table className="to-geo-table" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Architecture Layer</th>
                  <th>Selected Stack / Practice</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Delivery Classification</td>
                  <td>{project.badge} · {project.category}</td>
                </tr>
                <tr>
                  <td>Core Technologies</td>
                  <td>{project.technologies.join(", ")}</td>
                </tr>
                <tr>
                  <td>Primary Architectural Focus</td>
                  <td>{project.solution}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <RelatedClusterLinks
            title={project.title}
            category={project.category}
            labels={project.technologies}
            heading="Connected Services & Tools"
          />
        </div>
      </section>

      <section className="to-section to-section--secondary">
        <div className="to-container">
          <h2 style={{ fontSize: "1.75rem", marginBottom: 28 }}>Related Projects</h2>
          <div className="to-grid-2">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default ProjectDetailPage;
