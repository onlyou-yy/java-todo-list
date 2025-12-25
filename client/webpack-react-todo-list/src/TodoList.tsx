import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCounterAction } from "./store/reduxStore";

export default function TodoList() {
  const counter = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();
  return (
    <div className="container">
      <h1>hello TodoList counter is {counter}</h1>
      <button
        onClick={() => {
          dispatch(setCounterAction(counter + 1));
        }}>
        counter plus
      </button>
    </div>
  );
}
