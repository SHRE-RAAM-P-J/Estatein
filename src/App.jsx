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

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  useEffect(() => {
    const path = window.location.hash.replace("#", "") || "home";
    setCurrentPage(path);

    const handleHashChange = () => {
      setCurrentPage(window.location.hash.replace("#", "") || "home");
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("scroll", handleScroll);
    
    // Check initial scroll
    handleScroll();

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <div className="app-container">
      {/* Scroll Progress Bar at the absolute top */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      {/* Sticky Header Wrap */}
      <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
        <Navbar currentPage={currentPage} />
      </header>

      <main>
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