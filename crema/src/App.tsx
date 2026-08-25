/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OurStory } from './components/OurStory';
import { FeaturedSection } from './components/FeaturedSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { CafeExperience } from './components/CafeExperience';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ItemModal } from './components/ItemModal';
import { MenuItem } from './types';

export default function App() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const handleScrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D2520] font-sans selection:bg-[#92C4DD]/30 selection:text-[#16425B]">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About & Story Section */}
      <OurStory />

      {/* Customer Favourites & Highlights */}
      <FeaturedSection
        onSelectItem={(item) => setSelectedItem(item)}
        onExploreMenu={handleScrollToMenu}
      />

      {/* Full Interactive Menu & Board View */}
      <MenuSection onSelectItem={(item) => setSelectedItem(item)} />

      {/* Visual Photo Gallery with Lightbox */}
      <GallerySection />

      {/* Atmosphere & Café Experience */}
      <CafeExperience />

      {/* Real Customer Reviews & Feedback */}
      <ReviewsSection />

      {/* Location, Contact & Reservations */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Item Detail & Order Customizer Modal */}
      <ItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
