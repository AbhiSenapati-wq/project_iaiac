import { useState } from "react";
import SEO from "../../SEO";

import TermsConditions from "../../sections/TermsConditions/TermsConditions";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function TermsConditionsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <SEO
        title="Terms & Conditions | IAIAC - Best Animation Institute in Bhubaneswar"
        description="Read IAIAC's Terms & Conditions for course enrollment, fees, refunds, and usage policies. Learn about your rights and responsibilities as a student."
        canonical="https://ainiac.in/terms-conditions"
        ogImage="https://iaiac.in/assets/images/terms-conditions-og.jpg"
        ogType="website"
        pageType="legal"
      />

      <TermsConditions />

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


