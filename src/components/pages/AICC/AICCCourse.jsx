import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AICCHero from "../../sections/AICC/AICCHero";
import AICCStats from "../../sections/AICC/AICCStats";
import AICCWhyChoose from "../../sections/AICC/AICCWhyChoose";
import AICCCurriculum from "../../sections/AICC/AICCCurriculum";
import AICCCourseLearningPoints from "../../sections/AICC/AICCCourseLearningPoints";
import AICCCareers from "../../sections/AICC/AICCCareers";
import AICCScholarship from "../../sections/AICC/AICCScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AICCCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-content-creators_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Content Creators | IAIAC - Best AI Institute in Bhubaneswar"
        description="Use AI to generate scripts, thumbnails, captions, video edits, and social media content at 10x speed."
        canonical="https://iaiac.in/courses/ai-for-content-creators"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Content Creators",
          description: "Use AI to generate scripts, thumbnails, captions, video edits, and social media content at 10x speed.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Content Creators" />
      <AICCHero onBrochureClick={handleBrochureClick} />
      <AICCStats />
      <AICCWhyChoose />
      <AICCCurriculum />
      <AICCCourseLearningPoints />
      <AICCCareers />
      <AICCScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
