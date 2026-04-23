function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "10px"
      marginTop: "5px"
    }}>
      
      {/* Logo */}
      <h2>Estatein</h2>

      {/* Menu */}
     <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <span>Home</span>
        <span>About Us</span>
        <span>Properties</span>
        <span>Services</span>
      </div>

      {/* Button */}
      <button style={{
        padding: "10px 20px",
        backgroundColor: "#7B5CFA",
        border: "none",
        borderRadius: "6px",
        color: "white"
      }}>
        Contact Us
      </button>

    </nav>
  );
}

export default Navbar;