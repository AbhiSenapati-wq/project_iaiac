import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AIHCHero from "../../sections/AIHC/AIHCHero";
import AIHCStats from "../../sections/AIHC/AIHCStats";
import AIHCWhyChoose from "../../sections/AIHC/AIHCWhyChoose";
import AIHCCurriculum from "../../sections/AIHC/AIHCCurriculum";
import AIHCCourseLearningPoints from "../../sections/AIHC/AIHCCourseLearningPoints";
import AIHCCareers from "../../sections/AIHC/AIHCCareers";
import AIHCScholarship from "../../sections/AIHC/AIHCScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIHCCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-healthcare_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Healthcare Professionals | IAIAC - Best AI Institute in Bhubaneswar"
        description="Use AI to streamline clinical documentation, patient management, diagnostics support, and administrative workflows."
        canonical="https://iaiac.in/courses/ai-for-healthcare"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Healthcare Professionals",
          description: "Use AI to streamline clinical documentation, patient management, diagnostics support, and administrative workflows.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Healthcare Professionals" />
      <AIHCHero onBrochureClick={handleBrochureClick} />
      <AIHCStats />
      <AIHCWhyChoose />
      <AIHCCurriculum />
      <AIHCCourseLearningPoints />
      <AIHCCareers />
      <AIHCScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
