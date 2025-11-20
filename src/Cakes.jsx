import React from 'react'

export const Cakes = () => {

  const images = [
    "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1200",
    "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=1200",
     "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=80",
  

  ];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
    
     
     <h2>Cakes</h2>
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

