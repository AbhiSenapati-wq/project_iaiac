export default function AIPMCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Use AI to create detailed project plans and timelines instantly.",
            "Automate status reports and stakeholder updates using AI.",
            "Use AI to identify project risks before they become problems.",
            "Build AI-powered dashboards for real-time project tracking.",
            "Use AI for resource allocation and workload balancing.",
            "Generate meeting minutes and action items automatically with AI.",
            "Use AI to manage scope creep and change requests efficiently.",
            "Build AI-powered communication templates for your team.",
            "Use AI analytics to measure project performance and ROI.",
            "Lead digital transformation projects using AI-powered frameworks.",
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
