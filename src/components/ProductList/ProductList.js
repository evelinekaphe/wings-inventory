import React from "react";

export default function ProductList({ products = [], onDelete = () => {}, onUpdate = () => {} }) {
  function editProduct(p) {
    const name = prompt("Edit name", p.name);
    if (!name) return;
    onUpdate({ ...p, name });
  }

  return (
    <div className="card">
      <h3>Products</h3>
      {products.length > 0 ? (
        products.map((p) => (
          <div key={p.id} className="product-card">
            <div style={{ flex: 1 }}>
              <strong>{p.name}</strong> {p.category && `(${p.category})`}<br />
              {p.description && <small>{p.description}</small>}
              <div>
                💰 ${Number(p.price || 0).toFixed(2)} | Qty: {p.quantity ?? 0}
              </div>
            </div>
            <button onClick={() => editProduct(p)}>✏️</button>
            <button className="danger" onClick={() => onDelete(p.id)}>🗑️</button>
          </div>
        ))
      ) : (
        <p>No products available.</p>
      )}
    </div>
  );
}
