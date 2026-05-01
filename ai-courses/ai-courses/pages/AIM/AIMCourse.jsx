import { useState } from "react";
import SEO from "../../SEO";
import Breadcrumb from "../../common/Breadcrumb";
import AIMHero from "../../sections/AIM/AIMHero";
import AIMStats from "../../sections/AIM/AIMStats";
import AIMWhyChoose from "../../sections/AIM/AIMWhyChoose";
import AIMCurriculum from "../../sections/AIM/AIMCurriculum";
import AIMCourseLearningPoints from "../../sections/AIM/AIMCourseLearningPoints";
import AIMCareers from "../../sections/AIM/AIMCareers";
import AIMScholarship from "../../sections/AIM/AIMScholarship";
import AboutCTA from "../../sections/About/AboutCTA";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function AIMCourse({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  const handleBrochureClick = () => {
    setModalIntent({ type: "brochure", source: "ai-for-marketing_hero", timestamp: new Date().toISOString() });
    setMobileOpen(true);
  };

  const handleCloseModal = () => {
    setMobileOpen(false);
    setModalIntent(null);
  };

  return (
    <>
      <SEO
        title="AI for Marketing Professionals | IAIAC - Best AI Institute in Bhubaneswar"
        description="Create campaigns, content, visuals, and analytics reports in a fraction of the time using cutting-edge AI tools."
        canonical="https://iaiac.in/courses/ai-for-marketing"
        ogType="article"
        pageType="course"
        courseData={{
          title: "AI for Marketing Professionals",
          description: "Create campaigns, content, visuals, and analytics reports in a fraction of the time using cutting-edge AI tools.",
          category: "AI Certification",
        }}
      />
      <Breadcrumb courseTitle="AI for Marketing Professionals" />
      <AIMHero onBrochureClick={handleBrochureClick} />
      <AIMStats />
      <AIMWhyChoose />
      <AIMCurriculum />
      <AIMCourseLearningPoints />
      <AIMCareers />
      <AIMScholarship onClick={() => setMobileOpen(true)} />
      <AboutCTA onOpenEnquiry={onOpenEnquiry} />
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal open={mobileOpen} onClose={handleCloseModal} initialIntent={modalIntent} />
      <Footer />
      <FloatingButton />
    </>
  );
}
