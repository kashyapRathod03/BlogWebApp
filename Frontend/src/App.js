import React, { useEffect } from "react";
import axios from "axios";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useOutlet,
} from "react-router-dom";
import { MotionConfig, AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PrivateRoute from "./components/Routing/PrivateRoute";
import Header from "./components/GeneralScreens/Header";
import Footer from "./components/GeneralScreens/Footer";
import ScrollToTop from "./components/UI/ScrollToTop";
import SmoothScrollProvider from "./components/common/SmoothScrollProvider";
import { initWebMcp } from "./utils/webMcp";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="to-section">
          <div className="to-container" style={{ textAlign: "center", padding: "60px 24px" }}>
            <h1>TechOrcas</h1>
            <p>Unable to render this view. Please reload the page or visit our blog.</p>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

// Centralized Smart API Base URL (Hostinger unified vs. Render backup)
export const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "" : "http://localhost:5000");

if (API_URL) {
  axios.defaults.baseURL = API_URL;
}

import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import SolutionsPage from "./pages/SolutionsPage";
import PortfolioPage from "./pages/PortfolioPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import BlogPage from "./pages/BlogPage";
import MyStoriesPage from "./pages/MyStoriesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LegalPage from "./pages/LegalPage";
import ToolsIndexPage from "./pages/ToolsIndexPage";
import AiVisibilityToolPage from "./pages/AiVisibilityToolPage";

import LoginScreen from "./components/AuthScreens/LoginScreen";
import RegisterScreen from "./components/AuthScreens/RegisterScreen";
import ForgotPasswordScreen from "./components/AuthScreens/ForgotPasswordScreen";
import ResetPasswordScreen from "./components/AuthScreens/ResetPasswordScreen";

import AddStory from "./components/StoryScreens/AddStory";
import DetailStory from "./components/StoryScreens/DetailStory";
import EditStory from "./components/StoryScreens/EditStory";
import Profile from "./components/ProfileScreens/Profile";
import EditProfile from "./components/ProfileScreens/EditProfile";
import ChangePassword from "./components/ProfileScreens/ChangePassword";
import ReadListPage from "./components/ProfileScreens/ReadListPage";
import NotFound from "./components/GeneralScreens/NotFound";

const PAGE_EASE = [0.22, 1, 0.36, 1];

const LayoutsWithHeader = () => {
  const location = useLocation();
  const outlet = useOutlet();
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <Header />
      <AnimatePresence exitBeforeEnter initial={false}>
        <motion.div
          key={location.pathname}
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: PAGE_EASE }}
        >
          {outlet}
        </motion.div>
      </AnimatePresence>
      <Footer />
    </>
  );
};

const App = () => {
  useEffect(() => {
    initWebMcp();
  }, []);

  // Conditional wake-up & keep-alive ping (only active if external backup VITE_API_URL is configured)
  useEffect(() => {
    const externalApiUrl = import.meta.env.VITE_API_URL;
    if (!externalApiUrl) return;

    const pingHealth = () => {
      fetch(`${externalApiUrl}/api/health`, { cache: "no-store" }).catch(() => {});
    };

    pingHealth();
    const interval = setInterval(pingHealth, 600000); // 10 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <AppErrorBoundary>
      <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <Router>
          <ScrollToTop />
          <div className="App">
      <Routes>
        <Route path="/" element={<LayoutsWithHeader />}>
          {/* Agency & Publication Routes */}
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="solutions" element={<SolutionsPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="portfolio/:slug" element={<ProjectDetailPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<DetailStory />} />
          <Route path="tools" element={<ToolsIndexPage />} />
          <Route path="tools/ai-visibility-checker" element={<AiVisibilityToolPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<LegalPage type="privacy" />} />
          <Route path="terms" element={<LegalPage type="terms" />} />

          {/* Preserved Story & User Routes */}
          <Route path="story/:slug" element={<DetailStory />} />

          <Route element={<PrivateRoute />}>
            <Route path="my-stories" element={<MyStoriesPage />} />
            <Route path="my-blogs" element={<MyStoriesPage />} />
            <Route path="addstory" element={<AddStory />} />
            <Route path="profile" element={<Profile />} />
            <Route path="edit_profile" element={<EditProfile />} />
            <Route path="change_Password" element={<ChangePassword />} />
            <Route path="change_password" element={<ChangePassword />} />
            <Route path="story/:slug/like" element={<DetailStory />} />
            <Route path="story/:slug/edit" element={<EditStory />} />
            <Route path="story/:slug/delete" element={<DetailStory />} />
            <Route path="story/:slug/addComment" element={<DetailStory />} />
            <Route path="readList" element={<ReadListPage />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Standalone Auth Routes */}
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/forgotpassword" element={<ForgotPasswordScreen />} />
        <Route path="/resetpassword" element={<ResetPasswordScreen />} />
          </Routes>
          </div>
        </Router>
      </SmoothScrollProvider>
    </MotionConfig>
    </AppErrorBoundary>
  );
};

export default App;
