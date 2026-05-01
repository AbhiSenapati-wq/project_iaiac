export default function AIECourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Use AI tools to validate your startup idea and build an MVP faster.",
            "Automate repetitive business tasks using Make, Zapier, and n8n.",
            "Generate marketing content, pitch decks, and proposals with AI.",
            "Build AI-powered customer support and lead generation systems.",
            "Use AI for competitive analysis and market research.",
            "Create AI-generated product visuals and branding assets.",
            "Leverage AI to manage finances, forecasts, and reports.",
            "Build a personal AI assistant tailored to your business needs.",
            "Use AI to automate social media and email marketing.",
            "Present your AI-powered startup confidently to investors.",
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
