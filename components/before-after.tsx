"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGsapReveal } from "@/lib/gsap-utils";
import { Badge } from "@/components/ui/badge";

export const BeforeAfter = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useGsapReveal("up");

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const position = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div ref={containerRef} className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <Badge className="bg-brand/10 text-brand px-4 py-1.5 rounded-full font-bold">The Transformation</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
              See the Safisha <span className="text-brand">Magic</span> in Action.
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              We don’t just clean—we restore your home to its peak condition. Our deep cleaning protocols reach the spots most services miss.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <p className="text-3xl font-extrabold text-slate-900">10,000+</p>
                <p className="text-slate-500 text-sm font-medium">Homes Transformed</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-extrabold text-slate-900">100%</p>
                <p className="text-slate-500 text-sm font-medium">Reclean Guarantee</p>
              </div>
            </div>
          </div>

          <div
            className="relative h-[450px] rounded-3xl overflow-hidden shadow-2xl cursor-col-resize select-none"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
          >
            {/* Before (Bottom Layer) */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')" }}
            >
               <div className="absolute inset-0 bg-black/20" />
               <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">Before</div>
            </div>

            {/* After (Top Layer - Clipped) */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')",
                clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
              }}
            >
               <div className="absolute top-6 right-6 bg-brand backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">After</div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-xl z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center">
                 <div className="flex gap-0.5">
                   <div className="w-1 h-4 bg-slate-300 rounded-full" />
                   <div className="w-1 h-4 bg-slate-300 rounded-full" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
