import { Download, CheckCircle } from "lucide-react";
import Button from "../../ui/Button";

export default function AIFHero({ onBrochureClick }) {
  return (
    <header className="relative overflow-hidden">
      <div className="top-0 right-0 z-0 absolute bg-indigo-50/50 w-1/2 h-full -skew-x-12 origin-top-right" />
      <div className="z-10 relative mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl">
        <div className="items-center gap-12 grid md:grid-cols-2">
          <div>
            <span className="inline-block bg-yellow-100 mb-4 px-3 py-1 rounded font-bold text-yellow-700 text-xs uppercase tracking-wider">
              Certification Course
            </span>
            <p className="mb-4 text-gray-500">Best AI Training Institute in Bhubaneswar</p>
            <h1 className="mb-4 font-extrabold text-[#CEDC36] text-4xl md:text-5xl leading-tight">
              AI for Finance Professionals<br />
              <span className="text-[#08395D]">Smarter Finance. Faster Decisions.</span>
              <span className="block text-gray-500 text-lg font-normal mt-2">For Finance & Accounting Teams</span>
            </h1>
            <p className="mb-4 font-medium text-gray-600 text-lg">Eligibility: Anyone | Duration: 1 Month</p>
            <div className="flex sm:flex-row flex-col gap-4">
              <Button variant="primary" onClick={onBrochureClick}>Download Brochure</Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-indigo-100 p-8 rounded-3xl">
              <img
                src="/assets/courseimg/ai-certification.webp"
                alt="AI for Finance Professionals"
                className="shadow-2xl rounded-xl md:rotate-2 hover:rotate-0 transition duration-500 transform"
              />
              <div className="-bottom-6 -left-6 absolute flex items-center gap-3 bg-white shadow-xl p-4 rounded-xl">
                <div className="bg-green-100 p-2 rounded-full text-green-600">
                  <CheckCircle size={22} />
                </div>
                <div>
                  <div className="font-bold text-gray-900">100%</div>
                  <div className="text-gray-500 text-xs">Placement Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
