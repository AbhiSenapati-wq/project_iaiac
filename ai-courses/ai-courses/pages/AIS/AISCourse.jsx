import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AISHero from "../../sections/AIS/AISHero";
import AISStats from "../../sections/AIS/AISStats";
import AISWhyChoose from "../../sections/AIS/AISWhyChoose";
import AISCurriculum from "../../sections/AIS/AISCurriculum";
import AISCourseLearningPoints from "../../sections/AIS/AISCourseLearningPoints";
import AISCareers from "../../sections/AIS/AISCareers";
import AISScholarship from "../../sections/AIS/AISScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AISCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-students_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Students & Freshers | IAIAC - Best AI Institute in Bhubaneswar"
        description="Learn to use AI tools to supercharge your studies, build portfolios, ace interviews, and land your first high-paying job."
        canonical="https://iaiac.in/courses/ai-for-students"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Students & Freshers",
          description: "Learn to use AI tools to supercharge your studies, build portfolios, ace interviews, and land your first high-paying job.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Students & Freshers" />
      <AISHero onBrochureClick={handleBrochureClick} />
      <AISStats />
      <AISWhyChoose />
      <AISCurriculum />
      <AISCourseLearningPoints />
      <AISCareers />
      <AISScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
