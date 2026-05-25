import React, { useState } from "react";

function Counter({ value, step, onChange }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>{value}</h3>

      <button onClick={() => onChange(step)}>+ {step}</button>
      <button onClick={() => onChange(-step)}>- {step}</button>
    </div>
  );
}

export default Counter;