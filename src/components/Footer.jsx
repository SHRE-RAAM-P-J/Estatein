function Footer() {
  return (
    <footer style={{
      padding: "40px",
      backgroundColor: "#0B0B0F",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap"
    }}>

      {/* Left */}
      <div>
        <h3>Estatein</h3>
        <p style={{ color: "#aaa" }}>
          Your trusted real estate partner.
        </p>
      </div>

      {/* Right */}
      <div style={{ display: "flex", gap: "40px" }}>
        <div>
          <h4>Home</h4>
          <p>Hero Section</p>
          <p>Features</p>
        </div>

        <div>
          <h4>About</h4>
          <p>Our Story</p>
          <p>Careers</p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Email</p>
          <p>Phone</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;