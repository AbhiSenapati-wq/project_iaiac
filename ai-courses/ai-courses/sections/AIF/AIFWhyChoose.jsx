export default function AIFWhyChoose() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#00FFFF] via-[#6D27BF] to-[#FF275D] bg-clip-text text-transparent mb-8">
            Why Choose AI for Finance Professionals?
          </h2>
          <p className="text-gray-500 max-w-4xl mx-auto mb-4">Finance professionals who leverage AI reduce manual errors, generate reports instantly, and deliver predictive insights that drive better business decisions.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "/assets/icons/degree.svg", title: "Industry-Recognised Certificate", desc: "Earn a certificate recognised by top companies and verified by IAIAC, one of India's leading AI institutes." },
            { icon: "/assets/icons/exp.svg", title: "Hands-On AI Projects", desc: "Work on real-world projects using the same AI tools used by professionals at leading companies." },
            { icon: "/assets/icons/expert.svg", title: "Expert AI Mentors", desc: "Learn from IIT alumni, industry leaders, and AI practitioners with proven track records." },
            { icon: "/assets/icons/modern.svg", title: "Updated Curriculum", desc: "Our curriculum is updated every month to include the latest AI tools, trends, and techniques." },
            { icon: "/assets/icons/job.svg", title: "100% Job Assistance", desc: "Dedicated placement support with resume building, mock interviews, and direct recruiter connects." },
            { icon: "/assets/icons/earn.svg", title: "High Earning Potential", desc: "Professionals with AI skills earn significantly higher salaries across every industry." },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-2xl transition shadow-[0_10px_20px_rgba(0,0,0,0.30)]">
              <div className="flex mb-6 items-center">
                <img src={item.icon} alt={item.title} className="rounded-2xl shadow-2xl w-[50px] object-cover h-[50px]" />
                <h3 className="text-lg font-bold text-gray-900 text-center px-4">{item.title}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
