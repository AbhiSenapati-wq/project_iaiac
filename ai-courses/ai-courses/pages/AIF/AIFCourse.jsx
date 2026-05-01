import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AIFHero from "../../sections/AIF/AIFHero";
import AIFStats from "../../sections/AIF/AIFStats";
import AIFWhyChoose from "../../sections/AIF/AIFWhyChoose";
import AIFCurriculum from "../../sections/AIF/AIFCurriculum";
import AIFCourseLearningPoints from "../../sections/AIF/AIFCourseLearningPoints";
import AIFCareers from "../../sections/AIF/AIFCareers";
import AIFScholarship from "../../sections/AIF/AIFScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIFCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-finance_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Finance Professionals | IAIAC - Best AI Institute in Bhubaneswar"
        description="Automate financial reports, forecasting, expense tracking, and compliance using AI tools."
        canonical="https://iaiac.in/courses/ai-for-finance"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Finance Professionals",
          description: "Automate financial reports, forecasting, expense tracking, and compliance using AI tools.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Finance Professionals" />
      <AIFHero onBrochureClick={handleBrochureClick} />
      <AIFStats />
      <AIFWhyChoose />
      <AIFCurriculum />
      <AIFCourseLearningPoints />
      <AIFCareers />
      <AIFScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
