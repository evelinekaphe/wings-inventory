import React, { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Dashboard from "./components/Dashboard/Dashboard";
import Products from "./components/Products/Products";
import Sales from "./components/Sales/Sales";
import Reporting from "./components/Reporting/Reporting";
import Stock from "./components/Stock/Stock";
import Footer from "./components/Footer/Footer";
import "./App.css";

/*
  App responsibilities:
  - Hold products + transactions in state (persisted to localStorage as JSON)
  - Provide functions: add/update/delete product, addStock, makeSale
  - Switch active "page" (no routes)
*/

const STORAGE_KEY = "wings_cafe_db_v1";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveToStorage(obj) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
}

export default function App() {
  const initial = loadFromStorage() || {
    products: [
      {
        id: 1,
        name: "Wings",
        description: "Spicy grilled wings",
        category: "Hot Foods",
        price: 50,
        quantity: 10,
        image: "wings.JPEG"
      },
      {
        id: 2,
        name: "Burger",
        description: "Classic beef burger",
        category: "Fast Food",
        price: 80,
        quantity: 8,
        image: "cburger.jpeg"
      },
      {
        id: 3,
        name: "Pizza",
        description: "Cheesy pepperoni pizza",
        category: "Hot Foods",
        price: 120,
        quantity: 3,
        image: "zza.jpeg"
      },
      {
        id: 4,
        name: "Snacks",
        description: "BBQ",
        category: "Sides",
        price: 30,
        quantity: 15,
        image: "snaks.jpeg"
      }
    ],
    transactions: [] // { id, type: "sale"|"restock", productId, qty, timestamp, note }
  };

  const [db, setDb] = useState(initial);
  const [activePage, setActivePage] = useState("products");

  useEffect(() => {
    saveToStorage(db);
  }, [db]);

  //Product management
  function addProduct(prod) {
    const newP = { ...prod, id: Date.now() };
    setDb((d) => ({ ...d, products: [...d.products, newP] }));
  }

  function updateProduct(updated) {
    setDb((d) => ({
      ...d,
      products: d.products.map((p) => (p.id === updated.id ? updated : p))
    }));
  }

  function deleteProduct(id) {
    // Remove product and related transactions (optional: keep history)
    setDb((d) => ({
      ...d,
      products: d.products.filter((p) => p.id !== id),
      transactions: d.transactions.filter((t) => t.productId !== id)
    }));
  }

  // Stock transactions
  function addStock(productId, qty, note = "Restock") {
    if (qty <= 0) return;
    setDb((d) => {
      const products = d.products.map((p) =>
        p.id === productId ? { ...p, quantity: p.quantity + qty } : p
      );
      const transactions = [
        ...d.transactions,
        { id: Date.now(), type: "restock", productId, qty, timestamp: Date.now(), note }
      ];
      return { ...d, products, transactions };
    });
  }

  // Sale: reduce stock by qty (usually 1)
  function makeSale(productId, qty = 1, note = "Sale") {
    if (qty <= 0) return { success: false, message: "Invalid quantity" };
    const product = db.products.find((p) => p.id === productId);
    if (!product) return { success: false, message: "Product not found" };
    if (product.quantity < qty) return { success: false, message: "Insufficient stock" };

    setDb((d) => {
      const products = d.products.map((p) =>
        p.id === productId ? { ...p, quantity: p.quantity - qty } : p
      );
      const transactions = [
        ...d.transactions,
        { id: Date.now(), type: "sale", productId, qty, timestamp: Date.now(), note }
      ];
      return { ...d, products, transactions };
    });

    return { success: true };
  }

  return (
    <div className="app-root">
      <Header />
      <Navbar setActivePage={setActivePage} activePage={activePage} />

      <main className="main-content">
        {activePage === "dashboard" && <Dashboard products={db.products} transactions={db.transactions} />}
        {activePage === "products" && (
          <Products
            products={db.products}
            onAdd={addProduct}
            onUpdate={updateProduct}
            onDelete={deleteProduct}
          />
        )}
        {activePage === "sales" && (
          <Sales products={db.products} onSale={makeSale} addStock={addStock} />
        )}
        {activePage === "stock" && (
          <Stock
            products={db.products}
            transactions={db.transactions}
            addStock={addStock}
            makeSale={makeSale}
            updateProduct={updateProduct}
          />
        )}
        {activePage === "reporting" && <Reporting products={db.products} transactions={db.transactions} />}
      </main>

      <Footer />
    </div>
  );
}
