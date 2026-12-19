export function formatCurrency(amount: number, currencyCode = 'NGN', locale = 'en') {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currencyCode} ${new Intl.NumberFormat('en').format(amount)}`;
  }
}