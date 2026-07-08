import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ShieldCheck } from 'lucide-react';
import ConsultationForm from '../forms/ConsultationForm';

const ConsultationModal = ({ isOpen, onClose, defaultProblem = "General Consultation" }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#070C17]/80 backdrop-blur-md"
          ></motion.div>

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-gradient-to-b from-[#111827] to-[#0B132B] border border-[#F5C84B]/30 rounded-3xl p-6 md:p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] z-10 overflow-hidden my-8"
          >
            {/* Background glow decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#312E81]/30 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F5C84B]/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5C84B]/10 border border-[#F5C84B]/30 text-[#F5C84B] text-xs uppercase tracking-widest font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Vedic Consultation Desk
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white font-cinzel tracking-tight">
                Connect With Astrologer Ravi Sharma
              </h2>
              <p className="text-gray-400 text-sm mt-1 max-w-md mx-auto">
                Share your birth details below for immediate horoscope analysis and personalized spiritual remedies.
              </p>
            </div>

            {/* Form */}
            <div className="relative z-10">
              <ConsultationForm
                onSuccess={onClose}
                defaultProblem={defaultProblem}
                compact={true}
              />
            </div>

            {/* Footer trust badge */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
              <span>100% Confidential • World-Class Vedic Accuracy • 17+ Years Practice</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConsultationModal;
