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

  return (
    <section className="testimonials-section container section">
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h2>What Our Clients Say</h2>
          <p>Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs.</p>
        </div>
        <button className="secondary-btn">View All Testimonials</button>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((test) => (
          <div key={test.id} className="testimonial-card">
            <div className="stars">
              {"★".repeat(test.rating)}
            </div>
            <h4>{test.text.split(".")[0] + "."}</h4>
            <p className="testimonial-text">{test.text}</p>
            <div className="testimonial-author">
              <div className="author-avatar">
                {test.name.charAt(0)}
              </div>
              <div className="author-info">
                <h5>{test.name}</h5>
                <span>{test.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;