import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiShoppingBag, FiMenu, FiX, FiInstagram } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { categories } from "../data/products";
import site from "../config/site";
import PhoneLink from "./PhoneLink";
import { FaWhatsapp } from "react-icons/fa";
import { messages, whatsappLink } from "../lib/whatsapp";

const links = [
  { to: "/shop", label: "Shop all" },
  ...categories.map((c) => ({ to: `/shop?category=${c.key}`, label: c.label })),
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const { count, setIsCartOpen } = useCart();
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const current = pathname + search;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-line">
      {import.meta.env.DEV && !site.whatsappNumber && (
        <p className="bg-ink text-white text-sm text-center px-4 py-1.5">
          Setup note, hidden on the live site: add your WhatsApp number in src/config/site.js
        </p>
      )}
      <div className="bg-brand text-white">
        <div className="wrap flex items-center justify-between sm:justify-end sm:gap-6">
          <PhoneLink className="h-11 text-sm font-medium" />
          <a
            href={whatsappLink(messages.general())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-8 px-3 bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5b] transition-colors"
          >
            <FaWhatsapp size={17} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
      <div className="wrap flex items-center justify-between h-16 sm:h-20">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo.jpg" alt="" className="w-11 h-11 sm:w-12 sm:h-12" />
          <span className="font-display text-xl sm:text-2xl whitespace-nowrap">{site.name}</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={current === l.to ? "page" : undefined}
              className={`font-medium py-1 border-b-2 transition-colors ${
                current === l.to ? "border-brand" : "border-transparent hover:text-brand"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:grid place-items-center w-11 h-11 hover:text-brand"
            aria-label="Instagram"
          >
            <FiInstagram size={20} />
          </a>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative grid place-items-center w-11 h-11 hover:text-brand"
            aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
          >
            <FiShoppingBag size={21} />
            {count > 0 && (
              <span className="absolute top-0.5 right-0 bg-brand text-white text-xs font-semibold min-w-5 h-5 px-1 grid place-items-center rounded-full">
                {count}
              </span>
            )}
          </button>
          <button
            className="lg:hidden grid place-items-center w-11 h-11"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-line px-4 pb-4 flex flex-col" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-medium text-lg py-3 border-b border-line"
            >
              {l.label}
            </Link>
          ))}
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 pt-4">
            <FiInstagram size={18} /> {site.instagramHandle}
          </a>
        </nav>
      )}
    </header>
  );
}
