import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = "", hover = true, onClick, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={`glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden ${
        hover ? 'glass-card-hover cursor-pointer group' : ''
      } ${className}`}
    >
      {/* Subtle top glowing border gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5C84B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {children}
    </motion.div>
  );
};

export default GlassCard;
