import React from 'react';
import { Coffee, Compass, Sparkles, Sun, Music, HeartHandshake } from 'lucide-react';

export const CafeExperience: React.FC = () => {
  const experiences = [
    {
      icon: Coffee,
      title: 'The Signature Pastel Cup',
      desc: 'Our iconic sky-blue ceramic cups and matching saucers are crafted to hold temperature perfectly, elevating every espresso and latte art rosette.'
    },
    {
      icon: Sun,
      title: 'Natural Light & Skyline Peace',
      desc: 'Located on Level 3 of Hena Suvastu Skyline, offering a sunlit, comfortable retreat away from the bustle of Gulshan Avenue.'
    },
    {
      icon: Sparkles,
      title: 'Precision Espresso Craft',
      desc: 'From espresso extraction times to micro-textured milk temperatures, every cup is measured for natural sweetness and chocolatey body.'
    },
    {
      icon: HeartHandshake,
      title: 'Warm Dhaka Hospitality',
      desc: 'Whether you are working with a fresh flat white, catching up with friends, or having an evening dessert, our team makes you feel at home.'
    }
  ];

  return (
    <section id="experience" className="py-20 md:py-28 bg-[#FAF8F5] relative overflow-hidden">
      {/* Background soft elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#92C4DD]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#92C4DD]">
            The Crema & Co. Atmosphere
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#16425B] tracking-tight">
            An Intentional Café Experience
          </h2>
          <p className="text-sm sm:text-base text-[#6B5A50]">
            Every touchpoint is designed for calm, warmth, and unhurried conversation.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, i) => {
            const Icon = exp.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-[#EAE2D7] shadow-2xs hover:shadow-md hover:border-[#92C4DD] transition-all duration-300 space-y-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EBF4F9] text-[#16425B] group-hover:bg-[#92C4DD] group-hover:text-white transition-colors duration-300 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#16425B]">
                  {exp.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6F6057] leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Banner Quote Card */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#16425B] via-[#0A3641] to-[#16425B] text-white p-8 sm:p-12 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase tracking-widest text-[#92C4DD] font-semibold">
              Visit Us Today
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Looking for your quiet corner in Gulshan?
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Drop by Level 3, Hena Suvastu Skyline. Open 8:00 AM – 11:30 PM everyday for specialty coffee and warm bakery treats.
            </p>
          </div>

          <a
            id="experience-get-directions-btn"
            href="https://maps.google.com/?q=Hena+Suvastu+Skyline+55+Gulshan+Avenue+Dhaka"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#92C4DD] hover:bg-[#A8D3E8] text-[#0A3641] font-bold text-sm shadow-md transition-all shrink-0 hover:scale-105"
          >
            <Compass className="w-4 h-4" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
};
