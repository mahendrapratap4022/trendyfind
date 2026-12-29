# Trendy Find Co.

Storefront for trendyfind.co. React, Vite and Tailwind CSS. Based on the structure of
[BigbullSneakerHouse](https://github.com/harishcsha/BigbullSneakerHouse).

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static site in dist/

The build writes a real HTML page for every product and category, plus `sitemap.xml`,
`robots.txt` and `404.html`. Titles and descriptions are in `src/lib/seo.js`.

Each product also needs a sharing photo at `public/og/<product-id>.jpg`.

## What to edit

| What | Where |
| --- | --- |
| WhatsApp number, shipping fee, Razorpay key | `src/config/site.js` |
| Products, prices, sizes | `src/data/products.js` |
| Product photos | `public/products/` |
| WhatsApp messages | `src/lib/whatsapp.js` |
| Exchange, return and delivery policy | `src/pages/OrderingInfo.jsx` |

**Adding kurtis:** add photos to `public/products/`, then add entries with
`category: "kurtis"` in `products.js`. The "coming soon" page is replaced automatically.
Also remove the "Kurtis are next" section in `src/pages/Home.jsx`.

## Payments

By default, orders go to WhatsApp and you collect payment yourself.

Setting `razorpayKeyId` and `shippingFee` in `site.js` adds a "Pay online" button. Use only
a **test** key for now. Before taking real money, add a small backend that:

1. Works out the amount from the product list and creates a Razorpay order. The browser's
   amount can be changed by the customer.
2. Verifies the payment signature with the Key Secret, which must never be in this code.
3. Receives Razorpay webhooks and saves the order, so none are lost if the tab closes.
