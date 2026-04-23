function Hero() {
  return (
    <section className="section hero">
      
      <div className="container hero-container">
        
        {/* Left */}
        <div className="hero-left">
          <h1>
            Discover Your Dream Property with Estatein
          </h1>

          <p>
            Your journey to finding the perfect property begins here.
          </p>

          <div className="hero-buttons">
            <button className="secondary-btn">Learn More</button>
            <button className="primary-btn">Browse Properties</button>
          </div>

          <div className="hero-stats">
            <div>
              <h3>200+</h3>
              <p>Happy Customers</p>
            </div>
            <div>
              <h3>10k+</h3>
              <p>Properties</p>
            </div>
            <div>
              <h3>16+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="hero-right">
          <img src="https://via.placeholder.com/350x400" alt="building" />
        </div>

      </div>

    </section>
  );
}

export default Hero;