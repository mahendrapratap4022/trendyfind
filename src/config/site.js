// SHOP SETTINGS. Everything on the site reads its details from this file.

const site = {
  name: "Trendy Find Co.",
  tagline: "A wearable work of art",
  url: "https://trendyfind.co", // used for product links inside WhatsApp messages
  instagram: "https://www.instagram.com/trendyfindco/",
  instagramHandle: "@trendyfindco",

  // Country code + number, digits only.
  whatsappNumber: "918431287925",

  // Shown in the header and footer. Tapping it starts a call.
  phone: "+91 84312 87925",

  // Shipping in rupees, charged once per order (0 = free).
  // null = "confirmed on WhatsApp".
  shippingFee: null,

  // Razorpay Key ID (rzp_test_... or rzp_live_...). Never put the Key Secret here.
  // The "Pay online" button appears only when this AND shippingFee are set.
  // Read the Payments section of README.md before using a live key.
  razorpayKeyId: "",
};

export const onlinePaymentReady = Boolean(site.razorpayKeyId) && site.shippingFee !== null;

export default site;
