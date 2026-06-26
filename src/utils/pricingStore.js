let state = {
  currency: 'USD',
  isAnnual: false
};

const listeners = new Set();

export const pricingStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return state;
  },
  setCurrency(currency) {
    state = { ...state, currency };
    listeners.forEach(l => l());
  },
  setIsAnnual(isAnnual) {
    state = { ...state, isAnnual };
    listeners.forEach(l => l());
  }
};
