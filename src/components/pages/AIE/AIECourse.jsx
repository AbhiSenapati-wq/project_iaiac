import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AIEHero from "../../sections/AIE/AIEHero";
import AIEStats from "../../sections/AIE/AIEStats";
import AIEWhyChoose from "../../sections/AIE/AIEWhyChoose";
import AIECurriculum from "../../sections/AIE/AIECurriculum";
import AIECourseLearningPoints from "../../sections/AIE/AIECourseLearningPoints";
import AIECareers from "../../sections/AIE/AIECareers";
import AIEScholarship from "../../sections/AIE/AIEScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIECourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-entrepreneurs_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Entrepreneurs | IAIAC - Best AI Institute in Bhubaneswar"
        description="Learn how to automate your startup, build AI-powered products, and lead your business into the future."
        canonical="https://iaiac.in/courses/ai-for-entrepreneurs"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Entrepreneurs",
          description: "Learn how to automate your startup, build AI-powered products, and lead your business into the future.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Entrepreneurs" />
      <AIEHero onBrochureClick={handleBrochureClick} />
      <AIEStats />
      <AIEWhyChoose />
      <AIECurriculum />
      <AIECourseLearningPoints />
      <AIECareers />
      <AIEScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
