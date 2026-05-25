import React, { useState } from "react";
import Counter from "./Counter";

function App() {
  const [counterValue, setCounterValue] = useState(0);

  const updateCounter = (delta) => {
    setCounterValue(counterValue + delta);
  };

  return (
    <div>
      <h1>Counter Value: {counterValue}</h1>

      <Counter value={counterValue} step={1} onChange={updateCounter} />
      <Counter value={counterValue} step={3} onChange={updateCounter} />
      <Counter value={counterValue} step={5} onChange={updateCounter} />
      <Counter value={counterValue} step={8} onChange={updateCounter} />
    </div>
  );
}

export default App;