import { useState } from "react";
import SEO from "../../SEO";

import CookiePolicy from "../../sections/CookiePolicy/CookiePolicy";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function CookiePolicyPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <SEO
        title="Cookie Policy | IAIAC - Best Animation Institute in Bhubaneswar"
        description="Read IAIAC's Cookie Policy to understand how we use cookies on our website. Learn about data privacy, tracking, and your rights as a user."
        canonical="https://prismmedia.org/cookie-policy"
        ogImage="https://prismmedia.org/assets/images/cookie-policy-og.jpg"
        ogType="website"
        pageType="legal"
      />

      <CookiePolicy />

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


