import { useState } from "react";
import SEO from "../../SEO";

import GalleryHero from "../../sections/Gallery/GalleryHero";
import GalleryFilters from "../../sections/Gallery/GalleryFilters";
import GalleryGallery from "../../sections/Gallery/GalleryGallery";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";
import AnimatedBackground from "../../common/AnimatedBackground";

export default function Gallery({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <AnimatedBackground />
      <SEO
        title="AI Studio | IAIAC - Student Work & Projects in Bhubaneswar"
        description="Explore IAIAC's gallery of student projects, animations, VFX shots, and creative work. See the quality of training at Bhubaneswar's best animation institute."
        canonical="https://prismmedia.org/gallery"
        ogImage="https://prismmedia.org/assets/images/gallery-og.jpg"
        ogType="website"
        pageType="gallery"
      />

      <GalleryHero />
      <GalleryGallery />
      <GalleryFilters />

      {/* Mobile-only banner + overlay */}
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />

      <Footer />

      {/* Utilities */}
      <FloatingButton />
    </>
  );
}



