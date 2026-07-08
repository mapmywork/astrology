import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import { PROCESS_TIMELINE } from '../../constants';

const ProcessSection = () => {
  return (
    <section id="process" className="py-24 md:py-32 relative bg-[#070C17] border-t border-white/5 overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-[#F5C84B]/20 to-transparent"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#312E81]/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge="How It Works"
          title="Simple & Transparent Consultation Process"
          subtitle="A seamless step-by-step journey from booking your appointment to experiencing profound spiritual healing and life resolution."
          align="center"
        />

        <div className="relative mt-16 md:mt-24">
          {/* Vertical connecting line for Desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[#F5C84B]/0 via-[#F5C84B]/20 to-[#F5C84B]/0"></div>

          <div className="space-y-8 md:space-y-0">
            {PROCESS_TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.step}
                  className="relative flex flex-col md:flex-row items-center justify-between md:min-h-[160px]"
                >
                  {/* Left side (content or empty) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 0 : -30, y: isEven ? 20 : 0 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={`w-full md:w-5/12 ${isEven ? 'md:order-1 md:text-right md:pr-12' : 'hidden md:block md:order-3'}`}
                  >
                    {isEven && (
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-[#F5C84B]/40 hover:bg-[#111827] transition-all shadow-lg hover:-translate-y-1">
                        <span className="inline-block text-[#F5C84B] font-bold text-sm mb-2 font-cinzel">STEP {item.step}</span>
                        <h4 className="text-xl font-bold text-white mb-2 font-cinzel">{item.title}</h4>
                        <p className="text-sm text-gray-400 font-inter leading-relaxed">{item.desc}</p>
                      </div>
                    )}
                  </motion.div>

                  {/* Center Node */}
                  <div className="md:order-2 md:w-2/12 flex justify-center z-10 mb-4 md:mb-0 hidden md:flex">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, type: "spring" }}
                      className="w-12 h-12 rounded-full bg-[#070C17] border-2 border-[#F5C84B] flex items-center justify-center shadow-[0_0_15px_rgba(245,200,75,0.4)]"
                    >
                      <span className="text-[#F5C84B] font-bold font-cinzel text-sm">{item.step}</span>
                    </motion.div>
                  </div>

                  {/* Right side (content or empty) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : 0, y: isEven ? 0 : 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={`w-full md:w-5/12 ${!isEven ? 'md:order-3 md:text-left md:pl-12' : 'hidden md:block md:order-1'}`}
                  >
                    {!isEven && (
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-[#F5C84B]/40 hover:bg-[#111827] transition-all shadow-lg hover:-translate-y-1">
                        <span className="inline-block text-[#F5C84B] font-bold text-sm mb-2 font-cinzel">STEP {item.step}</span>
                        <h4 className="text-xl font-bold text-white mb-2 font-cinzel">{item.title}</h4>
                        <p className="text-sm text-gray-400 font-inter leading-relaxed">{item.desc}</p>
                      </div>
                    )}
                  </motion.div>

                  {/* Mobile layout (only shows on small screens) */}
                  <div className="w-full md:hidden flex gap-4">
                    <div className="w-10 flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-[#070C17] border border-[#F5C84B] flex items-center justify-center shrink-0 z-10 shadow-[0_0_10px_rgba(245,200,75,0.3)]">
                        <span className="text-[#F5C84B] font-bold font-cinzel text-xs">{item.step}</span>
                      </div>
                      {idx !== PROCESS_TIMELINE.length - 1 && (
                        <div className="w-px h-full bg-gradient-to-b from-[#F5C84B]/40 to-transparent mt-2"></div>
                      )}
                    </div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="flex-1 pb-8"
                    >
                      <div className="p-5 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#F5C84B]/40"></div>
                        <h4 className="text-lg font-bold text-white mb-1.5 font-cinzel">{item.title}</h4>
                        <p className="text-xs text-gray-400 font-inter leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
