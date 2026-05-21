function Footer() {
  return (
    <footer className="footer-section container">
      <div className="footer-top section">
        <div className="footer-brand">
          <div className="logo" style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="24" height="24" rx="12" fill="#703BF7"/>
              <path d="M7 15.5V8.5L12 5L17 8.5V15.5L12 19L7 15.5Z" fill="white"/>
            </svg>
            Estatein
          </div>
          <div className="subscribe-box" style={{ background: '#1A1A1A', padding: '15px', borderRadius: '12px', display: 'flex', gap: '10px' }}>
            <input type="email" placeholder="Enter Your Email" style={{ background: 'transparent', border: 'none', color: 'white', outline: 'none', flex: 1 }} />
            <button style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>Send ↗</button>
          </div>
        </div>

        <div className="footer-links">
          <div className="link-group">
            <h4>Home</h4>
            <a href="#hero">Hero Section</a>
            <a href="#features">Features</a>
            <a href="#properties-section">Properties</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#faq">FAQ's</a>
          </div>

          <div className="link-group">
            <h4>About Us</h4>
            <a href="#about">Our Story</a>
            <a href="#achievements">Our Works</a>
            <a href="#values">How It Works</a>
            <a href="#achievements">Our Team</a>
            <a href="#testimonials">Our Clients</a>
          </div>

          <div className="link-group">
            <h4>Properties</h4>
            <a href="#properties">Portfolio</a>
            <a href="#properties">Categories</a>
          </div>

          <div className="link-group">
            <h4>Services</h4>
            <a href="#services">Valuation Mastery</a>
            <a href="#services">Strategic Marketing</a>
            <a href="#services">Negotiation Wizardry</a>
            <a href="#services">Closing Success</a>
            <a href="#services">Property Management</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-legal">
          <p>@2026 Estatein. All Rights Reserved.</p>
          <a href="#">Terms & Conditions</a>
        </div>
        <div className="footer-social">
          <a href="#" className="social-icon">f</a>
          <a href="#" className="social-icon">in</a>
          <a href="#" className="social-icon">X</a>
          <a href="#" className="social-icon">yt</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;