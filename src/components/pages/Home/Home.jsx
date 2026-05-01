import { useState } from "react";
import SEO from "../../SEO";

// Sections
import Hero from "../../sections/Hero/Hero";
import PlacementPartners from "../../sections/Placement/PlacementPartners";
import WhyChooseUs from "../../sections/About/WhyChooseUs";
import StatsCTA from "../../sections/CTA/StatsCTA";
import CourseGrid from "../../sections/Courses/CourseGrid";
import VideoTestimonials from "../../sections/Testimonials/VideoTestimonials";
import StudentZone from "../../sections/StudentZone/StudentZone";
import StudentEnquirySection from "../../sections/Enquiry/StudentEnquirySection";

import TestimonialCards from "../../sections/Testimonials/TestimonialCards";
import AboutTeam from "../../sections/About/AboutTeam";
import Affiliate from "../../sections/Affiliate/Affiliate";

// Common Components
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";

// Layout
import GoogleReviews from "../../sections/GoogleReviews/GoogleReviews";
import Footer from "../../layout/Footer/Footer";

export default function Home({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  // Handler for brochure download CTA
  const handleBrochureClick = () => {
    setModalIntent({ 
      type: 'brochure', 
      source: 'home_page_cta',
      timestamp: new Date().toISOString()
    });
    setMobileOpen(true);
  };

  // Handler for banner/general enquiry
  const handleBannerClick = () => {
    setModalIntent({ 
      type: 'general', 
      source: 'home_page_banner'
    });
    setMobileOpen(true);
  };

  // Close modal and reset intent
  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="Best AI & Machine Learning Institute in India | IAIAC"
        description="IAIAC: Institute of Artificial Intelligence and Applied Centre. World-class education in AI, ML, Data Science, Robotics and Software Development."
        canonical="https://iaiac.in/"
        ogImage="https://iaiac.in/assets/images/og-image.jpg"
        ogType="website"
        pageType="website"
      />

      <Hero onOpenEnquiry={onOpenEnquiry} />
      <PlacementPartners />
      <WhyChooseUs />
      <Affiliate />
      <StatsCTA />

      {/* Connect with us — top position */}
      

      <CourseGrid />
      <VideoTestimonials />
      <TestimonialCards />
      <GoogleReviews />
      <AboutTeam />
      <StudentZone />

      {/* Connect with us — bottom position */}
      

      <StudentEnquirySection />

      {/* Mobile banner - triggers general enquiry */}
      <StudentEnquiryBanner onClick={handleBannerClick} />
      
      {/* Modal with dynamic intent */}
      <StudentEnquiryModal
        open={mobileOpen}
        onClose={handleCloseModal}
        initialIntent={modalIntent}
      />

      <Footer />
      <FloatingButton />
    </>
  );
}


