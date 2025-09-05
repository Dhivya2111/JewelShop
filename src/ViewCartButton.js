import React from "react";
import { useNavigate } from "react-router-dom";

const ViewCartButton = () => {
  const nav = useNavigate();
  return (
    <div style={wrapper}>
      <button onClick={() => nav("/cart")} style={btn}>Cart</button>
      <button onClick={() => nav("/billing")} style={btn}>Billing</button>
    </div>
  );
};

const wrapper = {
  position: "absolute",
  right: "20px",
  top: "calc(50% + 2px)",   /* ← tiny push down */
  transform: "translateY(-50%)",
  display: "flex",
  gap: "10px",
  zIndex: 1001
};

const btn = {
  height: "52px",        // well inside 100 px header
  padding: "0 20px",     // wider button
  fontSize: "16px",
  fontWeight: "bold",
  color: "#fff",
  background: "#555",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  transition: "background .2s"
};

btn[':hover'] = { background: '#666' };  // optional
export default ViewCartButton;