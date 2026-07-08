import React from 'react';
import SectionHeading from '../common/SectionHeading';
import ServiceCard from './ServiceCard';
import { SERVICES_LIST } from '../../constants';

const ServicesSection = ({ onOpenModal }) => {
  return (
    <section id="services" className="py-24 md:py-32 relative bg-[#070C17] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#312E81]/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F5C84B]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge="Authentic Vedic Expertise"
          title="Specialized Astrological Solutions"
          subtitle="Backed by 17+ years of deep astrological practice, Astrologer Ravi Sharma offers precise horoscope analysis and proven Vedic remedies for every dimension of your life."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES_LIST.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              onOpenModal={onOpenModal}
              delay={(idx % 3) * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
