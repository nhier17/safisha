"use client";

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { HowItWorks } from "@/components/how-it-works";
import { BeforeAfter } from "@/components/before-after";
import { Testimonials } from "@/components/testimonials";
import { Footer } from "@/components/footer";
import {Pricing} from "@/components/pricing";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <BeforeAfter />
        <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}
