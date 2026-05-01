import { Clock, Briefcase, Award } from "lucide-react";

export default function AIALLStats() {
  return (
    <section className="bg-[#08395D] py-10 text-white">
      <div className="mx-auto px-4 max-w-7xl">
        <div className="gap-8 grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-white/20 text-center">
          <div className="p-2">
            <Clock className="mx-auto mb-3 w-8 h-8 text-yellow-400" />
            <p className="font-bold text-[#F9FFD5] text-2xl">1 Month</p>
            <p className="text-indigo-200 text-sm">Certification Program</p>
          </div>
          <div className="p-2">
            <Briefcase className="mx-auto mb-3 w-8 h-8 text-yellow-400" />
            <p className="font-bold text-[#F9FFD5] text-2xl">100%</p>
            <p className="text-indigo-200 text-sm">Placement Assistance</p>
          </div>
          <div className="p-2">
            <Award className="mx-auto mb-3 w-8 h-8 text-yellow-400" />
            <p className="font-bold text-[#F9FFD5] text-2xl">IAIAC</p>
            <p className="text-indigo-200 text-sm">Industry Recognised Certificate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
