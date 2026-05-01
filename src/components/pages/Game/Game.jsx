import { useState } from "react";
import SEO from "../../SEO";
import { faqs } from "../../sections/FAQSection/GameFAQSection";
import Breadcrumb from "../../common/Breadcrumb";

import GameHero from "../../sections/Game/GameHero";
import GameStats from "../../sections/Game/GameStats";
import GameWhyChoose from "../../sections/Game/GameWhyChoose";
import GameCurriculum from "../../sections/Game/GameCurriculum";
import GameScholarship from "../../sections/Game/GameScholarship";
import GameCareers from "../../sections/Game/GameCareers";
import GameCourseLearningPoints from "../../sections/Game/GameCourseLearningPoints";
import AboutCTA from "../../sections/About/AboutCTA";
import GameFAQSection from "../../sections/FAQSection/GameFAQSection";

import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function Game({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: 'brochure', source: 'game_hero', timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };
  return (
    <>
      <SEO
        title="Game Design & Development Course | IAIAC - Best Animation Institute in Bhubaneswar"
        description="Master Game Design & Development with IAIAC's industry-led course. Learn Unity, Unreal Engine, 3D modeling, and game mechanics with 92% placement support and expert mentors."
        canonical="https://prismmedia.org/courses/game-design-development"
        ogImage="https://prismmedia.org/assets/images/game-og.jpg"
        ogType="article"
        pageType="course"
        faqData={faqs}
        courseData={{
          title: "Game Design & Development",
          description: "Master Game Design & Development with industry-led training, live projects, and placement support.",
          category: "Game Design",
        }}
      />

      <Breadcrumb courseTitle="Game Design and Development" />
      <GameHero onBrochureClick={handleBrochureClick} />
      <GameStats />
      <GameWhyChoose />
      <GameCurriculum />
      <GameCourseLearningPoints />
      <GameScholarship onClick={() => setMobileOpen(true)} />
      <GameFAQSection />
      <GameCareers />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />

      {/* Mobile-only banner + overlay */}
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal
        open={mobileOpen}
        onClose={handleCloseModal}
        initialIntent={modalIntent}
      />
      <Footer />

      {/* Utilities */}
      <FloatingButton />
    </>
  );
}


