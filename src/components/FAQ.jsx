import { motion } from "framer-motion";

function FAQ() {
  const faqs = [
    {
      id: 1,
      question: "How do I search for properties on Estatein?",
      answer: "Learn how to use our user-friendly search tools to find properties that match your criteria."
    },
    {
      id: 2,
      question: "What documents do I need to sell my property through Estatein?",
      answer: "Find out about the necessary documentation for listing your property with us."
    },
    {
      id: 3,
      question: "How can I contact an Estatein agent?",
      answer: "Discover the different ways you can get in touch with our experienced agents."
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
    <section id="faq" className="faq-section container section">
      <motion.div 
        className="section-header" 
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div>
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about Estatein's services, property listings, and the real estate process. We're here to provide clarity and assist you every step of the way.</p>
        </div>
        <motion.button 
          className="secondary-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          View All FAQ's
        </motion.button>
      </motion.div>

      <motion.div 
        className="faq-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {faqs.map((faq) => (
          <motion.div 
            key={faq.id} 
            className="faq-card"
            variants={cardVariants}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
            <motion.button 
              className="secondary-btn" 
              style={{ marginTop: '20px' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              Read More
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default FAQ;