import { useState } from "react";
import SEO from "../../SEO";

import AboutHero from "../../sections/About/AboutHero";
import AboutIntro from "../../sections/About/AboutIntro";
import AboutJourney from "../../sections/About/AboutJourney";
import AboutTeam from "../../sections/About/AboutTeam";
import AboutCTA from "../../sections/About/AboutCTA";
import WhyChooseUs from "../../sections/About/WhyChooseUs";
import Footer from "../../layout/Footer/Footer";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import FloatingButton from "../../common/FAB/FloatingButton";
import PlacementPartners from "../../sections/Placement/PlacementPartners";

export default function About({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <SEO
        title="About Us | IAIAC - Best Animation Institute in Bhubaneswar"
        description="Learn about IAIAC's journey, mission, and industry experts. We are Bhubaneswar's top-rated animation & VFX institute with 92% placement support and 15+ years of experience."
        canonical="https://prismmedia.org/about-us"
        ogImage="https://prismmedia.org/assets/images/about-og.jpg"
        ogType="website"
        pageType="about"
      />

      <AboutHero onOpenEnquiry={onOpenEnquiry} />
      <AboutIntro />
      <WhyChooseUs />
      <AboutJourney />
      <AboutTeam />
      <PlacementPartners />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      {/* Mobile-only banner + overlay */}
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <Footer />
      {/* Utilities */}
      <FloatingButton />
    </>
  );
}


