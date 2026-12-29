import { useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import NotFound from "./NotFound";
import ProductCard from "../components/ProductCard";
import WhatsAppButton from "../components/WhatsAppButton";
import products, { categories } from "../data/products";
import { messages } from "../lib/whatsapp";

const tabs = [{ key: "all", label: "Everything" }, ...categories];

export default function Shop() {
  const { category } = useParams();
  const [params] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const active = tabs.find((t) => t.key === (category ?? "all"));

  // Old links looked like /shop?category=bags
  const old = params.get("category");
  if (!category && categories.some((c) => c.key === old)) return <Navigate to={`/shop/${old}`} replace />;
  if (!active) return <NotFound />;

  const list = products.filter((p) => active.key === "all" || p.category === active.key);
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);

  return (
    <div className="wrap pt-10 sm:pt-14 pb-24">
      <h1 className="font-display text-4xl sm:text-5xl">{active.key === "all" ? "Shop everything" : active.label}</h1>

      <div className="flex flex-wrap items-center justify-between gap-4 mt-8 mb-10">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <Link
              key={t.key}
              to={t.key === "all" ? "/shop" : `/shop/${t.key}`}
              aria-current={active.key === t.key ? "page" : undefined}
              className={`px-4 py-2.5 font-medium border transition-colors ${
                active.key === t.key ? "bg-brand border-brand text-white" : "border-line hover:border-ink"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </div>
        {list.length > 1 && (
          <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} className="field !w-auto !py-2.5">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        )}
      </div>

      {list.length === 0 ? (
        <div className="bg-mist px-6 py-16 sm:py-24 text-center">
          <h2 className="font-display text-3xl">{active.label} are coming soon</h2>
          <p className="text-mute mt-3 mb-8">Message us and we'll tell you when they launch.</p>
          <WhatsAppButton message={messages.kurtis()} label="Tell me when they launch" />
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
