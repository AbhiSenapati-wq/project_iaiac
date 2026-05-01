export default function AIHRCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Use AI to screen and shortlist resumes at scale.",
            "Write AI-powered job descriptions that attract top talent.",
            "Automate interview scheduling and candidate communication.",
            "Use AI tools for employee onboarding and training.",
            "Analyse employee engagement and retention data with AI.",
            "Build AI-powered performance review frameworks.",
            "Create AI-generated HR policies and compliance documents.",
            "Use AI for workforce planning and headcount forecasting.",
            "Automate payroll-related documentation using AI.",
            "Build an AI assistant for your HR department.",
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
