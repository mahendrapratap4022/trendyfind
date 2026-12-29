import { FiPhone } from "react-icons/fi";
import site from "../config/site";

export default function PhoneLink({ className = "" }) {
  return (
    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={`inline-flex items-center gap-2 hover:underline underline-offset-4 ${className}`}>
      <FiPhone size={15} aria-hidden="true" />
      <span className="sr-only">Call us on </span>
      {site.phone}
    </a>
  );
}
