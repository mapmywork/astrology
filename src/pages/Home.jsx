import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/hero/HeroSection';
import TrustStrip from '../components/trust/TrustStrip';
import ServicesSection from '../components/services/ServicesSection';
import ProblemsSection from '../components/problems/ProblemsSection';
import WhyChooseSection from '../components/whyChoose/WhyChooseSection';
import AboutSection from '../components/about/AboutSection';
import ProcessSection from '../components/process/ProcessSection';
import StatisticsSection from '../components/statistics/StatisticsSection';
import TestimonialsSection from '../components/testimonials/TestimonialsSection';
import FaqSection from '../components/faq/FaqSection';
import ContactSection from '../components/contact/ContactSection';
import Footer from '../components/layout/Footer';
import FloatingButtons from '../components/layout/FloatingButtons';
import ConsultationModal from '../components/common/ConsultationModal';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDefaultProblem, setModalDefaultProblem] = useState("General Consultation");

  const handleOpenModal = (problem = "General Consultation") => {
    // If the event object is passed accidentally, default to General Consultation
    if (typeof problem === 'object') {
      problem = "General Consultation";
    }
    setModalDefaultProblem(problem);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#070C17] text-white selection:bg-[#F5C84B] selection:text-[#070C17]">
      {/* Navigation */}
      <Navbar onOpenModal={handleOpenModal} />

      {/* Main Content */}
      <main>
        <HeroSection onOpenModal={handleOpenModal} />
        <TrustStrip />
        <ServicesSection onOpenModal={handleOpenModal} />
        <ProblemsSection onOpenModal={handleOpenModal} />
        <WhyChooseSection />
        <AboutSection onOpenModal={handleOpenModal} />
        <ProcessSection />
        <StatisticsSection />
        <TestimonialsSection />
        <FaqSection onOpenModal={handleOpenModal} />
        <ContactSection onOpenModal={handleOpenModal} />
      </main>

      {/* Footer */}
      <Footer onOpenModal={handleOpenModal} />

      {/* Floating Action Buttons */}
      <FloatingButtons onOpenModal={handleOpenModal} />

      {/* Global Consultation Modal */}
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        defaultProblem={modalDefaultProblem}
      />
    </div>
  );
};

export default Home;
