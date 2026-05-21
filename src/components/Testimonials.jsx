import { motion } from "framer-motion";

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Wade Warren",
      location: "USA, California",
      text: "Exceptional Service! Our experience with Estatein was outstanding. Their team's dedication and professionalism made finding our dream home a breeze. Highly recommended!",
      rating: 5
    },
    {
      id: 2,
      name: "Emelie Thomson",
      location: "USA, Florida",
      text: "Efficient and Reliable. Estatein provided us with top-notch service. They understood our needs and found us the perfect property. We are very happy with our new home!",
      rating: 5
    },
    {
      id: 3,
      name: "John Mans",
      location: "USA, Nevada",
      text: "Trusted Advisors. The Estatein team guided us through the entire process with expertise and patience. We felt confident every step of the way.",
      rating: 5
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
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

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="testimonials" className="testimonials-section container section">
      <motion.div 
        className="section-header" 
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div>
          <h2>What Our Clients Say</h2>
          <p>Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs.</p>
        </div>
        <motion.button 
          className="secondary-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          View All Testimonials
        </motion.button>
      </motion.div>

      <motion.div 
        className="testimonials-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {testimonials.map((test) => (
          <motion.div 
            key={test.id} 
            className="testimonial-card"
            variants={cardVariants}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <div className="stars">
              {"★".repeat(test.rating)}
            </div>
            <h4>{test.text.split(".")[0] + "."}</h4>
            <p className="testimonial-text">{test.text}</p>
            <div className="testimonial-author">
              <motion.div 
                className="author-avatar"
                whileHover={{ scale: 1.12 }}
                transition={{ type: "spring", stiffness: 300, damping: 12 }}
              >
                {test.name.charAt(0)}
              </motion.div>
              <div className="author-info">
                <h5>{test.name}</h5>
                <span>{test.location}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Testimonials;