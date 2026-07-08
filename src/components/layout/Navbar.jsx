import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../../constants';
import { DISPLAY_PHONE } from '../../utils/whatsapp';
import { Phone, Sparkles, Menu, X, Globe, Shield } from 'lucide-react';

const Navbar = ({ onOpenModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Notification Strip */}
      <div className="bg-[#04070F] border-b border-white/5 py-2 px-4 text-xs font-inter text-gray-400 relative z-50 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${DISPLAY_PHONE.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-2 hover:text-[#F5C84B] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#F5C84B]" />
              <span className="font-semibold text-white">{DISPLAY_PHONE}</span>
            </a>
            <span className="flex items-center gap-1.5 text-gray-400">
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
              Worldwide Online & Offline Consultations
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#F5C84B] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse"></span>
              100% Confidential • 17+ Years Practice
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#070C17]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#312E81] via-[#F5C84B] to-[#FFD700] p-[2px] shadow-[0_0_20px_rgba(245,200,75,0.3)] group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-full bg-[#070C17] flex items-center justify-center">
                {/* Luxury Om / Sun Rays SVG Logo */}
                <svg className="w-6 h-6 text-[#F5C84B]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L13.09 8.26L19 7L14.74 11.74L21 15L14.74 18.26L19 23L13.09 21.74L12 28L10.91 21.74L5 23L9.26 18.26L3 15L9.26 11.74L5 7L10.91 8.26L12 2Z" opacity="0.3" />
                  <circle cx="12" cy="12" r="5" fill="#F5C84B" />
                  <text x="7.5" y="15.5" fontSize="10" fontWeight="bold" fill="#070C17" fontFamily="serif">🕉️</text>
                </svg>
              </div>
            </div>
            <div>
              <span className="block text-lg sm:text-xl font-bold font-cinzel tracking-tight text-white group-hover:text-[#F5C84B] transition-colors leading-tight">
                Astrologer Ravi Sharma
              </span>
              <span className="block text-[10px] uppercase tracking-[2px] font-semibold text-[#F5C84B]">
                India's Trusted Vedic Astrologer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.slice(0, 7).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-gray-300 hover:text-[#F5C84B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#F5C84B] hover:after:w-full after:transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${DISPLAY_PHONE.replace(/[^0-9+]/g, '')}`}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs flex items-center gap-2 transition-all hover:border-[#F5C84B]/50"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5C84B]" />
              <span>Call Now</span>
            </a>
            <button
              onClick={onOpenModal}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FDE68A] via-[#F5C84B] to-[#D97706] text-[#070C17] font-bold text-xs flex items-center gap-2 shadow-[0_4px_20px_rgba(245,200,75,0.3)] hover:shadow-[0_8px_25px_rgba(245,200,75,0.5)] hover:scale-105 transition-all cursor-pointer font-manrope"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Book Consultation</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white cursor-pointer"
            aria-label="Toggle mobile navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#F5C84B]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden fixed top-[70px] left-0 right-0 bg-[#0B132B]/95 backdrop-blur-2xl border-b border-[#F5C84B]/30 z-40 overflow-hidden shadow-2xl px-6 py-6"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs text-[#F5C84B]">
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> 100% Confidential Guidance
                </span>
                <span>17+ Years Practice</span>
              </div>

              <nav className="flex flex-col gap-3 py-2">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-medium text-gray-200 hover:text-[#F5C84B] py-2 px-3 rounded-lg hover:bg-white/5 transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-gray-500">→</span>
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={`tel:${DISPLAY_PHONE.replace(/[^0-9+]/g, '')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#F5C84B]" />
                  <span>Call: {DISPLAY_PHONE}</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenModal();
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FDE68A] via-[#F5C84B] to-[#D97706] text-[#070C17] font-bold text-sm flex items-center justify-center gap-2 shadow-[0_5px_20px_rgba(245,200,75,0.3)]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book Instant Consultation</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
