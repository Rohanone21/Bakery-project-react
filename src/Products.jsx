import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export const Products = () => {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >

      <h1 style={{ marginBottom: "20px" }}>Our Products</h1>

      {/* Navigation Buttons */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <Link
          to="Cakes"
          style={{
            padding: "10px 20px",
            backgroundColor: "#ffb6c1",
            borderRadius: "8px",
            textDecoration: "none",
            color: "black",
            fontWeight: "bold",
            fontSize: "18px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          Cakes
        </Link>

        <Link
          to="Pasteries"
          style={{
            padding: "10px 20px",
            backgroundColor: "#ffe4b5",
            borderRadius: "8px",
            textDecoration: "none",
            color: "black",
            fontWeight: "bold",
            fontSize: "18px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          Pasteries
        </Link>

         <Link
          to="Bevarages"
          style={{
            padding: "10px 20px",
            backgroundColor: "#ffe4b5",
            borderRadius: "8px",
            textDecoration: "none",
            color: "black",
            fontWeight: "bold",
            fontSize: "18px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          Bevarages
        </Link>
      </div>

      {/* Render Nested Pages */}
      <Outlet />
    </div>
  );
};
