import React from "react";

const ProductCard = ({ product }) => {
  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart`);
  };

  const addToWishlist = () => {
    alert(`${product.name} added to wishlist`); 
  };
  return (
    <div
      style={{
        width: "350px",
        margin: "20px 0", 
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        transition: "transform 0.3s ease",
        textAlign: "left", 
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: "250px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />
      <h4
        style={{
          fontSize: "1.5em",
          marginTop: "15px",
          fontWeight: "600",
          color: "#333",
        }}
      >
        {product.name}
      </h4>
      <p
        style={{
          fontSize: "1.2em",
          margin: "10px 0",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        ₹{product.price}
      </p>
      <button
        onClick={addToCart}
        style={{
          marginBottom: "10px",
          width: "100%",
          padding: "12px",
          backgroundColor: "#333",
          color: "#fff",
          fontSize: "1.1em",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          transition: "background-color 0.3s",
        }}
      >
        Add to Cart</button>
      <button
        onClick={addToWishlist}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#ff4d4d",
          color: "#fff",
          fontSize: "1.1em",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          transition: "background-color 0.3s",
        }}
      >
        Add to Wishlist
      </button>
    </div>
  );
};
export default ProductCard;
