import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import { FAQ_LIST } from '../../constants';
import { ChevronDown, Sparkles } from 'lucide-react';
import { openWhatsAppDirect } from '../../utils/whatsapp';

const FaqSection = ({ onOpenModal }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-24 md:py-32 relative bg-[#0B132B] border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#312E81]/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & CTA */}
          <div className="lg:col-span-5 sticky top-32">
            <SectionHeading
              badge="Clarity & Transparency"
              title="Frequently Asked Questions"
              subtitle="Find answers regarding our Vedic astrological consultations, privacy standards, and remedy effectiveness."
              align="left"
              className="!mb-8"
            />

            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#111827] to-[#070C17] border border-[#F5C84B]/30 shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
              <h4 className="text-xl font-bold font-cinzel text-white mb-3">Still have a question?</h4>
              <p className="text-sm text-gray-400 font-inter mb-6">
                If you cannot find the answer you are looking for, please connect with our 24/7 support desk on WhatsApp.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => openWhatsAppDirect("Hello Astrologer Ravi Sharma, I have a quick question before booking.")}
                  className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-[0_5px_20px_rgba(37,211,102,0.3)] transition-all flex items-center justify-center gap-2 font-manrope"
                >
                  <span className="font-bold text-lg">WA</span> Ask on WhatsApp
                </button>
                <button
                  onClick={() => onOpenModal("General Inquiry")}
                  className="w-full py-3.5 rounded-xl bg-white/5 hover:bg-[#F5C84B] border border-[#F5C84B]/40 text-[#F5C84B] hover:text-[#070C17] font-bold text-sm transition-all flex items-center justify-center gap-2 font-manrope"
                >
                  <Sparkles className="w-4 h-4" /> Book Consultation
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {FAQ_LIST.map((faq, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen 
                        ? 'bg-[#111827] border-[#F5C84B]/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' 
                        : 'bg-white/5 border-white/10 hover:border-[#F5C84B]/20 hover:bg-white/10'
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className={`text-base md:text-lg font-bold font-cinzel pr-4 transition-colors ${
                        isOpen ? 'text-[#F5C84B]' : 'text-white'
                      }`}>
                        {faq.q}
                      </span>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen ? 'bg-[#F5C84B]/20 text-[#F5C84B]' : 'bg-white/10 text-gray-400'
                      }`}>
                        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </div>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 pt-2 text-sm md:text-base text-gray-300 font-inter leading-relaxed font-light border-t border-white/5 mt-2">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FaqSection;
