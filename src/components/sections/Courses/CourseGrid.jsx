import { useState, useEffect } from "react";
import { COURSES } from "../../../data/courses";

const courseImages = [
  "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80",
  "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?w=600&q=80",
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80",
];

const courses = COURSES.map((c, i) => ({
  ...c,
  image: courseImages[i] || courseImages[0],
}));

export default function CourseGrid() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive(p => (p + 1) % courses.length), 2500);
    return () => clearInterval(t);
  }, [paused]);

  const prev = () => {
    setPaused(true);
    setActive(p => (p - 1 + courses.length) % courses.length);
  };

  const next = () => {
    setPaused(true);
    setActive(p => (p + 1) % courses.length);
  };

  // MOBILE — simple card stack
  if (isMobile) {
    return (
      <section style={{ background: "#1e1e20", padding: "60px 0" }}>
        <div style={{ padding: "0 20px 32px", textAlign: "center" }}>
          <p style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C9973A", marginBottom: "8px" }}>
            Our Programs
          </p>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 700, color: "#fff", margin: "0 0 20px" }}>
            Courses for the AI Era
          </h2>
          {/* Mobile nav */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "24px" }}>
            <button
              onClick={prev}
              style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #C9973A", background: "transparent", color: "#C9973A", fontSize: "1.1rem", cursor: "pointer" }}
            >
              ←
            </button>
            <span style={{ color: "#7B7B7D", fontSize: "0.85rem" }}>
              {active + 1} / {courses.length}
            </span>
            <button
              onClick={next}
              style={{ width: "40px", height: "40px", borderRadius: "50%", border: "none", background: "#C9973A", color: "#fff", fontSize: "1.1rem", cursor: "pointer" }}
            >
              →
            </button>
          </div>
        </div>

        {/* Single active card on mobile */}
        <div style={{ padding: "0 20px" }}>
          <div style={{ borderRadius: "20px", overflow: "hidden", position: "relative", height: "380px" }}>
            <img
              src={courses[active].image}
              alt={courses[active].title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 24px" }}>
              <span style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#C9973A", display: "block", marginBottom: "8px" }}>
                {courses[active].category}
              </span>
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.3rem", margin: "0 0 6px" }}>
                {courses[active].title}
              </h3>
              <p style={{ color: "#1A6FD8", fontSize: "0.85rem", margin: "0 0 18px" }}>
                Duration: {courses[active].duration}
              </p>
              <a
                href={"/courses/" + courses[active].slug}
                style={{ display: "inline-block", padding: "10px 28px", background: "#C9973A", color: "#fff", fontWeight: 600, fontSize: "0.85rem", borderRadius: "999px", textDecoration: "none" }}
              >
                Learn More
              </a>
            </div>
          </div>
          {/* Dot indicators */}
          <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginTop: "20px" }}>
            {courses.map((_, i) => (
              <button
                key={i}
                onClick={() => { setPaused(true); setActive(i); }}
                style={{
                  width: i === active ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === active ? "#C9973A" : "#444",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // DESKTOP — accordion cards
  return (
    <section
      id="courses"
      style={{ background: "#1e1e20", padding: "80px 0" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 48px", textAlign: "center" }}>
        <p style={{ fontSize: "16px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C9973A", marginBottom: "12px" }}>
          Our Programs
        </p>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "#fff", margin: 0 }}>
            Courses Designed for the AI Era
          </h2>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={prev}
              style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #C9973A", background: "transparent", color: "#C9973A", fontSize: "1.1rem", cursor: "pointer" }}
            >
              ←
            </button>
            <button
              onClick={next}
              style={{ width: "40px", height: "40px", borderRadius: "50%", border: "none", background: "#C9973A", color: "#fff", fontSize: "1.1rem", cursor: "pointer" }}
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "6px", justifyContent: "center", padding: "0 24px" }}>
        {courses.map((c, i) => {
          const isActive = i === active;
          return (
            <div
              key={c.id}
              onClick={() => { setPaused(true); setActive(i); }}
              style={{
                flexShrink: 0,
                width: isActive ? "clamp(220px, 35vw, 420px)" : "clamp(40px, 7vw, 80px)",
                height: "500px",
                borderRadius: "16px",
                overflow: "hidden",
                cursor: "pointer",
                position: "relative",
                transition: "width 0.55s cubic-bezier(0.4,0,0.2,1)",
                boxShadow: isActive ? "0 20px 60px rgba(26,111,216,0.25)" : "none",
              }}
            >
              <img
                src={c.image}
                alt={c.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s",
                  transform: isActive ? "scale(1.05)" : "scale(1)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: isActive
                    ? "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)"
                    : "rgba(0,0,0,0.6)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: isActive ? "28px 24px" : "20px 0",
                  display: "flex",
                  flexDirection: isActive ? "column" : "row",
                  alignItems: isActive ? "flex-start" : "center",
                  justifyContent: "center",
                }}
              >
                {isActive ? (
                  <>
                    <span style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#C9973A", display: "block", marginBottom: "8px" }}>
                      {c.category}
                    </span>
                    <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.25rem", margin: "0 0 6px" }}>
                      {c.title}
                    </h3>
                    <p style={{ color: "#1A6FD8", fontSize: "0.85rem", margin: "0 0 18px" }}>
                      Duration: {c.duration}
                    </p>
                    <a
                      href={"/courses/" + c.slug}
                      style={{ display: "inline-block", padding: "10px 24px", background: "#C9973A", color: "#fff", fontWeight: 600, fontSize: "0.85rem", borderRadius: "999px", textDecoration: "none" }}
                    >
                      Learn More
                    </a>
                  </>
                ) : (
                  <p
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      writingMode: "vertical-lr",
                      transform: "rotate(180deg)",
                      margin: 0,
                      letterSpacing: "0.06em",
                      textShadow: "0 1px 6px rgba(0,0,0,0.9)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {c.title}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dot indicators desktop */}
      <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginTop: "32px" }}>
        {courses.map((_, i) => (
          <button
            key={i}
            onClick={() => { setPaused(true); setActive(i); }}
            style={{
              width: i === active ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background: i === active ? "#C9973A" : "#444",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </section>
  );
}