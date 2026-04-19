'use client';

import { Brush, Zap, Truck, Building2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Brush,
    title: 'Regular Cleaning',
    desc: 'Keep your home consistently fresh with our scheduled weekly or bi-weekly cleaning visits tailored to your lifestyle.',
    features: ['Dusting & vacuuming', 'Mopping floors', 'Bathroom sanitizing', 'Kitchen wipe-down'],
    tag: 'Most Popular',
    color: 'from-teal-500 to-emerald-500',
    bg: 'bg-teal-50',
    iconColor: 'text-teal-600',
  },
  {
    icon: Zap,
    title: 'Deep Cleaning',
    desc: 'A thorough top-to-bottom treatment that leaves every corner sparkling — ideal for seasonal refreshes or first-time cleans.',
    features: ['Inside appliances', 'Grout scrubbing', 'Blind & shutter cleaning', 'Baseboards & vents'],
    tag: 'Thorough',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Truck,
    title: 'Move-In / Move-Out',
    desc: 'Starting fresh or leaving a place spotless. Our comprehensive move cleaning ensures every surface is pristine.',
    features: ['Empty unit cleaning', 'Cabinet interiors', 'Window cleaning', 'Wall wipe-downs'],
    tag: 'Stress-free',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    icon: Building2,
    title: 'Office Cleaning',
    desc: 'Professional commercial cleaning that creates a productive, welcoming workspace your team and clients will appreciate.',
    features: ['Desk & workstation cleaning', 'Shared area sanitizing', 'Restroom maintenance', 'Trash removal'],
    tag: 'Commercial',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
];

export const Services = () => {
  return (
      <section className="py-20 bg-slate-50" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14 reveal">
          <span className="inline-block bg-teal-50 text-teal-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
            Our Services
          </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
              Cleaning for every need
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Whether it's a quick tidy-up or a complete deep clean, we've got a service that fits perfectly.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
                <div
                    key={service.title}
                    className="reveal group relative bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border border-slate-100 hover:border-transparent hover:-translate-y-2 transition-all duration-300 flex flex-col"
                    style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                       style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
                  />

                  <div className="mb-5">
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${service.bg} ${service.iconColor} mb-4`}>
                  {service.tag}
                </span>
                    <div className={`w-12 h-12 rounded-2xl ${service.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <service.icon className={`w-6 h-6 ${service.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
                  </div>

                  <ul className="space-y-2 mt-auto mb-6">
                    {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                          <div className={`w-1.5 h-1.5 rounded-full ${service.iconColor} bg-current shrink-0`} />
                          {f}
                        </li>
                    ))}
                  </ul>

                  <a
                      href="#quote"
                      className={`flex items-center gap-1.5 text-sm font-semibold ${service.iconColor} hover:gap-2.5 transition-all`}
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
            ))}
          </div>
        </div>
      </section>
  );
}
