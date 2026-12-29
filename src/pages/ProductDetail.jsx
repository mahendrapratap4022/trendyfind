import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { FiMinus, FiPlus } from "react-icons/fi";
import products, { categories } from "../data/products";
import { useCart } from "../context/CartContext";
import WhatsAppButton from "../components/WhatsAppButton";
import ProductCard from "../components/ProductCard";
import Price from "../components/Price";
import { messages } from "../lib/whatsapp";

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const product = products.find((p) => p.id === id);
  const onlySize = product?.sizes.length === 1 ? product.sizes[0] : null;
  const [size, setSize] = useState(onlySize);
  if (!product) return <Navigate to="/shop" replace />;

  const category = categories.find((c) => c.key === product.category);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    if (!size) return setSizeError(true);
    addItem(product, { size, quantity: qty });
  };

  return (
    <div className="wrap pt-6 sm:pt-10 pb-24">
      <Link to={`/shop/${category.key}`} className="text-mute hover:text-brand">← {category.label}</Link>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mt-5">
        <div>
          <img src={product.images[imgIdx]} alt={`${product.name}, ${product.type}`} fetchPriority="high" className="w-full aspect-[3/4] object-cover bg-mist" />
          <div className="flex gap-3 mt-3">
            {product.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setImgIdx(i)}
                aria-label={`Photo ${i + 1}`}
                aria-pressed={imgIdx === i}
                className={`w-20 h-24 border-2 ${imgIdx === i ? "border-brand" : "border-transparent"}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-32 self-start">
          <h1 className="font-display text-4xl sm:text-5xl">{product.name}</h1>
          <p className="text-mute mt-2">{product.type}</p>
          <p className="text-2xl font-semibold mt-5">
            <Price product={product} />
          </p>
          <p className="mt-5 leading-relaxed max-w-prose">{product.description}</p>

          {onlySize ? (
            <p className="mt-8"><span className="font-semibold">Size:</span> {onlySize}</p>
          ) : (
            <fieldset className="mt-8">
              <legend className="font-semibold mb-3">Size</legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSize(s);
                      setSizeError(false);
                    }}
                    aria-pressed={size === s}
                    className={`min-w-14 px-4 py-3 border font-medium transition-colors ${
                      size === s ? "bg-ink border-ink text-white" : "border-[#8f8285] hover:border-ink"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && <p role="alert" className="text-error mt-2">Choose a size first.</p>}
            </fieldset>
          )}

          {product.soldOut ? (
            <p className="mt-8 bg-mist px-5 py-4 font-semibold text-center">Sold out</p>
          ) : (
            <div className="flex gap-3 mt-8">
              <div className="flex items-center border border-[#8f8285]">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid place-items-center w-11 h-12 hover:text-brand" aria-label="Decrease quantity">
                  <FiMinus size={14} />
                </button>
                <span className="w-6 text-center" aria-live="polite">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="grid place-items-center w-11 h-12 hover:text-brand" aria-label="Increase quantity">
                  <FiPlus size={14} />
                </button>
              </div>
              <button onClick={handleAdd} className="btn-primary flex-1">Add to bag</button>
            </div>
          )}
          <WhatsAppButton
            message={product.soldOut ? messages.restock(product) : messages.product(product, size)}
            label={product.soldOut ? "Ask if it's coming back" : "Ask about this on WhatsApp"}
            className="w-full mt-3"
          />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 sm:mt-28">
          <h2 className="font-display text-3xl mb-8">More {category.label.toLowerCase()}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
