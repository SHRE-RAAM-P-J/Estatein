function Properties({ title = "Featured Properties", showHeader = true }) {
  const properties = [
    {
      id: 1,
      title: "Seaside Serenity Villa",
      price: "$1,250,000",
      desc: "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood. Features a modern kitchen, large backyard, and close proximity to top-rated schools.",
      img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      beds: 4,
      baths: 3,
      type: "Villa"
    },
    {
      id: 2,
      title: "Metropolitan Haven",
      price: "$650,000",
      desc: "A chic and fully-furnished 2-bedroom apartment with panoramic city views. Located in the heart of the city with access to major transport links.",
      img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      beds: 2,
      baths: 2,
      type: "Apartment"
    },
    {
      id: 3,
      title: "Rustic Retreat Cottage",
      price: "$900,000",
      desc: "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community. Features a spacious living area and a private patio.",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      beds: 3,
      baths: 2.5,
      type: "Townhouse"
    }
  ];

  return (
    <div className={showHeader ? "properties-section container section" : "properties-grid"}>
      {showHeader && (
        <div className="section-header">
          <h2>{title}</h2>
          <p>Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein.</p>
        </div>
      )}

      <div className="properties-container">
        {properties.map(prop => (
          <div key={prop.id} className="property-card">
            <div className="property-img">
              <img src={prop.img} alt={prop.title} />
            </div>
            <div className="property-content">
              <h3>{prop.title}</h3>
              <p className="property-desc">{prop.desc}</p>
              <div className="property-features">
                <span>🛏️ {prop.beds}-Bedroom</span>
                <span>🛁 {prop.baths}-Bathroom</span>
                <span>🏠 {prop.type}</span>
              </div>
              <div className="property-footer">
                <div className="price">
                  <span>Price</span>
                  <h4>{prop.price}</h4>
                </div>
                <button className="primary-btn">View Property</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Properties;