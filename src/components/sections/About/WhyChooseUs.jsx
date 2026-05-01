import { useState, useEffect, useRef } from "react";
import Slider from "react-slick";

const features = [
  { title: "100% Placement Support", desc: "With a 97% placement record, we connect you directly with top AI recruiters and tech companies.", img: "/assets/why-choose/help-desk.svg" },
  { title: "Industry AI Mentors", desc: "Learn directly from working AI professionals with real industry experience.", img: "/assets/why-choose/mentoring.svg" },
  { title: "Live AI Projects", desc: "Build real-world, portfolio-ready AI and ML projects from day one.", img: "/assets/why-choose/marketing.svg" },
  { title: "Career Focused", desc: "Curriculum designed around real hiring outcomes at top tech companies.", img: "/assets/why-choose/job-promotion.svg" },
  { title: "Cutting Edge Labs", desc: "Access to GPU-powered labs, AI tools and the latest deep learning frameworks.", img: "/assets/why-choose/idea.svg" },
  { title: "Flexible Learning", desc: "Online, offline and hybrid batches with EMI options for all learners.", img: "/assets/why-choose/help-desk.svg" },
];

const sliderSettings = {
  infinite: true,
  autoplay: false,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  dots: true,
  swipeToSlide: true,
  adaptiveHeight: false,
};

function FeatureCard({ item, isActive, onMouseEnter }) {
  const iconRef = useRef(null);
  const prevActive = useRef(false);

  useEffect(() => {
    // Trigger spin only when card transitions from inactive → active
    if (isActive && !prevActive.current && iconRef.current) {
      const el = iconRef.current;
      el.style.animation = "none";
      // Force reflow to restart animation
      void el.offsetWidth;
      el.style.animation = "iconSpinSnap 0.4s cubic-bezier(0.22,1,0.36,1) forwards";
    }
    prevActive.current = isActive;
  }, [isActive]);

  return (
    <div
      onMouseEnter={onMouseEnter}
      className="relative flex flex-col items-center bg-background-light p-10 text-center transition-all duration-300 cursor-pointer"
      style={{
        boxShadow: isActive ? "0 20px 60px rgba(0,0,0,0.18), 0 8px 24px rgba(26,111,216,0.12)" : "0 4px 16px rgba(0,0,0,0.07)",
        transform: isActive ? "translateY(-5px)" : "translateY(0)",
        borderRadius: "16px 16px 16px 16px",
        clipPath: "polygon(0 0, 100% 0, 100% 75%, 50% 100%, 0 75%)",
        paddingBottom: "60px",
        animation: "none",
      }}
    >
      {/* Subtle top glow overlay when active */}
      <div
        className="absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 0%, rgba(26,111,216,0.07) 0%, transparent 70%)",
          opacity: isActive ? 1 : 0,
        }}
      />
      {/* Heading */}
      <h3 className="mb-6 px-2 font-bold text-text-primary text-xl">{item.title}</h3>
      {/* Icon with spinning ring */}
      <div className="relative flex justify-center items-center mb-6" style={{ width: 78, height: 78 }}>
        {/* Orbiting ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            border: isActive ? "1.5px solid rgba(26,111,216,0.85)" : "1.5px solid rgba(26,111,216,0.2)",
            animation: isActive ? "ringOrbit 3s linear infinite" : "none",
            transition: "border-color 0.3s",
          }}
        />
        {/* Icon circle */}
        <div
          className="flex justify-center items-center rounded-full"
          style={{
            width: 64,
            height: 64,
            background: "linear-gradient(135deg, #C9973A, #1A6FD8, #C9973A)",
            boxShadow: isActive ? "0 4px 18px rgba(26,111,216,0.45)" : "0 4px 14px rgba(26,111,216,0.4)",
            border: isActive ? "2.5px solid #C89030" : "2.5px solid transparent",
            transition: "border 0.3s, box-shadow 0.3s",
          }}
        >
          <img
            ref={iconRef}
            src={item.img}
            alt={item.title}
            style={{ width: 36, height: 36, objectFit: "contain", display: "block" }}
          />
        </div>
      </div>
      {/* Description */}
      <p className="px-2 text-text-secondary leading-relaxed">{item.desc}</p>
      {/* Tag badge */}
      <div
        className="mt-4 px-3 py-1 rounded-full font-medium text-xs transition-all duration-300"
        style={{
          background: "rgba(26,111,216,0.08)",
          color: "#C9973A",
          opacity: isActive ? 1 : 0,
          transform: isActive ? "translateX(0)" : "translateX(-6px)",
        }}
      >
        {["97% placed in 2024", "30+ active mentors", "Real AI projects", "Updated yearly", "GPU-powered labs", "EMI available"][features.indexOf(item)]}
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef(null);
  const isHoveringRef = useRef(false);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 2200);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const handleMouseEnter = (idx) => {
    isHoveringRef.current = true;
    clearInterval(timerRef.current);
    setActiveIndex(idx);
  };

  const handleGridLeave = () => {
    isHoveringRef.current = false;
    clearInterval(timerRef.current);
    startTimer();
  };

  return (
    <>
      {/* Keyframe injections */}
      <style>{`
        @keyframes borderPulse {
          0%, 100% { box-shadow: 0 0 0 0px rgba(26,111,216,0.3), inset 0 0 0 1px rgba(26,111,216,0.5), 0 4px 10px rgba(0,0,0,0.10); }
          50% { box-shadow: 0 0 20px 5px rgba(26,111,216,0.18), inset 0 0 0 1.5px rgba(26,111,216,0.9), 0 4px 10px rgba(0,0,0,0.10); }
        }
        @keyframes ringOrbit { to { transform: rotate(360deg); } }
        @keyframes iconSpinSnap {
          0% { transform: rotate(0deg) scale(1); }
          40% { transform: rotate(200deg) scale(1.12); }
          70% { transform: rotate(340deg) scale(0.96); }
          88% { transform: rotate(365deg) scale(1.03); }
          100% { transform: rotate(360deg) scale(1); }
        }
      `}</style>

      <section className="py-20 overflow-x-hidden" style={{ background: "#f4f6f8" }}>
        <div className="mx-auto px-6">
          {/* HEADING */}
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-4 pb-1 font-bold text-3xl md:text-4xl leading-[1.2]" style={{ color: "#353537" }}>
              Why Choose IAIAC?
            </h2>
            <p className="text-text-secondary text-lg">
              Where Creative Passion Meets Professional Excellence. We don't just teach software; we build careers. Here is why IAIAC is the preferred choice for students across India.
            </p>
          </div>

          {/* DESKTOP GRID */}
          <div
            className="hidden gap-8 md:grid sm:grid-cols-2 lg:grid-cols-3 mx-auto max-w-6xl"
            onMouseLeave={handleGridLeave}
          >
            {features.map((item, index) => (
              <FeatureCard
                key={index}
                item={item}
                isActive={activeIndex === index}
                onMouseEnter={() => handleMouseEnter(index)}
              />
            ))}
          </div>

          {/* DOT INDICATORS */}
          <div className="hidden md:flex justify-center gap-2 mt-8">
            {features.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  clearInterval(timerRef.current);
                  setActiveIndex(i);
                  startTimer();
                }}
                className="rounded-full transition-all duration-300"
                style={{
                  width: activeIndex === i ? 20 : 8,
                  height: 8,
                  background: activeIndex === i ? "#C89030" : "#d0d0d0",
                }}
              />
            ))}
          </div>

          {/* MOBILE SLIDER */}
          <div className="md:hidden">
            <Slider {...sliderSettings} afterChange={(i) => setActiveIndex(i)}>
              {features.map((item, index) => (
                <div key={index} className="px-2 py-4">
                  <div
                    className="flex flex-col items-center bg-background-light p-8 rounded-2xl text-center transition-all duration-300"
                    style={{
                      height: 340,
                      boxShadow: activeIndex === index ? "0 20px 60px rgba(0,0,0,0.18), 0 8px 24px rgba(26,111,216,0.12)" : "0 4px 16px rgba(0,0,0,0.07)",
                    }}
                  >
                    <h3 className="mb-6 px-2 font-bold text-text-primary text-xl">{item.title}</h3>
                    {/* Icon with ring */}
                    <div className="relative flex justify-center items-center mb-6" style={{ width: 78, height: 78 }}>
                      {/* Orbiting ring */}
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{
                          border: activeIndex === index ? "1.5px solid rgba(26,111,216,0.85)" : "1.5px solid rgba(26,111,216,0.2)",
                          animation: activeIndex === index ? "ringOrbit 3s linear infinite" : "none",
                          transition: "border-color 0.3s",
                        }}
                      />
                      {/* Icon circle */}
                      <div
                        className="flex justify-center items-center rounded-full"
                        style={{
                          width: 64,
                          height: 64,
                          background: "linear-gradient(135deg, #C89030, #4A1580, #C89030)",
                          boxShadow: activeIndex === index ? "0 4px 18px rgba(26,111,216,0.45)" : "0 4px 14px rgba(26,111,216,0.4)",
                          border: activeIndex === index ? "2.5px solid #C89030" : "2.5px solid transparent",
                          transition: "border 0.3s, box-shadow 0.3s",
                        }}
                      >
                        <img
                          src={item.img}
                          alt={item.title}
                          className="w-[36px] h-[36px] object-contain"
                          style={{
                            animation: activeIndex === index ? "iconSpinSnap 0.4s cubic-bezier(0.22,1,0.36,1) forwards" : "none",
                          }}
                        />
                      </div>
                    </div>
                    <p className="px-2 text-text-secondary leading-relaxed">{item.desc}</p>
                    {/* Tag badge */}
                    <div
                      className="mt-4 px-3 py-1 rounded-full font-medium text-xs transition-all duration-300"
                      style={{
                        background: "rgba(26,111,216,0.08)",
                        color: "#C89030",
                        opacity: activeIndex === index ? 1 : 0,
                      }}
                    >
                      {["97% placed in 2024", "30+ active mentors", "Real AI projects", "Updated yearly", "GPU-powered labs", "EMI available"][index]}
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>
    </>
  );
}