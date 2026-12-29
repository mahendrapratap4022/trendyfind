// Titles, descriptions and Google's structured data for every page.
// Used in the browser and by scripts/prerender.js at build time.
import site from "../config/site";
import products, { categories } from "../data/products";

const home = {
  title: "Suzani Jackets & Tote Bags for Women | Trendy Find Co.",
  description:
    "Shop embroidered velvet Suzani jackets and quilted printed tote bags for women, online in India. See prices and order easily on WhatsApp.",
};

const categorySeo = {
  jackets: {
    title: "Velvet Suzani Jackets for Women | Trendy Find Co.",
    description:
      "Embroidered velvet Suzani jackets for women, in free size. Florals, birds, camels and more. See every design with prices and order on WhatsApp.",
  },
  bags: {
    title: "Quilted Printed Tote Bags for Women | Trendy Find Co.",
    description:
      "Quilted tote bags in bright prints, 15 x 15 inches with a bottle holder or 18 x 18 inches without. See prices and order on WhatsApp.",
  },
  kurtis: {
    title: "Kurtis for Women | Trendy Find Co.",
    description: "Kurtis from Trendy Find Co. Message us on WhatsApp to hear when new pieces launch.",
  },
};

const pages = {
  "/": home,
  "/shop": {
    title: "Shop Suzani Jackets & Tote Bags | Trendy Find Co.",
    description: "Every embroidered Suzani jacket and printed tote bag from Trendy Find Co., with photos, sizes and prices.",
  },
  "/about": {
    title: "About Trendy Find Co. | Embroidered Jackets & Bags",
    description: "Trendy Find Co. is a small women's label for people who like colour. Read about our Suzani jackets and tote bags.",
  },
  "/ordering": {
    title: "Ordering, Payment & Shipping | Trendy Find Co.",
    description: "How to order from Trendy Find Co. on WhatsApp, and how payment, shipping and exchanges work.",
  },
  "/checkout": { title: "Checkout | Trendy Find Co.", description: home.description, noindex: true },
  "/order-confirmed": { title: "Thank you | Trendy Find Co.", description: home.description, noindex: true },
};

const abs = (path) => site.url + path;
const hasProducts = (key) => products.some((p) => p.category === key);

const breadcrumbs = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

const shopData = [
  {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    "@id": abs("/#store"),
    name: site.name,
    url: abs("/"),
    logo: abs("/logo.jpg"),
    image: abs("/og/home.jpg"),
    description: home.description,
    telephone: site.phone,
    sameAs: [site.instagram],
  },
  { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: abs("/") },
];

export function getSeo(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const base = { path, image: abs("/og/home.jpg"), imageAlt: "Trendy Find Co. embroidered jackets and printed tote bags", type: "website", noindex: false, jsonLd: [] };

  if (path === "/") return { ...base, ...home, jsonLd: shopData };

  const product = products.find((p) => path === `/product/${p.id}`);
  if (product) {
    const category = categories.find((c) => c.key === product.category);
    const image = abs(`/og/${product.id}.jpg`);
    return {
      ...base,
      title: `${product.name} | ${product.type} | ${site.name}`,
      description: `${product.description} Size: ${product.sizes.join(", ")}. ${product.soldOut ? "Currently sold out." : `₹${product.price.toLocaleString("en-IN")}, order on WhatsApp.`}`,
      image,
      imageAlt: `${product.name}, ${product.type}`,
      type: "product",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: [image, ...product.images.map(abs)],
          sku: product.id,
          category: product.type,
          brand: { "@type": "Brand", name: site.name },
          ...(product.sizes.length === 1 && { size: product.sizes[0] }),
          offers: {
            "@type": "Offer",
            url: abs(path),
            priceCurrency: "INR",
            price: product.price,
            availability: `https://schema.org/${product.soldOut ? "OutOfStock" : "InStock"}`,
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@type": "Organization", name: site.name },
          },
        },
        breadcrumbs([["Home", "/"], [category.label, `/shop/${category.key}`], [product.name, path]]),
      ],
    };
  }

  const category = categories.find((c) => path === `/shop/${c.key}`);
  if (category) {
    return {
      ...base,
      ...categorySeo[category.key],
      noindex: !hasProducts(category.key), // stays out of Google until it has products
      jsonLd: [breadcrumbs([["Home", "/"], [category.label, path]])],
    };
  }

  if (pages[path]) return { ...base, ...pages[path] };
  return { ...base, title: `Page not found | ${site.name}`, description: home.description, noindex: true, notFound: true };
}

export const allPaths = [
  ...Object.keys(pages),
  ...categories.map((c) => `/shop/${c.key}`),
  ...products.map((p) => `/product/${p.id}`),
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function headHtml(seo) {
  const meta = (key, value, attr = "property") => `<meta ${attr}="${key}" content="${esc(value)}" data-seo />`;
  return [
    `<title>${esc(seo.title)}</title>`,
    meta("description", seo.description, "name"),
    meta("robots", seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large", "name"),
    seo.notFound ? "" : `<link rel="canonical" href="${esc(abs(seo.path))}" data-seo />`,
    meta("og:site_name", site.name),
    meta("og:locale", "en_IN"),
    meta("og:type", seo.type),
    meta("og:title", seo.title),
    meta("og:description", seo.description),
    meta("og:url", abs(seo.path)),
    meta("og:image", seo.image),
    meta("og:image:alt", seo.imageAlt),
    meta("twitter:card", "summary_large_image", "name"),
    ...seo.jsonLd.map((d) => `<script type="application/ld+json" data-seo>${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`),
  ]
    .filter(Boolean)
    .join("\n    ");
}
