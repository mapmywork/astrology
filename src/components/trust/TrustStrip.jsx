import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Users, Clock, Globe } from 'lucide-react';

const TrustStrip = () => {
  const trustItems = [
    {
      icon: <Star className="w-5 h-5 fill-[#F5C84B] text-[#F5C84B]" />,
      title: "4.9 Rating",
      subtitle: "⭐⭐⭐⭐⭐ Verified Google Reviews"
    },
    {
      icon: <Users className="w-5 h-5 text-[#FFD700]" />,
      title: "15,000+ Consultations",
      subtitle: "Successfully Guided Clients"
    },
    {
      icon: <Award className="w-5 h-5 text-[#F5C84B]" />,
      title: "17+ Years Experience",
      subtitle: "Authentic Vedic & Vastu Mastery"
    },
    {
      icon: <Clock className="w-5 h-5 text-[#22C55E]" />,
      title: "24×7 Support",
      subtitle: "Phone & WhatsApp Desk"
    },
    {
      icon: <Globe className="w-5 h-5 text-[#38BDF8]" />,
      title: "Worldwide Clients",
      subtitle: "India, USA, UK, Canada & Aus"
    }
  ];

  return (
    <section className="relative z-20 bg-[#0B132B] border-y border-white/10 py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {trustItems.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`flex flex-col items-center text-center p-3 sm:px-4 ${
                idx > 0 ? 'pt-6 sm:pt-3' : ''
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-2.5 shadow-inner">
                {item.icon}
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white font-cinzel">{item.title}</h4>
              <p className="text-xs text-gray-400 mt-0.5">{item.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
