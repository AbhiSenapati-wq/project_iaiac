import { useState, useRef } from "react";
import { ChevronDown, ChevronUp, Clock, BookOpen } from "lucide-react";

export default function AIALLCurriculum() {
  const [activeSemester, setActiveSemester] = useState(null);
  const buttonRefs = useRef({});

  const toggleSemester = (id) => {
    const isOpening = activeSemester !== id;
    setActiveSemester(isOpening ? id : null);
    if (isOpening) {
      setTimeout(() => {
        const btn = buttonRefs.current[id];
        if (!btn) return;
        const top = btn.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top, behavior: "instant" });
      }, 50);
    }
  };

  return (
    <section className="py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <h2 className="bg-clip-text bg-gradient-to-r from-[#00FFFF] via-[#6D27BF] to-[#FF275D] mb-10 font-bold text-transparent text-3xl text-center">
          Course Content & AI Tools Covered
        </h2>
        <div className="space-y-4">
          <div className="bg-white/50 shadow-sm rounded-lg overflow-hidden">
            <button
              type="button"
              ref={(el) => (buttonRefs.current["mod1"] = el)}
              onClick={(e) => { e.preventDefault(); toggleSemester("mod1"); }}
              className="flex justify-between items-center hover:bg-white p-6 w-full text-left transition"
            >
              <div className="flex items-center gap-4">
                <span className="bg-[#08395D] px-3 py-1 rounded font-bold text-white text-sm">Module 1</span>
                <span className="font-bold text-gray-800">AI Fundamentals & Core Tools — 4 AI Tools</span>
              </div>
              {activeSemester === "mod1" ? <ChevronUp className="text-indigo-600" /> : <ChevronDown className="text-gray-400" />}
            </button>
            {activeSemester === "mod1" && (
              <div className="gap-8 grid md:grid-cols-2 bg-gray-50/50 p-6 border-gray-100 border-t">
                <div>
                  <h3 className="flex items-center gap-2 mb-3 font-bold text-indigo-900"><Clock size={16} /> AI Tools</h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li className="flex justify-between items-center gap-2 pb-1 border-b">
                      <div className="flex items-center gap-2">
                        <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded">AI</span>
                        <span>ChatGPT</span>
                      </div>
                      <span className="text-gray-500 text-xs text-right">AI Assistant for Everything</span>
                    </li>
                    <li className="flex justify-between items-center gap-2 pb-1 border-b">
                      <div className="flex items-center gap-2">
                        <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded">AI</span>
                        <span>Google Gemini</span>
                      </div>
                      <span className="text-gray-500 text-xs text-right">AI Research & Productivity</span>
                    </li>
                    <li className="flex justify-between items-center gap-2 pb-1 border-b">
                      <div className="flex items-center gap-2">
                        <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded">AI</span>
                        <span>Copilot</span>
                      </div>
                      <span className="text-gray-500 text-xs text-right">AI Office Productivity</span>
                    </li>
                    <li className="flex justify-between items-center gap-2 pb-1 border-b">
                      <div className="flex items-center gap-2">
                        <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded">AI</span>
                        <span>Canva AI</span>
                      </div>
                      <span className="text-gray-500 text-xs text-right">AI Design Made Easy</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 mb-3 font-bold text-indigo-900"><BookOpen size={16} /> Course Content</h3>
                  <ul className="gap-2 grid text-gray-700 text-sm">
                    {["Introduction to AI & Machine Learning","Prompt Engineering Fundamentals","AI Tool Ecosystem Overview","Practical AI Workflows","Real-World Use Cases","Hands-On Project Work"].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="bg-indigo-400 rounded-full w-1.5 h-1.5" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
          <div className="bg-white/50 shadow-sm rounded-lg overflow-hidden">
            <button
              type="button"
              ref={(el) => (buttonRefs.current["mod2"] = el)}
              onClick={(e) => { e.preventDefault(); toggleSemester("mod2"); }}
              className="flex justify-between items-center hover:bg-white p-6 w-full text-left transition"
            >
              <div className="flex items-center gap-4">
                <span className="bg-[#08395D] px-3 py-1 rounded font-bold text-white text-sm">Module 2</span>
                <span className="font-bold text-gray-800">Advanced AI Applications & Capstone Project</span>
              </div>
              {activeSemester === "mod2" ? <ChevronUp className="text-indigo-600" /> : <ChevronDown className="text-gray-400" />}
            </button>
            {activeSemester === "mod2" && (
              <div className="gap-8 grid md:grid-cols-2 bg-gray-50/50 p-6 border-gray-100 border-t">
                <div>
                  <h3 className="flex items-center gap-2 mb-3 font-bold text-indigo-900"><Clock size={16} /> Advanced Tools</h3>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    {["Make / n8n — Workflow Automation","Notion AI — Smart Documentation","Gamma AI — AI Presentations","Fireflies — AI Meeting Notes"].map((item, idx) => (
                      <li key={idx} className="flex justify-between items-center gap-2 pb-1 border-b">
                        <span className="flex items-center gap-2"><span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded">AI</span>{item.split(" — ")[0]}</span>
                        <span className="text-gray-500 text-xs text-right">{item.split(" — ")[1]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 mb-3 font-bold text-indigo-900"><BookOpen size={16} /> Capstone Content</h3>
                  <ul className="gap-2 grid text-gray-700 text-sm">
                    {["AI Workflow Design","Automation Implementation","Real Project Execution","Portfolio Building with AI","LinkedIn & Resume Optimisation","Final Presentation & Certification"].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="bg-indigo-400 rounded-full w-1.5 h-1.5" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
