import React, { useState } from "react";
import "./Stock.css";

/*
  Stock (Inventory) module:
  - See transactions (restock + sales)
  - Add stock to product (restock)
  - Quick edit product quantity (direct update)
*/

export default function Stock({ products, transactions, addStock, makeSale, updateProduct }) {
  const [selected, setSelected] = useState(products[0]?.id || null);
  const [restockQty, setRestockQty] = useState(5);

  function handleRestock() {
    if (!selected) return;
    addStock(selected, Number(restockQty), "Restock via Inventory page");
  }

  function quickEditQty() {
    const p = products.find((x) => x.id === selected);
    if (!p) return;
    const newQty = parseInt(prompt(`Set quantity for ${p.name}`, String(p.quantity)), 10);
    if (isNaN(newQty)) return;
    updateProduct({ ...p, quantity: newQty });
  }

  return (
    <section className="stock-page">
      <h2>Inventory & Transactions</h2>

      <div className="stock-controls">
        <select value={selected || ""} onChange={(e) => setSelected(Number(e.target.value))}>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>)}
        </select>
        <input type="number" min="1" value={restockQty} onChange={(e) => setRestockQty(e.target.value)} />
        <button onClick={handleRestock}>Restock</button>
        <button onClick={() => makeSale(selected, 1)}>Quick Sell 1</button>
        <button onClick={quickEditQty}>Set Qty</button>
      </div>

      <div className="transactions">
        <h3>Transactions (most recent first)</h3>
        {transactions.length === 0 && <p>No transactions yet</p>}
        {transactions.slice().reverse().map((t) => {
          const product = products.find((p) => p.id === t.productId);
          return (
            <div key={t.id} className="trx">
              <div className="trx-left">
                <strong>{product?.name || "Deleted product"}</strong>
                <div>{t.type === "sale" ? `Sold: ${t.qty}` : `Restocked: ${t.qty}`}</div>
              </div>
              <div className="trx-right">
                <small>{new Date(t.timestamp).toLocaleString()}</small>
                <div className="trx-note">{t.note}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
