import { useState } from "react";
import SEO from "../../SEO";
import CybersecurityHero from "../../sections/Cybersecurity/CybersecurityHero";
import CybersecurityStats from "../../sections/Cybersecurity/CybersecurityStats";
import CybersecurityWhyChoose from "../../sections/Cybersecurity/CybersecurityWhyChoose";
import CybersecurityCourseLearningPoints from "../../sections/Cybersecurity/CybersecurityCourseLearningPoints";
import CybersecurityCurriculum from "../../sections/Cybersecurity/CybersecurityCurriculum";
import CybersecurityCareers from "../../sections/Cybersecurity/CybersecurityCareers";
import CybersecurityScholarship from "../../sections/Cybersecurity/CybersecurityScholarship";
import CybersecurityCTA from "../../sections/Cybersecurity/CybersecurityCTA";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function CybersecurityCourse({ onOpenEnquiry }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "cybersecurity_hero" });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "cybersecurity_page" });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO title="AI in Cybersecurity Course | IAIAC" description="Master threat detection, malware analysis & automated incident response using AI." canonical="https://iaiac.in/courses/ai-cybersecurity" />
      <CybersecurityHero onBrochureClick={handleBrochureClick} />
      <CybersecurityStats />
      <CybersecurityWhyChoose />
      <CybersecurityCourseLearningPoints />
      <CybersecurityCurriculum />
      <CybersecurityCareers />
      <CybersecurityScholarship onClick={handleEnquiryClick} />
      <CybersecurityCTA onClick={handleEnquiryClick} />
      <StudentEnquiryModal open={modalOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
    </>
  );
}