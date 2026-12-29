import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FiLock } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import site, { onlinePaymentReady } from "../config/site";
import { rupees } from "../lib/format";
import { messages, whatsappLink } from "../lib/whatsapp";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", error: "Enter your name.", valid: (v) => v.length > 1 },
  { name: "phone", label: "Mobile number", type: "tel", autoComplete: "tel", error: "Enter a 10-digit Indian mobile number.", valid: (v) => /^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")) },
  { name: "address", label: "Address with city and state", autoComplete: "street-address", multiline: true, error: "Enter your full delivery address.", valid: (v) => v.length > 9 },
  { name: "pincode", label: "PIN code", inputMode: "numeric", maxLength: 6, autoComplete: "postal-code", error: "Enter a 6-digit PIN code.", valid: (v) => /^[1-9]\d{5}$/.test(v) },
];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", phone: "", address: "", pincode: "" });
  const [errors, setErrors] = useState({});
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");

  const total = subtotal + (site.shippingFee ?? 0);
  const form = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));

  const validate = () => {
    const found = Object.fromEntries(fields.filter((f) => !f.valid(form[f.name])).map((f) => [f.name, f.error]));
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) document.getElementById(first.name)?.focus();
    return !first;
  };

  const orderOnWhatsApp = (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.open(whatsappLink(messages.order({ items, form, subtotal })), "_blank", "noopener");
  };

  const payOnline = async () => {
    if (!validate()) return;
    setPayError("");
    setPaying(true);
    const loaded = await loadRazorpayScript();
    setPaying(false);
    if (!loaded) {
      setPayError("Couldn't load the payment page. Check your connection, or order on WhatsApp.");
      return;
    }
    // This has no server-side order or signature check. See README.md.
    const rzp = new window.Razorpay({
      key: site.razorpayKeyId,
      amount: total * 100, // paise
      currency: "INR",
      name: site.name,
      description: items.map((i) => `${i.name} ${i.size} x${i.quantity}`).join(", ").slice(0, 250),
      prefill: { name: form.name, contact: form.phone },
      notes: {
        items: items.map((i) => `${i.name} ${i.size} x${i.quantity}`).join(", ").slice(0, 250),
        address: `${form.address} - ${form.pincode}`.slice(0, 250),
      },
      theme: { color: "#D80000" },
      handler: ({ razorpay_payment_id: paymentId }) => {
        const message = messages.order({ items, form, subtotal, paymentId });
        navigate("/order-confirmed", { state: { paymentId, message } });
        clearCart();
      },
      modal: { ondismiss: () => setPayError("Payment was cancelled. Your bag is still here.") },
    });
    rzp.on("payment.failed", () => setPayError("Payment failed. Try again, or order on WhatsApp."));
    rzp.open();
  };

  if (items.length === 0) {
    return (
      <div className="wrap py-24 text-center">
        <h1 className="font-display text-4xl">Your bag is empty</h1>
        <p className="text-mute mt-3 mb-8">Add something you love, then come back to check out.</p>
        <Link to="/shop" className="btn-primary">Browse the shop</Link>
      </div>
    );
  }

  return (
    <div className="wrap pt-10 sm:pt-14 pb-24">
      <h1 className="font-display text-4xl sm:text-5xl mb-10">Checkout</h1>

      <div className="grid lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16">
        <form onSubmit={orderOnWhatsApp} noValidate>
          <h2 className="font-semibold text-xl mb-5">Where should we send it?</h2>
          <div className="space-y-5">
            {fields.map(({ name, label, multiline, error: _e, valid: _v, ...input }) => {
              const Tag = multiline ? "textarea" : "input";
              return (
                <div key={name}>
                  <label htmlFor={name} className="block font-medium mb-1.5">{label}</label>
                  <Tag
                    {...input}
                    id={name}
                    name={name}
                    rows={multiline ? 3 : undefined}
                    value={values[name]}
                    onChange={(e) => {
                      setValues({ ...values, [name]: e.target.value });
                      setErrors({ ...errors, [name]: undefined });
                    }}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `${name}-error` : undefined}
                    className={`field ${name === "pincode" ? "sm:!w-48" : ""}`}
                  />
                  {errors[name] && <p id={`${name}-error`} className="text-brand mt-1.5">{errors[name]}</p>}
                </div>
              );
            })}
          </div>

          <div className="mt-8 space-y-3">
            {payError && <p role="alert" className="text-brand">{payError}</p>}
            {onlinePaymentReady && (
              <button type="button" onClick={payOnline} disabled={paying} className="btn-primary w-full">
                <FiLock size={16} /> {paying ? "Loading…" : `Pay ${rupees(total)} online`}
              </button>
            )}
            <button type="submit" className="btn-whatsapp w-full">
              <FaWhatsapp size={20} /> Order on WhatsApp
            </button>
            <p className="text-mute">
              WhatsApp opens with your order filled in. Press send, and we'll reply to confirm
              availability{site.shippingFee === null && ", shipping"} and payment. You don't pay anything on this step.
            </p>
          </div>
        </form>

        <section className="bg-mist p-5 sm:p-6 self-start">
          <h2 className="font-semibold text-xl mb-5">Your order</h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.lineId} className="flex gap-4">
                <img src={item.image} alt="" className="w-16 h-20 object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-mute text-sm">Size {item.size}, qty {item.quantity}</p>
                </div>
                <p>{rupees(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <dl className="border-t border-[#d3cccd] mt-5 pt-4 space-y-2">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{rupees(subtotal)}</dd></div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{site.shippingFee === null ? "Confirmed on WhatsApp" : site.shippingFee === 0 ? "Free" : rupees(site.shippingFee)}</dd>
            </div>
            <div className="flex justify-between font-semibold text-lg pt-2">
              <dt>Total</dt>
              <dd>{rupees(total)}{site.shippingFee === null && " + shipping"}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
