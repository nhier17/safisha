"use client";

import { useGsapReveal } from "@/lib/gsap-utils";
import {CheckCircle2, UserPlus, Sparkles, ClipboardList} from "lucide-react";

const steps = [
  {
    title: "Book Online",
    description: "Select your preferred date and time. Get an instant quote in seconds.",
    icon: <ClipboardList className="w-12 h-12" />,
  },
  {
    title: "We Clean",
    description: "Our background-checked professional arrives and transforms your space.",
    icon: <Sparkles className="w-12 h-12" />,
  },
  {
    title: "You Relax",
    description: "Enjoy your spotless home. 100% satisfaction guaranteed or we reclean.",
    icon: <CheckCircle2 className="w-12 h-12" />,
  },
];

export const HowItWorks = () => {
  const headerRef = useGsapReveal("up");

  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div ref={headerRef} className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            How it works
          </h2>
          <p className="text-slate-500 text-lg">Spotless results in three simple steps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-16 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-24 left-1/2 -translate-x-1/2 w-2/3 h-px border-t border-dashed border-slate-200 -z-10" />
          
          {steps.map((step, idx) => (
            <StepItem key={idx} step={step} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StepItem = ({ step, index }: { step: any, index: number }) => {
  const itemRef = useGsapReveal("up", index * 0.2);

  return (
    <div ref={itemRef} className="flex flex-col items-center text-center space-y-6 group">
      <div className="relative">
        <div className="w-24 h-24 bg-white shadow-xl rounded-3xl flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white transition-all duration-500 group-hover:scale-110">
          {step.icon}
        </div>
        <div className="absolute -top-3 -right-3 w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg border-4 border-white">
          {index + 1}
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-bold text-slate-900">{step.title}</h3>
        <p className="text-slate-500 leading-relaxed max-w-xs">
          {step.description}
        </p>
      </div>
    </div>
  );
};
