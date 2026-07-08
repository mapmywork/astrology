import React from 'react';
import GlassCard from '../common/GlassCard';
import { openWhatsAppDirect } from '../../utils/whatsapp';
import * as Icons from 'lucide-react';
import { ArrowRight, Sparkles } from 'lucide-react';

const ServiceCard = ({ service, onOpenModal, delay = 0 }) => {
  const IconComponent = Icons[service.icon] || Icons.Sparkles;

  const handleInquire = (e) => {
    e.stopPropagation();
    openWhatsAppDirect(`Hello Astrologer Ravi Sharma, I need astrological guidance and remedies for: ${service.title}.`);
  };

  return (
    <GlassCard delay={delay} onClick={() => onOpenModal(service.title)} className="flex flex-col justify-between h-full group">
      <div>
        {/* Top bar with icon and optional badge */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#312E81] to-[#111827] border border-[#F5C84B]/40 flex items-center justify-center text-[#F5C84B] shadow-[0_0_20px_rgba(49,46,129,0.5)] group-hover:scale-110 group-hover:border-[#F5C84B] transition-all duration-300 shrink-0">
            <IconComponent className="w-7 h-7" />
          </div>

          {service.badge && (
            <span className="px-3 py-1 rounded-full bg-[#F5C84B]/15 border border-[#F5C84B]/40 text-[#F5C84B] text-[11px] font-semibold tracking-wider uppercase">
              {service.badge}
            </span>
          )}
        </div>

        {/* Title and Description */}
        <h3 className="text-xl md:text-2xl font-bold font-cinzel text-white group-hover:text-[#F5C84B] transition-colors mb-3">
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed font-inter font-light mb-6">
          {service.description}
        </p>
      </div>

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
    </GlassCard>
  );
};

export default ServiceCard;
