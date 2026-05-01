import { useState, useEffect } from "react";
import SEO from "../../SEO";
import AnimatedBackground from "../../common/AnimatedBackground";
import Footer from "../../layout/Footer/Footer";

// ==================== HERO SECTION ====================
function ProjectStudioHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a0f2e] via-[#28084a] to-[#1a0f2e]">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_15%_20%,rgba(74,21,128,0.50)_0%,transparent_55%)] opacity-60 animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_80%,rgba(200,144,48,0.18)_0%,transparent_50%)] opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="mb-6">
          <span className="inline-block px-4 py-1.5 bg-[#C89030]/20 border border-[#C89030]/30 rounded-full text-[#C89030] text-sm font-semibold tracking-wider uppercase">
            IAIAC Learning
          </span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Project <span className="text-[#C89030]">Studio</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
          Showcase your creativity and technical skills. Create, share, and collaborate on innovative projects powered by AI & emerging technologies.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#showcase" 
            className="inline-flex items-center justify-center px-8 py-4 bg-[#C89030] hover:bg-[#E0A830] text-[#1E0A30] font-bold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#C89030]/30"
          >
            View Showcase
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
          <a 
            href="#submit" 
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white/30 hover:border-white/50 text-white font-bold rounded-full transition-all duration-300"
          >
            Submit Project
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

// ==================== FEATURES SECTION ====================
function StudioFeatures() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: "Digital Portfolio",
      description: "Build a professional portfolio showcasing your AI & tech projects to attract potential employers."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Collaborate",
      description: "Work with fellow students on team projects, share ideas, and learn from each other's expertise."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Get Certified",
      description: "Earn recognition for your completed projects with verifiable certificates."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "AI Powered",
      description: "Leverage cutting-edge AI tools and methodologies in your creative projects."
    }
  ];

  return (
    <section className="py-20 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E0A30] mb-4">
            Why Project Studio?
          </h2>
          <p className="text-[#4A3060] text-lg max-w-2xl mx-auto">
            Transform your ideas into reality with our comprehensive project development platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#4A1580]/20"
            >
              <div className="w-14 h-14 bg-[#4A1580]/10 rounded-xl flex items-center justify-center text-[#4A1580] mb-4 group-hover:bg-[#4A1580] group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1E0A30] mb-2">{feature.title}</h3>
              <p className="text-[#4A3060] text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== SHOWCASE SECTION ====================
function ProjectShowcase() {
  const projects = [
    {
      title: "AI-Powered Image Generator",
      category: "AI & Machine Learning",
      student: "Rahul Sharma",
      image: "/assets/content/343339010banner1.jpg",
      description: "Deep learning model that generates artistic images from text descriptions."
    },
    {
      title: "Smart Campus Navigation",
      category: "IoT & Automation",
      student: "Priya Patel",
      image: "/assets/content/1923318271716901563_PM.jpg",
      description: "GPS-free indoor navigation system using Bluetooth beacons and AI."
    },
    {
      title: "Automated Video Editor",
      category: "Video Production",
      student: "Alex Johnson",
      image: "/assets/content/5175335191716901605_PM.jpg",
      description: "AI-powered video editing tool for content creators."
    },
    {
      title: "Healthcare Chatbot",
      category: "NLP & Healthcare",
      student: "Sneha Gupta",
      image: "/assets/content/11695388221716901474_PM.jpg",
      description: "Intelligent chatbot for preliminary medical diagnosis and advice."
    }
  ];

  return (
    <section id="showcase" className="py-20 bg-gradient-to-br from-[#1a0f2e] via-[#28084a] to-[#1a0f2e]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#C89030]/20 border border-[#C89030]/30 rounded-full text-[#C89030] text-sm font-semibold tracking-wider uppercase mb-4">
            Student Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Explore innovative projects created by our talented students using cutting-edge technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-[#C89030]/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f2e] to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-[#C89030] text-[#1E0A30] text-xs font-bold rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#C89030] transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/70 text-sm mb-3">{project.description}</p>
                <p className="text-white/50 text-xs">By {project.student}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="/showcase-wall" 
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white/30 hover:border-white text-white font-bold rounded-full transition-all duration-300 hover:bg-white hover:text-[#1a0f2e]"
          >
            View All Projects
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

// ==================== CTA SECTION ====================
function StudioCTA() {
  return (
    <section id="submit" className="py-20 bg-[#F8F9FA]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100">
          <div className="w-20 h-20 bg-[#4A1580]/10 rounded-2xl flex items-center justify-center text-[#4A1580] mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E0A30] mb-4">
            Ready to Showcase Your Project?
          </h2>
          <p className="text-[#4A3060] text-lg mb-8 max-w-xl mx-auto">
            Submit your AI & tech projects to our studio. Get expert feedback, earn certificates, and build your professional portfolio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/register" 
              className="inline-flex items-center justify-center px-8 py-4 bg-[#4A1580] hover:bg-[#3A1068] text-white font-bold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#4A1580]/30"
            >
              Create Account
            </a>
            <a 
              href="/login" 
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-[#4A1580]/30 hover:border-[#4A1580] text-[#4A1580] font-bold rounded-full transition-all duration-300"
            >
              Login to Studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== MAIN COMPONENT ====================
export default function ProjectStudio() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading for splash effect
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SEO
        title="Project Studio | IAIAC Learning"
        description="Showcase your AI and tech projects at IAIAC Project Studio. Create, collaborate, and get certified for your innovative work in artificial intelligence and digital technology."
        canonical="https://iaiac.in/project-studio"
        ogImage="https://iaiac.in/assets/images/og-image.jpg"
        ogType="website"
        pageType="website"
      />

      {isLoading ? (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a0f2e] via-[#28084a] to-[#1a0f2e]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#C89030]/30 border-t-[#C89030] rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60 text-sm">Loading Project Studio...</p>
          </div>
        </div>
      ) : (
        <>
          <AnimatedBackground />
          <ProjectStudioHero />
          <StudioFeatures />
          <ProjectShowcase />
          <StudioCTA />
          <Footer />
        </>
      )}
    </>
  );
}
