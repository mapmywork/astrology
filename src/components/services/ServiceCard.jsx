import React from 'react';
import GlassCard from '../common/GlassCard';
import { openWhatsAppDirect } from '../../utils/whatsapp';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ service, onOpenModal, delay = 0 }) => {
  const handleInquire = (e) => {
    e.stopPropagation();
    openWhatsAppDirect(`Hello Astrologer Ravi Sharma, I need astrological guidance and remedies for: ${service.title}.`);
  };

  return (
    <GlassCard delay={delay} onClick={() => onOpenModal(service.title)} className="flex flex-col h-full group !p-0">
      <div className="flex flex-col h-full rounded-2xl overflow-hidden relative">
        {/* Top Image Area */}
        <div className="w-full h-56 relative overflow-hidden shrink-0">
          <img 
            src={service.image || '/images/astrology.png'} 
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {service.badge && (
            <div className="absolute top-4 right-4 z-10">
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#F5C84B]/40 text-[#F5C84B] text-[11px] font-semibold tracking-wider uppercase">
                {service.badge}
              </span>
            </div>
          )}
          {/* Subtle gradient overlay to blend image bottom with card */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070C17] via-transparent to-transparent opacity-60"></div>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10">
          <div className="bg-black/40 -mt-10 mb-4 p-3 rounded-lg border border-white/10 backdrop-blur-sm relative z-20">
            <h3 className="text-xl md:text-2xl font-bold font-cinzel text-white group-hover:text-[#F5C84B] transition-colors text-center">
              {service.title}
            </h3>
          </div>
          
          <p className="text-gray-400 text-sm md:text-base leading-relaxed font-inter font-light mb-6 flex-grow text-center">
            {service.description}
          </p>

          {/* Button footer */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 mt-auto">
            <button
              onClick={handleInquire}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#F5C84B] hover:text-[#FFD700] uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>WhatsApp Inquiry</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal(service.title);
              }}
              className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-[#F5C84B] text-gray-300 hover:text-[#070C17] text-xs font-semibold transition-all cursor-pointer border border-white/10 hover:border-[#F5C84B]"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default ServiceCard;
