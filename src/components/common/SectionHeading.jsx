import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ badge, title, subtitle, align = "center", className = "" }) => {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-16 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'} ${className}`}
    >
      {badge && (
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5C84B]/10 border border-[#F5C84B]/30 text-[#F5C84B] text-xs uppercase tracking-widest font-semibold mb-4 ${
            isCenter ? 'mx-auto' : ''
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F5C84B] animate-pulse"></span>
          {badge}
        </div>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-4 font-cinzel">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-base md:text-lg leading-relaxed font-inter">
          {subtitle}
        </p>
      )}
      <div
        className={`w-16 h-1 bg-gradient-to-r from-[#F5C84B] to-[#FFD700] rounded-full mt-6 ${
          isCenter ? 'mx-auto' : ''
        }`}
      ></div>
    </motion.div>
  );
};

export default SectionHeading;
