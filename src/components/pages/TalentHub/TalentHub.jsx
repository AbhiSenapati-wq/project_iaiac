import { useState } from "react";
import SEO from "../../SEO";
import TalentHubHero from "../../sections/TalentHub/TalentHubHero";
import TalentHubFilters from "../../sections/TalentHub/TalentHubFilters";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";
import AnimatedBackground from "../../common/AnimatedBackground";

export default function LearnersHub({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <AnimatedBackground />
      <SEO
        title="Learners Hub | IAIAC - Student Work & Projects in Bhubaneswar"
        description="Explore IAIAC Learners Hub featuring outstanding student projects, animations, VFX, graphic designs, and creative work."
        canonical="https://ainiac.in/learners-hub"
        ogType="website"
        pageType="gallery"
      />
      <TalentHubHero />
      <TalentHubFilters />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <Footer />
      <FloatingButton />
    </>
  );
}




