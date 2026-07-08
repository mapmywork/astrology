import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Sparkles, Compass, Shield, BookOpen } from 'lucide-react';
import { DISPLAY_PHONE } from '../../utils/whatsapp';

const AboutSection = ({ onOpenModal }) => {
  return (
    <section id="about" className="py-24 md:py-32 relative bg-[#0B132B] border-t border-white/5 overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#312E81]/20 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative border frame */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#312E81] via-[#F5C84B]/30 to-[#FFD700] opacity-40 blur-lg"></div>

              {/* Main Image Portrait Card */}
              <div className="relative rounded-3xl bg-[#111827] border border-[#F5C84B]/30 p-8 text-center overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.8)]">
                {/* Background astrological mandala */}
                <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
                  <span className="text-[250px]">☸️</span>
                </div>

                {/* Meditating Sage / Astrologer Symbol */}
                <div className="w-36 h-36 mx-auto mb-6 rounded-full bg-gradient-to-tr from-[#312E81] via-[#F5C84B] to-[#FFD700] p-1 shadow-[0_0_30px_rgba(245,200,75,0.4)]">
                  <div className="w-full h-full rounded-full bg-[#070C17] flex items-center justify-center text-6xl">
                    🧘‍♂️
                  </div>
                </div>

                <h3 className="text-2xl font-bold font-cinzel text-white">Astrologer Ravi Sharma</h3>
                <p className="text-[#F5C84B] text-xs font-semibold uppercase tracking-widest mt-1 mb-6">
                  Chief Vedic Astrologer & Vastu Consultant
                </p>

                {/* Experience badge */}
                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-left mb-6 w-full">
                  <div className="w-10 h-10 rounded-xl bg-[#F5C84B]/20 text-[#F5C84B] flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white font-cinzel leading-none">17+ Years</div>
                    <div className="text-xs text-gray-400 mt-0.5">Excellence in Classical Astrology</div>
                  </div>
                </div>

                {/* Quote Box */}
                <div className="p-4 rounded-xl bg-[#070C17]/80 border border-white/5 text-left relative">
                  <span className="text-2xl text-[#F5C84B] font-serif absolute -top-2 left-3 opacity-60">“</span>
                  <p className="text-xs text-gray-300 italic pl-4 font-inter leading-relaxed">
                    Astrology is not about changing your fate; it is about illuminating your path so you can walk with wisdom, courage, and divine grace.
                  </p>
                </div>
              </div>

              {/* Floating Verified Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-4 sm:-right-6 px-4 py-2.5 rounded-2xl bg-[#070C17] border border-[#22C55E]/40 shadow-xl flex items-center gap-2.5 z-20"
              >
                <div className="w-3 h-3 rounded-full bg-[#22C55E] animate-ping"></div>
                <span className="text-xs font-bold text-white uppercase tracking-wider">100% Authentic Vedic lineage</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Bio, Mission, Vision, Experience */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#F5C84B]/10 border border-[#F5C84B]/30 text-[#F5C84B] text-xs uppercase tracking-widest font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>About Our Founder</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-cinzel text-white leading-tight">
              A Tradition of Astrological Wisdom & Dedicated Guidance
            </h2>

            <p className="text-gray-300 text-base md:text-lg font-inter leading-relaxed font-light">
              <strong className="text-white font-semibold">Astrologer Ravi Sharma</strong> is a globally renowned Vedic astrologer and Vastu Shastra specialist with over 17 years of dedicated practice. Born into a respected lineage of traditional scholars, he combines ancient Parashari wisdom with modern analytical rigor to solve complex human challenges.
            </p>

            <p className="text-gray-400 text-sm md:text-base font-inter leading-relaxed font-light">
              Over his illustrious career, he has successfully guided more than 15,000 individuals, couples, and business leaders through troubled marriages, career hurdles, legal disputes, and financial crises. His consultations are renowned for deep accuracy, compassion, and ethical, positive remedies.
            </p>

            {/* Mission & Vision Split Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 text-[#F5C84B] font-bold font-cinzel mb-1.5">
                  <Compass className="w-4 h-4" />
                  <span>Our Mission</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-inter">
                  To provide genuine, fear-free astrological guidance that empowers individuals to overcome karmic hurdles and achieve lasting peace.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 text-[#FFD700] font-bold font-cinzel mb-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Our Vision</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-inter">
                  To preserve and elevate the sanctity of Vedic science by setting a global benchmark for ethical consultations and trust.
                </p>
              </div>
            </div>

            {/* 6 Key Mastery Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Classical Parashari Vedic Astrology",
                "Advanced Vastu Shastra Consultation",
                "Janam Kundali & Manglik Dosha",
                "Ethical Gemstone & Mantra Remedies",
                "Love & Marriage Dispute Resolution",
                "Career & Financial Prosperity Timing"
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={() => onOpenModal("Personal Horoscope Consultation")}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FDE68A] via-[#F5C84B] to-[#D97706] text-[#070C17] font-bold text-sm flex items-center gap-2 shadow-[0_5px_20px_rgba(245,200,75,0.3)] hover:scale-105 transition-all cursor-pointer font-manrope"
              >
                <Sparkles className="w-4 h-4" />
                <span>Consult Astrologer Ravi Sharma</span>
              </button>
              
              <span className="text-xs text-gray-400 hidden sm:inline">
                Direct Call: <strong className="text-white">{DISPLAY_PHONE}</strong>
              </span>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
