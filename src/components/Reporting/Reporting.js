import React from "react";
import "./Reporting.css";

/*
  Reporting:
  - For each product show name, qty and a red light if qty <= 5
  - Could be extended with charts; kept simple for assignment
*/

export default function Reporting({ products }) {
  return (
    <section className="reporting">
      <h2>Reporting</h2>

      <div className="report-list">
        {products.map((p) => (
          <div key={p.id} className="report-row">
            <div>
              <strong>{p.name}</strong> <div className="cat">{p.category}</div>
              <div>Price: M{p.price} • Stock: {p.quantity}</div>
            </div>

            <div className="indicator">
              {p.quantity <= 5 ? <span className="red-dot" title="Low stock"></span> : <span className="ok-dot"></span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
