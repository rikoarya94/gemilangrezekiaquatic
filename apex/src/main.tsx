import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { CartProvider } from "react-use-cart";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <CartProvider id="gemilang-rezeki-cart">
      <App />
    </CartProvider>
  </HashRouter>,
);
