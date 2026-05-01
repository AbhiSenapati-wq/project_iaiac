import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { trackPageView } from "./utils/analytics";
import FloatingActions from "./components/common/FloatingActions";

// -- PAGE IMPORTS --
import EnquiryModal from "./components/pages/EnquiryModal";
import Header from "./components/layout/Header/Header";
import Home from "./components/pages/Home/Home";
import About from "./components/pages/About/About";
import ProgramAI from "./components/pages/AI/ProgramAI";
import AIMLCourse from "./components/pages/AIMLCourse/AIMLCourse";
import Game from "./components/pages/Game/Game";
import Gallery from "./components/pages/Gallery/Gallery";
import PrivacyPolicy from "./components/pages/PrivacyPolicy/PrivacyPolicy";
import TermsConditions from "./components/pages/TermsConditions/TermsConditions";
import CookiePolicy from "./components/pages/CookiePolicy/CookiePolicy";
import LearnersHub from "./components/pages/TalentHub/TalentHub";
import BlogPage from "./components/pages/BlogPage/BlogPage";
import BlogDetails from "./components/pages/BlogDetails/BlogDetails";
import CampusZone from "./components/pages/StudentZone/StudentZone";
import Contact from "./components/pages/Contact/Contact";
import ComingSoon from "./components/pages/ComingSoon";
import CertificateVerify from "./components/pages/StudentCertificate/CertificateVerify";
import CertificateResult from "./components/pages/StudentCertificate/CertificateResult";

// -- ADMIN & AUTH --
import AdminDashboard from "./components/pages/Admin/AdminDashboard";
import AdminLogin from "./components/pages/Admin/AdminLogin";
import { AuthProvider } from "./components/common/auth/AuthContext";
import { ProjectProvider } from "./components/context/ProjectContext";
import ScrollToTop from "./components/common/ScrollToTop";
import ProtectedRoute from "./components/common/auth/ProtectedRoute";
import PageTransition from "./components/common/PageTransition";
import Register from "./components/pages/StudentPortal/Register";
import Login from "./components/pages/StudentPortal/Login";
import Dashboard from "./components/pages/StudentPortal/Dashboard";
import Projects from "./components/pages/StudentPortal/Projects";
import ProjectDetails from "./components/pages/StudentPortal/ProjectDetails";
import SelectSoftware from "./components/pages/StudentPortal/SelectSoftware";
import Portfolio from "./components/pages/StudentPortal/Portfolio";
import ShowcaseWall from "./components/pages/StudentsProfile/StudentsProfile";
import TeacherLogin from './components/pages/Teacher/TeacherLogin';
import TeacherDashboard from './components/pages/Teacher/TeacherDashboard';
import ProjectStudio from "./components/pages/ProjectStudio/ProjectStudio";

// -- EXISTING TECH COURSES (Default Imports) --
import DataScience from "./components/pages/DataScience/DataScience";
import Robotics from "./components/pages/Robotics/Robotics";
import SoftwareDev from "./components/pages/SoftwareDev/SoftwareDev";
import ComputerVision from "./components/pages/ComputerVision/ComputerVision";

// -- NEW AI COURSES (Default Imports) --
import NLPCourse from "./components/pages/NLP/NLPCourse";
import CybersecurityCourse from "./components/pages/Cybersecurity/CybersecurityCourse";
import DeepLearningCourse from "./components/pages/DeepLearning/DeepLearningCourse";
import CloudAICourse from "./components/pages/CloudAI/CloudAICourse";

// -- AI CERTIFICATION COURSES --
import AIECourse from "./components/pages/AIE/AIECourse";
import AIALLCourse from "./components/pages/AIALL/AIALLCourse";
import AIBCourse from "./components/pages/AIB/AIBCourse";
import AIMCourse from "./components/pages/AIM/AIMCourse";
import AIHRCourse from "./components/pages/AIHR/AIHRCourse";
import AIFCourse from "./components/pages/AIF/AIFCourse";
import AIHCCourse from "./components/pages/AIHC/AIHCCourse";
import AISCourse from "./components/pages/AIS/AISCourse";
import AICCCourse from "./components/pages/AICC/AICCCourse";
import AIPMCourse from "./components/pages/AIPM/AIPMCourse";

// -- DYNAMIC FALLBACK --
import DynamicCoursePage from "./components/pages/DynamicCourse/DynamicCoursePage";

function Analytics() {
  const location = useLocation();
  useEffect(() => {
    trackPageView(location.pathname + location.search, document.title);
  }, [location]);
  return null;
}

function AnimatedRoutes({ showEnquiry, setShowEnquiry }) {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* ==================== MAIN ROUTES ==================== */}
        <Route path="/" element={<Navigate to="/index" replace />} />
        <Route path="/index" element={<PageTransition><Home onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/about-us" element={<PageTransition><About onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/student-work" element={<PageTransition><CampusZone /></PageTransition>} />
        <Route path="/contact-us" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/privacy-policy-prismmedia" element={<PageTransition><PrivacyPolicy /></PageTransition>} />
        <Route path="/terms-conditions" element={<PageTransition><TermsConditions /></PageTransition>} />
        <Route path="/cookie-policy" element={<PageTransition><CookiePolicy /></PageTransition>} />
        <Route path="/LearnersHub" element={<PageTransition><LearnersHub onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        
        {/* ==================== AI COURSES ==================== */}
        <Route path="/courses/applied-ai-program" element={<PageTransition><ProgramAI onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-machine-learning" element={<PageTransition><AIMLCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />

        {/* Existing Tech Courses */}
        <Route path="/courses/data-science-analytics" element={<PageTransition><DataScience onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/robotics-automation" element={<PageTransition><Robotics onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/full-stack-software-development" element={<PageTransition><SoftwareDev onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/computer-vision-image-processing" element={<PageTransition><ComputerVision onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        
        {/* New AI Courses */}
        <Route path="/courses/natural-language-processing" element={<PageTransition><NLPCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-cybersecurity" element={<PageTransition><CybersecurityCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/deep-learning" element={<PageTransition><DeepLearningCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/cloud-ai-mlops" element={<PageTransition><CloudAICourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />

        {/* ==================== GAME & BLOG ==================== */}
        <Route path="/game" element={<PageTransition><Game onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
        <Route path="/blog/:slug" element={<PageTransition><BlogDetails /></PageTransition>} />

{/* ==================== UTILITY & STUDENT ROUTES ==================== */}
        <Route path="/showcase-wall" element={<PageTransition><ShowcaseWall /></PageTransition>} />
        <Route path="/student/:roll" element={<PageTransition><ShowcaseWall /></PageTransition>} />
        <Route path="/students-certificates" element={<PageTransition><CertificateVerify /></PageTransition>} />
        <Route path="/certificate-result" element={<PageTransition><CertificateResult /></PageTransition>} />
        <Route path="/project-studio" element={<PageTransition><ProjectStudio /></PageTransition>} />

        {/* ==================== AUTH ROUTES ==================== */}
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
        <Route path="/student-register" element={<PageTransition><Register /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/student-login" element={<PageTransition><Login /></PageTransition>} />
        
        {/* Teacher Auth */}
        <Route path="/teacher-login" element={<PageTransition><TeacherLogin /></PageTransition>} />
        <Route 
          path="/teacher/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['staff']}>
              <PageTransition><TeacherDashboard /></PageTransition>
            </ProtectedRoute>
          } 
        />

        {/* ==================== STUDENT PORTAL ==================== */}
        <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
        <Route path="/project/:slug" element={<PageTransition><ProjectDetails /></PageTransition>} />
        <Route path="/select-software" element={<PageTransition><SelectSoftware /></PageTransition>} />
        <Route path="/portfolio" element={<PageTransition><Portfolio /></PageTransition>} />
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <PageTransition><Dashboard /></PageTransition>
            </ProtectedRoute>
          }
        />

        {/* ==================== ADMIN ROUTES ==================== */}
        <Route path="/admin-login" element={<PageTransition><AdminLogin /></PageTransition>} />
        <Route path="/admin-dashboard" element={<PageTransition><AdminDashboard /></PageTransition>} />

        {/* ==================== AI CERTIFICATION COURSES ==================== */}
        <Route path="/courses/ai-for-entrepreneurs" element={<PageTransition><AIECourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-everyone" element={<PageTransition><AIALLCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-business" element={<PageTransition><AIBCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-marketing" element={<PageTransition><AIMCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-hr" element={<PageTransition><AIHRCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-finance" element={<PageTransition><AIFCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-healthcare" element={<PageTransition><AIHCCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-students" element={<PageTransition><AISCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-content-creators" element={<PageTransition><AICCCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />
        <Route path="/courses/ai-for-project-management" element={<PageTransition><AIPMCourse onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>} />

        <Route
          path="/courses/:slug"
          element={<PageTransition><DynamicCoursePage onOpenEnquiry={() => setShowEnquiry(true)} /></PageTransition>}
        />

        <Route path="/testimonials" element={<Navigate to="/index" replace />} />
        <Route path="*" element={<PageTransition><ComingSoon /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [showEnquiry, setShowEnquiry] = useState(false);

  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <ScrollToTop />
        <Analytics />
        <ProjectProvider>
          <div className="min-h-screen bg-bg">
            <Header onOpenEnquiry={() => setShowEnquiry(true)} />
            <AnimatedRoutes showEnquiry={showEnquiry} setShowEnquiry={setShowEnquiry} />

            <EnquiryModal
              isOpen={showEnquiry}
              onClose={() => setShowEnquiry(false)}
            />
            
            <FloatingActions />
          </div>
        </ProjectProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}





