import WhatsAppButton from "../components/WhatsAppButton";
import { onlinePaymentReady } from "../config/site";
import { messages } from "../lib/whatsapp";

// TODO: add your exchange, return and delivery-time policy here.
const sections = [
  ["How to order", "Add pieces to your bag, fill in your address at checkout and send us the order on WhatsApp. We'll reply to confirm that your piece and size are available."],
  ["Payment", onlinePaymentReady
    ? "Pay online through Razorpay at checkout, or order on WhatsApp and we'll share payment details there."
    : "We share payment details on WhatsApp after confirming your order. Nothing is charged on this website."],
  ["Shipping", "Prices don't include shipping. We confirm the shipping cost for your address before you pay."],
  ["Exchanges and returns", "Please ask us on WhatsApp before you order, and we'll explain what applies to your piece."],
];

export default function OrderingInfo() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display text-4xl sm:text-5xl">Ordering and shipping</h1>
      <div className="mt-10 space-y-8">
        {sections.map(([title, text]) => (
          <section key={title}>
            <h2 className="font-semibold text-xl">{title}</h2>
            <p className="mt-2 leading-relaxed">{text}</p>
          </section>
        ))}
      </div>
      <WhatsAppButton message={messages.support()} label="Ask us on WhatsApp" className="mt-10" />
    </div>
  );
}
