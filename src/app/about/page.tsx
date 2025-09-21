import React from "react";

const AboutPage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px", color: "#8B0000" }}>ℹ️ About RoyalStay Hotels</h1>
      <p style={{ fontSize: "18px" }}>
        Established in 2005, RoyalStay Hotels has grown into a chain of 
        luxury hotels across Pakistan. With modern design, warm hospitality, 
        and top-class services, we aim to provide a memorable stay experience.
      </p>

      <h2 style={{ marginTop: "25px" }}>🏆 Why Choose Us?</h2>
      <ul style={{ fontSize: "18px" }}>
        <li>Prime locations across major cities</li>
        <li>Affordable packages with premium quality</li>
        <li>Professional staff & world-class service</li>
        <li>Trusted by thousands of guests worldwide</li>
      </ul>
    </div>
  );
};

export default AboutPage;
