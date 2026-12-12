const SITE_URL = (process.env.SITE_URL || "https://techorcas.com").trim().replace(/\/+$/, "").replace(/^https?:\/\/www\./i, "https://");

const DEFAULT_INDEXNOW_KEY = "d0444b907f9b87060dfe99c45ef66d2b";

const getIndexNowKey = () => {
  const raw = (process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim();
  return /^[a-f0-9-]{8,128}$/i.test(raw) ? raw : DEFAULT_INDEXNOW_KEY;
};

module.exports = {
  SITE_URL,
  DEFAULT_INDEXNOW_KEY,
  getIndexNowKey,
};
