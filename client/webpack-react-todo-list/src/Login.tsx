import * as React from "react";
import { useCounter } from "./store";

export default function Login() {
  const { counter, setCounter } = useCounter();
  const counterPlus = () => {
    setCounter(counter + 1);
  };
  return (
    <div className="container">
      <h1>hello Login counter is {counter}</h1>
      <button onClick={counterPlus}>counter plus</button>
    </div>
  );
}
