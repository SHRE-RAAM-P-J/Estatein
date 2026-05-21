import { motion } from "framer-motion";

function Features() {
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

  const features = [
    "Find Your Dream Home",
    "Unlock Property Value",
    "Effortless Property Management",
    "Smart Investments"
  ];

  return (
    <motion.section 
      id="features"
      className="features-section"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {features.map((feature, index) => (
        <motion.div 
          key={index}
          className="feature-card"
          variants={cardVariants}
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <p>{feature}</p>
        </motion.div>
      ))}
    </motion.section>
  );
}

export default Features;