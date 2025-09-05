import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Sidebar from "./Sidebar";
import CategoryPage from "./CategoryPage";
import Cart from "./Cart";
import Billing from "./Billing";
import ViewCartButton from "./ViewCartButton"; 
import './styles.css'; 
const App = () => {
  return (
    <Router>
      <div>
        {/* Header */}
        <header style={headerStyle}>
          <h1>The Winged Elegance Jewel Shop</h1>
        </header>

        {/* Main layout with sidebar and content */}
        <div style={{ display: "flex", marginTop: "80px" }}> {/* Adjusted marginTop to avoid clash with header */}
          <Sidebar />
          <div
            style={{
              marginLeft: "240px", 
              padding: "20px",
              width: "100%",
            }}
          >
 
            <Routes>
              <Route path="/category/:category/:subCategory" element={<CategoryPage />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/billing" element={<Billing />} />
            </Routes>
          </div>
        </div>

        {/* Fixed View Cart Button */}
        <div style={viewCartButtonStyle}>
          <ViewCartButton />
        </div>
      </div>
    </Router>
  );
};
const headerStyle = {
  padding: "20px 0",
  textAlign: "center",
  position: "fixed",
  top: 0,
  width: "100%",
};

const footerStyle = {
  background: "#333",
  color: "#fff",
  padding: "10px 0",
  position: "fixed",
  width: "100%",
  bottom: 0,
  textAlign: "center"
};
const viewCartButtonStyle = {
  position: "fixed",
  top: "20px",
  right: "20px",
  backgroundColor: "#333",
  color: "#fff",
  padding: "10px 20px",
  borderRadius: "5px",
  cursor: "pointer",
  zIndex: "1000",
};
<main className="page-wrapper">
  <div className="content-box">
    <Routes>
      <Route path="/category/:category" element={
        <div className="product-grid"><CategoryPage /></div>
      } />
      <Route path="/cart" element={<Cart />} />
      <Route path="/billing" element={<Billing />} />
    </Routes>
  </div>
</main>
export default App;
