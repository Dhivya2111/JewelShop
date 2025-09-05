import React, { useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "./ProductCard";

const CategoryPage = () => {
  const { category } = useParams();

  const [products] = useState([
    // Gold category
    { id: 1, name: "Gold Earring", price: 40688, category: "gold", subCategory: "earrings", weight: 5, image: "/images/gold-earring.jpg" },
    { id: 2, name: "Gold Necklace", price: 162000, category: "gold", subCategory: "necklaces", weight: 20, image: "/images/gold-necklace.jpg" },
    { id: 3, name: "Gold Bracelet", price: 81376, category: "gold", subCategory: "bracelets", weight: 10, image: "/images/gold-bracelet.jpg" },

    // Diamond category
    { id: 4, name: "Diamond Earring", price: 223640, category: "diamond", subCategory: "earrings", carat: 1.5, color: "D", clarity: "VS1", cut: "Excellent", image: "/images/diamond-earring.jpg" },
    { id: 5, name: "Diamond Necklace", price: 1150183, category: "diamond", subCategory: "necklaces", carat: 2.5, color: "G", clarity: "SI1", cut: "Good", image: "/images/diamond-necklace.jpg" },
    { id: 6, name: "Diamond Bracelet", price: 153901, category: "diamond", subCategory: "bracelets", carat: 2, color: "H", clarity: "SI2", cut: "Fair", image: "/images/diamond-bracelet.jpg" },

    // Platinum category
    { id: 7, name: "Platinum Earring", price: 18921, category: "platinum", subCategory: "earrings", weight: 7, image: "/images/platinum-earring.jpg" },
    { id: 8, name: "Platinum Necklace", price: 56763, category: "platinum", subCategory: "necklaces", weight: 25, image: "/images/platinum-necklace.jpg" },
    { id: 9, name: "Platinum Bracelet", price: 32436, category: "platinum", subCategory: "bracelets", weight: 12, image: "/images/platinum-bracelet.jpg" },

    // Silver category
    { id: 10, name: "Silver Earring", price: 500, category: "silver", subCategory: "earrings", weight: 10, image: "/images/silver-earring.jpg" },
    { id: 11, name: "Silver Necklace", price: 1500, category: "silver", subCategory: "necklaces", weight: 50, image: "/images/silver-necklace.jpg" },
    { id: 12, name: "Silver Bracelet", price: 1200, category: "silver", subCategory: "bracelets", weight: 30, image: "/images/silver-bracelet.jpg" },
  ]);

  const filteredProducts = products.filter(
    (product) => product.category === category
  );

  return (
    <div style={{ fontFamily: "Arial, sans-serif", marginLeft: "240px", padding: "20px" }}>
      <div style={{ marginBottom: "40px" }}>
        <h2 style={{ fontSize: "2.5em", color: "#333", textTransform: "capitalize", textAlign: "left", marginBottom: "15px" }}>
          {category} Jewelry
        </h2>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "flex-start" }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No items available in this category.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
