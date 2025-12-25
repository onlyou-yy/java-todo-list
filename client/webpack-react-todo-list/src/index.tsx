import * as React from "react";
import * as ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./router/index.ts";
import { Provider } from "react-redux";
import store from "./store/reduxStore.ts";

const app = ReactDOM.createRoot(document.querySelector("#app")!);
app.render(
  <Provider store={store}>
    <RouterProvider router={router}></RouterProvider>
  </Provider>
);
