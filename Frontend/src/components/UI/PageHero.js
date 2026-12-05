import React from "react";
import Breadcrumb from "./Breadcrumb";
import "./ui.css";

const PageHero = ({
  eyebrow,
  eyebrowTone = "teal",
  title,
  description,
  breadcrumbs,
  ambientMode = "",
  children,
}) => (
  <section className={`to-page-hero ${ambientMode ? `to-page-hero--${ambientMode}` : ""}`.trim()}>
    {ambientMode && <span className={`to-page-hero__ambient to-page-hero__ambient--${ambientMode}`} aria-hidden="true" />}
    <div className="to-container" style={{ position: "relative", zIndex: 1 }}>
      {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumb items={breadcrumbs} />}
      {eyebrow && (
        <span className={`to-eyebrow ${eyebrowTone === "purple" ? "to-eyebrow--purple" : ""}`}>
          {eyebrow}
        </span>
      )}
      <h1 className="to-page-hero__title">{title}</h1>
      {description && <p className="to-page-hero__desc">{description}</p>}
      {children && <div className="to-page-hero__actions">{children}</div>}
    </div>
  </section>
);

export default PageHero;
