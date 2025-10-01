import React, { useState } from "react";
import "./Sales.css";

export default function Sales({ products, onSale, addStock }) {
  const [selected, setSelected] = useState(products[0]?.id || null);
  const [qty, setQty] = useState(1);

  function handleSell() {
    if (!selected) return;
    const res = onSale(selected, Number(qty));
    if (!res || res.success === false) {
      alert(res?.message || "Could not complete sale");
    }
  }

  function handleRestock() {
    if (!selected) return;
    const add = parseInt(prompt("Enter quantity to add:", "5"), 10);
    if (isNaN(add) || add <= 0) return;
    addStock(selected, add, "Manual restock via Sales page");
  }

  return (
    <section className="sales-page">
      <h2>Sales</h2>

      <div className="sales-controls">
        <select value={selected || ""} onChange={(e) => setSelected(Number(e.target.value))}>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>)}
        </select>

        <input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} />
        <button onClick={handleSell}>Sell</button>
        <button onClick={handleRestock}>Add Stock</button>
      </div>

      <div className="sales-list">
        {products.map((p) => (
          <div className="sale-row" key={p.id}>
            <img src={p.image} alt={p.name} />
            <div className="sale-info">
              <strong>{p.name}</strong>
              <div>Price: M{p.price}</div>
              <div>Stock: {p.quantity}</div>
            </div>
            <div className="sale-actions">
              <button disabled={p.quantity === 0} onClick={() => onSale(p.id, 1)}>Sell 1</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
