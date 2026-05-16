function Navbar({ currentPage }) {
  return (
    <nav className="navbar container">
      <div className="logo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="12" fill="#703BF7"/>
          <path d="M7 15.5V8.5L12 5L17 8.5V15.5L12 19L7 15.5Z" fill="white"/>
        </svg>
        Estatein
      </div>

      <div className="nav-links">
        <a href="#home" className={currentPage === "home" ? "active" : ""}>Home</a>
        <a href="#about" className={currentPage === "about" ? "active" : ""}>About Us</a>
        <a href="#properties" className={currentPage === "properties" ? "active" : ""}>Properties</a>
        <a href="#services" className={currentPage === "services" ? "active" : ""}>Services</a>
      </div>

      <button className="primary-btn">
        Contact Us
      </button>
    </nav>
  );
}

export default Navbar;