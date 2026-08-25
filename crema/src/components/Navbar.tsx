import React, { useState, useEffect } from 'react';
import { Menu, X, Coffee, MapPin, Phone, Clock, ChevronRight, Instagram, Facebook } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenOrderDrawer?: () => void;
  cartCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount = 0, onOpenOrderDrawer }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['home', 'story', 'menu', 'featured', 'gallery', 'experience', 'reviews', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Menu', href: '#menu', id: 'menu' },
    { label: 'Our Story', href: '#story', id: 'story' },
    { label: 'Featured', href: '#featured', id: 'featured' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Reviews', href: '#reviews', id: 'reviews' },
    { label: 'Visit Us', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navigation-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-xs border-b border-[#E8E2D9] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              id="nav-brand-logo-link"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              className="flex items-center group cursor-pointer focus:outline-none"
            >
              <BrandLogo variant="combined" badgeSize="md" />
            </a>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[#16425B] bg-[#92C4DD]/20 font-semibold'
                        : 'text-[#5C5048] hover:text-[#16425B] hover:bg-[#F2ECE1]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden sm:flex items-center gap-2.5">
              <a
                id="nav-instagram-link"
                href="https://www.instagram.com/crema_andco?igsi=dTNudjhicXI0c2tl"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E8E2D9] text-[#E1306C] hover:bg-[#E1306C] hover:text-white transition-colors"
                title="Follow @crema_andco on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                id="nav-facebook-link"
                href="https://www.facebook.com/share/1AnYRH5B3d/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#E8E2D9] text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-colors"
                title="Crema & Co. on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                id="nav-quick-directions-btn"
                href="https://maps.google.com/?q=Hena+Suvastu+Skyline+55+Gulshan+Avenue+Dhaka"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#16425B] bg-[#EBF4F9] hover:bg-[#D7EAF4] transition-colors"
                title="Level 3, Hena Suvastu Skyline, Gulshan Avenue"
              >
                <MapPin className="w-3.5 h-3.5 text-[#92C4DD]" />
                <span>Gulshan Ave</span>
              </a>

              <a
                id="nav-view-menu-btn"
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#menu');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16425B] hover:bg-[#0E2E40] text-white text-sm font-medium shadow-xs transition-all duration-200 hover:shadow-md cursor-pointer"
              >
                <Coffee className="w-4 h-4 text-[#92C4DD]" />
                <span>View Menu</span>
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                id="mobile-nav-menu-btn"
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#menu');
                }}
                className="p-2 rounded-lg bg-[#92C4DD]/20 text-[#16425B] text-xs font-semibold px-3"
              >
                Menu
              </a>
              <button
                id="mobile-hamburger-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-lg text-[#2D2520] hover:bg-[#F2ECE1] transition-colors focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-40 bg-[#FAF8F5]/98 backdrop-blur-xl pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto lg:hidden animate-in fade-in duration-200"
        >
          <div className="space-y-2">
            <div className="pb-4 border-b border-[#E8E2D9] mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#92C4DD]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Open Everyday: 8:00 AM – 11:30 PM</span>
              </div>
              <p className="text-xs text-[#7A6B63] mt-1">Level 3, Hena Suvastu Skyline, 55 Gulshan Ave</p>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.id}
                id={`mobile-link-${link.id}`}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="flex items-center justify-between p-3.5 rounded-xl text-lg font-medium text-[#2D2520] hover:bg-[#92C4DD]/15 hover:text-[#16425B] transition-colors"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-[#92C4DD]" />
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-[#E8E2D9] space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <a
                id="mobile-drawer-instagram-btn"
                href="https://www.instagram.com/crema_andco?igsi=dTNudjhicXI0c2tl"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#E1306C]/10 text-[#C13584] font-medium text-xs hover:bg-[#E1306C]/20"
              >
                <Instagram className="w-4 h-4 text-[#E1306C]" />
                <span>Instagram</span>
              </a>

              <a
                id="mobile-drawer-facebook-btn"
                href="https://www.facebook.com/share/1AnYRH5B3d/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#1877F2]/10 text-[#1877F2] font-medium text-xs hover:bg-[#1877F2]/20"
              >
                <Facebook className="w-4 h-4 text-[#1877F2]" />
                <span>Facebook</span>
              </a>
            </div>

            <a
              id="mobile-drawer-directions-btn"
              href="https://maps.google.com/?q=Hena+Suvastu+Skyline+55+Gulshan+Avenue+Dhaka"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#EBF4F9] text-[#16425B] font-medium text-sm hover:bg-[#D7EAF4]"
            >
              <MapPin className="w-4 h-4 text-[#92C4DD]" />
              <span>Get Directions to Gulshan</span>
            </a>

            <a
              id="mobile-drawer-call-btn"
              href="tel:+8801711000000"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#16425B] text-white font-medium text-sm hover:bg-[#0E2E40]"
            >
              <Phone className="w-4 h-4 text-[#92C4DD]" />
              <span>Call Café</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
