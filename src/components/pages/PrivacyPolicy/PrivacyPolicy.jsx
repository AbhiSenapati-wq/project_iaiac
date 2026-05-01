import { useState } from "react";
import SEO from "../../SEO";

import PrivacyPolicy from "../../sections/PrivacyPolicy/PrivacyPolicy";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function PrivacyPolicyPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <SEO
        title="Privacy Policy | IAIAC - Best Animation Institute in Bhubaneswar"
        description="Read IAIAC's Privacy Policy to understand how we collect, use, and protect your personal information. Learn about data privacy, cookies, and your rights as a user."
        canonical="https://prismmedia.org/privacy-policy"
        ogImage="https://prismmedia.org/assets/images/privacy-policy-og.jpg"
        ogType="website"
        pageType="legal"
      />

      <PrivacyPolicy />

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


