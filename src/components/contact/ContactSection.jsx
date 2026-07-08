import React from 'react';
import { motion } from 'framer-motion';
import { DISPLAY_PHONE, EMAIL, OFFICE_ADDRESS, openWhatsAppDirect } from '../../utils/whatsapp';
import ConsultationForm from '../forms/ConsultationForm';
import { Phone, Mail, MapPin, Sparkles, MessageCircle } from 'lucide-react';

const ContactSection = ({ onOpenModal }) => {
  return (
    <>
      {/* 11. Grand CTA Section */}
      <section className="relative py-20 overflow-hidden bg-[#312E81]">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#312E81] via-[#070C17] to-[#F5C84B]/20"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#F5C84B]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-cinzel text-white mb-6 leading-tight drop-shadow-lg">
              Ready To <span className="text-[#F5C84B]">Transform</span> Your Life?
            </h2>
            <p className="text-gray-300 text-lg md:text-xl font-inter max-w-2xl mx-auto mb-10 font-light">
              Don't let planetary obstacles delay your happiness. Connect with Astrologer Ravi Sharma today for guaranteed Vedic guidance.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onOpenModal}
                className="px-8 py-4 rounded-2xl bg-[#F5C84B] hover:bg-[#FFD700] text-[#070C17] font-bold text-lg flex items-center gap-2 shadow-[0_10px_30px_rgba(245,200,75,0.4)] hover:scale-105 transition-all cursor-pointer font-manrope"
              >
                <Sparkles className="w-5 h-5" />
                Book Consultation
              </button>
              
              <button
                onClick={() => openWhatsAppDirect()}
                className="px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg flex items-center gap-2 shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-105 transition-all cursor-pointer font-manrope"
              >
                <span className="font-bold text-xl">WA</span>
                WhatsApp
              </button>
              
              <a
                href={`tel:${DISPLAY_PHONE.replace(/[^0-9+]/g, '')}`}
                className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-lg flex items-center gap-2 hover:scale-105 transition-all font-manrope backdrop-blur-md"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 12. Contact Form Section */}
      <section id="contact" className="py-24 md:py-32 relative bg-[#070C17] border-t border-white/5 overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#312E81]/15 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5C84B]/10 border border-[#F5C84B]/30 text-[#F5C84B] text-xs uppercase tracking-widest font-semibold mb-6">
                  <MessageCircle className="w-3.5 h-3.5" />
                  Connect Directly
                </div>
                <h2 className="text-3xl md:text-5xl font-bold font-cinzel text-white leading-tight mb-4">
                  Let's Discuss Your <span className="text-[#F5C84B]">Janam Kundali</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-base font-inter leading-relaxed">
                  We are available 24/7. Fill out the form or use our direct contact methods below for urgent astrological readings.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F5C84B]/40 transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-[#F5C84B]/10 text-[#F5C84B] flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider font-cinzel mb-1">Phone / WhatsApp</h4>
                    <a href={`tel:${DISPLAY_PHONE.replace(/[^0-9+]/g, '')}`} className="text-xl font-bold text-white hover:text-[#F5C84B] transition-colors block">
                      {DISPLAY_PHONE}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F5C84B]/40 transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-white/5 text-gray-300 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider font-cinzel mb-1">Email Address</h4>
                    <a href={`mailto:${EMAIL}`} className="text-base font-semibold text-white hover:text-[#F5C84B] transition-colors block break-all">
                      {EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F5C84B]/40 transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-white/5 text-gray-300 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider font-cinzel mb-1">Main Office</h4>
                    <p className="text-base font-semibold text-white">
                      {OFFICE_ADDRESS}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Glassmorphism Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="p-6 md:p-10 rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
                {/* Form glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#F5C84B]/10 rounded-full blur-[100px] pointer-events-none"></div>
                
                <h3 className="text-2xl font-bold font-cinzel text-white mb-2 relative z-10">Request a Consultation</h3>
                <p className="text-sm text-gray-400 mb-8 font-inter relative z-10">Enter your details and we will redirect you to WhatsApp instantly.</p>
                
                <div className="relative z-10">
                  <ConsultationForm />
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;
