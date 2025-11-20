import React from 'react'

export const Bevarages = () => {
  const images = [
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80", // Coffee cup
  "https://images.unsplash.com/photo-1509043759401-136742328bb3?auto=format&fit=crop&w=1200&q=80", // Orange juice
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80", // Cold drink with lemon
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80", // Milkshake
  "https://images.unsplash.com/photo-1481391004161-2026f4beab52?auto=format&fit=crop&w=1200&q=80", // Hot coffee with foam
  "https://images.unsplash.com/photo-1580537659468-6e0f9f3c1b5b?auto=format&fit=crop&w=1200&q=80", // Smoothie berry drink
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80", // Latte
  "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80", // Iced coffee
  "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=1200&q=80"  // Mocktail
];

  return (
    
   <div style={{ textAlign: "center", padding: "20px" }}>
    
     
     <h2>Pasteries</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "30px",
          padding: "0 40px"
        }}
      >
        {images.map((img, index) => (
          <div key={index}>
            <img
              src={img}
              alt="Bakery Product"
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
                borderRadius: "10px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
              }}
            />
          </div>
        ))}

      
      </div>
    </div>
  );
}
