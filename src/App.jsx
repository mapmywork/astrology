import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Home from './pages/Home';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import './index.css';

function App() {
  // Initialize Lenis smooth scroll
  useSmoothScroll();

  return (
    <HelmetProvider>
      <Router>
        {/* Global SEO Meta Tags & Schema */}
        <Helmet>
          <title>Astrologer Ravi Sharma | Best Trusted Vedic Astrologer</title>
          <meta name="description" content="India's Most Trusted Vedic Astrologer Ravi Sharma. 17+ years experience in Love Marriage, Husband-Wife Disputes, Career Growth, Vastu & Kundali Matching." />
          <meta name="keywords" content="Vedic Astrologer, Love Marriage Specialist, Vastu Consultant, Kundali Matching, Astrologer Ravi Sharma" />
          
          <meta property="og:title" content="Astrologer Ravi Sharma | Best Trusted Vedic Astrologer" />
          <meta property="og:description" content="Get instant astrological guidance for love, marriage, career & Vastu from 17+ years experienced Vedic specialist Astrologer Ravi Sharma." />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://besttrustedastrologer.com" />
          
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Astrologer Ravi Sharma" />
          <meta name="twitter:description" content="Authentic Vedic Astrological Solutions." />

          <link rel="canonical" href="https://besttrustedastrologer.com" />

          {/* Local Business Schema */}
          <script type="application/ld+json">
            {`
              {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "name": "Astrologer Ravi Sharma",
                "image": "https://besttrustedastrologer.com/logo.svg",
                "telephone": "+919116989988",
                "email": "contact@besttrustedastrologer.com",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Jaipur",
                  "addressRegion": "Rajasthan",
                  "addressCountry": "IN"
                },
                "priceRange": "$$",
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": "4.9",
                  "reviewCount": "15000"
                }
              }
            `}
          </script>
        </Helmet>

        <Routes>
          <Route path="/" element={<Home />} />
          {/* Catch-all route to redirect back to home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Router>
    </HelmetProvider>
  );
}

export default App;
