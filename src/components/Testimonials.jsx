function Testimonials() {
  return (
    <section style={{
      padding: "40px",
      backgroundColor: "#0B0B0F",
      color: "white"
    }}>

      <h2 style={{ marginBottom: "20px" }}>
        What Our Clients Say
      </h2>

     <div className="testimonials-container" style={{ display: "flex", gap: "20px" }}>

        <div style={cardStyle}>
          <p>⭐⭐⭐⭐⭐</p>
          <p>They helped me find my dream home quickly!</p>
          <h4>- John Doe</h4>
        </div>

        <div style={cardStyle}>
          <p>⭐⭐⭐⭐⭐</p>
          <p>Amazing service and great support.</p>
          <h4>- Sarah Lee</h4>
        </div>

        <div style={cardStyle}>
          <p>⭐⭐⭐⭐⭐</p>
          <p>Highly recommend for property investments.</p>
          <h4>- David Kim</h4>
        </div>

      </div>

    </section>
  );
}

const cardStyle = {
  flex: 1,
  border: "1px solid #333",
  borderRadius: "10px",
  padding: "20px"
};

export default Testimonials;