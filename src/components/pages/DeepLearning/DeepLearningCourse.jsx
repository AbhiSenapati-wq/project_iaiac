import { useState } from "react";
import SEO from "../../SEO";
import DeepLearningHero from "../../sections/DeepLearning/DeepLearningHero";
import DeepLearningStats from "../../sections/DeepLearning/DeepLearningStats";
import DeepLearningWhyChoose from "../../sections/DeepLearning/DeepLearningWhyChoose";
import DeepLearningCourseLearningPoints from "../../sections/DeepLearning/DeepLearningCourseLearningPoints";
import DeepLearningCurriculum from "../../sections/DeepLearning/DeepLearningCurriculum";
import DeepLearningCareers from "../../sections/DeepLearning/DeepLearningCareers";
import DeepLearningScholarship from "../../sections/DeepLearning/DeepLearningScholarship";
import DeepLearningCTA from "../../sections/DeepLearning/DeepLearningCTA";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function DeepLearningCourse({ onOpenEnquiry }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "deeplearning_hero" });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "deeplearning_page" });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO title="Deep Learning Professional Course | IAIAC" description="Master Neural Networks, CNNs, RNNs, GANs & Transformers. Build state-of-the-art AI models in 8 months." canonical="https://iaiac.in/courses/deep-learning" />
      <DeepLearningHero onBrochureClick={handleBrochureClick} />
      <DeepLearningStats />
      <DeepLearningWhyChoose />
      <DeepLearningCourseLearningPoints />
      <DeepLearningCurriculum />
      <DeepLearningCareers />
      <DeepLearningScholarship onClick={handleEnquiryClick} />
      <DeepLearningCTA onClick={handleEnquiryClick} />
      <StudentEnquiryModal open={modalOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
    </>
  );
}