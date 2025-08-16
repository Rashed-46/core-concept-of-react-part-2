import { useState } from "react";

export default function Counter() {
  let [counter, setCounter] = useState(0);
  function addValue() {
    const newCounter = counter + 1;
    setCounter(newCounter);
  }
  function handleReduce() {
    if (counter >= 1) {
      const newCounter = counter - 1;
      setCounter(newCounter);
    } else {
      alert("Reduce is not possible");
    }
  }

  function clearValue() {
    counter = 0;
    setCounter(counter);
  }
  return (
    <div style={{ border: "2px solid red", margin: "5px", padding: "5px" }}>
      <h2>counter: {counter}</h2>
      <button
        onClick={addValue}

        // onClick={() => {
        //   const newCounter = counter + 1;
        //   setCounter(newCounter);
        // }}
      >
        Add
      </button>

      <button onClick={handleReduce}>Reduce</button>
      <button onClick={clearValue}>clear</button>
    </div>
  );
}
