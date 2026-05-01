import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AIALLHero from "../../sections/AIALL/AIALLHero";
import AIALLStats from "../../sections/AIALL/AIALLStats";
import AIALLWhyChoose from "../../sections/AIALL/AIALLWhyChoose";
import AIALLCurriculum from "../../sections/AIALL/AIALLCurriculum";
import AIALLCourseLearningPoints from "../../sections/AIALL/AIALLCourseLearningPoints";
import AIALLCareers from "../../sections/AIALL/AIALLCareers";
import AIALLScholarship from "../../sections/AIALL/AIALLScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIALLCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-everyone_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Everyone | IAIAC - Best AI Institute in Bhubaneswar"
        description="Start from zero and learn how AI tools can make your everyday work and life dramatically more productive."
        canonical="https://iaiac.in/courses/ai-for-everyone"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Everyone",
          description: "Start from zero and learn how AI tools can make your everyday work and life dramatically more productive.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Everyone" />
      <AIALLHero onBrochureClick={handleBrochureClick} />
      <AIALLStats />
      <AIALLWhyChoose />
      <AIALLCurriculum />
      <AIALLCourseLearningPoints />
      <AIALLCareers />
      <AIALLScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
