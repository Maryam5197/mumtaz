import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "42px", color: "#8B0000" }}>
        🏨 Welcome to RoyalStay Hotels
      </h1>

      <img
        src="/hotel.jpg"
        alt="Luxury Hotel"
        width={400}
        style={{
          marginTop: "20px",
          borderRadius: "12px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
        }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>🌟 Luxury & Comfort</h2>
        <p style={{ fontSize: "18px" }}>
          At RoyalStay Hotels, we redefine luxury with elegant rooms, 
          modern amenities, and world-class hospitality. Whether it's a 
          family vacation or a business trip, we ensure comfort at every step.
        </p>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>🛏️ Room Categories</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>Deluxe Rooms with city view</li>
          <li>Executive Suites with private lounge</li>
          <li>Family Rooms with extra comfort</li>
          <li>Presidential Suite with luxury features</li>
        </ul>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>🍽️ Facilities</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>Multi-cuisine Restaurant</li>
          <li>Swimming Pool & Spa</li>
          <li>Conference & Banquet Halls</li>
          <li>24/7 Room Service</li>
          <li>Airport Pickup & Drop</li>
        </ul>
      </section>
    </div>
  );
};

export default HomePage;
