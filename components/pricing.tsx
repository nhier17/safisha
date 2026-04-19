'use client';

import { Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
    {
        name: 'Standard',
        price: '2,500',
        period: 'per visit',
        desc: 'Perfect for maintaining a clean and tidy everyday home.',
        features: [
            'Up to 2 bedrooms',
            'Living room & kitchen',
            '1 bathroom',
            'Dusting & vacuuming',
            'Mopping floors',
            'Trash removal',
        ],
        cta: 'Book Standard',
        highlight: false,
    },
    {
        name: 'Premium',
        price: '4,800',
        period: 'per visit',
        desc: 'Our most popular plan for families who want a thoroughly clean home.',
        features: [
            'Up to 4 bedrooms',
            'All living areas & kitchen',
            '2 bathrooms',
            'Inside fridge & microwave',
            'Window sills & blinds',
            'Laundry fold (optional)',
            'Priority scheduling',
        ],
        cta: 'Book Premium',
        highlight: true,
    },
    {
        name: 'Deep Clean',
        price: '7,500',
        period: 'per visit',
        desc: 'A comprehensive top-to-bottom clean for move-ins, move-outs, or resets.',
        features: [
            'Entire home (any size)',
            'All appliances interior',
            'Grout & tile scrubbing',
            'Walls & baseboards',
            'Inside all cabinets',
            'Balcony & outdoor areas',
            'Same-day booking available',
        ],
        cta: 'Book Deep Clean',
        highlight: false,
    },
];

export const Pricing = () => {
    return (
        <section className="py-20 bg-white" id="pricing">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-14 reveal">
          <span className="inline-block bg-teal-50 text-teal-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Transparent Pricing
          </span>
                    <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
                        Simple, honest pricing
                    </h2>
                    <p className="text-slate-500 text-lg max-w-xl mx-auto">
                        Starting from <span className="font-bold text-teal-600">KSh 2,500</span> per visit.
                        No hidden fees, no surprises — just a sparkling clean home.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    {plans.map((plan, i) => (
                        <div
                            key={plan.name}
                            className={`reveal relative rounded-3xl p-8 flex flex-col transition-all duration-300 ${
                                plan.highlight
                                    ? 'bg-gradient-to-br from-teal-600 to-emerald-600 text-white shadow-2xl shadow-teal-900/30 scale-105'
                                    : 'bg-white border border-slate-200 hover:shadow-xl hover:-translate-y-1'
                            }`}
                            style={{ transitionDelay: `${i * 0.1}s` }}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                    MOST POPULAR
                  </span>
                                </div>
                            )}

                            <div className="mb-6">
                                <p className={`text-sm font-semibold uppercase tracking-wide mb-2 ${plan.highlight ? 'text-teal-100' : 'text-teal-600'}`}>
                                    {plan.name}
                                </p>
                                <div className="flex items-end gap-2 mb-2">
                                    <span className={`text-sm font-medium ${plan.highlight ? 'text-teal-100' : 'text-slate-500'}`}>KSh</span>
                                    <span className={`text-5xl font-bold ${plan.highlight ? 'text-white' : 'text-slate-800'}`}>
                    {plan.price}
                  </span>
                                </div>
                                <p className={`text-sm ${plan.highlight ? 'text-teal-100' : 'text-slate-500'}`}>{plan.period}</p>
                                <p className={`text-sm mt-3 leading-relaxed ${plan.highlight ? 'text-white/80' : 'text-slate-500'}`}>
                                    {plan.desc}
                                </p>
                            </div>

                            <ul className="space-y-3 mb-8 flex-grow">
                                {plan.features.map((f) => (
                                    <li key={f} className="flex items-start gap-3">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                                            plan.highlight ? 'bg-white/20' : 'bg-teal-50'
                                        }`}>
                                            <Check className={`w-3 h-3 ${plan.highlight ? 'text-white' : 'text-teal-600'}`} />
                                        </div>
                                        <span className={`text-sm ${plan.highlight ? 'text-white/90' : 'text-slate-600'}`}>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`rounded-full w-full font-semibold group transition-all ${
                                    plan.highlight
                                        ? 'bg-white text-teal-700 hover:bg-teal-50 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                                        : 'bg-teal-600 text-white hover:bg-teal-700 hover:-translate-y-0.5 hover:shadow-md'
                                }`}
                            >
                                <a href="#quote">
                                    {plan.cta}
                                </a>
                            </Button>
                        </div>
                    ))}
                </div>

                <p className="text-center text-slate-400 text-sm mt-8 reveal">
                    Need something custom? <a href="#quote" className="text-teal-600 font-medium hover:underline">Get a tailored quote</a> — no obligation.
                </p>
            </div>
        </section>
    );
}
