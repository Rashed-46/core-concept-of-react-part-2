import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Counter from "./Counter";
import Friends from "./Friends";

function App() {
  function handleClick() {
    alert("clicked on me");
  }

  return (
    <>
      <h1>react code concept part 2</h1>
      <Friends></Friends>
      <button onClick={handleClick}>click me</button>
      <Counter></Counter>
    </>
  );
}

export default App;
