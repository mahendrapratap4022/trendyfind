// Turns each page into plain HTML at build time. See scripts/prerender.js.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { CartProvider } from "./context/CartContext.jsx";

export { allPaths, getSeo, headHtml } from "./lib/seo";

export const render = (path) =>
  renderToString(
    <StaticRouter location={path}>
      <CartProvider>
        <App />
      </CartProvider>
    </StaticRouter>
  );
