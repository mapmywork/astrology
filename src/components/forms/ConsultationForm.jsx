import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { openWhatsAppConsultation } from '../../utils/whatsapp';
import { Sparkles, Send, PhoneCall, CheckCircle2 } from 'lucide-react';

const ConsultationForm = ({ onSuccess, defaultProblem = "General Consultation", compact = false }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      problem: defaultProblem
    }
  });

  const onSubmit = (data) => {
    setIsSubmitting(true);
    setTimeout(() => {
      openWhatsAppConsultation(data);
      setIsSubmitting(false);
      setSubmitted(true);
      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }
      setTimeout(() => {
        setSubmitted(false);
        reset();
      }, 5000);
    }, 600);
  };

  if (submitted) {
    return (
      <div className="text-center py-12 px-6 bg-white/5 border border-[#22C55E]/30 rounded-2xl backdrop-blur-xl animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-[#22C55E]/20 text-[#22C55E] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-white font-cinzel mb-2">Request Transmitted!</h3>
        <p className="text-gray-300 max-w-md mx-auto mb-6">
          Your consultation details have been sent to Astrologer Ravi Sharma on WhatsApp. We are connecting you now...
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="px-6 py-2 rounded-lg bg-[#F5C84B] text-[#070C17] font-semibold text-sm hover:bg-[#FFD700] transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-5">
      {/* Name and Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="e.g. Rahul Sharma"
            {...register("name", { required: "Name is required" })}
            className={`w-full px-4 py-3 rounded-xl bg-[#111827]/80 border ${
              errors.name ? 'border-red-500' : 'border-white/10'
            } text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C84B] transition-colors`}
          />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9+ -]{10,15}$/,
                message: "Enter a valid phone number"
              }
            })}
            className={`w-full px-4 py-3 rounded-xl bg-[#111827]/80 border ${
              errors.phone ? 'border-red-500' : 'border-white/10'
            } text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C84B] transition-colors`}
          />
          {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      {/* DOB and Birth Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
            Date of Birth
          </label>
          <input
            type="text"
            placeholder="DD / MM / YYYY"
            {...register("dob")}
            className="w-full px-4 py-3 rounded-xl bg-[#111827]/80 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C84B] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
            Time of Birth
          </label>
          <input
            type="text"
            placeholder="e.g. 10:30 AM (or Approx)"
            {...register("birthTime")}
            className="w-full px-4 py-3 rounded-xl bg-[#111827]/80 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C84B] transition-colors"
          />
        </div>
      </div>

      {/* Birth Place and Problem Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
            Place of Birth (City/Country)
          </label>
          <input
            type="text"
            placeholder="e.g. Jaipur, Rajasthan"
            {...register("birthPlace")}
            className="w-full px-4 py-3 rounded-xl bg-[#111827]/80 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C84B] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
            Primary Area of Concern
          </label>
          <select
            {...register("problem")}
            className="w-full px-4 py-3 rounded-xl bg-[#111827]/80 border border-white/10 text-white focus:outline-none focus:border-[#F5C84B] transition-colors cursor-pointer"
          >
            <option value="Love Marriage Guidance">Love Marriage Guidance</option>
            <option value="Relationship & Breakup Solutions">Relationship & Breakup Solutions</option>
            <option value="Husband Wife Harmony">Husband Wife Harmony</option>
            <option value="Career Astrology">Career Astrology</option>
            <option value="Business & Finance">Business & Finance</option>
            <option value="Kundali Matching">Kundali Matching</option>
            <option value="Vastu Consultation">Vastu Consultation</option>
            <option value="Legal & Property Disputes">Legal & Property Disputes</option>
            <option value="General Vedic Reading">General Vedic Reading</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1.5">
          Describe Your Situation (100% Confidential)
        </label>
        <textarea
          rows={compact ? 3 : 4}
          placeholder="Briefly describe what you are facing and what guidance you seek..."
          {...register("message")}
          className="w-full px-4 py-3 rounded-xl bg-[#111827]/80 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#F5C84B] transition-colors resize-y"
        ></textarea>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#FDE68A] via-[#F5C84B] to-[#D97706] text-[#070C17] font-bold text-base md:text-lg flex items-center justify-center gap-3 shadow-[0_10px_25px_rgba(245,200,75,0.3)] hover:shadow-[0_15px_35px_rgba(245,200,75,0.5)] hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <span className="w-5 h-5 border-2 border-[#070C17] border-t-transparent rounded-full animate-spin"></span>
            Generating WhatsApp Message...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Book Instant Consultation on WhatsApp
            <Send className="w-4 h-4 ml-1" />
          </>
        )}
      </button>

      <p className="text-center text-xs text-gray-500 mt-2 flex items-center justify-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
        Your details are strictly confidential and encrypted under Vedic privacy ethics.
      </p>
    </form>
  );
};

export default ConsultationForm;
