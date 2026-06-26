import React, { useSyncExternalStore, memo } from 'react';
import { pricingStore } from '../utils/pricingStore';
import { calculatePrice, getCurrencySymbol } from '../utils/pricing';

const PriceText = memo(({ tier }) => {
  const { currency, isAnnual } = useSyncExternalStore(pricingStore.subscribe, pricingStore.getSnapshot);
  const symbol = getCurrencySymbol(currency);
  const price = calculatePrice(tier, currency, isAnnual);
  
  return (
    <span className="text-4xl font-bold font-mono text-oceanic">
      {symbol}{price}
    </span>
  );
});

const BillingToggle = memo(() => {
  const { isAnnual } = useSyncExternalStore(pricingStore.subscribe, pricingStore.getSnapshot);
  
  return (
    <div className="flex items-center gap-3">
      <span className={`text-sm font-medium ${!isAnnual ? 'text-oceanic' : 'text-nocturnal/60'}`}>Monthly</span>
      <button 
        type="button"
        role="switch"
        aria-checked={isAnnual}
        onClick={() => pricingStore.setIsAnnual(!isAnnual)}
        className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-mystic transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-forsythia focus:ring-offset-2"
      >
        <span className="sr-only">Use setting</span>
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-oceanic shadow ring-0 transition duration-200 ease-in-out ${isAnnual ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </button>
      <span className={`text-sm font-medium ${isAnnual ? 'text-oceanic' : 'text-nocturnal/60'}`}>
        Annual <span className="text-xs text-saffron bg-saffron/10 px-2 py-0.5 rounded-full ml-1">-20%</span>
      </span>
    </div>
  );
});

const CurrencySelect = memo(() => {
  const { currency } = useSyncExternalStore(pricingStore.subscribe, pricingStore.getSnapshot);
  
  return (
    <select 
      aria-label="Currency"
      value={currency}
      onChange={(e) => pricingStore.setCurrency(e.target.value)}
      className="bg-transparent border border-oceanic/20 rounded-md py-1 pl-3 pr-8 text-sm font-medium text-oceanic focus:outline-none focus:ring-2 focus:ring-forsythia"
    >
      <option value="USD">USD ($)</option>
      <option value="EUR">EUR (€)</option>
      <option value="INR">INR (₹)</option>
    </select>
  );
});

export default function Pricing() {
  const plans = [
    { name: 'Basic', tier: 'basic', desc: 'For individuals and small teams.', features: ['Up to 10k events/mo', 'Basic analytics', '48h support response'] },
    { name: 'Pro', tier: 'pro', desc: 'For scaling data pipelines.', features: ['Up to 100k events/mo', 'Advanced webhooks', '1h support response', 'Custom domain'], popular: true },
    { name: 'Enterprise', tier: 'enterprise', desc: 'For mission critical infrastructure.', features: ['Unlimited events', 'Dedicated infrastructure', '24/7 phone support', 'SLA guarantee'] },
  ];

  return (
    <section id="pricing" className="py-24 px-4 bg-arctic" aria-label="Pricing">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-mono font-bold text-oceanic mb-6">Simple, transparent pricing</h2>
          <p className="text-xl text-nocturnal/80 max-w-2xl mx-auto mb-10">No hidden fees. Scale your architecture without surprises.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <BillingToggle />
            <div className="w-px h-8 bg-oceanic/20 hidden sm:block"></div>
            <CurrencySelect />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <article 
              key={plan.tier}
              className={`
                relative p-8 rounded-3xl glass transition-all duration-300 ease-in-out hover:-translate-y-2
                ${plan.popular ? 'border-2 border-saffron bg-white/60 shadow-xl z-10 scale-[1.02]' : 'border border-oceanic/10 bg-white/30'}
              `}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-saffron text-oceanic text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">Most Popular</span>
                </div>
              )}
              
              <h3 className="text-2xl font-mono font-bold text-oceanic mb-2">{plan.name}</h3>
              <p className="text-nocturnal/80 mb-6 min-h-[48px]">{plan.desc}</p>
              
              <div className="mb-8 flex items-end gap-2">
                <PriceText tier={plan.tier} />
                <span className="text-nocturnal/60 mb-1">/mo</span>
              </div>
              
              <button className={`w-full py-3 px-4 rounded-xl font-medium transition-colors duration-150 ease-out mb-8 focus:outline-none focus:ring-2 focus:ring-offset-2 ${plan.popular ? 'bg-oceanic text-arctic hover:bg-nocturnal focus:ring-oceanic' : 'glass text-oceanic hover:bg-white/50 focus:ring-oceanic'}`}>
                Get {plan.name}
              </button>
              
              <ul className="space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="p-1 rounded-full bg-mystic text-oceanic">
                      <img src="/svgs/chevron-right.svg" alt="" aria-hidden="true" className="w-3 h-3" />
                    </div>
                    <span className="text-nocturnal text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
