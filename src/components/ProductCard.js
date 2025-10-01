import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Price:</strong> R {product.price}</p>
      <p><strong>Stoc3wxk:</strong> {product.quantity}</p>
    </div>
  );
}
