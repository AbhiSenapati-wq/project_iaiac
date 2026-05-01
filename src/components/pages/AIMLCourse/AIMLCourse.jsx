// src/components/pages/AIMLCourse/AIMLCourse.jsx
import { useState } from "react";
import SEO from "../../SEO";

import AIMLHero from "../../sections/AIML/AIMLHero";
import AIMLStats from "../../sections/AIML/AIMLStats";
import AIMLWhyChoose from "../../sections/AIML/AIMLWhyChoose";
import AIMLCourseLearningPoints from "../../sections/AIML/AIMLCourseLearningPoints";
import AIMLCurriculum from "../../sections/AIML/AIMLCurriculum";
import AIMLCareers from "../../sections/AIML/AIMLCareers";
import AIMLScholarship from "../../sections/AIML/AIMLScholarship";
import AIMLCTA from "../../sections/AIML/AIMLCTA";

import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIMLCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "aiml_hero" });
    setMobileOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "aiml_page" });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI & Machine Learning Course in Bhubaneswar | IAIAC"
        description="Join IAIAC's AI & Machine Learning program in Bhubaneswar. 12-month industry-integrated course covering Python, Deep Learning, NLP, Computer Vision and MLOps. 100% placement support."
        canonical="https://iaiac.in/courses/ai-machine-learning"
        ogType="website"
        pageType="website"
      />

      <AIMLHero onBrochureClick={handleBrochureClick} />
      <AIMLStats />
      <AIMLWhyChoose />
      <AIMLCourseLearningPoints />
      <AIMLCurriculum />
      <AIMLCareers />
      <AIMLScholarship onClick={handleEnquiryClick} />
      <AIMLCTA onClick={handleEnquiryClick} />

      <StudentEnquiryModal
        open={mobileOpen}
        onClose={handleCloseModal}
        initialIntent={modalIntent}
      />

      <Footer />
    </>
  );
}