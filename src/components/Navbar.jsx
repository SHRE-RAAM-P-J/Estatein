import { motion } from "framer-motion";

function Navbar({ currentPage }) {
  const navLinks = [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About Us", href: "#about" },
    { id: "properties", label: "Properties", href: "#properties" },
    { id: "services", label: "Services", href: "#services" }
  ];

  return (
    <nav className="navbar container">
      <motion.div 
        className="logo"
        whileHover={{ scale: 1.04 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        style={{ cursor: "pointer" }}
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
    </nav>
  );
}

export default Navbar;