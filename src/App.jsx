import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { CartProvider } from "./context/CartContext.jsx";
import { CartDrawer } from "./components/CartDrawer.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { Footer } from "./components/Footer.jsx";
import { CustomCursor } from "./components/CustomCursor.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";
import { LoadingScreen } from "./components/LoadingScreen.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { ServicesPage } from "./pages/ServicesPage.jsx";
import { ProjectsPage } from "./pages/ProjectsPage.jsx";
import { ProjectDetailPage } from "./pages/ProjectDetailPage.jsx";
import { CategoryDetailPage } from "./pages/CategoryDetailPage.jsx";
import { AreaStylesPage } from "./pages/AreaStylesPage.jsx";
import { PackagesPage } from "./pages/PackagesPage.jsx";
import { JournalPage } from "./pages/JournalPage.jsx";
import { ContactPage } from "./pages/ContactPage.jsx";
import { AdminPage } from "./pages/AdminPage.jsx";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
function AnimatedRoutes() {
  const location = useLocation();
  return <AnimatePresence mode="wait">
      <motion.main
    key={location.pathname}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    className="min-h-screen"
  >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/categories/:slug" element={<CategoryDetailPage />} />
          <Route path="/styles" element={<AreaStylesPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<JournalPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>;
}
function App() {
  return <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <LoadingScreen />
          <ScrollProgress />
          <CustomCursor />
          <CartDrawer />
          <div className="flex min-h-screen flex-col bg-white text-[#202020]">
            <Navbar />
            <div className="flex-1">
              <AnimatedRoutes />
            </div>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>;
}
export {
  App as default
};
