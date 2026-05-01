import { Star, FileText, CheckCircle } from "lucide-react";
import { GraduationCap, Clock, Laptop, Languages, Presentation } from "lucide-react";

export default function AIALLScholarship({ onClick }) {
  return (
    <section className="py-20">
      <div className="gap-12 grid md:grid-cols-2 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="before:absolute before:inset-0 bg-white/20 before:bg-gradient-to-br before:from-white/40 before:via-transparent before:to-transparent before:opacity-60 shadow-[0_20px_60px_rgba(0,0,0,0.25)] shadow-lg p-8 border border-white/40 rounded-2xl before:rounded-2xl before:pointer-events-none">
          <h3 className="flex items-center gap-2 mb-4 font-bold text-gray-900 text-2xl">
            <Star className="fill-current text-yellow-500" />
            Scholarship Opportunities
          </h3>
          <p className="mb-6 text-gray-600">We're committed to supporting talented learners. Explore scholarship options designed to reduce financial barriers and support your AI journey.</p>
          <div className="bg-white/50 shadow-md p-8 border border-gray-100 rounded-2xl">
            <h3 className="flex items-center gap-2 mb-4 font-bold text-gray-900 text-2xl">
              <FileText className="text-indigo-600" /> Required Documents
            </h3>
            <ul className="space-y-3">
              {["Original caste certificate for SC/ST/OBC","Original residential proof certificate","Photocopy of Aadhar card","Photocopy of applicant bank passbook"].map((doc, idx) => (
                <li key={idx} className="flex items-center gap-3 p-3 rounded text-gray-700">
                  <CheckCircle size={16} className="text-green-500 shrink-0" />{doc}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex justify-center mx-auto px-4 max-w-7xl">
          <div className="bg-white shadow-xl p-6 md:p-8 rounded-2xl w-full max-w-md">
            <h3 className="mb-6 font-bold text-gray-900 text-xl">Program Details:</h3>
            <div className="space-y-5">
              <div className="flex justify-between items-center pb-4 border-b">
                <div className="flex items-center gap-3 text-gray-700"><GraduationCap size={18} /><span className="font-medium">Eligibility</span></div>
                <span className="text-gray-500 text-sm">Anyone</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <div className="flex items-center gap-3 text-gray-700"><Clock size={18} /><span className="font-medium">Duration</span></div>
                <span className="text-gray-500 text-sm">1 Month</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <div className="flex items-center gap-3 text-gray-700"><Laptop size={18} /><span className="font-medium">AI Tools</span></div>
                <span className="text-gray-500 text-sm">20+ AI Tools</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <div className="flex items-center gap-3 text-gray-700"><Languages size={18} /><span className="font-medium">Language</span></div>
                <span className="text-gray-500 text-sm">Odia, Hindi, English</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3 text-gray-700"><Presentation size={18} /><span className="font-medium">Class Mode</span></div>
                <span className="text-gray-500 text-sm">Online + Offline</span>
              </div>
            </div>
            <button className="bg-[#CEDC36] hover:brightness-95 mt-8 py-3 rounded-lg w-full font-bold text-black transition" onClick={onClick}>Enquiry Now</button>
            <p className="mt-4 text-gray-500 text-sm text-center">Already completed this course? Verify your certificate here.</p>
            <button className="flex justify-center items-center gap-2 bg-gray-800 hover:bg-black mt-4 py-3 rounded-lg w-full font-semibold text-[#CEDC36] transition">
              <span className="bg-[#CEDC36] rounded-full w-2 h-2 animate-pulse" />Track Certificate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
