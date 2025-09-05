import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./SidebarDrawer.css";

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);
  const close  = () => setOpen(false);

  return (
    <>
      {/* hamburger */}
      <button className="hamburger" onClick={toggle}>
        ☰
      </button>

      {/* overlay */}
      {open && <div className="overlay" onClick={close} />}

      {/* drawer */}
      <aside className={`drawer ${open ? "show" : ""}`}>
        <button className="close-btn" onClick={close}>
          ✕
        </button>

        <ul style={{ listStyle: "none", padding: "0" }}>
          <li></li>
          <li></li>
        </ul>

        <h3 style={{ fontSize: "1.5em", color: "#333", fontWeight: "bolder", textDecoration: "underline" }}>
          Jewelry Categories
        </h3>

        {/* Gold */}
        <ul style={{ listStyle: "none", padding: "0" }}>
          <li style={{ marginBottom: "20px" }}>
            <Link to="/category/gold/earrings" onClick={close} style={{ textDecoration: "none", fontSize: "1.1em", color: "#333", fontWeight: "600" }}>
              <span style={{ fontSize: "1.5em" }}>Gold</span>
            </Link>
            <ul style={{ listStyle: "none", paddingLeft: "20px", marginTop: "10px" }}>
              <li><Link onClick={close} to="/category/gold/earrings"   style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Earrings</Link></li>
              <li><Link onClick={close} to="/category/gold/bracelets"  style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Bracelets</Link></li>
              <li><Link onClick={close} to="/category/gold/necklaces"  style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Necklaces</Link></li>
            </ul>
          </li>

          {/* Diamond */}
          <li style={{ marginBottom: "20px" }}>
            <Link to="/category/diamond/earrings" onClick={close} style={{ textDecoration: "none", fontSize: "1.1em", color: "#333", fontWeight: "600" }}>
              <span style={{ fontSize: "1.5em" }}>Diamond</span>
            </Link>
            <ul style={{ listStyle: "none", paddingLeft: "20px", marginTop: "10px" }}>
              <li><Link onClick={close} to="/category/diamond/earrings"   style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Earrings</Link></li>
              <li><Link onClick={close} to="/category/diamond/bracelets"  style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Bracelets</Link></li>
              <li><Link onClick={close} to="/category/diamond/necklaces"  style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Necklaces</Link></li>
            </ul>
          </li>

          {/* Platinum */}
          <li style={{ marginBottom: "20px" }}>
            <Link to="/category/platinum/earrings" onClick={close} style={{ textDecoration: "none", fontSize: "1.1em", color: "#333", fontWeight: "600" }}>
              <span style={{ fontSize: "1.5em" }}>Platinum</span>
            </Link>
            <ul style={{ listStyle: "none", paddingLeft: "20px", marginTop: "10px" }}>
              <li><Link onClick={close} to="/category/platinum/earrings"   style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Earrings</Link></li>
              <li><Link onClick={close} to="/category/platinum/bracelets"  style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Bracelets</Link></li>
              <li><Link onClick={close} to="/category/platinum/necklaces"  style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Necklaces</Link></li>
            </ul>
          </li>

          {/* Silver */}
          <li style={{ marginBottom: "20px" }}>
            <Link to="/category/silver/earrings" onClick={close} style={{ textDecoration: "none", fontSize: "1.1em", color: "#333", fontWeight: "600" }}>
              <span style={{ fontSize: "1.5em" }}>Silver</span>
            </Link>
            <ul style={{ listStyle: "none", paddingLeft: "20px", marginTop: "10px" }}>
              <li><Link onClick={close} to="/category/silver/earrings"   style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Earrings</Link></li>
              <li><Link onClick={close} to="/category/silver/bracelets"  style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Bracelets</Link></li>
              <li><Link onClick={close} to="/category/silver/necklaces"  style={{ textDecoration: "none", color: "#555", fontSize: "1.5em", fontWeight: "bold" }}>Necklaces</Link></li>
            </ul>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;