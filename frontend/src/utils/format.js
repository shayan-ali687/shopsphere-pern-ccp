export function formatPrice(price) {
  return `Rs. ${Number(price).toLocaleString("en-PK", {
    maximumFractionDigits: 0,
  })}`;
}
