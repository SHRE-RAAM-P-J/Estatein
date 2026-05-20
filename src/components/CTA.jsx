import { motion } from "framer-motion";

function CTA() {
  return (
    <section className="cta-section container section">
      <motion.div 
        className="cta-container"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 60, damping: 15 }}
      >
        <div className="cta-content">
          <h2>Start Your Real Estate Journey Today</h2>
          <p>Your dream property is just a click away. Whether you're looking for a new home, a strategic investment, or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step towards your real estate goals and explore our available properties or get in touch with our team for personalized assistance.</p>
        </div>
        <div className="cta-button">
          <motion.button 
            className="primary-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            Explore Properties
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

export default CTA;