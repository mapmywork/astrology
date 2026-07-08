import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DISPLAY_PHONE, openWhatsAppDirect } from '../../utils/whatsapp';
import { Phone, Sparkles, ArrowUp, MessageSquare } from 'lucide-react';

const FloatingButtons = ({ onOpenModal }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Bottom Right Dock: WhatsApp & Call & Consultation */}
      <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Book Consultation Floating Badge */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          onClick={onOpenModal}
          className="pointer-events-auto px-4 py-3 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#F5C84B] to-[#D97706] text-[#070C17] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-[0_10px_25px_rgba(245,200,75,0.4)] hover:shadow-[0_15px_35px_rgba(245,200,75,0.6)] hover:scale-105 transition-all cursor-pointer font-manrope border border-white/20 animate-bounce"
        >
          <Sparkles className="w-4 h-4 text-[#070C17]" />
          <span className="hidden xs:inline">Book</span> Consultation
        </motion.button>

        {/* WhatsApp & Call Row */}
        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
          {/* Call Button */}
          <a
            href={`tel:${DISPLAY_PHONE.replace(/[^0-9+]/g, '')}`}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#111827] border border-[#F5C84B]/40 text-[#F5C84B] hover:bg-[#F5C84B] hover:text-[#070C17] flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.8)] hover:scale-110 transition-all group relative"
            aria-label="Call Astrologer"
          >
            <Phone className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
            <span className="absolute right-16 px-2.5 py-1 rounded bg-[#111827] border border-white/10 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none hidden sm:block">
              Call {DISPLAY_PHONE}
            </span>
          </a>

          {/* WhatsApp Button */}
          <button
            onClick={() => openWhatsAppDirect("Hello Astrologer Ravi Sharma, I need astrological consultation and guidance.")}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white hover:bg-[#20bd5a] flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.4)] hover:scale-110 transition-all group relative cursor-pointer"
            aria-label="WhatsApp Live Chat"
          >
            <span className="font-bold text-lg sm:text-xl">WA</span>
            <span className="absolute right-16 px-2.5 py-1 rounded bg-[#111827] border border-white/10 text-[#25D366] text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none hidden sm:block">
              Live WhatsApp Chat
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Left: Scroll To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-4 sm:left-6 z-50 w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all cursor-pointer backdrop-blur-xl"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingButtons;
