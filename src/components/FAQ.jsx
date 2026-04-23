function FAQ() {
  return (
    <section style={{
      padding: "40px",
      backgroundColor: "#0B0B0F",
      color: "white"
    }}>

      <h2 style={{ marginBottom: "20px" }}>
        Frequently Asked Questions
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>

        <div style={faqStyle}>
          <h4>How do I search for properties?</h4>
          <p>You can browse properties using our search filters.</p>
        </div>

        <div style={faqStyle}>
          <h4>Is there any registration required?</h4>
          <p>No, you can explore properties without registering.</p>
        </div>

        <div style={faqStyle}>
          <h4>How can I contact support?</h4>
          <p>You can reach us through the contact form.</p>
        </div>

      </div>

    </section>
  );
}

const faqStyle = {
  border: "1px solid #333",
  borderRadius: "10px",
  padding: "15px"
};

export default FAQ;