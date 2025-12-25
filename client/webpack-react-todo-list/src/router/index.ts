import { createBrowserRouter } from "react-router";
import App from "../App.tsx";
import Login from "../Login.tsx";
import TodoList from "../TodoList.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/todo",
    Component: TodoList,
  },
]);
