function Properties() {
  return (
    <section style={{
      padding: "40px",
      backgroundColor: "#0B0B0F",
      color: "white"
    }}>
      
      <h2 style={{ marginBottom: "20px" }}>Featured Properties</h2>

      <div className="properties-container" style={{ display: "flex", gap: "20px" }}>

        <div style={cardStyle}>
          <img src="https://via.placeholder.com/250" alt="" style={imgStyle}/>
          <h3>Seaside Villa</h3>
          <p>$1,200,000</p>
          <button style={btnStyle}>View Property</button>
        </div>

        <div style={cardStyle}>
          <img src="https://via.placeholder.com/250" alt="" style={imgStyle}/>
          <h3>Urban Apartment</h3>
          <p>$850,000</p>
          <button style={btnStyle}>View Property</button>
        </div>

        <div style={cardStyle}>
          <img src="https://via.placeholder.com/250" alt="" style={imgStyle}/>
          <h3>Luxury Penthouse</h3>
          <p>$2,500,000</p>
          <button style={btnStyle}>View Property</button>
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

const imgStyle = {
  width: "100%",
  borderRadius: "10px",
  marginBottom: "10px"
};

const btnStyle = {
  marginTop: "10px",
  padding: "10px",
  backgroundColor: "#7B5CFA",
  border: "none",
  color: "white"
};

export default Properties;