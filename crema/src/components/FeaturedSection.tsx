import React from 'react';
import { Star, Coffee, Sparkles, Plus, ArrowRight } from 'lucide-react';
import { MenuItem } from '../types';
import { ASSETS } from '../data/assets';

interface FeaturedSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onExploreMenu: () => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  onSelectItem,
  onExploreMenu,
}) => {
  const featuredCards = [
    {
      id: 'hb-5',
      name: 'Signature Café Latte',
      category: 'Hot Brew',
      regularPrice: 300,
      largePrice: 400,
      image: ASSETS.heroLatteArt,
      badge: 'Bestseller',
      desc: 'Silky microfoam latte art in our signature pastel blue cup, perfectly paired with a sea salt chocolate chip cookie.',
      tags: ['Specialty Espresso', 'Latte Art']
    },
    {
      id: 'oi-2',
      name: 'Iced Espresso Latte',
      category: 'Over Ice',
      regularPrice: 330,
      largePrice: 430,
      image: ASSETS.icedEspressoCup,
      badge: 'Guest Favorite',
      desc: 'Layered freshly pulled espresso floating over cold farm-fresh milk and ice crystals. Crisp and refreshing.',
      tags: ['Layered Espresso', 'Cold Refreshment']
    },
    {
      id: 'fr-1',
      name: 'Chocolate Brownie Frappe',
      category: 'Frappes',
      regularPrice: 480,
      largePrice: 580,
      image: ASSETS.chocolateFrappe,
      badge: 'Indulgent Signature',
      desc: 'Blended Belgian cocoa and fudge brownie crumble with thick milk and rich chocolate syrup swirls.',
      tags: ['Blended Shake', 'Real Cocoa']
    },
    {
      id: 'dessert-menu',
      name: 'Fresh Bakery & Dessert Selection',
      category: 'Bakery & Desserts',
      singlePrice: 140,
      image: ASSETS.dessertMenuBoard,
      badge: 'Artisanal Bakes',
      desc: 'Freshly baked daily: Brownies, chewy chocolate cookies, gourmet cupcakes, and decadent cheesecake slices.',
      tags: ['Daily Baked', 'Brownies & Cakes']
    }
  ];

  return (
    <section id="featured" className="py-20 md:py-28 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#16425B]">
              <Star className="w-3.5 h-3.5 fill-[#92C4DD] text-[#92C4DD]" />
              <span>Customer Favourites</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#16425B] tracking-tight">
              Curated Highlights & Signatures
            </h2>
            <p className="text-sm sm:text-base text-[#6B5B52]">
              Loved by our regulars at Gulshan Avenue. Prepared fresh to order with pure specialty coffee beans and premium bakery ingredients.
            </p>
          </div>

          <button
            id="featured-see-all-menu-btn"
            onClick={onExploreMenu}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#16425B] text-[#16425B] hover:text-white border border-[#E0D7CC] font-medium text-sm transition-all duration-300 shadow-2xs group cursor-pointer self-start md:self-auto"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4 text-[#92C4DD] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Featured 4-card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCards.map((card) => (
            <div
              key={card.id}
              id={`featured-card-${card.id}`}
              className="bg-white rounded-2xl overflow-hidden border border-[#EBE4DA] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Card Image */}
              <div className="relative h-56 overflow-hidden bg-[#FAF7F2]">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#16425B]/90 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide shadow-2xs">
                    {card.badge}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#16425B] shadow-xs">
                  {card.singlePrice ? `৳ ${card.singlePrice}` : `৳ ${card.regularPrice} / ${card.largePrice}`}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#92C4DD]">
                    {card.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#16425B] group-hover:text-[#0E2E40] transition-colors">
                    {card.name}
                  </h3>
                  <p className="text-xs text-[#6F6057] leading-relaxed line-clamp-2">
                    {card.desc}
                  </p>
                </div>

                {/* Price and Action */}
                <div className="pt-3 border-t border-[#F2ECE1] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {card.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#FAF7F2] text-[#7A6B63]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    id={`featured-item-btn-${card.id}`}
                    onClick={() => {
                      onSelectItem({
                        id: card.id,
                        name: card.name,
                        category: 'hot-brew',
                        categoryName: card.category,
                        regularPrice: card.regularPrice,
                        largePrice: card.largePrice,
                        singlePrice: card.singlePrice,
                        description: card.desc,
                        image: card.image,
                      });
                    }}
                    className="p-2 rounded-full bg-[#EBF4F9] text-[#16425B] hover:bg-[#92C4DD] hover:text-white transition-colors cursor-pointer"
                    title="View Item Details"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
