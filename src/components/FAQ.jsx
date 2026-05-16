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

  return (
    <section className="faq-section container section">
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about Estatein's services, property listings, and the real estate process. We're here to provide clarity and assist you every step of the way.</p>
        </div>
        <button className="secondary-btn">View All FAQ's</button>
      </div>

      <div className="faq-grid">
        {faqs.map((faq) => (
          <div key={faq.id} className="faq-card">
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
            <button className="secondary-btn" style={{ marginTop: '20px' }}>Read More</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;