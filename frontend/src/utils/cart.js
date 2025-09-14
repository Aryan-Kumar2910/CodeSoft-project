export function addToLocalCart(product, qty = 1) {
  const stored = JSON.parse(localStorage.getItem('cart') || '[]');
  const idx = stored.findIndex(i => i._id === product._id);
  if (idx > -1) stored[idx].qty = (stored[idx].qty || 1) + qty;
  else stored.push({ ...product, qty });
  localStorage.setItem('cart', JSON.stringify(stored));
  return stored;
}

export function loadLocalCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}
