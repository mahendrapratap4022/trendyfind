import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { getSeo, headHtml } from "./lib/seo";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import WhatsAppButton from "./components/WhatsAppButton";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import OrderConfirmed from "./pages/OrderConfirmed";
import About from "./pages/About";
import OrderingInfo from "./pages/OrderingInfo";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

// Keeps the title and search tags correct while moving between pages.
function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.head.querySelectorAll("title, [data-seo]").forEach((el) => el.remove());
    document.head.insertAdjacentHTML("beforeend", headHtml(getSeo(pathname)));
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  // Product and checkout pages have their own WhatsApp button.
  const showFloating = !/^\/(product|checkout|order-confirmed)/.test(pathname);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Seo />
      <Navbar />
      <CartDrawer />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:category" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail key={pathname} />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmed" element={<OrderConfirmed />} />
          <Route path="/about" element={<About />} />
          <Route path="/ordering" element={<OrderingInfo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {showFloating && <WhatsAppButton floating />}
    </div>
  );
}
