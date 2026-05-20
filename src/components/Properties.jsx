import { motion } from "framer-motion";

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 85,
        damping: 18
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <div className={showHeader ? "properties-section container section" : "properties-grid"}>
      {showHeader && (
        <motion.div 
          className="section-header"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2>{title}</h2>
          <p>Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein.</p>
        </motion.div>
      )}

      <motion.div 
        className="properties-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {properties.map(prop => (
          <motion.div 
            key={prop.id} 
            className="property-card"
            variants={cardVariants}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <div className="property-img">
              <div className="property-img-wrapper">
                <img src={prop.img} alt={prop.title} />
              </div>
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
                <motion.button 
                  className="primary-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  View Property
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default Properties;