import { useState } from "react";
import SEO from "../../SEO";

import BlogPage from "../../sections/BlogPage/BlogPage";
import StudentEnquirySection from "../../sections/Enquiry/StudentEnquirySection";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function Blog() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <SEO
        title="Blog | IAIAC - Animation, VFX & AI Industry Insights"
        description="Read the latest insights on Animation, VFX, AI, and Creative Design from IAIAC experts. Career tips, industry trends, and student success stories."
        canonical="https://prismmedia.org/blog"
        ogImage="https://prismmedia.org/assets/images/blog-og.jpg"
        ogType="website"
        pageType="blog"
      />

      <BlogPage />
      
      <StudentEnquirySection />

      {/* Mobile-only banner + overlay */}
      <StudentEnquiryBanner onClick={() => setMobileOpen(true)} />
      <StudentEnquiryModal
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <Footer />

      {/* Utilities */}
      <FloatingButton />
    </>
  );
}


