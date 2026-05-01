export default function AboutJourney() {
  const roadmap = [
    {
      year: "2026",
      quarter: "Q1 — Now",
      title: "Launch & Foundation",
      description: "IAIAC opens its doors in Bhubaneswar, introducing flagship courses in AI, Machine Learning, Data Science, and Python Programming with expert-led batches.",
      status: "current",
    },
    {
      year: "2026",
      quarter: "Q3",
      title: "Industry Tie-Ups",
      description: "Onboarding tech companies and startups as hiring partners to ensure direct placement pipelines and live internship opportunities for our first batch.",
      status: "upcoming",
    },
    {
      year: "2027",
      quarter: "Early",
      title: "Advanced AI Programs",
      description: "Launching specialized tracks in Generative AI, Large Language Models, Computer Vision, and MLOps for students looking to go deeper into the AI ecosystem.",
      status: "upcoming",
    },
    {
      year: "2027",
      quarter: "Mid",
      title: "Online Learning Platform",
      description: "Rolling out a fully online learning platform with recorded lectures, live doubt sessions, AI project labs, and mentorship — accessible from anywhere in India.",
      status: "upcoming",
    },
    {
      year: "2028",
      quarter: "Vision",
      title: "Odisha's #1 AI Institute",
      description: "Our goal is to be recognized as the most trusted AI and tech education institute in Odisha, having placed 1,000+ students in top tech companies across India.",
      status: "goal",
    },
  ];

  const statusStyles = {
    current: { dot: "#C9973A", label: "Live Now", labelBg: "#C9973A" },
    upcoming: { dot: "#C9973A", label: "Coming Soon", labelBg: "#1e1e20" },
    goal: { dot: "#C9973A", label: "Our Goal", labelBg: "#1e1e20" },
  };

  return (
    <>
      {/* Mission & Vision */}
      <section className="py-20" style={{ background: "#111113" }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-14 text-center">
            <span className="inline-block bg-[#C9973A]/10 mb-4 px-4 py-1 border border-[#C9973A] rounded-full font-semibold text-[#C9973A] text-sm">
              WHO WE ARE
            </span>
            <h2 className="font-bold text-white text-3xl md:text-4xl">
              Our Mission & <span className="text-[#C9973A]">Vision</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-text-muted text-lg">
              Shaping the next generation of AI innovators and tech leaders.
            </p>
          </div>

          <div className="gap-8 grid md:grid-cols-2">
            {/* Mission */}
            <div
              className="flex flex-col gap-5 p-10 border border-white/10 rounded-2xl"
              style={{ background: "#1e1e20" }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="flex justify-center items-center rounded-xl w-12 h-12"
                  style={{ background: "#C9973A" }}
                >
                  <img src="/assets/icons/grad.svg" alt="Mission" className="w-7 h-7 object-contain" />
                </div>
                <h3 className="font-bold text-white text-2xl">Our Mission</h3>
              </div>
              <p className="text-text-muted text-base leading-relaxed">
                To deliver industry-aligned, hands-on education in Artificial Intelligence, Machine Learning, Data Science, and Software Development — empowering every student with practical skills, real-world projects, and expert mentorship needed to thrive in the global tech industry.
              </p>
              <div className="mt-2 rounded-full w-16 h-1" style={{ background: "#C9973A" }} />
            </div>

            {/* Vision */}
            <div
              className="flex flex-col gap-5 p-10 border border-white/10 rounded-2xl"
              style={{ background: "#1e1e20" }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="flex justify-center items-center rounded-xl w-12 h-12"
                  style={{ background: "#C9973A" }}
                >
                  <img src="/assets/icons/vision.svg" alt="Vision" className="w-7 h-7 object-contain" />
                </div>
                <h3 className="font-bold text-white text-2xl">Our Vision</h3>
              </div>
              <p className="text-text-muted text-base leading-relaxed">
                To be recognized as Odisha's most trusted AI and technology institute — producing future-ready professionals who build intelligent solutions, lead innovation, and put Bhubaneswar on the map as a rising hub for AI talent in India.
              </p>
              <div className="mt-2 rounded-full w-16 h-1" style={{ background: "#C9973A" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20" style={{ background: "#0d0d0f" }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="mb-14 text-center">
            <span className="inline-block bg-[#C9973A]/10 mb-4 px-4 py-1 border border-[#C9973A] rounded-full font-semibold text-[#C9973A] text-sm">
              OUR ROADMAP
            </span>
            <h2 className="font-bold text-white text-3xl md:text-4xl">
              Where We Are & <span className="text-[#C9973A]">Where We're Headed</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-text-muted text-lg">
              We just launched — and we have big plans ahead.
            </p>
          </div>

          {/* Roadmap Steps */}
          <div className="relative flex flex-col gap-0">
            {/* Vertical line */}
            <div
              className="top-0 bottom-0 left-6 absolute w-px"
              style={{ background: "linear-gradient(to bottom, #C9973A, transparent)" }}
            />
            {roadmap.map((step, i) => (
              <div key={i} className="relative flex gap-8 pb-12 last:pb-0">
                {/* Dot */}
                <div className="z-10 relative flex flex-shrink-0 justify-center pt-1 w-12">
                  <div
                    className="border-4 rounded-full w-4 h-4"
                    style={{
                      background: step.status === "current" ? "#C9973A" : "#1e1e20",
                      borderColor: "#C9973A",
                      boxShadow: step.status === "current" ? "0 0 12px #C9973A" : "none",
                    }}
                  />
                </div>
                {/* Card */}
                <div
                  className="flex-1 p-6 border rounded-xl transition-colors duration-300"
                  style={{
                    background: "#1e1e20",
                    borderColor: step.status === "current" ? "#C9973A" : "rgba(255,255,255,0.08)",
                  }}
                >
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-bold text-[#C9973A] text-xs uppercase tracking-widest">
                      {step.year} · {step.quarter}
                    </span>
                    <span
                      className="px-2 py-0.5 border rounded-full font-semibold text-xs"
                      style={{
                        color: step.status === "current" ? "#0d0d0f" : "#C9973A",
                        background: step.status === "current" ? "#C9973A" : "transparent",
                        borderColor: "#C9973A",
                      }}
                    >
                      {statusStyles[step.status].label}
                    </span>
                  </div>
                  <h4 className="mb-2 font-bold text-white text-lg">{step.title}</h4>
                  <p className="text-text-muted text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}