import { useState } from "react";
import SEO from "../../SEO";
import ComputerVisionHero from "../../sections/ComputerVision/ComputerVisionHero";
import ComputerVisionStats from "../../sections/ComputerVision/ComputerVisionStats";
import ComputerVisionWhyChoose from "../../sections/ComputerVision/ComputerVisionWhyChoose";
import ComputerVisionCourseLearningPoints from "../../sections/ComputerVision/ComputerVisionCourseLearningPoints";
import ComputerVisionCurriculum from "../../sections/ComputerVision/ComputerVisionCurriculum";
import ComputerVisionCareers from "../../sections/ComputerVision/ComputerVisionCareers";
import ComputerVisionScholarship from "../../sections/ComputerVision/ComputerVisionScholarship";
import ComputerVisionCTA from "../../sections/ComputerVision/ComputerVisionCTA";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function ComputerVisionCourse({ onOpenEnquiry }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "computervision_hero" });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "computervision_page" });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO title="Computer Vision Professional Course | IAIAC" description="Master Object Detection, Segmentation, Face Recognition & 3D Vision in 8 months." canonical="https://iaiac.in/courses/computer-vision" />
      <ComputerVisionHero onBrochureClick={handleBrochureClick} />
      <ComputerVisionStats />
      <ComputerVisionWhyChoose />
      <ComputerVisionCourseLearningPoints />
      <ComputerVisionCurriculum />
      <ComputerVisionCareers />
      <ComputerVisionScholarship onClick={handleEnquiryClick} />
      <ComputerVisionCTA onClick={handleEnquiryClick} />
      <StudentEnquiryModal open={modalOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
    </>
  );
}