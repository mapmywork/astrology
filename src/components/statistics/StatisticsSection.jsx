import React from 'react';
import CountUp from '../common/CountUp';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { STATISTICS_DATA } from '../../constants';

const StatisticsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 md:py-24 relative bg-gradient-to-r from-[#111827] via-[#1E293B] to-[#111827] border-y border-white/5 overflow-hidden">
      {/* Glow elements */}
      <div className="absolute inset-0 bg-[#F5C84B]/5 mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/10">
          {STATISTICS_DATA.map((stat, idx) => (
            <div key={stat.label} className={`flex flex-col items-center text-center ${idx % 2 !== 0 ? 'border-l border-white/10 sm:border-0' : 'border-0'}`}>
              <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-cinzel mb-2 flex items-center justify-center filter drop-shadow-[0_2px_10px_rgba(245,200,75,0.2)]">
                {isInView ? <CountUp end={stat.number} duration={2.5} separator="," /> : '0'}
                <span className="text-[#F5C84B]">{stat.suffix}</span>
              </div>
              <p className="text-xs md:text-sm text-[#F5C84B] font-semibold uppercase tracking-[0.2em] font-inter">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
