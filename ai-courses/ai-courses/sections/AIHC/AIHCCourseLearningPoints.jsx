export default function AIHCCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Use AI to generate clinical notes and patient summaries.",
            "Automate appointment scheduling and patient reminders with AI.",
            "Use AI tools for medical research and literature reviews.",
            "Build AI-powered patient communication workflows.",
            "Use AI for administrative tasks like billing and documentation.",
            "Understand AI ethics and data privacy in healthcare settings.",
            "Use AI to analyse patient feedback and improve care quality.",
            "Create AI-generated health education content for patients.",
            "Automate insurance documentation and claims processing.",
            "Use AI to support diagnosis with data-driven insights.",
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
