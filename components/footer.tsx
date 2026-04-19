"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import Image from "next/image";

import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6 col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-green-100 flex items-center justify-center">
                <Image src="/images/logo.png" alt="Logo" width={36} height={36} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                Safisha
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Kenya&apos;s premium cleaning service. We combine technology with professional care to give you a spotless home every time.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<FaInstagram className="w-5 h-5" />} />
              <SocialIcon icon={<FaFacebook className="w-5 h-5" />} />
              <SocialIcon icon={<FaTwitter className="w-5 h-5" />} />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <FooterLink href="#services">Services</FooterLink>
              <FooterLink href="#how-it-works">How It Works</FooterLink>
              <FooterLink href="#testimonials">Testimonials</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Legal</h4>
            <ul className="space-y-4">
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms of Service</FooterLink>
              <FooterLink href="#">Insurance Details</FooterLink>
              <FooterLink href="#">Refund Policy</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                <Phone className="w-4 h-4 text-brand" /> +254 700 000 000
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                <Mail className="w-4 h-4 text-brand" /> hello@safisha.com
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                <MapPin className="w-4 h-4 text-brand" /> Kilimani, Nairobi
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
            © 2026 Safisha Cleaning Services. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 font-medium">
            Designed for excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
  <button className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-brand hover:text-white hover:border-brand transition-all">
    {icon}
  </button>
);

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <Link href={href} className="text-sm text-slate-500 hover:text-brand font-medium transition-colors">
      {children}
    </Link>
  </li>
);
