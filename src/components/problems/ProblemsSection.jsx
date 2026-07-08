import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import { PROBLEMS_SOLVED } from '../../constants';
import { ArrowUpRight } from 'lucide-react';

const ProblemsSection = ({ onOpenModal }) => {
  return (
    <section id="problems" className="py-24 md:py-32 relative bg-[#0B132B] border-t border-white/5 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#F5C84B]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge="What Are You Facing?"
          title="Life Challenges We Solve"
          subtitle="No obstacle is too difficult when aligned with cosmic wisdom. Select your current life challenge below to get immediate astrological answers and remedies."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
          {PROBLEMS_SOLVED.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 6) * 0.08 }}
              onClick={() => onOpenModal(item.title)}
              className="group cursor-pointer p-5 rounded-2xl bg-[#111827]/80 hover:bg-[#1E293B] border border-white/10 hover:border-[#F5C84B]/60 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden shadow-lg hover:-translate-y-1.5"
            >
              {/* Corner arrow icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#F5C84B]">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              {/* Emoji illustration */}
              <div className="text-4xl sm:text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {item.emoji}
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-base font-bold font-cinzel text-white group-hover:text-[#F5C84B] transition-colors line-clamp-2">
                {item.title}
              </h3>

              {/* Mini description */}
              <p className="text-[11px] text-gray-400 mt-1 line-clamp-2 font-inter opacity-80 group-hover:opacity-100">
                {item.desc}
              </p>

              {/* Bottom accent glow bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5C84B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner inside Problems */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-[#312E81]/60 via-[#111827] to-[#070C17] border border-[#F5C84B]/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="text-xl md:text-2xl font-bold font-cinzel text-white mb-1">
              Facing an unlisted or complex problem?
            </h4>
            <p className="text-sm text-gray-300 font-inter">
              Every Janam Kundali is unique. Speak directly with Astrologer Ravi Sharma for a private reading.
            </p>
          </div>
          <button
            onClick={() => onOpenModal("Complex/Custom Life Challenge")}
            className="px-6 py-3.5 rounded-xl bg-[#F5C84B] hover:bg-[#FFD700] text-[#070C17] font-bold text-sm shrink-0 shadow-[0_5px_20px_rgba(245,200,75,0.3)] transition-all cursor-pointer font-manrope"
          >
            Request Private Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProblemsSection;
