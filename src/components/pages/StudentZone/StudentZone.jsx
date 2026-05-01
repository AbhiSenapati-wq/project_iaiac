import { useState } from "react";
import SEO from "../../SEO";

import StudentZoneHero from "../../sections/StudentZone/StudentZoneHero";
import StudentZoneFilters from "../../sections/StudentZone/StudentZoneFilters";
import StudentZoneGallery from "../../sections/StudentZone/StudentZoneGallery";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function CampusZone() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <SEO
        title="Student Work & Projects | IAIAC - Best Animation Institute in Bhubaneswar"
        description="Explore IAIAC's student work gallery featuring animations, VFX shots, graphic designs, and video editing projects. See the quality of training at Bhubaneswar's top animation institute."
        canonical="https://prismmedia.org/student-work"
        ogImage="https://prismmedia.org/assets/images/student-work-og.jpg"
        ogType="website"
        pageType="gallery"
      />

      <StudentZoneHero />
      <StudentZoneFilters />
      <StudentZoneGallery />

      {/* Mobile-only banner + overlay */}
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <AboutCTA />

      <Footer />

      {/* Utilities */}
      <FloatingButton />
    </>
  );
}





