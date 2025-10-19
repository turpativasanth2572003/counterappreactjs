import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => setCount(count + 1);
  const handleDecrease = () => {
    if (count > 0) setCount(count - 1);
  };
  const handleReset = () => setCount(0);

  const textColor = count > 10 ? "red" : "black";

  return (
    <div className="counter-container">
      <h1 style={{ color: textColor }}>Count: {count}</h1>
      <div className="button-group">
        <button className="btn" onClick={handleDecrease}>-</button>
        <button className="btn" onClick={handleReset}>Reset</button>
        <button className="btn" onClick={handleIncrease}>+</button>
      </div>
    </div>
  );
}

export default Counter;
