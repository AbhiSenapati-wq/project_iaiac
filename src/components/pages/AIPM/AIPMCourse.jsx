import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AIPMHero from "../../sections/AIPM/AIPMHero";
import AIPMStats from "../../sections/AIPM/AIPMStats";
import AIPMWhyChoose from "../../sections/AIPM/AIPMWhyChoose";
import AIPMCurriculum from "../../sections/AIPM/AIPMCurriculum";
import AIPMCourseLearningPoints from "../../sections/AIPM/AIPMCourseLearningPoints";
import AIPMCareers from "../../sections/AIPM/AIPMCareers";
import AIPMScholarship from "../../sections/AIPM/AIPMScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIPMCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-project-management_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Project Managers | IAIAC - Best AI Institute in Bhubaneswar"
        description="Automate status reports, task allocation, risk analysis, and stakeholder communication using AI-powered tools."
        canonical="https://iaiac.in/courses/ai-for-project-management"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Project Managers",
          description: "Automate status reports, task allocation, risk analysis, and stakeholder communication using AI-powered tools.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Project Managers" />
      <AIPMHero onBrochureClick={handleBrochureClick} />
      <AIPMStats />
      <AIPMWhyChoose />
      <AIPMCurriculum />
      <AIPMCourseLearningPoints />
      <AIPMCareers />
      <AIPMScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
