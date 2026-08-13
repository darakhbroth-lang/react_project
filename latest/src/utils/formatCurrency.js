
export function formatCurrency(amount, currency = 'USD', locale = 'en-US') {
  const numericAmount = Number(amount);

  if (isNaN(numericAmount)) {
    return '$0.00';
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericAmount);
}

export default formatCurrency;