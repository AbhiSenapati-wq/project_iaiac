import { useState } from "react";
import { useParams } from "react-router-dom";
import SEO from "../../SEO";

import Header from "../../layout/Header/Header";
import BlogDetails from "../../sections/Blog/BlogDetails";
import StudentEnquirySection from "../../sections/Enquiry/StudentEnquirySection";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";
import Footer from "../../layout/Footer/Footer";

export default function BlogDetailsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { slug } = useParams();
  const blog = blogs?.find((b) => b.slug === slug);
  if (!blog) {
    return <div className="p-10 text-center">Blog Not Found</div>;
  }
  return (
    <>
      {/* âœ… SEO META TAGS */}
      <SEO
        title={`${blog.title} | IAIAC - Best Animation Institute in Bhubaneswar`}
        description={blog.excerpt}
        canonical={`https://prismmedia.org/blog/${slug}`}
        ogImage={blog.image}
        ogType="article"
        pageType="blog"
      />

      <Header />
      <BlogDetails blog={blog} />
      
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


