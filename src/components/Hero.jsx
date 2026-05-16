function Hero() {
  return (
    <section className="section hero">
      
      <div className="container about-hero">
        
        {/* Left */}
        <div className="about-hero-content">
          <h1>
            Discover Your Dream Property with Estatein
          </h1>

          <p>
            Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.
          </p>

          <div className="hero-buttons" style={{ display: 'flex', gap: '15px', marginBottom: '40px' }}>
            <button className="secondary-btn">Learn More</button>
            <button className="primary-btn">Browse Properties</button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <h2>200+</h2>
              <p>Happy Customers</p>
            </div>
            <div className="stat">
              <h2>10k+</h2>
              <p>Properties For Clients</p>
            </div>
            <div className="stat">
              <h2>16+</h2>
              <p>Years of Experience</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="about-hero-image">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Modern Building" />
        </div>

      </div>

    </section>
  );
}

export default Hero;