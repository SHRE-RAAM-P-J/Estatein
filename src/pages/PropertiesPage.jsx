import { motion } from "framer-motion";
import Properties from "../components/Properties";
import CTA from "../components/CTA";

function PropertiesPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const formRowVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 18 }
    }
  };

  return (
    <div id="properties" className="properties-page">
      <section className="search-section container section">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2>Find Your Dream Property</h2>
          <p>Welcome to Estatein, where your dream property awaits in every corner of our beautiful world. Explore our curated selection of properties, each offering a unique story and a chance to redefine your life. With categories to suit every lifestyle, your journey begins here.</p>
        </motion.div>
        
        <motion.div 
          className="search-bar"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.2 }}
        >
          <input type="text" placeholder="Search for a property" />
          <motion.button 
            className="primary-btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            🔍 Search Property
          </motion.button>
        </motion.div>
      </section>

      <section className="container section pt-0">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2>Discover a World of Possibilities</h2>
          <p>Our portfolio of properties is as diverse as your dreams. Explore the following categories to find the perfect property that resonates with your vision of home.</p>
        </motion.div>
        
        <Properties title={null} showHeader={false} />
      </section>

      <section className="contact-form-section container section">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2>Let's Make it Happen</h2>
          <p>Ready to take the first step toward your dream property? Fill out the form below, and our real estate wizards will work their magic to find your perfect match. Don't wait; let's embark on this exciting journey together.</p>
        </motion.div>

        <motion.form 
          className="contact-form"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
        >
          <motion.div className="form-row" variants={formRowVariants}>
            <div className="form-group">
              <label>First Name</label>
              <input type="text" placeholder="Enter First Name" />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" placeholder="Enter Last Name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your Email" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" placeholder="Enter Phone Number" />
            </div>
          </motion.div>
          
          <motion.div className="form-row" variants={formRowVariants}>
            <div className="form-group">
              <label>Preferred Location</label>
              <select><option>Select Location</option></select>
            </div>
            <div className="form-group">
              <label>Property Type</label>
              <select><option>Select Property Type</option></select>
            </div>
            <div className="form-group">
              <label>No. of Bathrooms</label>
              <select><option>Select no. of Bathrooms</option></select>
            </div>
            <div className="form-group">
              <label>No. of Bedrooms</label>
              <select><option>Select no. of Bedrooms</option></select>
            </div>
          </motion.div>

          <motion.div className="form-row half" variants={formRowVariants}>
            <div className="form-group">
              <label>Budget</label>
              <select><option>Select Budget</option></select>
            </div>
            <div className="form-group">
              <label>Preferred Contact Method</label>
              <div className="radio-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                  <input type="radio" name="contact" /> Phone
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                  <input type="radio" name="contact" /> Email
                </label>
              </div>
            </div>
          </motion.div>

          <motion.div className="form-group full-width" variants={formRowVariants}>
            <label>Message</label>
            <textarea placeholder="Enter your Message here" rows="4"></textarea>
          </motion.div>

          <motion.div className="form-actions" variants={formRowVariants}>
            <motion.button 
              type="submit" 
              className="primary-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              Send Message
            </motion.button>
          </motion.div>
        </motion.form>
      </section>

      <CTA />
    </div>
  );
}

export default PropertiesPage;
