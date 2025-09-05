import React, { useState, useEffect } from "react";

const Billing = () => {
  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [makingCharges, setMakingCharges] = useState(0);
  const [gstOnProduct, setGstOnProduct] = useState(0);
  const [gstOnMaking, setGstOnMaking] = useState(0);
  const [generalTax, setGeneralTax] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);  // Track if order is placed

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  useEffect(() => {
    let subTotal = 0;
    let making = 0;
    let gstProduct = 0;
    let gstMaking = 0;
    let genTax = 0;

    cart.forEach((item) => {
      subTotal += item.price;

      if (item.category === "gold" || item.category === "platinum") {
        making += item.weight * 50;  // ₹50 per gram for making charges
      } else if (item.category === "diamond") {
        const colorMultiplier = item.color === "D" || item.color === "E" ? 1.2 : 1.0;
        const clarityMultiplier = item.clarity === "VS1" || item.clarity === "FL" ? 1.2 : 1.0;
        const cutMultiplier = item.cut === "Excellent" ? 1.2 : item.cut === "Good" ? 1.1 : 1.0;
        making += item.carat * 500 * colorMultiplier * clarityMultiplier * cutMultiplier;
      }

      gstProduct += item.price * 0.03;  // 3% GST on product price
      gstMaking += making * 0.18;  // 18% GST on making charges
      genTax += item.price * 0.01;  // 1% general tax
    });

    const total = subTotal + making + gstProduct + gstMaking + genTax;
    setSubtotal(subTotal);
    setMakingCharges(making);
    setGstOnProduct(gstProduct);
    setGstOnMaking(gstMaking);
    setGeneralTax(genTax);
    setTotalAmount(total);
  }, [cart]);

  // Handle Order Placement
  const handlePlaceOrder = (e) => {
    e.preventDefault(); // Prevent default form submission
    setOrderPlaced(true);
    // Optionally clear the cart after order placement
    localStorage.removeItem("cart");
    setCart([]); // Clear the cart from state
  };

  return (
    <div style={{
      maxWidth: "900px",
      margin: "40px auto",
      padding: "30px",
      backgroundColor: "#fff",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
      borderRadius: "12px",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2 style={{ textAlign: "center", fontSize: "2em", color: "#333" }}>Billing</h2>

      <h3 style={{ fontSize: "1.5em", marginBottom: "20px", color: "#555" }}>Order Summary</h3>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "1.2em" }}>No items in cart yet!</p>
      ) : (
        <div>
          <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
            {cart.map((item, index) => (
              <li key={index} style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "20px",
                padding: "15px",
                backgroundColor: "#f9f9f9",
                borderRadius: "10px",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
              }}>
                <img src={item.image} alt={item.name} style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginRight: "20px"
                }} />
                <div>
                  <p style={{ margin: "5px 0", fontSize: "1.2em", fontWeight: "bold", color: "#333" }}>{item.name}</p>
                  <p style={{ margin: "5px 0", fontSize: "1.1em", fontWeight: "bold", color: "#444" }}>Price: ₹{item.price}</p>
                  {item.weight && <p style={{ fontSize: "1.1em" }}>Weight: {item.weight}g</p>}
                  {item.carat && <p style={{ fontSize: "1.1em" }}>Carat: {item.carat}ct</p>}
                  {item.color && <p style={{ fontSize: "1.1em" }}>Color: {item.color}</p>}
                  {item.clarity && <p style={{ fontSize: "1.1em" }}>Clarity: {item.clarity}</p>}
                  {item.cut && <p style={{ fontSize: "1.1em" }}>Cut: {item.cut}</p>}
                </div>
              </li>
            ))}
          </ul>

          {/* Price Breakdown */}
          <div style={{
            marginTop: "20px",
            padding: "20px",
            backgroundColor: "#f9f9f9",
            borderRadius: "10px",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
          }}>
            <h4 style={{ marginBottom: "15px", fontSize: "1.3em", color: "#444" }}>Price Breakdown</h4>
            <p style={{ fontSize: "1.2em", color: "#666" }}>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p style={{ fontSize: "1.2em", color: "#666" }}>Making Charges: ₹{makingCharges.toFixed(2)}</p>
            <p style={{ fontSize: "1.2em", color: "#666" }}>GST on Product (3%): ₹{gstOnProduct.toFixed(2)}</p>
            <p style={{ fontSize: "1.2em", color: "#666" }}>GST on Making (18%): ₹{gstOnMaking.toFixed(2)}</p>
            <p style={{ fontSize: "1.2em", color: "#666" }}>General Tax (1%): ₹{generalTax.toFixed(2)}</p>
            <hr />
            <h3 style={{ fontSize: "1.5em", marginTop: "10px", color: "#333" }}>Total: ₹{totalAmount.toFixed(2)}</h3>
          </div>
        </div>
      )}

      {/* Billing Form */}
      {!orderPlaced ? (
        <form style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#fff",
          borderRadius: "10px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)"
        }} onSubmit={handlePlaceOrder}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "10px", fontSize: "1.2em", color: "#333" }}>
              Name:
              <input type="text" placeholder="Enter your name" style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "1em"
              }} />
            </label>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "10px", fontSize: "1.2em", color: "#333" }}>
              Address:
              <input type="text" placeholder="Enter your address" style={{
                width: "100%",
                padding: "12px",
                marginTop: "5px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontSize: "1em"
              }} />
            </label>
          </div>

          <button type="submit" style={{
            backgroundColor: "#333",
            color: "white",
            padding: "15px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontSize: "1.2em",
            width: "100%",
            fontWeight: "bold",
            transition: "background 0.3s"
          }}>
            Place Order
          </button>
        </form>
      ) : (
        <div style={{
          padding: "20px",
          backgroundColor: "#d4edda",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
          marginTop: "30px"
        }}>
          <h3 style={{ color: "#155724", fontSize: "1.5em" }}>Order Successfully Placed!</h3>
          <p style={{ fontSize: "1.2em", color: "#3c763d" }}>Thank you for your purchase!</p>
        </div>
      )}
    </div>
  );
};

export default Billing;
