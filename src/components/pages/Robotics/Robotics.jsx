import { useState } from "react";
import SEO from "../../SEO";
import RoboticsHero from "../../sections/Robotics/RoboticsHero";
import RoboticsStats from "../../sections/Robotics/RoboticsStats";
import RoboticsWhyChoose from "../../sections/Robotics/RoboticsWhyChoose";
import RoboticsCurriculum from "../../sections/Robotics/RoboticsCurriculum";
import RoboticsCareers from "../../sections/Robotics/RoboticsCareers";
import RoboticsScholarship from "../../sections/Robotics/RoboticsScholarship";
import RoboticsCTA from "../../sections/Robotics/RoboticsCTA";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function Robotics({ onOpenEnquiry }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "robotics_hero" });
    setModalOpen(true);
  };

  const handleEnquiryClick = () => {
    setModalIntent({ type: "general", source: "robotics_page" });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="Robotics & Automation Course in Bhubaneswar | IAIAC"
        description="Learn Arduino, ROS, PLC & IoT in 12 months. Hands-on robotics training with industry placement support."
        canonical="https://iaiac.in/courses/robotics-automation"
      />
      <RoboticsHero onBrochureClick={handleBrochureClick} />
      <RoboticsStats />
      <RoboticsWhyChoose />
      <RoboticsCurriculum />
      <RoboticsCareers />
      <RoboticsScholarship onClick={handleEnquiryClick} />
      <RoboticsCTA onClick={handleEnquiryClick} />
      <StudentEnquiryModal open={modalOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
    </>
  );
}