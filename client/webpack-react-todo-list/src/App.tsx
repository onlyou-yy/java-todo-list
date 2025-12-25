import * as React from "react";
import "./App.less";
import { useNavigate, Link } from "react-router";
export default function App() {
  const navigate = useNavigate();
  return (
    <div className="container">
      <h1>hello react</h1>
      <button
        onClick={() => {
          navigate("/login");
        }}>
        login
      </button>
      <button
        onClick={() => {
          navigate("/todo");
        }}>
        todolist
      </button>
      <Link to="/login">link to login</Link>
    </div>
  );
}
