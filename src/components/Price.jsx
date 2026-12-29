import { rupees } from "../lib/format";

export default function Price({ product }) {
  const { price, mrp } = product;
  if (!mrp || mrp <= price) return rupees(price);
  return (
    <>
      <span className="sr-only">Original price </span>
      <del className="font-normal text-mute mr-2">{rupees(mrp)}</del>
      <span className="sr-only">Now </span>
      <span className="font-semibold text-brand">{rupees(price)}</span>
    </>
  );
}
