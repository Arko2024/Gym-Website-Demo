import { Container } from './Container'

type PricingProps = {
  onOpenLeadModal: () => void
}

const PLANS = [
  {
    name: 'Base Camp',
    price: '₹999',
    period: '/mo',
    features: ['Unlimited Gym Access', 'Locker & Shower Facility', 'General Orientation'],
    cta: 'Join Now',
    primary: false,
  },
  {
    name: 'Titan Pro',
    price: '₹1999',
    period: '/mo',
    badge: 'The War Room Choice',
    features: ['All Base Camp Features', 'Customized Diet Chart', 'Steam Bath Access', 'Guest Passes (2/mo)'],
    cta: 'Get Started',
    primary: true,
  },
  {
    name: 'Elite Forces',
    price: '₹3499',
    period: '/mo',
    features: ['1-on-1 Personal Training', 'Physiotherapy Sessions', 'Exclusive IronPulse Kit'],
    cta: 'Join Elite',
    primary: false,
  },
]

export function Pricing({ onOpenLeadModal }: PricingProps) {
  return (
    <section className="section-spacing bg-surface-dark/30" id="pricing">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl md:text-5xl font-black uppercase italic">Pick Your Arsenal</h2>
          <p className="text-slate-400 mt-4">No hidden costs. Pure value.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative glass-card p-10 rounded-2xl flex flex-col h-full ${
                plan.primary
                  ? 'border-primary transform scale-105 neon-glow bg-surface-dark rounded-3xl'
                  : 'border-white/5'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest italic shadow-lg">
                  {plan.badge}
                </div>
              )}
              <h3
                className={`text-xl font-black uppercase italic ${plan.primary ? 'text-white text-2xl' : 'text-slate-200'}`}
              >
                {plan.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className={`font-black italic ${plan.primary ? 'text-5xl text-white' : 'text-4xl text-white'}`}>
                  {plan.price}
                </span>
                <span className={plan.primary ? 'text-slate-300' : 'text-slate-500'}>{plan.period}</span>
              </div>
              <ul className="mt-8 space-y-4 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-center gap-3 text-sm ${plan.primary ? 'text-white' : 'text-slate-300'}`}
                  >
                    <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onOpenLeadModal}
                className={`w-full mt-10 py-4 rounded-xl font-bold transition-all text-center uppercase tracking-widest ${
                  plan.primary
                    ? 'py-5 bg-primary hover:bg-primary-dark text-white shadow-xl text-lg'
                    : 'border border-primary text-primary hover:bg-primary hover:text-white'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
