// PRODUCT CATALOGUE. To add a product, add its photo to public/products/ and
// copy an entry below. For kurtis use `category: "kurtis"`: the "coming soon"
// message disappears by itself once the first kurti is added.
//
// Photos and prices come from @trendyfindco on Instagram.
// To mark a product as sold out, add `soldOut: true`. Remove it to sell again.
//
// A product with one size shows it as text. With several sizes, the product
// page shows a size picker (useful for kurtis).

const FREE_SIZE = ["Free size"];
const TOTE_WITH_BOTTLE_HOLDER = ["15 x 15 inches"];
const TOTE_WITHOUT_BOTTLE_HOLDER = ["18 x 18 inches"];

const jacket = (slug, name, description, extra = {}) => ({
  id: `${slug}-jacket`,
  category: "jackets",
  type: "Velvet Suzani jacket",
  name: `${name} Jacket`,
  description,
  mrp: 3500, // shown crossed out; remove to hide
  price: 2500,
  sizes: FREE_SIZE,
  images: [`/products/${slug}-jacket.webp`, `/products/${slug}-jacket-detail.webp`],
  swatch: `/products/${slug}-jacket-swatch.webp`,
  ...extra,
});

const tote = (slug, name, description, extra = {}) => ({
  id: `${slug}-tote`,
  category: "bags",
  type: "Printed tote bag",
  name: `${name} Tote`,
  description,
  mrp: 1200, // shown crossed out; remove to hide
  price: 800,
  sizes: TOTE_WITHOUT_BOTTLE_HOLDER,
  images: [`/products/${slug}-tote.webp`, `/products/${slug}-tote-detail.webp`],
  swatch: `/products/${slug}-tote-swatch.webp`,
  ...extra,
});

const products = [
  jacket("marigold-hare", "Marigold Hare", "Rust velvet with a pair of green hares, leafy branches and marigold flowers. Striped lining shows at the turned-back cuffs.", { featured: true, soldOut: true }),
  jacket("coral-reef", "Coral Reef", "Deep green velvet with red coral branches climbing from a yellow hem. Red striped lining at the cuffs.", { featured: true }),
  jacket("camel-caravan", "Camel Caravan", "Bottle green velvet with blue camels, sun medallions and small flowers in pink, yellow and turquoise.", { featured: true }),
  jacket("blue-bloom", "Blue Bloom", "Cream base with large flowers in navy and turquoise, and curling olive vines down both fronts.", { featured: true }),
  jacket("midnight-daisy", "Midnight Daisy", "Near-black green velvet with orange daisies on long grey stems. Striped lining at the cuffs."),
  jacket("desert-diamond", "Desert Diamond", "Soft beige with diamond lines in orange and violet and a flower inside each one. Violet striped lining."),
  jacket("songbird", "Songbird", "Dark brown velvet with pink birds among green vines and flowers. Printed floral lining at the cuffs."),
  jacket("olive-vine", "Olive Vine", "Olive velvet covered in cream vines and small mustard flowers, from collar to hem."),
  jacket("peacock-peach", "Peacock Peach", "Peach base with peacock blue fans, maroon accents and trailing green leaves."),
  jacket("sky-garden", "Sky Garden", "Sky blue base with a garden of rust flowers and green ferns, thickest at the sleeves and hem."),
  jacket("sunburst", "Sunburst", "Off-white base with one bold red sun on each side and vines in yellow and green."),

  tote("jungle-safari", "Jungle Safari", "Bright orange quilted tote with cheetahs, birds and palms. Flap pocket in front and a bottle holder on the side.", { featured: true, sizes: TOTE_WITH_BOTTLE_HOLDER }),
  tote("mango-stripe", "Mango Stripe", "Pink and white stripes with ripe mangoes. Flap pocket in front and a bottle holder on the side.", { featured: true, sizes: TOTE_WITH_BOTTLE_HOLDER }),
  tote("blue-toile", "Blue Toile", "Blue trees and palms on white, edged in striped piping.", { featured: true }),
  tote("mushroom", "Mushroom", "Green-capped mushrooms on cream, with green striped piping.", { featured: true }),
  tote("tiger-stripe", "Tiger Stripe", "Tigers over orange and magenta stripes. Flap pocket in front and a bottle holder on the side.", { sizes: TOTE_WITH_BOTTLE_HOLDER }),
  tote("indigo-block", "Indigo Block", "An indigo and white floral print in the block-print style. Flap pocket in front and a bottle holder on the side.", { sizes: TOTE_WITH_BOTTLE_HOLDER }),
  tote("leopard-stripe", "Leopard Stripe", "Little leopards sitting on red and pink stripes, with red piping."),
  tote("little-hearts", "Little Hearts", "Black and white stripes scattered with small red hearts."),
  tote("black-vine", "Black Vine", "Pink flowers and green vines on black. Flap pocket in front and a bottle holder on the side.", { sizes: TOTE_WITH_BOTTLE_HOLDER }),
  tote("olive-leopard", "Olive Leopard", "Pale leopards on olive green. Flap pocket in front and a bottle holder on the side.", { sizes: TOTE_WITH_BOTTLE_HOLDER }),
  tote("red-leopard", "Red Leopard", "Red animal print on a warm cream base. Flap pocket in front and a bottle holder on the side.", { sizes: TOTE_WITH_BOTTLE_HOLDER }),
];

// Sold-out pieces go to the end of every list.
products.sort((a, b) => Boolean(a.soldOut) - Boolean(b.soldOut));

export const categories = [
  { key: "jackets", label: "Jackets" },
  { key: "bags", label: "Bags" },
  { key: "kurtis", label: "Kurtis" },
];

export default products;
