import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiX, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { rupees } from "../lib/format";

function Drawer() {
  const { items, setIsCartOpen, updateQuantity, removeItem, subtotal } = useCart();
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setIsCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [setIsCartOpen]);

  return (
    <>
      <motion.div
        className="fixed inset-0 bg-black/50 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsCartOpen(false)}
      />
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        className="fixed top-0 right-0 h-dvh w-full sm:w-[420px] bg-white z-50 flex flex-col"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between pl-5 pr-3 py-3 border-b border-line">
          <h2 className="font-display text-2xl">Your bag</h2>
          <button ref={closeRef} onClick={() => setIsCartOpen(false)} aria-label="Close bag" className="grid place-items-center w-11 h-11">
            <FiX size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 && (
            <div className="text-center mt-16">
              <p className="text-mute mb-6">Your bag is empty.</p>
              <Link to="/shop" onClick={() => setIsCartOpen(false)} className="btn-primary">Browse the shop</Link>
            </div>
          )}
          {items.map((item) => (
            <div key={item.lineId} className="flex gap-4 border-b border-line py-4">
              <img src={item.image} alt="" className="w-20 h-28 object-cover bg-mist shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{item.name}</p>
                <p className="text-mute text-sm">Size {item.size}</p>
                <p className="mt-1">{rupees(item.price)}</p>
                <div className="flex items-center mt-1 -ml-2">
                  <button onClick={() => updateQuantity(item.lineId, item.quantity - 1)} className="grid place-items-center w-9 h-9 hover:text-brand" aria-label={`One less ${item.name}`}>
                    <FiMinus size={14} />
                  </button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.lineId, item.quantity + 1)} className="grid place-items-center w-9 h-9 hover:text-brand" aria-label={`One more ${item.name}`}>
                    <FiPlus size={14} />
                  </button>
                  <button onClick={() => removeItem(item.lineId)} className="ml-auto grid place-items-center w-9 h-9 text-mute hover:text-brand" aria-label={`Remove ${item.name}`}>
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line p-5">
            <p className="flex justify-between font-semibold text-lg">
              <span>Subtotal</span>
              <span>{rupees(subtotal)}</span>
            </p>
            <p className="text-sm text-mute mt-1 mb-4">Shipping is shown at checkout.</p>
            <Link to="/checkout" onClick={() => setIsCartOpen(false)} className="btn-primary w-full">Checkout</Link>
          </div>
        )}
      </motion.aside>
    </>
  );
}

export default function CartDrawer() {
  const { isCartOpen } = useCart();
  return <AnimatePresence>{isCartOpen && <Drawer />}</AnimatePresence>;
}
