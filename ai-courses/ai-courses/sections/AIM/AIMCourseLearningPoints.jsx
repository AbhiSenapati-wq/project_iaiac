export default function AIMCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Write high-converting ad copy and email campaigns using AI.",
            "Use AI to generate SEO-optimised blog content at scale.",
            "Build AI-powered social media content calendars.",
            "Create AI-generated images and videos for marketing campaigns.",
            "Analyse campaign performance using AI-powered analytics tools.",
            "Use AI to personalise customer journeys and increase conversions.",
            "Automate lead generation and nurturing with AI workflows.",
            "Build AI-powered competitive intelligence systems.",
            "Create AI presentations and pitch decks that win clients.",
            "Master prompt engineering for marketing use cases.",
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
