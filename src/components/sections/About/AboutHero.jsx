import Button from "../../ui/Button";

export default function AboutHero({ onOpenEnquiry }) {
  return (
    <>
      {/* Hero Section */}
      <header className="relative flex justify-center items-center bg-gray-900 h-[80vh] overflow-hidden">
        <div className="z-0 absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
            alt="Team collaboration"
            className="opacity-30 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
        </div>
        <div className="z-10 relative mt-16 px-4 max-w-4xl text-center">
          <div className="inline-block bg-background-light/10 mb-6 px-4 py-1 border border-[#C9973A] rounded-full font-semibold text-[#C9973A] text-sm">
            WELCOME TO IAIAC
          </div>
          <h1 className="mb-6 font-bold text-white text-4xl md:text-6xl leading-tight">
            Best AI & Machine Learning <br />
            <span className="text-[#C9973A]">Institute in Bhubaneswar</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl font-light text-gray-300 text-xl">
            Empowering the next generation of AI innovators through world-class education in Machine Learning, Data Science, Robotics, and Software Development.
          </p>
          <div className="flex sm:flex-row flex-col justify-center gap-4">
            <Button variant="primary" onClick={() => onOpenEnquiry()}>
              Book Free Demo Class
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-10" style={{ background: "#1e1e20" }}>
        <div className="gap-8 grid grid-cols-2 md:grid-cols-4 mx-auto px-4 divide-x divide-white/10 max-w-7xl text-center">
          <div className="p-2">
            <div className="mb-1 font-bold text-4xl" style={{ color: "#C9973A" }}>12+</div>
            <div className="font-medium text-text-muted text-sm uppercase tracking-wider">Years Excellence</div>
          </div>
          <div className="p-2">
            <div className="mb-1 font-bold text-4xl" style={{ color: "#C9973A" }}>60+</div>
            <div className="font-medium text-text-muted text-sm uppercase tracking-wider">Industry Partners</div>
          </div>
          <div className="p-2">
            <div className="mb-1 font-bold text-4xl" style={{ color: "#C9973A" }}>5,000+</div>
            <div className="font-medium text-text-muted text-sm uppercase tracking-wider">Students Trained</div>
          </div>
          <div className="p-2">
            <div className="mb-1 font-bold text-4xl" style={{ color: "#C9973A" }}>97%</div>
            <div className="font-medium text-text-muted text-sm uppercase tracking-wider">Placement Record</div>
          </div>
        </div>
      </section>
    </>
  );
}