export function formatMoney(amount, currency = 'IDR') {
  const n = Number(amount);
  const num = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(n);
  return `${currency} ${num}`;
}

export function formatDate(dateStr) {
  const [y, m, d] = String(dateStr).slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}