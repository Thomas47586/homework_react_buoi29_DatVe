import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import store from "./store";
import { Provider } from "react-redux";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  // Kết nối react và redux bằng provider => khai báo thêm props mặc định store = {}
  <Provider store={store}>
    <App />
  </Provider>
);
