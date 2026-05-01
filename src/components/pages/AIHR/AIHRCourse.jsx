import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AIHRHero from "../../sections/AIHR/AIHRHero";
import AIHRStats from "../../sections/AIHR/AIHRStats";
import AIHRWhyChoose from "../../sections/AIHR/AIHRWhyChoose";
import AIHRCurriculum from "../../sections/AIHR/AIHRCurriculum";
import AIHRCourseLearningPoints from "../../sections/AIHR/AIHRCourseLearningPoints";
import AIHRCareers from "../../sections/AIHR/AIHRCareers";
import AIHRScholarship from "../../sections/AIHR/AIHRScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIHRCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-hr_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for HR & Recruitment | IAIAC - Best AI Institute in Bhubaneswar"
        description="Streamline hiring, onboarding, performance reviews, and employee engagement using AI-powered tools."
        canonical="https://iaiac.in/courses/ai-for-hr"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for HR & Recruitment",
          description: "Streamline hiring, onboarding, performance reviews, and employee engagement using AI-powered tools.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for HR & Recruitment" />
      <AIHRHero onBrochureClick={handleBrochureClick} />
      <AIHRStats />
      <AIHRWhyChoose />
      <AIHRCurriculum />
      <AIHRCourseLearningPoints />
      <AIHRCareers />
      <AIHRScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
