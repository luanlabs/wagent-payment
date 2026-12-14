import BN from './BN';

const formatOrderAmount = (amount: string, currency: string, count = 1): string => {
  const value = BN(amount).times(count).shiftedBy(-7);
  const decimals = Math.max(2, value.decimalPlaces() ?? 0);
  const formatted = value.toFormat(decimals);

  return currency.toLowerCase() === 'usd' ? `$${formatted}` : `${formatted} ${currency.toUpperCase()}`;
};

export default formatOrderAmount;
