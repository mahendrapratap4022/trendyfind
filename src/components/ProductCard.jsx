import { Link } from "react-router-dom";
import Price from "./Price";

export default function ProductCard({ product }) {
  const [front, detail] = product.images;
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[3/4] bg-mist overflow-hidden">
        <img src={front} alt={`${product.name}, ${product.type}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        {detail && (
          <img
            src={detail}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        {product.soldOut && (
          <span className="absolute top-3 left-3 bg-ink text-white text-sm font-semibold px-3 py-1">Sold out</span>
        )}
      </div>
      <h3 className="mt-3 font-semibold leading-snug group-hover:text-brand transition-colors">{product.name}</h3>
      <p className="mt-0.5 text-mute"><Price product={product} /></p>
    </Link>
  );
}
