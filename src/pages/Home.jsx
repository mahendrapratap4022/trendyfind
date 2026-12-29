import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import WhatsAppButton from "../components/WhatsAppButton";
import products from "../data/products";
import { messages } from "../lib/whatsapp";

// The hero is a patchwork of close-ups. Each patch opens its product.
const patches = [
  "coral-reef-jacket", "mango-stripe-tote", "midnight-daisy-jacket", "blue-toile-tote",
  "jungle-safari-tote", "blue-bloom-jacket", "camel-caravan-jacket", "little-hearts-tote",
  "olive-vine-jacket", "marigold-hare-jacket", "mushroom-tote", "desert-diamond-jacket",
]
  .map((id) => products.find((p) => p.id === id))
  .filter(Boolean);

function Row({ title, category }) {
  const list = products.filter((p) => p.category === category && p.featured).slice(0, 4);
  return (
    <section className="wrap py-14 sm:py-20">
      <div className="flex items-baseline justify-between gap-4 mb-8">
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        <Link to={`/shop?category=${category}`} className="font-medium underline underline-offset-4 hover:text-brand shrink-0">
          See all
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="bg-brand text-white grid lg:grid-cols-[5fr_7fr]">
        <div className="px-4 sm:px-6 lg:pl-10 xl:pl-16 lg:pr-10 py-12 sm:py-16 flex flex-col justify-center">
          <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl leading-[1.02]">
            A wearable work of art
          </h1>
          <p className="mt-6 text-lg max-w-md">
            Velvet Suzani jackets covered in embroidery, and quilted totes in prints you
            won't lose in a crowd.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/shop?category=jackets" className="btn bg-white text-brand hover:bg-mist">Shop jackets</Link>
            <Link to="/shop?category=bags" className="btn border border-white hover:bg-white hover:text-brand">Shop bags</Link>
          </div>
        </div>
        <div className="grid grid-cols-4">
          {patches.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="group relative aspect-square overflow-hidden focus-visible:z-10">
              <img src={p.swatch} alt={p.name} className="w-full h-full object-cover" />
              <span className="hidden sm:flex absolute inset-0 items-end p-3 bg-ink/70 font-medium leading-tight opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                {p.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Row title="Suzani jackets" category="jackets" />

      <section className="bg-mist">
        <div className="wrap py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl">Will it fit you?</h2>
            <p className="mt-2 text-mute max-w-lg">Our jackets are free size. Send us your usual size or measurements and we'll tell you how they fit.</p>
          </div>
          <WhatsAppButton message={messages.fitHelp()} label="Ask on WhatsApp" className="shrink-0" />
        </div>
      </section>

      <Row title="Tote bags" category="bags" />

      <section className="bg-ink text-white">
        <div className="wrap py-14 sm:py-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl">Kurtis are next</h2>
            <p className="mt-3 max-w-lg">Our first kurtis are on the way. Message us and we'll tell you when they launch.</p>
          </div>
          <WhatsAppButton message={messages.kurtis()} label="Tell me when they launch" className="shrink-0" />
        </div>
      </section>
    </>
  );
}
