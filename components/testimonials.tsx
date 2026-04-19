"use client";

import { useGsapReveal } from "@/lib/gsap-utils";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Wanjiku",
    role: "Busy Professional",
    content: "Safisha has been a lifesaver. I used to spend my entire weekend cleaning, but now I can actually relax with my family. Their attention to detail is unmatched.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "David Maina",
    role: "Airbnb Host",
    content: "The reliability is what keeps me coming back. For my Airbnb business, consistency is everything. They never miss a spot and are always on time.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=david"
  },
  {
    name: "Anita Omondi",
    role: "Mother of Two",
    content: "Finally, a service I trust with my home! The cleaners are professional, background-checked, and incredibly thorough. Highly recommend the deep clean.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=anita"
  }
];

export const Testimonials = () => {
  const headerRef = useGsapReveal("up");

  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div ref={headerRef} className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Loved by homeowners like you.
          </h2>
          <p className="text-slate-500 text-lg">Don’t just take our word for it—listen to our community.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <TestimonialCard key={idx} testimonial={t} index={idx} />
          ))}
        </div>

        {/* Urgency Section */}
        <div className="mt-24 bg-brand rounded-[40px] p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-brand/20">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
           <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold animate-pulse">
                🔥 Only 4 slots left for this week in your area!
              </div>
              <h3 className="text-3xl md:text-4xl font-bold max-w-2xl mx-auto leading-tight">
                Ready to experience the Safisha difference? Book now and get 10% off your first clean.
              </h3>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <button className="bg-white text-brand px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all active:scale-95">
                  Claim My Discount
                </button>
                <button className="bg-transparent border border-white/30 hover:bg-white/10 px-8 py-4 rounded-full font-bold text-lg transition-all">
                  See Pricing
                </button>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ testimonial, index }: { testimonial: any, index: number }) => {
  const cardRef = useGsapReveal("up", index * 0.1);

  return (
    <Card ref={cardRef} className="border-none shadow-xl rounded-3xl bg-white relative overflow-visible">
      <CardContent className="p-8 pt-12">
        <div className="absolute -top-6 left-8 w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-lg shadow-brand/20">
          <Quote className="w-6 h-6 text-white fill-current" />
        </div>
        
        <div className="flex text-amber-400 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>

        <p className="text-slate-600 italic mb-8 leading-relaxed">
          "{testimonial.content}"
        </p>

        <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
          <img 
            src={testimonial.avatar} 
            alt={testimonial.name} 
            className="w-12 h-12 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
          <div>
            <p className="font-bold text-slate-900">{testimonial.name}</p>
            <p className="text-xs text-slate-500 font-medium">{testimonial.role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
