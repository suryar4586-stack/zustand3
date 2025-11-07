import React from "react";

export default function Card({ title, value, children, gradient }) {
  return (
    <div className="card" style={{ background: gradient }}>
      <div className="card-head">
        <h3>{title}</h3>
        <div className="card-value">{value}</div>
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}
