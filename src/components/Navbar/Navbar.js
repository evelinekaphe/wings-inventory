import React from "react";
import "./Navbar.css";

export default function Navbar({ setActivePage, activePage }) {
  return (
    <nav className="hc-nav">
      <button className={activePage === "products" ? "active" : ""} onClick={() => setActivePage("products")}>Products</button>
      <button className={activePage === "dashboard" ? "active" : ""} onClick={() => setActivePage("dashboard")}>Dashboard</button>
      <button className={activePage === "sales" ? "active" : ""} onClick={() => setActivePage("sales")}>Sales</button>
      <button className={activePage === "stock" ? "active" : ""} onClick={() => setActivePage("stock")}>Inventory</button>
      <button className={activePage === "reporting" ? "active" : ""} onClick={() => setActivePage("reporting")}>Reporting</button>
    </nav>
  );
}
