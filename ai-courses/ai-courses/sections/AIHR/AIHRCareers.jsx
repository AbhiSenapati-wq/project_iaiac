import { useEffect, useRef } from "react";

export default function AIHRCareers() {
  const careers = [
    { title: "AI Talent Acquisition Specialist", desc: "Use AI to source and screen candidates.", salary: "₹8,00,000" },
    { title: "People Analytics Manager", desc: "Drive HR decisions with AI insights.", salary: "₹10,00,000" },
    { title: "AI Learning & Development Lead", desc: "Design AI-powered training programs.", salary: "₹9,00,000" },
    { title: "HR Automation Consultant", desc: "Automate HR processes using AI.", salary: "₹8,00,000" },
    { title: "AI Trainer & Coach", desc: "Train professionals and teams on AI tools and workflows.", salary: "₹6,00,000" },
    { title: "Prompt Engineer", desc: "Design and optimise prompts for AI systems and LLMs.", salary: "₹8,00,000" },
    { title: "AI Freelancer", desc: "Offer specialised AI services to global clients independently.", salary: "₹7,00,000" },
    { title: "AI Tools Educator", desc: "Teach AI tools in corporate training programs.", salary: "₹5,00,000" },
  ];

  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children);
    items.forEach((item) => { track.appendChild(item.cloneNode(true)); });
    let pos = 0;
    let animId;
    const step = () => {
      pos += 0.5;
      if (pos >= track.scrollWidth / 2) pos = 0;
      track.style.transform = `translateX(-${pos}px)`;
      animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);
    const pause = () => cancelAnimationFrame(animId);
    const resume = () => { animId = requestAnimationFrame(step); };
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);
    return () => {
      cancelAnimationFrame(animId);
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
    };
  }, []);

  return (
    <section className="bg-indigo-900 py-10 overflow-hidden text-white">
      <h2 className="mb-10 font-bold text-3xl text-center">Career Opportunities</h2>
      <div className="relative w-full overflow-hidden">
        <div ref={trackRef} className="flex gap-6 w-max" style={{ willChange: "transform" }}>
          {careers.map((career, idx) => (
            <div key={idx} className="flex flex-col flex-shrink-0 bg-indigo-800 hover:bg-indigo-700 p-6 border border-indigo-700 rounded-2xl transition-colors duration-300" style={{ width: "280px", minHeight: "250px" }}>
              <div>
                <h3 className="mb-2 font-bold text-white text-lg">{career.title}</h3>
                <p className="mb-4 text-indigo-200 text-sm leading-relaxed">{career.desc}</p>
              </div>
              <div className="mt-auto pt-4 border-indigo-700/50 border-t">
                <div className="font-bold text-yellow-400 text-xl">{career.salary}</div>
                <div className="mt-1 text-indigo-400 text-xs">Avg. Annual Salary</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
