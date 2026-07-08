/**
 * Utility to format and trigger WhatsApp redirection with structured consultation data
 */
export const ASTROLOGER_PHONE = "919116989988"; // Format: country code + number without plus
export const DISPLAY_PHONE = "+91 9116989988";
export const EMAIL = "contact@besttrustedastrologer.com";
export const OFFICE_ADDRESS = "Astrologer Ravi Sharma Vedic Center, Jaipur, Rajasthan, India";

export const openWhatsAppConsultation = (data = {}) => {
  const {
    name = "Not Provided",
    phone = "Not Provided",
    dob = "Not Specified",
    birthTime = "Not Specified",
    birthPlace = "Not Specified",
    problem = "General Consultation",
    message = "No extra details provided."
  } = data;

  const formattedText = `🙏 *Vedic Astrology Consultation Inquiry*
----------------------------------------
👤 *Name:* ${name}
📱 *Phone:* ${phone}
📅 *DOB:* ${dob}
⏰ *Birth Time:* ${birthTime}
📍 *Birth Place:* ${birthPlace}
✨ *Category:* ${problem}
💬 *Message:* ${message}
----------------------------------------
_Sent via BestTrustedAstrologer.com_`;

  const encoded = encodeURIComponent(formattedText);
  const url = `https://wa.me/${ASTROLOGER_PHONE}?text=${encoded}`;
  window.open(url, "_blank");
};

export const openWhatsAppDirect = (customText = "Hello Astrologer Ravi Sharma, I need astrological consultation and guidance.") => {
  const encoded = encodeURIComponent(customText);
  const url = `https://wa.me/${ASTROLOGER_PHONE}?text=${encoded}`;
  window.open(url, "_blank");
};
