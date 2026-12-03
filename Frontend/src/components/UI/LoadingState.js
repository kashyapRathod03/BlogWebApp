import React from "react";
import "./ui.css";

const LoadingState = ({ message = "Loading content..." }) => (
  <div role="status" aria-live="polite">
    <div className="to-loading-skeleton-grid" aria-hidden="true">
      {[0, 1, 2].map((item) => (
        <div key={item} className="to-skeleton-card">
          <div className="to-skeleton-bar to-skeleton-bar--media" />
          <div className="to-skeleton-bar to-skeleton-bar--title" />
          <div className="to-skeleton-bar to-skeleton-bar--line" />
          <div className="to-skeleton-bar to-skeleton-bar--short" />
          <div className="to-metallic-shimmer" />
        </div>
      ))}
    </div>
    <p
      style={{
        textAlign: "center",
        marginTop: 18,
        marginBottom: 0,
        fontSize: "0.9rem",
        color: "var(--text-muted)",
      }}
    >
      {message}
    </p>
  </div>
);

export default LoadingState;
