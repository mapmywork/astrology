import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Phone, Heart, Users, Briefcase, Home as HomeIcon, Star, Scale, ShieldAlert } from 'lucide-react';
import { DISPLAY_PHONE, openWhatsAppDirect } from '../../utils/whatsapp';

const slides = [
  {
    id: 1,
    title: "ASTROLOGER RAVI SHARMA JI",
    phone: DISPLAY_PHONE,
    services: [
      { icon: Heart, text: "LOVE PROBLEM GUIDANCE" },
      { icon: Users, text: "PARENTS APPROVAL SUPPORT" },
      { icon: Scale, text: "DIVORCE PROBLEM GUIDANCE" },
      { icon: ShieldAlert, text: "MARRIED LIFE PROBLEMS" },
      { icon: Star, text: "KUNDALI MATCHING" },
    ],
    images: [
      "/images/love.png",
      "/images/family.png",
      "/images/career.png",
      "/images/astrology.png"
    ]
  },
  {
    id: 2,
    title: "ASTROLOGER RAVI SHARMA JI",
    phone: DISPLAY_PHONE,
    services: [
      { icon: Briefcase, text: "CAREER & BUSINESS GROWTH" },
      { icon: HomeIcon, text: "PROPERTY DISPUTE GUIDANCE" },
      { icon: Star, text: "FINANCIAL STABILITY" },
      { icon: ShieldAlert, text: "FOREIGN SETTLEMENT" },
      { icon: Users, text: "FAMILY PEACE REMEDIES" },
    ],
    images: [
      "/images/career.png",
      "/images/astrology.png",
      "/images/love.png",
      "/images/family.png"
    ]
  }
];

const HeroSection = ({ onOpenModal }) => {
  return (
    <section id="hero" className="relative w-full h-[100vh] min-h-[700px] bg-black overflow-hidden pt-20">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        className="w-full h-full hero-slider"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="w-full h-full relative flex flex-col md:flex-row bg-black">
              
              {/* Left Side: Black background with golden elements */}
              <div 
                className="w-full md:w-[55%] h-full bg-black relative z-10 flex flex-col justify-center px-4 sm:px-8 lg:px-12 py-8"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)'
                }}
              >
                {/* Decorative gold line on the right edge */}
                <div className="absolute top-0 right-0 w-2 h-full bg-[#F5C84B] origin-top transform skew-x-[-15deg] hidden md:block"></div>

                <div className="max-w-xl">
                  {/* Title */}
                  <div className="text-center md:text-left mb-6 relative inline-block">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-cinzel text-white uppercase tracking-wider drop-shadow-lg leading-tight">
                      {slide.title}
                    </h1>
                    <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
                       <div className="w-16 h-0.5 bg-[#F5C84B]"></div>
                       <span className="text-[#F5C84B] text-2xl">❖</span>
                       <div className="w-16 h-0.5 bg-[#F5C84B]"></div>
                    </div>
                  </div>

                  {/* Phone Number Box */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-[#FFD700] via-[#F5C84B] to-[#D97706] rounded-full p-2 pr-6 sm:pr-8 mb-8 shadow-[0_0_20px_rgba(245,200,75,0.4)] w-max mx-auto md:mx-0 cursor-pointer hover:scale-105 transition-transform" onClick={() => openWhatsAppDirect()}>
                    <div className="flex gap-2">
                      <div className="w-12 h-12 rounded-full bg-[#070C17] flex items-center justify-center">
                        <Phone className="w-6 h-6 text-[#F5C84B]" />
                      </div>
                      <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center">
                        <span className="font-bold text-xl text-white">WA</span>
                      </div>
                    </div>
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#070C17] tracking-tight">
                      {slide.phone}
                    </span>
                  </div>

                  {/* Services List */}
                  <div className="space-y-3">
                    {slide.services.map((service, index) => {
                      const Icon = service.icon;
                      return (
                        <div key={index} onClick={() => onOpenModal(service.text)} className="group cursor-pointer flex items-center gap-4 bg-transparent border-2 border-[#F5C84B] rounded-full p-1.5 pr-6 w-max hover:bg-[#F5C84B]/10 transition-colors">
                          <div className="w-10 h-10 rounded-full bg-[#F5C84B] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 text-[#070C17]" />
                          </div>
                          <span className="text-sm sm:text-base md:text-lg font-bold text-white uppercase tracking-wide group-hover:text-[#F5C84B] transition-colors">
                            {service.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Side: Image Collage */}
              <div className="absolute top-0 right-0 w-full md:w-[55%] h-full z-0 md:pl-20">
                <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-2 p-4">
                  {slide.images.map((img, idx) => (
                    <div key={idx} className="w-full h-full relative overflow-hidden rounded-lg shadow-2xl">
                      <img src={img} alt="Astrology guidance" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                      {/* Golden overlay border */}
                      <div className="absolute inset-0 border-2 border-[#F5C84B]/40 rounded-lg pointer-events-none"></div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Styles for Swiper Navigation */}
      <style dangerouslySetInnerHTML={{__html: `
        .hero-slider .swiper-button-next,
        .hero-slider .swiper-button-prev {
          color: #F5C84B !important;
          background: rgba(0,0,0,0.5);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 1px solid #F5C84B;
        }
        .hero-slider .swiper-button-next:after,
        .hero-slider .swiper-button-prev:after {
          font-size: 20px !important;
          font-weight: bold;
        }
        .hero-slider .swiper-pagination-bullet {
          background: white;
          opacity: 0.5;
        }
        .hero-slider .swiper-pagination-bullet-active {
          background: #F5C84B;
          opacity: 1;
        }
      `}} />
    </section>
  );
};

export default HeroSection;
