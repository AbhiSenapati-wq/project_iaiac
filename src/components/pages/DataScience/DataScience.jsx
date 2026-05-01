import { useState } from "react";
import SEO from "../../SEO";
import DataScienceHero from "../../sections/DataScience/DataScienceHero";
import DataScienceStats from "../../sections/DataScience/DataScienceStats";
import DataScienceWhyChoose from "../../sections/DataScience/DataScienceWhyChoose";
import DataScienceCurriculum from "../../sections/DataScience/DataScienceCurriculum";
import DataScienceCareers from "../../sections/DataScience/DataScienceCareers";
import DataScienceScholarship from "../../sections/DataScience/DataScienceScholarship";
import DataScienceCTA from "../../sections/DataScience/DataScienceCTA";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function DataScienceCourse() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "datascience_hero" });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "datascience_page" });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="Data Science & Analytics Course in Bhubaneswar | IAIAC"
        description="Master Python, SQL, Machine Learning & Tableau in 10 months. 97% placement record. Industry-certified program at IAIAC Bhubaneswar. Enroll now!"
        canonical="https://iaiac.in/courses/data-science-analytics"
        ogType="website"
        pageType="website"
      />
      
      <DataScienceHero onBrochureClick={handleBrochureClick} />
      <DataScienceStats />
      <DataScienceWhyChoose />
      <DataScienceCurriculum />
      <DataScienceCareers />
      <DataScienceScholarship onClick={handleEnquiryClick} />
      <DataScienceCTA onClick={handleEnquiryClick} />
      
      <StudentEnquiryModal
        open={modalOpen}
        onClose={handleCloseModal}
        initialIntent={modalIntent}
      />
      
      <Footer />
    </>
  );
}