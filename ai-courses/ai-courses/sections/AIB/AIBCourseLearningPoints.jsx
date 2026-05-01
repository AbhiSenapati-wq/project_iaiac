export default function AIBCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Map your business workflows and identify automation opportunities.",
            "Build AI-powered customer support using chatbots and voice agents.",
            "Automate invoicing, expense tracking, and financial reporting.",
            "Use AI for marketing — content, ads, and social media on autopilot.",
            "Generate sales proposals and follow-up emails using AI.",
            "Use AI analytics to understand your customers and sales trends.",
            "Build an AI-powered hiring process to find the right talent faster.",
            "Automate inventory, supply chain, and operations management.",
            "Create AI-generated product catalogues and business documents.",
            "Future-proof your business by integrating AI across all departments.",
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
