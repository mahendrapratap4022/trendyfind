// Every WhatsApp message the site sends is written here.
import site from "../config/site";
import { rupees } from "./format";

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

const productLink = (id) => `${site.url}/product/${id}`;

export const messages = {
  general: () =>
    `Hi ${site.name}! 👋 I found you through your website and would like to know more about your products.`,

  product: (product, size) =>
    [
      `Hi ${site.name}! ❤️ I love this one:`,
      "",
      `*${product.name}*`,
      `Price: ${rupees(product.price)}`,
      size ? `Size: ${size}` : "",
      productLink(product.id),
      "",
      "Is it available?",
    ]
      .filter((line, i, all) => line || all[i - 1])
      .join("\n"),

  restock: (product) =>
    `Hi ${site.name}! I love the *${product.name}*, but it's sold out. Will it be back?\n${productLink(product.id)}`,

  fitHelp: () => `Hi ${site.name}! Will your free size jackets fit me? My usual size is: `,

  kurtis: () => `Hi ${site.name}! 🌸 Please tell me when your kurtis launch.`,

  support: () => `Hi ${site.name}! I need help with my order. My name is: `,

  order: ({ items, form, subtotal, paymentId }) => {
    const shipping =
      site.shippingFee === null
        ? "please confirm"
        : site.shippingFee === 0
          ? "Free"
          : rupees(site.shippingFee);
    return [
      `Hi ${site.name}! 🛍️ I'd like to place an order.`,
      "",
      ...items.flatMap((item, i) => [
        `*${i + 1}. ${item.name}*`,
        `Size: ${item.size} | Qty: ${item.quantity} | ${rupees(item.price * item.quantity)}`,
        productLink(item.productId),
        "",
      ]),
      `Subtotal: ${rupees(subtotal)}`,
      `Shipping: ${shipping}`,
      `*Total: ${rupees(subtotal + (site.shippingFee ?? 0))}*`,
      ...(paymentId ? [`Razorpay payment ID: ${paymentId}`] : []),
      "",
      "*Deliver to*",
      form.name,
      form.phone,
      `${form.address} - ${form.pincode}`,
      "",
      paymentId
        ? "Please confirm my order. Thank you!"
        : "Please confirm availability and share the payment details. Thank you!",
    ].join("\n");
  },
};
