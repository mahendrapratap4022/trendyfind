import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <h1 className="font-display text-4xl sm:text-5xl">We can't find that page</h1>
      <p className="text-mute mt-3 mb-8">The link may be old, or the piece may have sold out.</p>
      <Link to="/shop" className="btn-primary">Browse the shop</Link>
    </div>
  );
}
