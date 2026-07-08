import React from 'react';
import { NAV_LINKS, SERVICES_LIST } from '../../constants';
import { DISPLAY_PHONE, EMAIL, OFFICE_ADDRESS, openWhatsAppDirect } from '../../utils/whatsapp';
import { Phone, Mail, MapPin, Sparkles, Heart, ShieldAlert } from 'lucide-react';

const Footer = ({ onOpenModal }) => {
  return (
    <footer className="bg-[#04070F] border-t border-white/10 pt-16 pb-12 text-gray-400 relative overflow-hidden font-inter">
      {/* Background celestial glow decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-[#F5C84B]/50 to-transparent"></div>
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-[#312E81]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-[#F5C84B]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#hero" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#312E81] via-[#F5C84B] to-[#FFD700] p-[2px]">
                <div className="w-full h-full rounded-full bg-[#070C17] flex items-center justify-center">
                  <span className="text-lg">🕉️</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold font-cinzel text-white">Astrologer Ravi Sharma</h3>
                <span className="text-[10px] uppercase tracking-widest text-[#F5C84B] font-semibold">
                  India's Trusted Vedic Astrologer
                </span>
              </div>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Providing world-class Vedic astrological guidance, Kundali matching, Vastu Shastra consultation, and authentic spiritual remedies for over 17+ years with 100% complete confidentiality.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => openWhatsAppDirect("Hello Astrologer Ravi Sharma, I want to inquire about your consultation.")}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all cursor-pointer"
                aria-label="WhatsApp"
              >
                <span className="font-bold text-sm">WA</span>
              </button>
              <a
                href={`tel:${DISPLAY_PHONE.replace(/[^0-9+]/g, '')}`}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#F5C84B] hover:bg-[#F5C84B] hover:text-[#070C17] transition-all"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-white/20 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-cinzel text-[#F5C84B]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#F5C84B] transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-xs text-[#F5C84B]/60">→</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Specialized Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-cinzel text-[#F5C84B]">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#F5C84B] transition-colors flex items-center gap-1.5 truncate"
                  >
                    <span className="text-xs text-[#F5C84B]/60">✨</span>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: 24/7 Helpline Desk */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-cinzel text-[#F5C84B]">
              24/7 Support Desk
            </h4>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#F5C84B] mt-1 shrink-0" />
                <div>
                  <span className="block text-xs text-gray-400">Direct Consultation Call:</span>
                  <a href={`tel:${DISPLAY_PHONE.replace(/[^0-9+]/g, '')}`} className="font-semibold text-white hover:text-[#F5C84B] transition-colors">
                    {DISPLAY_PHONE}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#F5C84B] mt-1 shrink-0" />
                <div>
                  <span className="block text-xs text-gray-400">Email Inquiries:</span>
                  <a href={`mailto:${EMAIL}`} className="text-gray-300 hover:text-white transition-colors break-all">
                    {EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F5C84B] mt-1 shrink-0" />
                <div>
                  <span className="block text-xs text-gray-400">Office Location:</span>
                  <span className="text-gray-300">{OFFICE_ADDRESS}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenModal}
              className="mt-5 w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-[#F5C84B]/40 text-[#F5C84B] font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Request Urgent Reading</span>
            </button>
          </div>
        </div>

        {/* Disclaimer Notice */}
        <div className="py-6 border-b border-white/5 text-xs text-gray-500 leading-relaxed flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#F5C84B] shrink-0 mt-0.5" />
          <p>
            <strong className="text-gray-400">Vedic Science & Astrology Disclaimer:</strong> Astrology is an ancient spiritual science based on birth chart planetary alignments. Consultation outcomes, remedy effectiveness, and resolution timelines vary individually depending on horoscope dashas and karmic cycles. Our services are intended to offer compassionate spiritual guidance, positivity, and clarity for life decisions.
          </p>
        </div>

        {/* Copyright & Legal Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Astrologer Ravi Sharma. All rights reserved. Designed for Luxury Spiritual Experience.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#disclaimer" className="hover:text-gray-300 transition-colors">Disclaimer</a>
            <a href="#terms" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#sitemap" className="hover:text-gray-300 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
