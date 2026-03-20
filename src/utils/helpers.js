export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price * 83); // USD to INR conversion
};

export const calculateTax = (amount, rate = 0.18) => {
  return amount * rate;
};

export const usdToInr = (usd) => Math.round(usd * 83);

export const truncate = (str, n) =>
  str?.length > n ? str.substr(0, n - 1) + '…' : str;

export const getRatingStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return { full, half, empty };
};