import React from 'react';
import { Coffee, Heart, Sparkles, MapPin, Feather } from 'lucide-react';
import { ASSETS } from '../data/assets';

export const OurStory: React.FC = () => {
  return (
    <section id="story" className="py-20 md:py-28 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#92C4DD]">
            <Feather className="w-3.5 h-3.5" />
            <span>Our Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#16425B] tracking-tight">
            Crafting Coffee, Comfort & Everyday Moments
          </h2>
          <div className="w-12 h-0.5 bg-[#92C4DD] mx-auto mt-4" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image composition column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-md border-2 border-white">
                <img
                  src={ASSETS.heroLatteArt}
                  alt="Crema & Co. Signature Latte in pastel blue cup with chocolate chip cookie"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>

              {/* Inset Quote card */}
              <div className="absolute -bottom-8 -right-4 sm:-right-6 bg-[#FAF7F2] p-5 sm:p-6 rounded-2xl shadow-xl border border-[#E8E0D5] max-w-xs sm:max-w-sm">
                <p className="font-serif italic text-sm sm:text-base text-[#4A3D36] leading-snug">
                  “We envisioned Crema & Co. as a tranquil sanctuary where Gulshan slows down over a velvety cup.”
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#16425B]">Level 3 • Hena Suvastu</span>
                  <img src={ASSETS.cremaLogo} alt="Crema & Co." className="w-8 h-8 rounded-md object-cover shadow-2xs" />
                </div>
              </div>
            </div>
          </div>

          {/* Text Description Column */}
          <div className="lg:col-span-6 space-y-6 text-[#4A3D36]">
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#16425B]">
                A Modern Specialty Sanctuary in Gulshan
              </h3>
              <p className="text-base leading-relaxed text-[#5C4E46]">
                Perched high on Level 3 of Hena Suvastu Skyline on 55 Gulshan Avenue, <strong>Crema & Co.</strong> was created to celebrate the quiet joys of life—the aroma of freshly extracted espresso, the gentle clink of ceramic cups, and the indulgence of honest, handcrafted bakery treats.
              </p>
              <p className="text-base leading-relaxed text-[#5C4E46]">
                Every cup is prepared with meticulous care: calibrated grinds, steamed textured micro-foams, and distinct signature latte flavor profiles ranging from salted caramel to toasted hazelnut and rich dark mocha.
              </p>
            </div>

            {/* Three key experience pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white border border-[#EBE3D9] shadow-2xs space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#EBF4F9] flex items-center justify-center text-[#16425B]">
                  <Coffee className="w-4 h-4 text-[#92C4DD]" />
                </div>
                <h4 className="font-serif font-semibold text-base text-[#16425B]">Specialty Espresso</h4>
                <p className="text-xs text-[#6F6057] leading-relaxed">
                  Carefully balanced espresso profiles pulled on precision espresso machinery.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#EBE3D9] shadow-2xs space-y-1.5">
                <div className="w-8 h-8 rounded-lg bg-[#EBF4F9] flex items-center justify-center text-[#16425B]">
                  <Sparkles className="w-4 h-4 text-[#92C4DD]" />
                </div>
                <h4 className="font-serif font-semibold text-base text-[#16425B]">Artisanal Bakes</h4>
                <p className="text-xs text-[#6F6057] leading-relaxed">
                  Daily baked cheesecake brownies, stuffed cookies, cupcakes, and layered cakes.
                </p>
              </div>
            </div>

            {/* Signature location reminder */}
            <div className="p-4 rounded-xl bg-[#EBF4F9]/70 border border-[#C6E2F0] flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#16425B] shrink-0" />
              <p className="text-xs sm:text-sm text-[#16425B]">
                <strong>Find us:</strong> Level 3, Hena Suvastu Skyline, 55 Gulshan Avenue, Dhaka
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
