import { Link, Navigate, useLocation } from "react-router-dom";
import WhatsAppButton from "../components/WhatsAppButton";

export default function OrderConfirmed() {
  const { state } = useLocation();
  if (!state?.paymentId) return <Navigate to="/shop" replace />;

  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="font-display text-4xl sm:text-5xl">Thank you!</h1>
      <p className="mt-5">
        Your payment was submitted. Payment ID: <strong className="break-all">{state.paymentId}</strong>
      </p>
      <p className="text-mute mt-3 mb-8">Send us your order on WhatsApp so we can confirm it and share delivery updates.</p>
      <div className="flex flex-wrap gap-3 justify-center">
        <WhatsAppButton message={state.message} label="Send my order" />
        <Link to="/shop" className="btn-outline">Keep shopping</Link>
      </div>
    </div>
  );
}
