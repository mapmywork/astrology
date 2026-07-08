import React from 'react';
import SectionHeading from '../common/SectionHeading';
import GlassCard from '../common/GlassCard';
import { WHY_CHOOSE_US } from '../../constants';
import * as Icons from 'lucide-react';

const WhyChooseSection = () => {
  return (
    <section id="why-choose" className="py-24 md:py-32 relative bg-[#070C17] overflow-hidden">
      {/* Temple Background Image */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.15] mix-blend-screen pointer-events-none"
        style={{
          backgroundImage: 'url("/images/temple.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      ></div>
      {/* Gradient mask to blend edges smoothly with the rest of the site */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none"></div>

      {/* Background decoration */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#312E81]/20 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#F5C84B]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge="The Vedic Advantage"
          title="Why Consult Astrologer Ravi Sharma?"
          subtitle="Discover why thousands of clients across India and globally trust our astrological expertise for their most sensitive and important life decisions."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const IconComponent = Icons[item.icon] || Icons.Award;

            return (
              <GlassCard
                key={item.id}
                delay={(idx % 4) * 0.1}
                className="flex flex-col items-start"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#312E81] to-[#1E293B] border border-[#F5C84B]/30 flex items-center justify-center text-[#F5C84B] mb-5 shadow-inner group-hover:scale-110 group-hover:border-[#F5C84B] transition-all duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-lg md:text-xl font-bold font-cinzel text-white mb-2 group-hover:text-[#F5C84B] transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed font-inter font-light">
                  {item.desc}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
