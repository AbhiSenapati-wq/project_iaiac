export default function AISCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Use AI to complete assignments, projects, and research faster.",
            "Build an AI-powered portfolio that stands out to recruiters.",
            "Write an ATS-friendly resume using AI tools in minutes.",
            "Prepare for interviews using AI-powered mock interview platforms.",
            "Use AI to learn any new skill 10x faster through personalised study plans.",
            "Create professional presentations and reports with AI.",
            "Use LinkedIn AI features to attract job opportunities.",
            "Build real-world AI projects to showcase your skills.",
            "Earn freelance income using AI tools while still studying.",
            "Confidently speak about AI in campus placements and interviews.",
          ].map((point, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="bg-black mt-2 rounded-full w-2 h-2 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
