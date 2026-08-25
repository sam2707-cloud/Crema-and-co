import React from 'react';
import { ArrowRight, MapPin, Sparkles, Coffee, Heart } from 'lucide-react';
import { ASSETS } from '../data/assets';

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] lg:min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F3F8FB] via-[#FAF8F5] to-[#FAF8F5]"
    >
      {/* Decorative ambient background blurs */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#92C4DD]/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#E8D9C8]/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Location pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF4F9] border border-[#C6E2F0] text-[#16425B] text-xs font-semibold tracking-wide shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#92C4DD] animate-ping" />
              <span>Specialty Coffee & Bakes</span>
              <span className="text-[#92C4DD]">•</span>
              <span className="text-[#5B483D] flex items-center gap-1 font-normal">
                <MapPin className="w-3 h-3 text-[#92C4DD]" />
                Gulshan Avenue, Dhaka
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-[#16425B] tracking-tight leading-[1.08]">
                Crema <span className="font-script text-5xl sm:text-6xl md:text-7xl text-[#92C4DD] font-normal">&</span> Co.
              </h1>
              <p className="text-xl sm:text-2xl font-serif italic text-[#6B5A50] font-normal tracking-wide">
                “Coffee, comfort & little moments.”
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#554942] leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              A serene hideaway on Level 3 of Hena Suvastu Skyline. Serving precision-brewed specialty espresso, signature lattes, and small-batch artisanal bakery treats crafted fresh each morning in Dhaka.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-explore-menu-btn"
                onClick={() => scrollToSection('menu')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#16425B] hover:bg-[#0E2E40] text-white font-medium text-base shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer group"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4 text-[#92C4DD] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-visit-us-btn"
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#F2ECE1] text-[#2D2520] border border-[#E0D8CE] font-medium text-base shadow-2xs transition-all duration-300 hover:border-[#92C4DD] cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#92C4DD]" />
                <span>Visit Us in Gulshan</span>
              </button>
            </div>

            {/* Key Micro-Value Props */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[#E8E2D9] max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#16425B]">100% Arabica</span>
                <span className="text-xs text-[#7A6B63] mt-0.5">Specialty beans</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#16425B]">Fresh Daily</span>
                <span className="text-xs text-[#7A6B63] mt-0.5">Bakes & Cheesecakes</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#16425B]">Level 3</span>
                <span className="text-xs text-[#7A6B63] mt-0.5">Gulshan Skyline</span>
              </div>
            </div>
          </div>

          {/* Right Image Showcase Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Soft decorative backdrop card */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#92C4DD]/25 via-[#FAF7F2] to-[#EBE0D2]/50 transform -rotate-1 blur-xs -z-10" />

              {/* Main Photo Card */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
                <img
                  src={ASSETS.heroLatteArt}
                  alt="Crema & Co. Signature Café Latte with heart latte art in signature light blue ceramic cup with chocolate chip cookie"
                  className="w-full h-[360px] sm:h-[420px] md:h-[460px] object-cover object-center group-hover:scale-103 transition-transform duration-700 ease-out"
                />

                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Photo Badge overlay */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#92C4DD] text-[#0A2C3E] text-[11px] font-bold uppercase tracking-wider mb-1">
                      Signature Pair
                    </span>
                    <p className="font-serif text-lg sm:text-xl font-medium drop-shadow-xs">
                      Café Latte & Sea Salt Cookie
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                    <Heart className="w-5 h-5 fill-[#92C4DD] text-[#92C4DD]" />
                  </div>
                </div>
              </div>

              {/* Floating Mini Highlight Card */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-[#E8E2D9] flex items-center gap-3.5 max-w-xs animate-in slide-in-from-bottom duration-500">
                <div className="w-11 h-11 rounded-lg bg-[#92C4DD]/25 flex items-center justify-center shrink-0">
                  <Coffee className="w-6 h-6 text-[#16425B]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#16425B]">Signature Brews</p>
                  <p className="text-xs text-[#6B5A50] mt-0.5">Latte, Dark Mocha, Salted Caramel & Frappes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
