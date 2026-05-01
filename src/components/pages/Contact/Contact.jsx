import { useState } from "react";
import SEO from "../../SEO";

import ContactHero from "./ContactHero";
import ContactSection from "./ContactSection";
import MapSection from "./MapSection";

import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";
import AnimatedBackground from "../../common/AnimatedBackground";

export default function Contact() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <AnimatedBackground />
      <SEO
        title="Contact Us | IAIAC - Best Animation Institute in Bhubaneswar"
        description="Get in touch with IAIAC for admission enquiries, course details, and campus visits. Call us or visit our Bhubaneswar campus for expert guidance on Animation, VFX & AI courses."
        canonical="https://prismmedia.org/contact-us"
        ogImage="https://prismmedia.org/assets/images/contact-og.jpg"
        ogType="website"
        pageType="contact"
      />

      <ContactHero />
      <ContactSection />
      <MapSection />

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


