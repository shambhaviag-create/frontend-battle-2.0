export const pricingMatrix = {
  tiers: {
    basic: { baseRate: 29 },
    pro: { baseRate: 79 },
    enterprise: { baseRate: 199 }
  },
  regionalTariffs: {
    USD: { symbol: '$', multiplier: 1 },
    EUR: { symbol: '€', multiplier: 0.92 },
    INR: { symbol: '₹', multiplier: 83 }
  },
  annualDiscountMultiplier: 0.8
};

export function calculatePrice(tier, currency, isAnnual) {
  const base = pricingMatrix.tiers[tier].baseRate;
  const tariff = pricingMatrix.regionalTariffs[currency].multiplier;
  const rawPrice = base * tariff;
  const finalPrice = isAnnual ? rawPrice * pricingMatrix.annualDiscountMultiplier : rawPrice;
  
  if (currency === 'INR') {
    return Math.round(finalPrice).toLocaleString('en-IN');
  }
  return (Math.round(finalPrice * 100) / 100).toFixed(2);
}

export function getCurrencySymbol(currency) {
  return pricingMatrix.regionalTariffs[currency].symbol;
}
