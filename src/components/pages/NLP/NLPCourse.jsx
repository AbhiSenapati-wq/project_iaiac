import { useState } from "react";
import SEO from "../../SEO";
import NLPHero from "../../sections/NLP/NLPHero";
import NLPStats from "../../sections/NLP/NLPStats";
import NLPWhyChoose from "../../sections/NLP/NLPWhyChoose";
import NLPCourseLearningPoints from "../../sections/NLP/NLPCourseLearningPoints";
import NLPCurriculum from "../../sections/NLP/NLPCurriculum";
import NLPCareers from "../../sections/NLP/NLPCareers";
import NLPScholarship from "../../sections/NLP/NLPScholarship";
import NLPCTA from "../../sections/NLP/NLPCTA";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function NLPCourse({ onOpenEnquiry }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "nlp_hero" });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "nlp_page" });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="Natural Language Processing Course | IAIAC"
        description="Master NLP, transformers, BERT, GPT & conversational AI. Build chatbots and language models in 6 months."
        canonical="https://iaiac.in/courses/natural-language-processing"
      />
      <NLPHero onBrochureClick={handleBrochureClick} />
      <NLPStats />
      <NLPWhyChoose />
      <NLPCourseLearningPoints />
      <NLPCurriculum />
      <NLPCareers />
      <NLPScholarship onClick={handleEnquiryClick} />
      <NLPCTA onClick={handleEnquiryClick} />
      <StudentEnquiryModal open={modalOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
    </>
  );
}