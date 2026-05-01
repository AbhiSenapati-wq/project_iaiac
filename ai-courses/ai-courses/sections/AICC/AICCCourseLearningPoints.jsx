export default function AICCCourseLearningPoints() {
  return (
    <section className="py-20">
      <div className="mx-auto px-6 max-w-4xl text-left">
        <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 mb-10 font-bold text-transparent text-3xl md:text-4xl">
          What You Will Learn From This Course:
        </h2>
        <ul className="space-y-5 mx-auto max-w-3xl text-gray-800 text-lg text-left">
          {[
            "Write viral scripts for YouTube, Instagram Reels, and podcasts using AI.",
            "Generate eye-catching thumbnails and cover art with AI image tools.",
            "Use AI to edit videos, add captions, and enhance audio quality.",
            "Automate your social media posting schedule with AI tools.",
            "Use AI to research trending topics and content gaps in your niche.",
            "Generate SEO-optimised blog posts and newsletters using AI.",
            "Use AI voiceover tools to create professional narrations.",
            "Build an AI-powered content calendar for consistent publishing.",
            "Monetise your AI content skills through brand deals and freelancing.",
            "Grow your audience faster with AI-driven engagement strategies.",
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
