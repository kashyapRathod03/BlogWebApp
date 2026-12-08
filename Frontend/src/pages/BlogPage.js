import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiSearch, FiEdit3, FiChevronLeft, FiChevronRight, FiHeart, FiMessageSquare } from "react-icons/fi";
import { BLOG_CATEGORIES } from "../data/siteData";
import { AuthContext } from "../Context/AuthContext";
import { formatArticleDate, getReadingTimeLabel } from "../utils/articleUtils";
import PageHero from "../components/UI/PageHero";
import FeaturedArticle from "../components/UI/FeaturedArticle";
import BlogCard from "../components/UI/BlogCard";
import NewsletterForm from "../components/UI/NewsletterForm";
import CTASection from "../components/UI/CTASection";
import LoadingState from "../components/UI/LoadingState";
import EmptyState from "../components/UI/EmptyState";
import ErrorState from "../components/UI/ErrorState";
import Button from "../components/UI/Button";
import SEOHead from "../components/UI/SEOHead";
import "../Css/Pages.css";

const BlogPage = () => {
  const { activeUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const params = new URLSearchParams(location.search);
  const searchKey = params.get("search") || "";
  const categoryParam = params.get("category") || "All";
  const labelParam = params.get("label") || "All";
  const pageParam = parseInt(params.get("page"), 10) || 1;

  const [searchInput, setSearchInput] = useState(searchKey);
  const [stories, setStories] = useState([]);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setSearchInput(searchKey);
  }, [searchKey]);

  const fetchStories = async () => {
    setLoading(true);
    setError("");
    try {
      const qs = new URLSearchParams();
      if (searchKey) qs.set("search", searchKey);
      if (categoryParam && categoryParam !== "All") qs.set("category", categoryParam);
      if (labelParam && labelParam !== "All") qs.set("label", labelParam);
      qs.set("page", String(pageParam));
      qs.set("limit", "7");

      const { data } = await axios.get(`/story/getAllStories?${qs.toString()}`);
      setStories(data.data || []);
      setPages(data.pages || 1);
    } catch (err) {
      setError("Could not load articles right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchKey, categoryParam, labelParam, pageParam]);

  const buildBlogPageUrl = (nextSearch, nextCategory, nextLabel, nextPage) => {
    const qs = new URLSearchParams();
    if (nextSearch) qs.set("search", nextSearch);
    if (nextCategory && nextCategory !== "All") qs.set("category", nextCategory);
    if (nextLabel && nextLabel !== "All") qs.set("label", nextLabel);
    if (nextPage > 1) qs.set("page", String(nextPage));
    const queryStr = qs.toString();
    return `/blog${queryStr ? `?${queryStr}` : ""}`;
  };

  const updateQuery = (nextSearch, nextCategory, nextLabel, nextPage) => {
    navigate(buildBlogPageUrl(nextSearch, nextCategory, nextLabel, nextPage));
  };

  const blogCanonicalPath =
    pageParam > 1 ? buildBlogPageUrl(searchKey, categoryParam, labelParam, pageParam) : "/blog";

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateQuery(searchInput.trim(), categoryParam, labelParam, 1);
  };

  const showFeatured = pageParam === 1 && !searchKey && stories.length > 0;
  const featuredStory = showFeatured ? stories[0] : null;
  const gridStories = showFeatured ? stories.slice(1) : stories;
  const popularStories =
    stories.length > 1
      ? [...stories]
          .sort((a, b) => (b.likeCount || 0) + (b.commentCount || 0) - ((a.likeCount || 0) + (a.commentCount || 0)))
          .slice(0, 3)
      : [];

  return (
    <main>
      <SEOHead
        title="Engineering Blog: Spring AI, React & Node.js"
        description="Technical guides and architecture deep-dives on React, TypeScript, Node.js, Java Spring Boot, Spring AI RAG, and AI search readiness by TechOrcas."
        canonicalPath={blogCanonicalPath}
      />

      <PageHero
        eyebrow="TechOrcas Publication"
        eyebrowTone="purple"
        title="Ideas, Insights & Engineering Perspectives."
        description="Explore technology trends, software engineering practices, AI innovations and ideas shaping the digital world."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]}
        ambientMode="blog"
      >
        <form
          className="to-search-bar"
          toolname="search_techorcas_articles"
          tooldescription="Search articles and engineering guides on TechOrcas"
          onSubmit={handleSearchSubmit}
          style={{ width: "100%" }}
        >
          <FiSearch size={18} color="#7C859E" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search engineering articles..."
            aria-label="Search articles"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <Button type="submit" variant="primary" size="sm">
            Search
          </Button>
        </form>

        {activeUser && activeUser.username ? (
          <Button to="/addstory" variant="secondary">
            <FiEdit3 size={15} aria-hidden="true" />
            <span>Write Article</span>
          </Button>
        ) : (
          <Button to="/login" variant="secondary">
            Author Sign In
          </Button>
        )}
      </PageHero>

      <section className="to-section" style={{ paddingTop: 40 }}>
        <div className="to-container">
          {/* Category Navigation with Sliding layoutId Pill */}
          <div className="to-filter-bar" style={{ marginBottom: 24 }} role="tablist" aria-label="Blog Categories">
            {BLOG_CATEGORIES.map((category, idx) => {
              const isActive = categoryParam === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`to-filter-pill ${isActive ? "to-filter-pill--active" : ""}`}
                  onClick={() => updateQuery(searchKey, category, labelParam, 1)}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.32, delay: Math.min(idx, 6) * 0.04 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      className="to-filter-pill__bg"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="to-filter-pill__label">{category}</span>
                </motion.button>
              );
            })}
          </div>

          {labelParam !== "All" && (
            <div style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Filtering by label:</span>
              <span className="to-sidebar-chip">
                #{labelParam}
                <button
                  type="button"
                  onClick={() => updateQuery(searchKey, categoryParam, "All", 1)}
                  style={{ background: "transparent", border: "none", color: "inherit", cursor: "pointer", marginLeft: 4 }}
                >
                  ✕
                </button>
              </span>
            </div>
          )}

          {loading ? (
            <LoadingState message="Fetching articles from TechOrcas Insights..." />
          ) : error ? (
            <ErrorState description={error} onRetry={fetchStories} />
          ) : stories.length === 0 ? (
            <EmptyState
              title={searchKey || categoryParam !== "All" ? "No matching articles found" : "No articles published yet"}
              description={
                searchKey || categoryParam !== "All"
                  ? "Try clearing your search filter or exploring another engineering category."
                  : "Be the first contributor to publish a technical article on TechOrcas Insights."
              }
              actionLabel={
                searchKey || categoryParam !== "All"
                  ? "Clear Filters"
                  : activeUser?.username
                  ? "Publish First Article"
                  : "Sign In to Publish"
              }
              actionTo={
                searchKey || categoryParam !== "All"
                  ? undefined
                  : activeUser?.username
                  ? "/addstory"
                  : "/login"
              }
              onAction={
                searchKey || categoryParam !== "All"
                  ? () => updateQuery("", "All", "All", 1)
                  : undefined
              }
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
              {featuredStory && <FeaturedArticle story={featuredStory} />}

              {gridStories.length > 0 && (
                <div>
                  <h2 style={{ fontSize: "1.5rem", marginBottom: 22 }}>
                    {searchKey
                      ? `Search Results for "${searchKey}"`
                      : categoryParam !== "All"
                      ? `${categoryParam} Articles`
                      : "Latest Articles"}
                  </h2>
                  <div className="to-grid-3">
                    {gridStories.map((story, idx) => (
                      <BlogCard key={story._id} story={story} index={idx} />
                    ))}
                  </div>
                </div>
              )}

              {/* Pagination */}
              {pages > 1 && (
                <nav className="to-pagination" aria-label="Blog Pagination">
                  {pageParam <= 1 ? (
                    <span className="to-page--disabled" aria-disabled="true" aria-label="Previous page">
                      <FiChevronLeft size={16} />
                    </span>
                  ) : (
                    <Link
                      to={buildBlogPageUrl(searchKey, categoryParam, labelParam, pageParam - 1)}
                      aria-label="Previous page"
                    >
                      <FiChevronLeft size={16} />
                    </Link>
                  )}
                  {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                    <Link
                      key={p}
                      to={buildBlogPageUrl(searchKey, categoryParam, labelParam, p)}
                      className={p === pageParam ? "to-page--active" : ""}
                      aria-current={p === pageParam ? "page" : undefined}
                    >
                      {p}
                    </Link>
                  ))}
                  {pageParam >= pages ? (
                    <span className="to-page--disabled" aria-disabled="true" aria-label="Next page">
                      <FiChevronRight size={16} />
                    </span>
                  ) : (
                    <Link
                      to={buildBlogPageUrl(searchKey, categoryParam, labelParam, pageParam + 1)}
                      aria-label="Next page"
                    >
                      <FiChevronRight size={16} />
                    </Link>
                  )}
                </nav>
              )}

              {/* Popular Articles (only when multiple real articles exist) */}
              {popularStories.length > 1 && (
                <div style={{ paddingTop: 12 }}>
                  <h2 style={{ fontSize: "1.45rem", marginBottom: 20 }}>Most Discussed Articles</h2>
                  <div className="to-grid-3">
                    {popularStories.map((story, idx) => (
                      <motion.div
                        key={`pop-${story._id}`}
                        initial={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.985 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.38, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                      >
                        <Link
                          to={`/blog/${story.slug}`}
                          className="to-card to-card--interactive"
                          style={{ display: "flex", flexDirection: "column", gap: 10, height: "100%" }}
                        >
                          <span className="to-badge to-badge--teal" style={{ alignSelf: "flex-start" }}>
                            {story.category || "Engineering Insights"}
                          </span>
                          <h3 style={{ fontSize: "1.08rem", marginBottom: 0 }}>{story.title}</h3>
                          <div
                            style={{
                              marginTop: "auto",
                              paddingTop: 8,
                              display: "flex",
                              justifyContent: "space-between",
                              fontSize: "0.82rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            <span>
                              {formatArticleDate(story.createdAt)} · {getReadingTimeLabel(story)}
                            </span>
                            <span style={{ display: "inline-flex", gap: 10 }}>
                              <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                                <FiHeart size={13} /> {story.likeCount || 0}
                              </span>
                              <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                                <FiMessageSquare size={13} /> {story.commentCount || 0}
                              </span>
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Newsletter Subscription */}
          <motion.div
            style={{ marginTop: 64 }}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <NewsletterForm />
          </motion.div>
        </div>
      </section>

      <CTASection
        title="Want to Discuss Software Engineering or AI Automation?"
        description="Connect with the TechOrcas team to explore custom digital product development for your business."
        primaryLabel="Start a Conversation"
        primaryTo="/contact"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />
    </main>
  );
};

export default BlogPage;
