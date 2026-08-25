import React, { useState, useMemo } from 'react';
import { Search, Sparkles, Coffee, Cake, Flame, Snowflake, LayoutGrid, FileText, Check, Plus, Heart } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { MenuItem, MenuCategory } from '../types';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onQuickOrder?: (item: MenuItem, size: 'regular' | 'large' | 'single') => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onSelectItem, onQuickOrder }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'board'>('grid');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="py-20 md:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF4F9] text-[#16425B] text-xs font-bold uppercase tracking-[0.2em]">
            <Coffee className="w-3.5 h-3.5 text-[#92C4DD]" />
            <span>Official Café Menu</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#16425B] tracking-tight">
            Specialty Brews & Artisanal Desserts
          </h2>
          <p className="text-sm sm:text-base text-[#6B5A50]">
            Prices listed in Bangladeshi Taka (BDT ৳). Authentic recipes crafted with specialty grade coffee beans and pure bakery ingredients.
          </p>
        </div>

        {/* Controls: Search Bar & View Mode Toggle */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-white p-3 rounded-2xl border border-[#E8E0D5] shadow-xs">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#8C7D75] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="menu-search-input"
              type="text"
              placeholder="Search coffee, desserts, cupcakes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520] placeholder-[#8C7D75]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C7D75] hover:text-[#2D2520]"
              >
                Clear
              </button>
            )}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-[#FAF8F5] p-1 rounded-xl border border-[#E8E0D5]">
            <button
              id="menu-view-grid-btn"
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-[#16425B] shadow-2xs font-semibold'
                  : 'text-[#6F6057] hover:text-[#16425B]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#92C4DD]" />
              <span>Interactive Cards</span>
            </button>
            <button
              id="menu-view-board-btn"
              onClick={() => setViewMode('board')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                viewMode === 'board'
                  ? 'bg-white text-[#16425B] shadow-2xs font-semibold'
                  : 'text-[#6F6057] hover:text-[#16425B]'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#92C4DD]" />
              <span>Café Menu Board</span>
            </button>
          </div>
        </div>

        {/* Category Scrollable Tab Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`menu-tab-${cat.id}`}
                onClick={() => setActiveCategory(cat.id as MenuCategory)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-[#16425B] text-white shadow-xs font-semibold'
                    : 'bg-white text-[#6F6057] border border-[#E8E0D5] hover:bg-[#F2ECE1] hover:text-[#16425B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Main Menu Display */}
        {viewMode === 'grid' ? (
          /* Grid View Mode */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.length === 0 ? (
              <div className="col-span-full py-16 text-center text-[#8C7D75] space-y-3">
                <Coffee className="w-8 h-8 text-[#92C4DD] mx-auto opacity-50" />
                <p className="text-base font-serif">No menu items found matching "{searchQuery}"</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="text-xs text-[#16425B] underline hover:text-[#0E2E40]"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredItems.map((item) => (
                <div
                  key={item.id}
                  id={`menu-item-card-${item.id}`}
                  onClick={() => onSelectItem(item)}
                  className="bg-white rounded-2xl p-5 border border-[#EAE3D8] shadow-2xs hover:shadow-md hover:border-[#92C4DD]/60 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    {/* Image if available */}
                    {item.image && (
                      <div className="relative h-44 rounded-xl overflow-hidden mb-4 bg-[#FAF7F2]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[#16425B] uppercase tracking-wider">
                          {item.categoryName}
                        </div>
                      </div>
                    )}

                    {/* Category & Title */}
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#92C4DD]">
                          {item.categoryName}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#16425B] group-hover:text-[#0E2E40] transition-colors">
                          {item.name}
                        </h3>
                      </div>
                      {item.isSignature && (
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#EBF4F9] text-[#16425B] text-[10px] font-bold border border-[#C6E2F0]">
                          Signature
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    {item.description && (
                      <p className="text-xs text-[#6F6057] leading-relaxed mb-3 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Pricing and Action row */}
                  <div className="pt-3 border-t border-[#F2ECE1] flex items-center justify-between mt-2">
                    {/* Prices */}
                    <div className="flex items-baseline gap-2">
                      {item.singlePrice !== undefined ? (
                        <div className="flex items-baseline gap-1">
                          <span className="text-xs text-[#8C7D75]">Price:</span>
                          <span className="font-serif text-lg font-bold text-[#16425B]">
                            ৳ {item.singlePrice}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          {item.regularPrice !== undefined && (
                            <div className="flex items-baseline gap-1">
                              <span className="text-[10px] uppercase font-bold text-[#8C7D75]">R:</span>
                              <span className="font-serif text-base font-bold text-[#16425B]">
                                ৳ {item.regularPrice}
                              </span>
                            </div>
                          )}
                          {item.largePrice !== undefined && (
                            <div className="flex items-baseline gap-1">
                              <span className="text-[10px] uppercase font-bold text-[#8C7D75]">L:</span>
                              <span className="font-serif text-base font-bold text-[#16425B]">
                                ৳ {item.largePrice}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      id={`menu-item-view-btn-${item.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EBF4F9] text-[#16425B] text-xs font-semibold hover:bg-[#16425B] hover:text-white transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          /* Official Café Menu Board Layout (Teal and Gold style matching the brand images) */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Coffee Board (Hot Brew, Signature Latte, Over Ice, Frappes, Add-ons) */}
            <div className="bg-[#0A3641] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#144F5D] relative overflow-hidden">
              {/* Top Board Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#1A5766] mb-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-white">
                    COFFEE MENU
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[#92C4DD] mt-0.5">Crema & Co. • Gulshan</p>
                </div>
                <div className="bg-[#92C4DD] text-[#0A3641] px-3.5 py-1 rounded-md font-script text-lg">
                  Crema & Co.
                </div>
              </div>

              {/* Hot Brew Section */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#92C4DD] pb-1 border-b border-[#1A5766]">
                  <span>HOT BREW</span>
                  <div className="flex gap-8 pr-2">
                    <span>R</span>
                    <span>L</span>
                  </div>
                </div>
                {MENU_ITEMS.filter((i) => i.category === 'hot-brew').map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-white/5 hover:bg-white/5 px-1 rounded transition-colors">
                    <span className="font-medium text-[#E3F0F7]">{item.name}</span>
                    <div className="flex gap-8 text-right font-mono text-sm font-semibold">
                      <span className="w-8 text-right">{item.regularPrice ? item.regularPrice : '—'}</span>
                      <span className="w-8 text-right">{item.largePrice ? item.largePrice : '—'}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Signature Latte Section */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#92C4DD] pb-1 border-b border-[#1A5766]">
                  <span>SIGNATURE LATTE</span>
                  <div className="flex gap-8 pr-2">
                    <span>R</span>
                    <span>L</span>
                  </div>
                </div>
                {MENU_ITEMS.filter((i) => i.category === 'signature-latte').map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-white/5 hover:bg-white/5 px-1 rounded transition-colors">
                    <span className="font-medium text-[#E3F0F7]">{item.name}</span>
                    <div className="flex gap-8 text-right font-mono text-sm font-semibold">
                      <span className="w-8 text-right">{item.regularPrice ? item.regularPrice : '—'}</span>
                      <span className="w-8 text-right">{item.largePrice ? item.largePrice : '—'}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Over Ice Section */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#92C4DD] pb-1 border-b border-[#1A5766]">
                  <span>OVER ICE</span>
                  <div className="flex gap-8 pr-2">
                    <span>R</span>
                    <span>L</span>
                  </div>
                </div>
                {MENU_ITEMS.filter((i) => i.category === 'over-ice').map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-white/5 hover:bg-white/5 px-1 rounded transition-colors">
                    <span className="font-medium text-[#E3F0F7]">{item.name}</span>
                    <div className="flex gap-8 text-right font-mono text-sm font-semibold">
                      <span className="w-8 text-right">{item.regularPrice ? item.regularPrice : '—'}</span>
                      <span className="w-8 text-right">{item.largePrice ? item.largePrice : '—'}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Frappes Section */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#92C4DD] pb-1 border-b border-[#1A5766]">
                  <span>FRAPPES</span>
                  <div className="flex gap-8 pr-2">
                    <span>R</span>
                    <span>L</span>
                  </div>
                </div>
                {MENU_ITEMS.filter((i) => i.category === 'frappes').map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-white/5 hover:bg-white/5 px-1 rounded transition-colors">
                    <span className="font-medium text-[#E3F0F7]">{item.name}</span>
                    <div className="flex gap-8 text-right font-mono text-sm font-semibold">
                      <span className="w-8 text-right">{item.regularPrice ? item.regularPrice : '—'}</span>
                      <span className="w-8 text-right">{item.largePrice ? item.largePrice : '—'}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Ons Footer */}
              <div className="p-4 rounded-xl bg-[#072830] border border-[#144F5D] flex flex-wrap items-center justify-between text-xs gap-3">
                <span className="font-bold uppercase tracking-wider text-[#92C4DD]">ADD ONS:</span>
                <span className="text-[#E3F0F7]">Extra Shot 80 ৳</span>
                <span className="text-[#92C4DD]">•</span>
                <span className="text-[#E3F0F7]">Extra Syrup 80 ৳</span>
                <span className="text-[#92C4DD]">•</span>
                <span className="text-[#E3F0F7]">Add Icecream 80 ৳</span>
              </div>
            </div>

            {/* Dessert Board (Brownies, Cookies, Cupcakes, Cake Slices) */}
            <div className="bg-[#0A3641] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#144F5D] relative overflow-hidden">
              {/* Top Board Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#1A5766] mb-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-white">
                    DESSERT MENU
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[#92C4DD] mt-0.5">Fresh Artisanal Bakes</p>
                </div>
                <div className="bg-[#92C4DD] text-[#0A3641] px-3.5 py-1 rounded-md font-script text-lg">
                  Crema & Co.
                </div>
              </div>

              {/* Brownies */}
              <div className="space-y-3 mb-7">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#92C4DD] pb-1 border-b border-[#1A5766]">
                  <span>BROWNIES</span>
                  <span>PRICE (৳)</span>
                </div>
                {MENU_ITEMS.filter((i) => i.category === 'brownies').map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-white/5 hover:bg-white/5 px-1 rounded transition-colors">
                    <span className="font-medium text-[#E3F0F7]">{item.name}</span>
                    <span className="font-mono text-sm font-semibold">{item.singlePrice}</span>
                  </div>
                ))}
              </div>

              {/* Cookies */}
              <div className="space-y-3 mb-7">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#92C4DD] pb-1 border-b border-[#1A5766]">
                  <span>COOKIES</span>
                  <span>PRICE (৳)</span>
                </div>
                {MENU_ITEMS.filter((i) => i.category === 'cookies').map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-white/5 hover:bg-white/5 px-1 rounded transition-colors">
                    <span className="font-medium text-[#E3F0F7]">{item.name}</span>
                    <span className="font-mono text-sm font-semibold">{item.singlePrice}</span>
                  </div>
                ))}
              </div>

              {/* Cupcakes */}
              <div className="space-y-3 mb-7">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#92C4DD] pb-1 border-b border-[#1A5766]">
                  <span>CUPCAKES</span>
                  <span>PRICE (৳)</span>
                </div>
                {MENU_ITEMS.filter((i) => i.category === 'cupcakes').map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-white/5 hover:bg-white/5 px-1 rounded transition-colors">
                    <span className="font-medium text-[#E3F0F7]">{item.name}</span>
                    <span className="font-mono text-sm font-semibold">{item.singlePrice}</span>
                  </div>
                ))}
              </div>

              {/* Cake Slices */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#92C4DD] pb-1 border-b border-[#1A5766]">
                  <span>CAKE SLICES</span>
                  <span>PRICE (৳)</span>
                </div>
                {MENU_ITEMS.filter((i) => i.category === 'cake-slices').map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm py-1 border-b border-white/5 hover:bg-white/5 px-1 rounded transition-colors">
                    <span className="font-medium text-[#E3F0F7]">{item.name}</span>
                    <span className="font-mono text-sm font-semibold">{item.singlePrice}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
