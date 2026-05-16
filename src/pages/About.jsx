import CTA from "../components/CTA";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero container section">
        <div className="about-hero-content">
          <h1>Our Journey</h1>
          <p>Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.</p>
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
        <div className="about-hero-image">
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="House held in hands" />
        </div>
      </section>

      <section className="values-section container section">
        <div className="section-header">
          <h2>Our Values</h2>
          <p>Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.</p>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="icon">★</div>
            <h3>Trust</h3>
            <p>Trust is the cornerstone of every successful real estate transaction.</p>
          </div>
          <div className="value-card">
            <div className="icon">◈</div>
            <h3>Excellence</h3>
            <p>We set the bar high for ourselves. From the properties we list to the services we provide.</p>
          </div>
          <div className="value-card">
            <div className="icon">👥</div>
            <h3>Client-Centric</h3>
            <p>Your dreams and needs are at the center of our universe. We listen, understand.</p>
          </div>
          <div className="value-card">
            <div className="icon">⭐</div>
            <h3>Our Commitment</h3>
            <p>We are dedicated to providing you with the highest level of service, professionalism, and support.</p>
          </div>
        </div>
      </section>

      <section className="achievements-section container section">
        <div className="section-header">
          <h2>Our Achievements</h2>
          <p>Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary.</p>
        </div>
        <div className="achievements-grid">
          <div className="achievement-card">
            <h3>3+ Years of Excellence</h3>
            <p>With over 3 years in the industry, we've amassed a wealth of knowledge and experience.</p>
          </div>
          <div className="achievement-card">
            <h3>Happy Clients</h3>
            <p>Our greatest achievement is the satisfaction of our clients. Their success stories are our pride.</p>
          </div>
          <div className="achievement-card">
            <h3>Industry Recognition</h3>
            <p>We've earned the respect of our peers and industry leaders, with accolades and awards.</p>
          </div>
        </div>
      </section>
      
      <CTA />
    </div>
  );
}

export default About;
