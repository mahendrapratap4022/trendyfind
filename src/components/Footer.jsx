import { Link } from "react-router-dom";
import { categories } from "../data/products";
import { messages, whatsappLink } from "../lib/whatsapp";
import site from "../config/site";
import PhoneLink from "./PhoneLink";
import WhatsAppButton from "./WhatsAppButton";

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="wrap py-14 grid sm:grid-cols-[2fr_1fr_1fr] gap-10">
        <div>
          <p className="font-display text-3xl">{site.name}</p>
          <p className="mt-2 max-w-xs">Embroidered jackets and printed bags, picked piece by piece.</p>
          <div className="mt-6 flex flex-col items-start gap-5">
            <PhoneLink className="text-lg font-medium" />
            <WhatsAppButton />
          </div>
        </div>
        <ul className="space-y-2.5">
          {categories.map((c) => (
            <li key={c.key}>
              <Link to={`/shop?category=${c.key}`} className="hover:underline underline-offset-4">{c.label}</Link>
            </li>
          ))}
          <li><Link to="/about" className="hover:underline underline-offset-4">About</Link></li>
        </ul>
        <ul className="space-y-2.5">
          <li><Link to="/ordering" className="hover:underline underline-offset-4">Ordering and shipping</Link></li>
          <li>
            <a href={whatsappLink(messages.support())} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
              Help with an order
            </a>
          </li>
          <li>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
              {site.instagramHandle}
            </a>
          </li>
        </ul>
      </div>
      <p className="wrap pb-8 text-sm">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
