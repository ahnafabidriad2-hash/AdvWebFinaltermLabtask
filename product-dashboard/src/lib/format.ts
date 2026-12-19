export function formatPrice(price: number | string) {
  return "$" + Number(price).toFixed(2);
}

export function formatTime(date: Date) {
  return date.toLocaleTimeString("en-GB");
}

// Inputs give text. An empty box becomes undefined, so Axios leaves the field out.
export function toNumber(text: string) {
  return text.trim() === "" ? undefined : Number(text);
}
