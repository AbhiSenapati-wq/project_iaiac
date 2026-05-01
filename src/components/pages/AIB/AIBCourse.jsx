import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AIBHero from "../../sections/AIB/AIBHero";
import AIBStats from "../../sections/AIB/AIBStats";
import AIBWhyChoose from "../../sections/AIB/AIBWhyChoose";
import AIBCurriculum from "../../sections/AIB/AIBCurriculum";
import AIBCourseLearningPoints from "../../sections/AIB/AIBCourseLearningPoints";
import AIBCareers from "../../sections/AIB/AIBCareers";
import AIBScholarship from "../../sections/AIB/AIBScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIBCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-business_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Business Owners | IAIAC - Best AI Institute in Bhubaneswar"
        description="Use AI to automate customer support, marketing, finance, and operations — without hiring a big team."
        canonical="https://iaiac.in/courses/ai-for-business"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Business Owners",
          description: "Use AI to automate customer support, marketing, finance, and operations — without hiring a big team.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Business Owners" />
      <AIBHero onBrochureClick={handleBrochureClick} />
      <AIBStats />
      <AIBWhyChoose />
      <AIBCurriculum />
      <AIBCourseLearningPoints />
      <AIBCareers />
      <AIBScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
