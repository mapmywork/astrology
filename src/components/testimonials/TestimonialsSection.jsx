import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import SectionHeading from '../common/SectionHeading';
import { TESTIMONIALS } from '../../constants';
import { Star, PlayCircle, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 md:py-32 relative bg-[#070C17] border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#F5C84B]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge="Real Client Stories"
          title="What Our Clients Say"
          subtitle="Read inspiring testimonials and watch video feedback from individuals whose lives and relationships were transformed by the accurate guidance of Astrologer Ravi Sharma."
          align="center"
        />



        {/* Text Testimonials Carousel using Swiper */}
        <div className="pb-12">
          <Swiper
            modules={[Autoplay, Pagination, EffectCoverflow]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: false,
            }}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="w-full max-w-6xl !py-8"
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 30 },
              1024: { slidesPerView: 3, spaceBetween: 40 }
            }}
          >
            {TESTIMONIALS.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <div className="h-full bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:bg-white/[0.05] hover:border-[#F5C84B]/30 transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.5)] relative group">
                  {/* Big Quote Icon background */}
                  <Quote className="absolute top-6 right-6 w-16 h-16 text-white/5 group-hover:text-[#F5C84B]/10 transition-colors pointer-events-none" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-[#F5C84B] text-[#F5C84B]' : 'text-gray-600'}`} />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed font-inter font-light italic mb-8 relative z-10">
                    "{review.text}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-4 mt-auto border-t border-white/10 pt-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#312E81] to-[#111827] border border-[#F5C84B]/40 flex items-center justify-center text-[#F5C84B] font-bold font-cinzel text-lg shadow-inner">
                      {review.initial}
                    </div>
                    <div>
                      <h5 className="text-white font-bold font-cinzel">{review.name}</h5>
                      <p className="text-xs text-gray-400 font-inter">{review.location} • {review.category}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
