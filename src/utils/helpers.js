// Format a number as a price string e.g. 109.95 → "$109.95"
export const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

// Calculate tax amount
export const calculateTax = (subtotal, rate = 0.1) =>
  Number((subtotal * rate).toFixed(2));

// Truncate a string to a max length
export const truncate = (str, max = 60) =>
  str.length > max ? str.slice(0, max) + '…' : str;
