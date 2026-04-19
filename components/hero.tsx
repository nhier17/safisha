"use client";

import { Button } from "@/components/ui/button";
import { QuoteForm } from "@/components/quote-form";
import { Badge } from "@/components/ui/badge";
import { Star, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { useGsapReveal } from "@/lib/gsap-utils";
import Image from "next/image";

export const Hero = () => {
  const contentRef = useGsapReveal("left");

  return (
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900">
        <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
            style={{
              backgroundImage:
                  'url(https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-teal-950/80 to-slate-900/60" />

        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-teal-500/10 blur-3xl animate-float" />
          <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl animate-float animation-delay-400" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-white/90 text-sm font-medium">Trusted by 2,400+ happy homes</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-white mb-6 animate-fade-in-up animation-delay-100">
              A Spotless Home,{' '}
              <span className="text-gradient">Effortlessly</span>{' '}
              Delivered
            </h1>

            <p className="text-lg sm:text-xl text-white/75 leading-relaxed mb-8 max-w-xl animate-fade-in-up animation-delay-200">
              Professional, background-checked cleaners arrive on time, every time.
              Sit back and enjoy your sparkling home — we handle the rest.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-fade-in-up animation-delay-300">
              <Button
                  size="lg"
                  className="bg-teal-500 hover:bg-teal-400 text-white text-base font-semibold rounded-full px-8 py-6 shadow-xl shadow-teal-900/40 hover:shadow-2xl hover:-translate-y-1 transition-all group"
              >
                <a href="#quote">
                  Book a Cleaning
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                  variant="outline"
                  size="lg"
                  className="border-white/40  hover:bg-white/10 hover:border-white/60 text-base rounded-full px-8 py-6 backdrop-blur-sm transition-all"
              >
                <a href="#quote">Get a Free Quote</a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 animate-fade-in-up animation-delay-400">
              {[
                'Background-checked professionals',
                'Insured & bonded',
                '100% satisfaction guarantee',
              ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                    <span className="text-white/80 text-sm font-medium">{item}</span>
                  </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block animate-fade-in-right animation-delay-300">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-black/50 animate-float">
                <img
                    src="https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Professional cleaner at work"
                    className="w-full h-[520px] object-cover"
                />
                <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10" />
              </div>

              <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-xl border border-white/20 animate-scale-in animation-delay-600">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">100% Secure</p>
                    <p className="text-slate-500 text-xs">Fully vetted & insured</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 glass rounded-2xl p-4 shadow-xl border border-white/20 animate-scale-in animation-delay-500">
                <div className="text-center">
                  <p className="text-2xl font-bold text-teal-600">4.9</p>
                  <div className="flex gap-0.5 my-1 justify-center">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-xs">2,400+ reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="white"/>
          </svg>
        </div>
      </section>
  );
};
