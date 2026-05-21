import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

function Navbar({ currentPage }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About Us", href: "#about" },
    { id: "properties", label: "Properties", href: "#properties" },
    { id: "services", label: "Services", href: "#services" }
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    window.location.hash = "#home";
    setIsOpen(false);
  };

  return (
    <nav className="navbar container" style={{ position: "relative" }}>
      <motion.div 
        className="logo"
        whileHover={{ scale: 1.04 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
        onClick={handleLogoClick}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="12" fill="#703BF7"/>
          <path d="M7 15.5V8.5L12 5L17 8.5V15.5L12 19L7 15.5Z" fill="white"/>
        </svg>
        Estatein
      </motion.div>

      <div className="nav-links">
        {navLinks.map((link) => {
          const isActive = currentPage === link.id;
          return (
            <a
              key={link.id}
              href={link.href}
              className={isActive ? "active" : ""}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavBg"
                  className="active-nav-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {link.label}
            </a>
          );
        })}
      </div>

      <motion.button 
        className="primary-btn"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        Contact Us
      </motion.button>

      {/* Hamburger button for mobile/tablet */}
      <button 
        className="hamburger-btn" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer Menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              className="mobile-menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              className="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 32 }}
            >
              <div className="mobile-menu-links">
                {navLinks.map((link) => {
                  const isActive = currentPage === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      className={isActive ? "active" : ""}
                      onClick={handleLinkClick}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
              <motion.button 
                className="primary-btn"
                whileTap={{ scale: 0.95 }}
                onClick={handleLinkClick}
              >
                Contact Us
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;