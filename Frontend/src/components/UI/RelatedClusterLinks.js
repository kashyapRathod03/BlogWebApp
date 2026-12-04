import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCompass } from "react-icons/fi";
import { resolveTopicCluster, getClusterForServiceSlug } from "../../data/topicClusters";

const RelatedClusterLinks = ({
  title = "",
  category = "",
  labels = [],
  serviceSlug = "",
  heading = "Related Architecture & Engineering Paths",
}) => {
  const cluster = serviceSlug
    ? getClusterForServiceSlug(serviceSlug)
    : resolveTopicCluster({ title, category, labels });

  const filteredServices = cluster.services.filter(
    (svc) => !serviceSlug || !svc.to.endsWith(`/${serviceSlug}`)
  );

  const cards = [
    ...filteredServices.map((svc) => ({ ...svc, kind: "Service" })),
    { ...cluster.portfolio, kind: "Reference Blueprint" },
    { ...cluster.tool, kind: "Interactive Tool" },
  ].slice(0, 3);

  return (
    <section
      className="to-cluster-box"
      aria-label={heading}
      style={{
        marginTop: 40,
        padding: "24px",
        borderRadius: 16,
        background: "rgba(15, 23, 42, 0.65)",
        border: "1px solid rgba(148, 163, 184, 0.16)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <FiCompass size={16} color="var(--accent-primary)" />
        <span
          style={{
            fontSize: "0.75rem",
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--accent-primary)",
          }}
        >
          Topic Cluster · {cluster.label}
        </span>
      </div>
      <h2 style={{ fontSize: "1.25rem", marginBottom: 16 }}>{heading}</h2>

      <div className="to-grid-3" style={{ gap: 16 }}>
        {cards.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="to-card to-card--interactive"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "18px",
              textDecoration: "none",
            }}
          >
            <div>
              <span
                style={{
                  display: "inline-block",
                  fontSize: "0.72rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--accent-secondary)",
                  marginBottom: 8,
                }}
              >
                {item.kind}
              </span>
              <h3 style={{ fontSize: "1.02rem", marginBottom: 8, color: "var(--text-primary)" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginBottom: 12 }}>
                {item.description}
              </p>
            </div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "var(--accent-primary)",
              }}
            >
              Explore <FiArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RelatedClusterLinks;
