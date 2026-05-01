import { useState, useEffect } from "react";

const team = [
  { name: "Dr. Arjun Sharma", role: "AI and Machine Learning", exp: "14+ Years", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
  { name: "Priya Nair", role: "Data Science and Analytics", exp: "10+ Years", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
  { name: "Rahul Mehta", role: "Deep Learning Specialist", exp: "12+ Years", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  { name: "Sneha Das", role: "Computer Vision Expert", exp: "8+ Years", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
  { name: "Vikram Patel", role: "NLP and Generative AI", exp: "11+ Years", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80" },
  { name: "Anjali Rao", role: "Robotics and Automation", exp: "9+ Years", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80" },
  { name: "Suresh Kumar", role: "Cloud AI and MLOps", exp: "13+ Years", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Meera Joshi", role: "Cybersecurity and AI", exp: "10+ Years", img: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&q=80" },
];

export default function AboutTeam() {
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
    const t = setInterval(() => setActive(p => (p + 1) % team.length), 2500);
    return () => clearInterval(t);
  }, [paused]);

  const prev = () => {
    setPaused(true);
    setActive(p => (p - 1 + team.length) % team.length);
  };

  const next = () => {
    setPaused(true);
    setActive(p => (p + 1) % team.length);
  };

  // ── MOBILE ──
  if (isMobile) {
    return (
      <section style={{ background: "#1e1e20", padding: "60px 0" }}>
        <div style={{ padding: "0 20px 32px", textAlign: "center" }}>
          <p style={{ fontSize: "16px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C9973A", marginBottom: "8px" }}>
            Our Faculty
          </p>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 700, color: "#fff", margin: "0 0 20px" }}>
            Meet Our Expert Team
          </h2>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "24px" }}>
            <button
              onClick={prev}
              style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #C9973A", background: "transparent", color: "#C9973A", fontSize: "1.1rem", cursor: "pointer" }}
            >
              ←
            </button>
            <span style={{ color: "#7B7B7D", fontSize: "0.85rem" }}>
              {active + 1} / {team.length}
            </span>
            <button
              onClick={next}
              style={{ width: "40px", height: "40px", borderRadius: "50%", border: "none", background: "#C9973A", color: "#fff", fontSize: "1.1rem", cursor: "pointer" }}
            >
              →
            </button>
          </div>
        </div>
        <div style={{ padding: "0 20px" }}>
          <div style={{ borderRadius: "20px", overflow: "hidden", position: "relative", height: "420px" }}>
            <img
              src={team[active].img}
              alt={team[active].name}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 24px", textAlign: "center" }}>
              <div style={{ width: "36px", height: "3px", background: "#C9973A", borderRadius: "2px", margin: "0 auto 14px" }} />
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.2rem", margin: "0 0 6px" }}>{team[active].name}</h3>
              <p style={{ color: "#C9973A", fontSize: "0.85rem", margin: "0 0 4px", fontWeight: 600 }}>{team[active].role}</p>
              <p style={{ color: "#9ca3af", fontSize: "0.8rem", margin: 0 }}>{team[active].exp} Experience</p>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginTop: "20px" }}>
            {team.map((_, i) => (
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

  // ── DESKTOP ──
  return (
    <section
      style={{ background: "#1e1e20", padding: "80px 0" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 48px", textAlign: "center" }}>
        <p style={{ fontSize: "16px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C9973A", marginBottom: "12px" }}>
          Our Faculty
        </p>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 700, color: "#fff", margin: 0 }}>
            Meet Our Expert Team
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

      <div style={{ display: "flex", gap: "6px", justifyContent: "center", padding: "0 20px", maxWidth: "1300px", margin: "0 auto" }}>
        {team.map((m, i) => {
          const isActive = i === active;
          const dist = Math.abs(i - active);
          const isNeighbour = dist === 1;
          const width = isActive ? "420px" : isNeighbour ? "110px" : "72px";
          return (
            <div
              key={i}
              onClick={() => { setPaused(true); setActive(i); }}
              style={{
                flexShrink: 0,
                width,
                height: "500px",
                borderRadius: "20px",
                overflow: "hidden",
                cursor: "pointer",
                position: "relative",
                transition: "width 0.65s cubic-bezier(0.4,0,0.2,1), box-shadow 0.4s ease",
                boxShadow: isActive ? "0 0 0 3px #C9973A, 0 24px 70px rgba(26,111,216,0.35)" : "none",
              }}
            >
              <img
                src={m.img}
                alt={m.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                  transition: "transform 0.65s ease",
                  transform: isActive ? "scale(1.06)" : "scale(1)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: isActive
                    ? "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.05) 55%, transparent 100%)"
                    : isNeighbour
                    ? "rgba(0,0,0,0.60)"
                    : "rgba(0,0,0,0.72)",
                  transition: "background 0.4s ease",
                }}
              />
              {isActive ? (
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 24px", textAlign: "center" }}>
                  <div style={{ width: "40px", height: "3px", background: "#C9973A", borderRadius: "2px", margin: "0 auto 14px" }} />
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.15rem", margin: "0 0 6px" }}>{m.name}</h3>
                  <p style={{ color: "#C9973A", fontSize: "0.85rem", margin: "0 0 4px", fontWeight: 600 }}>{m.role}</p>
                  <p style={{ color: "#9ca3af", fontSize: "0.8rem", margin: 0 }}>{m.exp} Experience</p>
                </div>
              ) : (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <p
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      writingMode: "vertical-lr",
                      transform: "rotate(180deg)",
                      margin: 0,
                      letterSpacing: "0.07em",
                      textShadow: "0 1px 8px rgba(0,0,0,0.9)",
                      whiteSpace: "nowrap",
                      opacity: isNeighbour ? 1 : 0.7,
                    }}
                  >
                    {m.name}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "32px" }}>
        {team.map((_, i) => (
          <button
            key={i}
            onClick={() => { setPaused(true); setActive(i); }}
            style={{
              width: i === active ? "28px" : "8px",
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