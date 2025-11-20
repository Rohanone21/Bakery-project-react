import React from 'react'

export const Pasteries = () => {

    const images = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1608198093002-ad4e005484f5?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1587248720324-8e77a12b63d3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1587248720324-8e77a12b63d3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1533142266415-ac591a4c3b5c?auto=format&fit=crop&w=1200&q=80"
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
