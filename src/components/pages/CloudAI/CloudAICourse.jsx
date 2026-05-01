import { useState } from "react";
import SEO from "../../SEO";
import CloudAIHero from "../../sections/CloudAI/CloudAIHero";
import CloudAIStats from "../../sections/CloudAI/CloudAIStats";
import CloudAIWhyChoose from "../../sections/CloudAI/CloudAIWhyChoose";
import CloudAICourseLearningPoints from "../../sections/CloudAI/CloudAICourseLearningPoints";
import CloudAICurriculum from "../../sections/CloudAI/CloudAICurriculum";
import CloudAICareers from "../../sections/CloudAI/CloudAICareers";
import CloudAIScholarship from "../../sections/CloudAI/CloudAIScholarship";
import CloudAICTA from "../../sections/CloudAI/CloudAICTA";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function CloudAICourse({ onOpenEnquiry }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "cloudai_hero" });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "cloudai_page" });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO title="Cloud AI & MLOps Professional Course | IAIAC" description="Deploy and scale AI models on AWS, Azure & GCP. Master MLOps, CI/CD, and Kubernetes in 8 months." canonical="https://iaiac.in/courses/cloud-ai-mlops" />
      <CloudAIHero onBrochureClick={handleBrochureClick} />
      <CloudAIStats />
      <CloudAIWhyChoose />
      <CloudAICourseLearningPoints />
      <CloudAICurriculum />
      <CloudAICareers />
      <CloudAIScholarship onClick={handleEnquiryClick} />
      <CloudAICTA onClick={handleEnquiryClick} />
      <StudentEnquiryModal open={modalOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
    </>
  );
}