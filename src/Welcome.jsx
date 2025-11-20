import React from 'react';
import { Link } from 'react-router-dom';

export const Welcome = () => {

  const imagelink = "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFrZXJ5fGVufDB8fDB8fHww&w=1000&q=80";

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        textAlign: "center",
      }}
    >
      <h1>Welcome to Bakery</h1>

      {/* Navigation Links */}
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/about" style={{ fontSize: "20px" }}>About Us</Link>
        <Link to="/products" style={{ fontSize: "20px" }}>Products</Link>
        <Link to="/contact" style={{ fontSize: "20px" }}>Contact Us</Link>
      </div>

      {/* Image */}
      <img
        src={imagelink}
        alt="Welcome to Bakery"
        style={{
          width: '900px',
          height: '450px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          marginTop: "10px"
        }}
      />
    </div>
  );
};
