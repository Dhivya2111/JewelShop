import React, { Component } from "react";
import { Link } from "react-router-dom";

class Cart extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cart: [],
    };
  }
  componentDidMount() {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = savedCart.map((item) => ({
      ...item,
      image: item.image.startsWith("/images/") ? item.image : `/images/${item.image}`, 
    }));

    this.setState({ cart: updatedCart });
  }

  removeItem = (itemIndex) => {
    const updatedCart = this.state.cart.filter((_, index) => index !== itemIndex);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    this.setState({ cart: updatedCart });
  };

  clearCart = () => {
    localStorage.removeItem("cart");
    this.setState({ cart: [] });
  };

  render() {
    const { cart } = this.state;

    return (
      <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.5em", marginBottom: "20px" }}>
          Your Cart
        </h2>
        {cart.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "1.5em" }}>No items in cart yet!</p>
        ) : (
          <div>
            <ul style={{ listStyle: "none", padding: "0" }}>
              {cart.map((item, index) => (
                <li
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "20px",
                    border: "1px solid #ddd",
                    padding: "20px",
                    borderRadius: "10px",
                    backgroundColor: "#f9f9f9",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", 
                  }}
                >
                  {/* Bigger Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "120px", 
                      height: "120px", 
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginRight: "20px",
                    }}
                  />
                  <div style={{ flex: "1" }}>
                    <h4 style={{ margin: "0", fontSize: "1.5em", fontWeight: "bold", color: "#333" }}>
                      {item.name}
                    </h4>
                    <p style={{ margin: "10px 0", fontSize: "1.3em", fontWeight: "bold", color: "#444" }}>
                      Price: ₹{item.price}
                    </p>
                  </div>
                  <button
                    onClick={() => this.removeItem(index)}
                    style={{
                      padding: "12px 18px",
                      fontSize: "1.1em",
                      fontWeight: "bold",
                      backgroundColor: "#ff4d4d",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      transition: "background 0.3s",
                    }}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
              <button
                onClick={this.clearCart}
                style={{
                  padding: "15px 25px",
                  fontSize: "1.2em",
                  fontWeight: "bold",
                  backgroundColor: "#ff4d4d",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  transition: "background 0.3s",
                }}
              >
                Clear Cart
              </button>
              {cart.length > 0 && (
                <Link to="/billing">
                  <button
                    style={{
                      padding: "15px 25px",
                      fontSize: "1.2em",
                      fontWeight: "bold",
                      backgroundColor: "#333",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      transition: "background 0.3s",
                    }}
                  >
                    Buy Now
                  </button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default Cart;
