export default function AIFCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Build AI-powered financial models and forecasting dashboards.",
            "Automate expense reports and financial summaries using AI.",
            "Use AI for real-time cash flow monitoring and alerts.",
            "Generate audit-ready compliance documents using AI.",
            "Analyse financial data with Power BI and Tableau AI features.",
            "Use AI to detect anomalies and reduce financial risk.",
            "Create executive-level financial reports in minutes with AI.",
            "Automate accounts payable and receivable workflows.",
            "Use AI for tax planning and regulatory compliance support.",
            "Build AI-powered investor presentations and pitch decks.",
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
