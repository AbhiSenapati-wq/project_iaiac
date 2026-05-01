import { CheckCircle, ArrowRight } from "lucide-react";

export default function AboutIntro() {
  return (
    <section style={{ background: "#111113", padding: "80px 0" }}>
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mb-14 text-center">
          <span className="inline-block bg-[#C9973A]/10 mb-4 px-4 py-1 border border-[#C9973A] rounded-full font-semibold text-[#C9973A] text-sm">
            ABOUT IAIAC
          </span>
          <h2 className="font-bold text-white text-3xl md:text-4xl">
            Who We <span className="text-[#C9973A]">Are</span>
          </h2>
        </div>

        <div className="items-center gap-16 grid lg:grid-cols-2">
          {/* IMAGE SIDE */}
          <div className="relative">
            {/* Glow blobs */}
            <div
              style={{
                position: "absolute",
                top: "-24px",
                left: "-24px",
                width: "120px",
                height: "120px",
                background: "rgba(109,180,50,0.12)",
                borderRadius: "50%",
                filter: "blur(32px)",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-24px",
                right: "-24px",
                width: "160px",
                height: "160px",
                background: "rgba(109,180,50,0.08)",
                borderRadius: "50%",
                filter: "blur(40px)",
                zIndex: 0,
              }}
            />
            <img
              src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065&auto=format&fit=crop"
              alt="AI & Machine Learning"
              style={{
                position: "relative",
                zIndex: 10,
                borderRadius: "20px",
                width: "100%",
                height: "500px",
                objectFit: "cover",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                border: "1px solid rgba(109,180,50,0.2)",
              }}
            />
            {/* Floating badge */}
            <div
              style={{
                position: "absolute",
                bottom: "32px",
                left: "-24px",
                zIndex: 20,
                background: "#1e1e20",
                borderLeft: "4px solid #C9973A",
                borderRadius: "12px",
                padding: "16px 20px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                maxWidth: "260px",
                display: "none",
              }}
              className="md:block"
            >
              <p style={{ color: "#aaa", fontSize: "0.85rem", fontStyle: "italic", margin: 0, lineHeight: 1.6 }}>
                "We don't just teach AI tools — we teach you how to think like an AI engineer."
              </p>
            </div>
          </div>

          {/* CONTENT SIDE */}
          <div className="relative">
            <h2 className="mb-6 font-bold text-white text-3xl leading-snug">
              Bhubaneswar's Newest <br />
              <span className="text-[#C9973A]">AI & Machine Learning Institute</span>
            </h2>
            <p className="mb-8 text-text-muted text-lg leading-relaxed">
              IAIAC is a next-generation AI education institute launched in 2026, specializing in Machine Learning, Deep Learning, Data Science, Robotics, and Software Development. We bridge the gap between classroom theory and real-world AI industry demands — from day one.
            </p>
            <div className="space-y-4 mb-10">
              {[
                "Industry-aligned AI & ML certification programs",
                "Mentorship from experienced AI practitioners",
                "Live project training & real-world internships",
                "Dedicated placement assistance from batch one",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div
                    style={{
                      width: "26px",
                      height: "26px",
                      borderRadius: "50%",
                      background: "rgba(109,180,50,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#C9973A",
                      flexShrink: 0,
                    }}
                  >
                    <CheckCircle size={14} />
                  </div>
                  <span className="font-medium text-gray-300">{item}</span>
                </div>
              ))}
            </div>
            <button className="group flex items-center gap-2 hover:gap-3 font-bold text-[#C9973A] transition-all duration-200">
              Read Our Story{" "}
              <ArrowRight size={18} className="transition group-hover:translate-x-1 transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}