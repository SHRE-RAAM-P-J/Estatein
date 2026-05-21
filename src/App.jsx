import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import PropertiesPage from "./pages/PropertiesPage";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollTarget, setScrollTarget] = useState(null); // Target section to scroll to

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  const getPageFromHash = (hash) => {
    const section = hash.replace("#", "");
    if (!section || section === "home") return "home";
    if (section === "about") return "about";
    if (section === "properties") return "properties";
    if (["values", "achievements", "story"].includes(section)) return "about";
    if (section === "properties-section") return "home";
    if (["hero", "features", "services", "testimonials", "faq"].includes(section)) return "home";
    return "home";
  };

  const smoothScrollToElement = (elementId, delay = 0) => {
    const timeoutId = setTimeout(() => {
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, delay);
    return timeoutId;
  };

  useEffect(() => {
    const hash = window.location.hash || "#home";
    const newPage = getPageFromHash(hash);
    const sectionId = hash.replace("#", "");

    const prevPage = currentPage;
    setCurrentPage(newPage);

    // If navigating to a different page, set the scroll target to be handled after page renders
    if (newPage !== prevPage && sectionId && sectionId !== "home" && sectionId !== "about" && sectionId !== "properties") {
      setScrollTarget(sectionId);
    } else if (sectionId && sectionId !== "home" && sectionId !== "about" && sectionId !== "properties") {
      // Same page navigation, scroll immediately with shorter delay
      smoothScrollToElement(sectionId, 100);
    }
  }, []);

  // Handle hash change events
  useEffect(() => {
    const handleHashChange = () => {
      const newHash = window.location.hash || "#home";
      const newPage = getPageFromHash(newHash);
      const sectionId = newHash.replace("#", "");

      const prevPage = currentPage;
      setCurrentPage(newPage);

      // If navigating to a different page, set scroll target
      if (newPage !== prevPage && sectionId && sectionId !== "home" && sectionId !== "about" && sectionId !== "properties") {
        setScrollTarget(sectionId);
      } else if (sectionId && sectionId !== "home" && sectionId !== "about" && sectionId !== "properties") {
        // Same page navigation
        smoothScrollToElement(sectionId, 100);
      }
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [currentPage]);

  // Handle scrolling to target section after page change
  useEffect(() => {
    if (scrollTarget) {
      // Longer delay for page change to ensure component is mounted and rendered
      smoothScrollToElement(scrollTarget, 300);
      setScrollTarget(null);
    }
  }, [currentPage, scrollTarget]);

  // Smooth scroll to top on page change only if there is no section anchor hash
  useEffect(() => {
    const hash = window.location.hash || "#home";
    const section = hash.replace("#", "");
    if (!section || section === "home" || section === "about" || section === "properties") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  return (
    <div className="app-container">
      {/* Background glow ambient circles */}
      <div className="blur-bg-circle blur-circle-1" />
      <div className="blur-bg-circle blur-circle-2" />
      <div className="blur-bg-circle blur-circle-3" />

      {/* Scroll Progress Bar at the absolute top */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      {/* Sticky Header Wrap */}
      <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
        <Navbar currentPage={currentPage} />
      </header>

      <main style={{ minHeight: "80vh" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === "home" && <Home />}
            {currentPage === "about" && <About />}
            {currentPage === "properties" && <PropertiesPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default App;