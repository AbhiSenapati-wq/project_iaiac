import { useState } from "react";
import SEO from "../../SEO";
import SoftwareDevHero from "../../sections/SoftwareDev/SoftwareDevHero";
import SoftwareDevStats from "../../sections/SoftwareDev/SoftwareDevStats";
import SoftwareDevWhyChoose from "../../sections/SoftwareDev/SoftwareDevWhyChoose";
import SoftwareDevCourseLearningPoints from "../../sections/SoftwareDev/SoftwareDevCourseLearningPoints";
import SoftwareDevCurriculum from "../../sections/SoftwareDev/SoftwareDevCurriculum";
import SoftwareDevCareers from "../../sections/SoftwareDev/SoftwareDevCareers";
import SoftwareDevScholarship from "../../sections/SoftwareDev/SoftwareDevScholarship";
import SoftwareDevCTA from "../../sections/SoftwareDev/SoftwareDevCTA";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function SoftwareDevCourse({ onOpenEnquiry }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "softwaredev_hero" });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "softwaredev_page" });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO title="Software Development & AI Course | IAIAC" description="Build full-stack apps 10x faster with AI assistance. Master GitHub Copilot and AI-powered DevOps." canonical="https://iaiac.in/courses/software-development-ai" />
      <SoftwareDevHero onBrochureClick={handleBrochureClick} />
      <SoftwareDevStats />
      <SoftwareDevWhyChoose />
      <SoftwareDevCourseLearningPoints />
      <SoftwareDevCurriculum />
      <SoftwareDevCareers />
      <SoftwareDevScholarship onClick={handleEnquiryClick} />
      <SoftwareDevCTA onClick={handleEnquiryClick} />
      <StudentEnquiryModal open={modalOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
    </>
  );
}