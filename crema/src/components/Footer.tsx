import React from 'react';
import { MapPin, Phone, Clock, Facebook, Instagram, MessageCircle, Heart, ArrowUp, ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Specialty Menu', href: '#menu' },
    { label: 'Our Story', href: '#story' },
    { label: 'Customer Favourites', href: '#featured' },
    { label: 'Photo Gallery', href: '#gallery' },
    { label: 'Café Atmosphere', href: '#experience' },
    { label: 'Guest Reviews', href: '#reviews' },
    { label: 'Location & Hours', href: '#contact' },
  ];

  return (
    <footer className="bg-[#16425B] text-white pt-16 pb-12 relative overflow-hidden border-t border-[#235875]">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#92C4DD]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-[#235875]">
          {/* Brand Info (Col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#92C4DD] flex items-center justify-center text-[#16425B] shadow-sm">
                <span className="font-script text-xl font-bold pt-0.5">C&Co</span>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-white block leading-none">
                  Crema & Co.
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#92C4DD] font-semibold mt-1 block">
                  Specialty Coffee • Dhaka
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#D1E6F2] leading-relaxed max-w-sm">
              “Coffee, comfort & little moments.” A quiet, artisanal haven on Level 3 of Hena Suvastu Skyline on Gulshan Avenue.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-2">
              <a
                id="footer-instagram-link"
                href="https://www.instagram.com/crema_andco?igsi=dTNudjhicXI0c2tl"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#E1306C] hover:text-white text-white flex items-center justify-center transition-colors"
                title="Crema & Co. Instagram Profile (@crema_andco)"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                id="footer-facebook-link"
                href="https://www.facebook.com/share/1AnYRH5B3d/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1877F2] hover:text-white text-white flex items-center justify-center transition-colors"
                title="Crema & Co. Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                id="footer-whatsapp-link"
                href="https://wa.me/8801711000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#25D366] hover:text-white text-white flex items-center justify-center transition-colors"
                title="WhatsApp Inquiries"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                id="footer-maps-link"
                href="https://maps.google.com/?q=Hena+Suvastu+Skyline+55+Gulshan+Avenue+Dhaka"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#92C4DD] hover:text-[#16425B] text-white flex items-center justify-center transition-colors"
                title="Google Maps Location"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (Col 5-7) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-base font-bold uppercase tracking-wider text-[#92C4DD]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D1E6F2]">
              {navLinks.slice(0, 4).map((l, i) => (
                <li key={i}>
                  <a
                    href={l.href}
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories & Highlights (Col 8-9) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-base font-bold uppercase tracking-wider text-[#92C4DD]">
              Highlights
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D1E6F2]">
              {navLinks.slice(4).map((l, i) => (
                <li key={i}>
                  <a
                    href={l.href}
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span>{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Hours (Col 10-12) */}
          <div className="lg:col-span-3 space-y-3 text-xs sm:text-sm text-[#D1E6F2]">
            <h4 className="font-serif text-base font-bold uppercase tracking-wider text-[#92C4DD]">
              Café Location
            </h4>
            <div className="space-y-2">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#92C4DD] shrink-0 mt-0.5" />
                <span>Level 3, Hena Suvastu Skyline, 55 Gulshan Avenue, Dhaka, Bangladesh</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#92C4DD] shrink-0" />
                <span>Open Everyday: 8:00 AM – 11:30 PM</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#92C4DD] shrink-0" />
                <span>+880 1711-000000</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8CFE4]">
          <p>
            © {new Date().getFullYear()} <strong>Crema & Co.</strong> All rights reserved. Level 3, Hena Suvastu Skyline, Gulshan Avenue, Dhaka.
          </p>

          <button
            id="footer-back-to-top-btn"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-[#92C4DD] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
