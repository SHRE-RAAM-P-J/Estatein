import { motion } from "framer-motion";
import { TrendingUp, Megaphone, Handshake, Home, ArrowUpRight } from "lucide-react";

function Services() {
  const services = [
    {
      title: "Valuation Mastery",
      desc: "Discover the true market value of your property with our expert evaluation tools and analyst-backed assessments.",
      icon: TrendingUp
    },
    {
      title: "Strategic Marketing",
      desc: "Reach qualified buyers globally through highly customized digital ads, email campaigns, and open-house promotions.",
      icon: Megaphone
    },
    {
      title: "Negotiation Wizardry",
      desc: "Our seasoned negotiators coordinate offers, counter-offers, and contracts to secure terms aligned with your objectives.",
      icon: Handshake
    },
    {
      title: "Property Management",
      desc: "Comprehensive care for lease preparation, tenant relations, preventative maintenance, and financial reporting.",
      icon: Home
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <section id="services" className="services-section container section">
      <motion.div 
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2>Our Valued Services</h2>
        <p>Explore the specialized services Estatein offers to simplify your real estate journey. From strategic listings marketing to dedicated property management support, we cover all your needs.</p>
      </motion.div>

      <motion.div 
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((srv, idx) => {
          const Icon = srv.icon;
          return (
            <motion.div 
              key={idx}
              className="service-card"
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <div className="service-card-header">
                <div className="service-icon-wrapper">
                  <Icon size={24} className="service-icon" />
                </div>
                <h3>{srv.title}</h3>
              </div>
              <p>{srv.desc}</p>
              <div className="service-card-footer">
                <span className="learn-more">
                  Learn More <ArrowUpRight size={16} style={{ marginLeft: "4px" }} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

export default Services;
