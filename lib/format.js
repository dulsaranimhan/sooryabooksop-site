export function money(n) {
  return "Rs. " + Number(n).toLocaleString("en-US");
}

export function percentOff(price, was) {
  if (!was || was <= price) return 0;
  return Math.round(((was - price) / was) * 100);
}
