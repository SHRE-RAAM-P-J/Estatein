function Features() {
  return (
    <section style={{
      display: "flex",
      gap: "20px",
      padding: "40px",
      backgroundColor: "#0B0B0F",
      color: "white"
    }}>

      <div style={cardStyle}>
        <p>Find Your Dream Home</p>
      </div>

      <div style={cardStyle}>
        <p>Unlock Property Value</p>
      </div>

      <div style={cardStyle}>
        <p>Effortless Property Management</p>
      </div>

      <div style={cardStyle}>
        <p>Smart Investments</p>
      </div>

    </section>
  );
}

const cardStyle = {
  flex: 1,
  padding: "30px",
  border: "1px solid #333",
  borderRadius: "10px",
  textAlign: "center"
};

export default Features;