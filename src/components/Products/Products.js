import React, { useState } from "react";
import "./Products.css";

/*
  Products page (home):
  - Shows default 4 product cards (images + price)
  - Add new product form (name, description, category, price, quantity, image url)
  - Edit inline (toggle edit mode per card)
  - Delete
*/

export default function Products({ products, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
    image: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!form.name || !form.price || !form.quantity) return alert("Name, price and quantity required");
    onAdd({
      name: form.name,
      description: form.description,
      category: form.category,
      price: Number(form.price),
      quantity: Number(form.quantity),
      image: form.image || "https://via.placeholder.com/250?text=Product"
    });
    setForm({ name: "", description: "", category: "", price: "", quantity: "", image: "" });
  }

  return (
    <section className="products-page">
      <h2>Products (Home)</h2>

      <div className="products-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onUpdate={onUpdate} onDelete={onDelete} />
        ))}
      </div>

      <form className="add-form" onSubmit={handleAdd}>
        <h3>Add New Product</h3>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" />
        <input name="quantity" value={form.quantity} onChange={handleChange} placeholder="Initial Quantity" type="number" />
        <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL (optional)" />
        <button type="submit">Add Product</button>
      </form>
    </section>
  );
}

function ProductCard({ product, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [tmp, setTmp] = useState({ ...product });

  function change(e) {
    const { name, value } = e.target;
    setTmp((t) => ({ ...t, [name]: value }));
  }

  function save() {
    if (!tmp.name || tmp.price == null || tmp.quantity == null) return alert("Name, price and quantity required");
    onUpdate({ ...tmp, price: Number(tmp.price), quantity: Number(tmp.quantity) });
    setEditing(false);
  }

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      {!editing ? (
        <>
          <h4>{product.name}</h4>
          <p className="desc">{product.description}</p>
          <p className="meta">{product.category} • Price: M{product.price}</p>
          <p className="qty">Stock: {product.quantity}</p>
          <div className="card-actions">
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => { if (window.confirm("Delete product?")) onDelete(product.id); }}>Delete</button>
          </div>
        </>
      ) : (
        <>
          <input name="name" value={tmp.name} onChange={change} />
          <input name="description" value={tmp.description} onChange={change} />
          <input name="category" value={tmp.category} onChange={change} />
          <input name="price" value={tmp.price} onChange={change} type="number" />
          <input name="quantity" value={tmp.quantity} onChange={change} type="number" />
          <input name="image" value={tmp.image} onChange={change} />
          <div className="card-actions">
            <button onClick={save}>Save</button>
            <button onClick={() => { setTmp({ ...product }); setEditing(false); }}>Cancel</button>
          </div>
        </>
      )}
    </div>
  );
}
