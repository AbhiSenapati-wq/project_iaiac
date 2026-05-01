export default function AIALLCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Understand what AI is and how it works in plain language.",
            "Use ChatGPT, Gemini, and Copilot for everyday tasks.",
            "Generate content, emails, and reports using AI in minutes.",
            "Use AI to research, summarise, and learn faster than ever.",
            "Create stunning visuals and presentations without design skills.",
            "Automate repetitive tasks in your daily work using simple AI tools.",
            "Use AI to organise your schedule and boost productivity.",
            "Learn how to use AI safely, ethically, and responsibly.",
            "Build a personal AI toolkit tailored to your specific needs.",
            "Confidently speak about AI in interviews and professional settings.",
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
