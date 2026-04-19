"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Bath, Square, MapPin, ArrowRight, Sparkles } from "lucide-react";
import { useGsapReveal } from "@/lib/gsap-utils";

export const QuoteForm = () => {
  const [rooms, setRooms] = useState(1);
  const [bathrooms, setBathrooms] = useState(1);
  const containerRef = useGsapReveal("up");

  const basePrice = 2500;
  const estimatedPrice = basePrice + (rooms - 1) * 500 + (bathrooms - 1) * 300;

  return (
    <div ref={containerRef} className="max-w-md mx-auto">
      <Card className="border-none shadow-2xl bg-white/90 backdrop-blur-sm overflow-hidden rounded-3xl">
        <div className="bg-brand p-6 text-white">
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6" /> Get Instant Quote
          </CardTitle>
          <p className="text-white/80 text-sm mt-1">Book your spot in under 60 seconds</p>
        </div>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-700 font-semibold flex items-center gap-2">
                  <Home className="w-4 h-4 text-brand" /> Rooms
                </Label>
                <div className="flex items-center border rounded-xl overflow-hidden">
                  <button 
                    onClick={() => setRooms(Math.max(1, rooms - 1))}
                    className="p-2 px-3 hover:bg-slate-50 transition-colors"
                  >-</button>
                  <span className="flex-1 text-center font-medium">{rooms}</span>
                  <button 
                    onClick={() => setRooms(rooms + 1)}
                    className="p-2 px-3 hover:bg-slate-50 transition-colors"
                  >+</button>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-slate-700 font-semibold flex items-center gap-2">
                  <Bath className="w-4 h-4 text-brand" /> Bathrooms
                </Label>
                <div className="flex items-center border rounded-xl overflow-hidden">
                  <button 
                    onClick={() => setBathrooms(Math.max(1, bathrooms - 1))}
                    className="p-2 px-3 hover:bg-slate-50 transition-colors"
                  >-</button>
                  <span className="flex-1 text-center font-medium">{bathrooms}</span>
                  <button 
                    onClick={() => setBathrooms(bathrooms + 1)}
                    className="p-2 px-3 hover:bg-slate-50 transition-colors"
                  >+</button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-slate-700 font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand" /> Neighborhood
              </Label>
              <Input 
                placeholder="e.g. Kilimani, Westlands" 
                className="rounded-xl border-slate-200 focus:ring-brand focus:border-brand h-12"
              />
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-end justify-between mb-4">
                <span className="text-slate-500 text-sm font-medium">Estimated Total</span>
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  <span className="text-brand text-lg mr-1">KSh</span>
                  {estimatedPrice.toLocaleString()}
                </span>
              </div>
              <Button className="w-full h-14 rounded-2xl bg-brand hover:bg-brand/90 text-white font-bold text-lg shadow-xl shadow-brand/20 group transition-all duration-300 active:scale-95">
                Book My Cleaning
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          <p className="text-center text-[10px] text-slate-400 font-medium uppercase tracking-widest">
            100% Satisfaction Guaranteed
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
