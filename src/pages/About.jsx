import { motion } from "framer-motion";
import CTA from "../components/CTA";

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const cardContainerVariants = {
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
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  return (
    <div className="about-page">
      <section className="about-hero container section">
        <motion.div 
          className="about-hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants}>Our Journey</motion.h1>
          <motion.p variants={itemVariants}>Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.</motion.p>
          <motion.div className="hero-stats" variants={containerVariants}>
            <motion.div 
              className="stat"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <h2>200+</h2>
              <p>Happy Customers</p>
            </motion.div>
            <motion.div 
              className="stat"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <h2>10k+</h2>
              <p>Properties For Clients</p>
            </motion.div>
            <motion.div 
              className="stat"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <h2>16+</h2>
              <p>Years of Experience</p>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div 
          className="about-hero-image"
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.3 }}
          style={{ overflow: "hidden", borderRadius: "12px" }}
        >
          <motion.img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="House held in hands" 
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.5 }}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </motion.div>
      </section>

      <section className="values-section container section">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2>Our Values</h2>
          <p>Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.</p>
        </motion.div>
        <motion.div 
          className="values-grid"
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="value-card" variants={cardVariants} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <div className="icon">★</div>
            <h3>Trust</h3>
            <p>Trust is the cornerstone of every successful real estate transaction.</p>
          </motion.div>
          <motion.div className="value-card" variants={cardVariants} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <div className="icon">◈</div>
            <h3>Excellence</h3>
            <p>We set the bar high for ourselves. From the properties we list to the services we provide.</p>
          </motion.div>
          <motion.div className="value-card" variants={cardVariants} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <div className="icon">👥</div>
            <h3>Client-Centric</h3>
            <p>Your dreams and needs are at the center of our universe. We listen, understand.</p>
          </motion.div>
          <motion.div className="value-card" variants={cardVariants} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <div className="icon">⭐</div>
            <h3>Our Commitment</h3>
            <p>We are dedicated to providing you with the highest level of service, professionalism, and support.</p>
          </motion.div>
        </motion.div>
      </section>

      <section className="achievements-section container section">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2>Our Achievements</h2>
          <p>Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.</p>
        </motion.div>
        <motion.div 
          className="achievements-grid"
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="achievement-card" variants={cardVariants} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <h3>3+ Years of Excellence</h3>
            <p>With over 3 years in the industry, we've amassed a wealth of knowledge and experience.</p>
          </motion.div>
          <motion.div className="achievement-card" variants={cardVariants} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <h3>Happy Clients</h3>
            <p>Our greatest achievement is the satisfaction of our clients. Their success stories are our pride.</p>
          </motion.div>
          <motion.div className="achievement-card" variants={cardVariants} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
            <h3>Industry Recognition</h3>
            <p>We've earned the respect of our peers and industry leaders, with accolades and awards.</p>
          </motion.div>
        </motion.div>
      </section>
      
      <CTA />
    </div>
  );
}

export default About;
