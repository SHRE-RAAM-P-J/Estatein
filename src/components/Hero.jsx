import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import img1 from "../assets/images/img1.avif";

function Counter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value, 10);
      if (start === end) return;

      const duration = 2.0; // 2 seconds
      const totalSteps = 60;
      const increment = end / totalSteps;
      const stepTime = (duration * 1000) / totalSteps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15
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

  const statsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.5
      }
    }
  };

  const statCardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 120, damping: 18 } 
    }
  };

  const imageBobbing = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 6,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop"
      }
    }
  };

  return (
    <section id="hero" className="section hero">
      <div className="container about-hero">
        
        {/* Left Content */}
        <motion.div 
          className="about-hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants}>
            Discover Your Dream Property with Estatein
          </motion.h1>

          <motion.p variants={itemVariants}>
            Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.
          </motion.p>

          <motion.div 
            className="hero-buttons" 
            variants={itemVariants}
            style={{ display: 'flex', gap: '15px', marginBottom: '40px' }}
          >
            <motion.button 
              className="secondary-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              Learn More
            </motion.button>
            <motion.button 
              className="primary-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              Browse Properties
            </motion.button>
          </motion.div>

          <motion.div 
            className="hero-stats"
            variants={statsContainerVariants}
          >
            <motion.div 
              className="stat" 
              variants={statCardVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <h2><Counter value="200" suffix="+" /></h2>
              <p>Happy Customers</p>
            </motion.div>
            <motion.div 
              className="stat" 
              variants={statCardVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <h2><Counter value="10" suffix="k+" /></h2>
              <p>Properties For Clients</p>
            </motion.div>
            <motion.div 
              className="stat" 
              variants={statCardVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <h2><Counter value="16" suffix="+" /></h2>
              <p>Years of Experience</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          className="about-hero-image"
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 60, damping: 16, delay: 0.3 }}
          style={{ overflow: "hidden", borderRadius: "12px" }}
        >
          <motion.img 
            src={img1} 
            alt="Modern Building"
            variants={imageBobbing}
            animate="animate"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.5 }}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
