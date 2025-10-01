import React from "react";
import "./Dashboard.css";

export default function Dashboard({ products, transactions }) {
  const totalProducts = products.length;
  const totalStock = products.reduce((s, p) => s + p.quantity, 0);
  const lowStock = products.filter((p) => p.quantity <= 5).length;
  const totalSales = transactions.filter((t) => t.type === "sale").reduce((s, t) => s + t.qty, 0);

  return (
    <section className="dash">
      <h2>Dashboard</h2>

      <div className="dash-grid">
        <div className="dash-card">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className="dash-card">
          <h3>Total Stock</h3>
          <p>{totalStock}</p>
        </div>

        <div className="dash-card">
          <h3>Low Stock Items</h3>
          <p>{lowStock}</p>
        </div>

        <div className="dash-card">
          <h3>Total Units Sold</h3>
          <p>{totalSales}</p>
        </div>
      </div>
    </section>
  );
}
