import Properties from "../components/Properties";
import CTA from "../components/CTA";

function PropertiesPage() {
  return (
    <div className="properties-page">
      <section className="search-section container section">
        <div className="section-header">
          <h2>Find Your Dream Property</h2>
          <p>Welcome to Estatein, where your dream property awaits in every corner of our beautiful world. Explore our curated selection of properties, each offering a unique story and a chance to redefine your life. With categories to suit every lifestyle, your journey begins here.</p>
        </div>
        
        <div className="search-bar">
          <input type="text" placeholder="Search for a property" />
          <button className="primary-btn">🔍 Search Property</button>
        </div>
      </section>

      <section className="container section pt-0">
        <div className="section-header">
          <h2>Discover a World of Possibilities</h2>
          <p>Our portfolio of properties is as diverse as your dreams. Explore the following categories to find the perfect property that resonates with your vision of home.</p>
        </div>
        
        <Properties title={null} showHeader={false} />
      </section>

      <section className="contact-form-section container section">
        <div className="section-header">
          <h2>Let's Make it Happen</h2>
          <p>Ready to take the first step toward your dream property? Fill out the form below, and our real estate wizards will work their magic to find your perfect match. Don't wait; let's embark on this exciting journey together.</p>
        </div>

        <form className="contact-form">
          <div className="form-row">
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
          </div>
          
          <div className="form-row">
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
          </div>

          <div className="form-row half">
            <div className="form-group">
              <label>Budget</label>
              <select><option>Select Budget</option></select>
            </div>
            <div className="form-group">
              <label>Preferred Contact Method</label>
              <div className="radio-group">
                <label><input type="radio" name="contact" /> Phone</label>
                <label><input type="radio" name="contact" /> Email</label>
              </div>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Message</label>
            <textarea placeholder="Enter your Message here" rows="4"></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">Send Message</button>
          </div>
        </form>
      </section>

      <CTA />
    </div>
  );
}

export default PropertiesPage;
