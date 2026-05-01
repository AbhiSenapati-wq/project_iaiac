// src/components/pages/DynamicCourse/DynamicCoursePage.jsx
// Generic course page — fetches data by :slug from the backend
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SEO from "../../SEO";
import Footer from "../../layout/Footer/Footer";
import FloatingButton from "../../common/FAB/FloatingButton";
import StudentEnquiryBanner from "../../common/Banner/StudentEnquiryBanner";
import StudentEnquiryModal from "../../common/Enquiry/StudentEnquiryModal";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const V1  = `${API}/api/v1`;

async function fetchCourse(slug) {
  // Backend has GET /courses/<slug> route (get_course_by_slug)
  const res = await fetch(`${V1}/courses/${slug}`);
  if (!res.ok) throw new Error("Course not found");
  const data = await res.json();
  // ResponseFormatter wraps response in { success, data: {...} }
  const course = data.data || data;
  if (!course || !course.id) throw new Error("Course not found");
  return course;
}

async function fetchCourseDetail(courseId) {
  // Backend has: GET /courses/sections/course/:id  (sections_bp blueprint)
  // /courses/:id/curriculum, /outcomes, /instructors do NOT exist
  try {
    const res = await fetch(`${V1}/courses/sections/course/${courseId}`);
    if (!res.ok) return { curriculum: [], instructors: [] };
    const data = await res.json();
    const sections = data.data || [];

    // Map CourseSection rows → curriculum format expected by <Curriculum>
    const curriculum = sections.map((s, i) => ({
      week:   s.order || (i + 1),
      title:  s.title,
      topics: (s.lessons || []).map(l => l.title).filter(Boolean),
    }));

    return { curriculum, instructors: [] };
  } catch {
    return { curriculum: [], instructors: [] };
  }
}

// ── Spinner ──────────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"60vh", flexDirection:"column", gap:16 }}>
      <div style={{ width:48, height:48, border:"4px solid rgba(206,220,54,0.2)", borderTopColor:"#CEDC36", borderRadius:"50%", animation:"spin 0.8s linear infinite" }} />
      <p style={{ color:"#8B9424", fontFamily:"'DM Mono', monospace", fontSize:13 }}>Loading course…</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function CourseHero({ course, onEnquiry }) {
  // key_points is a real DB column (JSON array) — use it for hero bullet points
  const highlights = safeArray(course.key_points);
  const badge = course.level ? course.level.charAt(0).toUpperCase() + course.level.slice(1) : "All Levels";

  return (
    <section style={{ padding:"120px 24px 80px", maxWidth:1200, margin:"0 auto" }}>
      <div style={{ display:"flex", flexWrap:"wrap", gap:48, alignItems:"center" }}>
        {/* Left */}
        <div style={{ flex:"1 1 400px" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(206,220,54,0.15)", border:"1px solid rgba(206,220,54,0.4)", borderRadius:999, padding:"6px 16px", marginBottom:20 }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background:"#CEDC36", display:"inline-block" }} />
            <span style={{ fontSize:12, fontWeight:700, letterSpacing:2, textTransform:"uppercase", color:"#8B9424", fontFamily:"'DM Mono', monospace" }}>{badge}</span>
          </div>

          <h1 style={{ fontSize:"clamp(32px,5vw,56px)", fontFamily:"'Bebas Neue', sans-serif", letterSpacing:2, lineHeight:1.1, color:"#1a1a1a", marginBottom:16 }}>
            {course.name}
          </h1>

          <p style={{ fontSize:17, color:"#4B5563", lineHeight:1.7, marginBottom:28, maxWidth:520 }}>
            {course.short_description || course.description?.slice(0, 200) || "Join this course and build industry-ready skills with expert mentors."}
          </p>

          {/* Price row */}
          <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:28 }}>
            {course.discount_price && (
              <span style={{ fontSize:32, fontWeight:800, color:"#1a1a1a", fontFamily:"'DM Sans', sans-serif" }}>
                ₹{Number(course.discount_price).toLocaleString("en-IN")}
              </span>
            )}
            <span style={{ fontSize: course.discount_price ? 18 : 32, fontWeight: course.discount_price ? 500 : 800, color: course.discount_price ? "#9CA3AF" : "#1a1a1a", textDecoration: course.discount_price ? "line-through" : "none", fontFamily:"'DM Sans', sans-serif" }}>
              ₹{Number(course.price).toLocaleString("en-IN")}
            </span>
            {course.duration && (
              <span style={{ fontSize:14, color:"#6B7280", background:"rgba(0,0,0,0.06)", padding:"4px 12px", borderRadius:20 }}>{course.duration}</span>
            )}
          </div>

          {/* Highlights */}
          {highlights.length > 0 && (
            <ul style={{ listStyle:"none", padding:0, margin:"0 0 32px", display:"flex", flexDirection:"column", gap:8 }}>
              {highlights.map((h, i) => (
                <li key={i} style={{ display:"flex", alignItems:"center", gap:10, fontSize:15, color:"#374151" }}>
                  <span style={{ width:20, height:20, borderRadius:"50%", background:"#CEDC36", display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, flexShrink:0 }}>✓</span>
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
            <button onClick={onEnquiry}
              style={{ background:"#CEDC36", color:"#5a6300", border:"none", borderRadius:14, padding:"14px 32px", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans', sans-serif", transition:"all 0.2s" }}
              onMouseEnter={e => { e.target.style.transform="translateY(-2px)"; e.target.style.boxShadow="0 8px 24px rgba(206,220,54,0.4)"; }}
              onMouseLeave={e => { e.target.style.transform="translateY(0)"; e.target.style.boxShadow="none"; }}>
              Enquire Now
            </button>
            <button onClick={onEnquiry}
              style={{ background:"transparent", color:"#374151", border:"2px solid rgba(0,0,0,0.15)", borderRadius:14, padding:"14px 28px", fontSize:15, fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans', sans-serif", transition:"all 0.2s" }}
              onMouseEnter={e => { e.target.style.borderColor="#CEDC36"; e.target.style.color="#8B9424"; }}
              onMouseLeave={e => { e.target.style.borderColor="rgba(0,0,0,0.15)"; e.target.style.color="#374151"; }}>
              Download Brochure
            </button>
          </div>
        </div>

        {/* Right */}
        <div style={{ flex:"1 1 320px", maxWidth:480 }}>
          {course.image_url ? (
            <img src={course.image_url} alt={course.name}
              style={{ width:"100%", borderRadius:24, objectFit:"cover", aspectRatio:"4/3", boxShadow:"0 24px 64px rgba(0,0,0,0.12)" }} />
          ) : (
            <div style={{ width:"100%", aspectRatio:"4/3", borderRadius:24, background:"linear-gradient(135deg, #CEDC36 0%, #7b5cfa 50%, #fa5c8a 100%)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 24px 64px rgba(0,0,0,0.12)" }}>
              <span style={{ fontSize:64, opacity:0.4 }}>🎓</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Stats bar ────────────────────────────────────────────────────────────────
function StatsBar({ course }) {
  const stats = safeArray(course.stats);
  const defaults = [
    { value: course.duration || "3–6 Months", label: "Duration" },
    { value: course.level ? course.level.charAt(0).toUpperCase()+course.level.slice(1) : "All Levels", label: "Level" },
    { value: course.language || "English", label: "Language" },
    { value: course.certificate_available ? "Yes" : "No", label: "Certificate" },
  ];
  const items = stats.length > 0 ? stats : defaults;

  return (
    <section style={{ background:"rgba(206,220,54,0.08)", borderTop:"1px solid rgba(206,220,54,0.2)", borderBottom:"1px solid rgba(206,220,54,0.2)", padding:"32px 24px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", flexWrap:"wrap", justifyContent:"center" }}>
        {items.map((s, i) => (
          <div key={i} style={{ flex:"1 1 150px", textAlign:"center", padding:"16px 24px", borderRight: i < items.length - 1 ? "1px solid rgba(206,220,54,0.3)" : "none" }}>
            <div style={{ fontSize:28, fontWeight:800, color:"#8B9424", fontFamily:"'Bebas Neue', sans-serif", letterSpacing:1 }}>{s.value}</div>
            <div style={{ fontSize:12, color:"#6B7280", fontFamily:"'DM Mono', monospace", textTransform:"uppercase", letterSpacing:1, marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Why Choose ───────────────────────────────────────────────────────────────
function WhyChoose({ course }) {
  // features are stored in syllabus JSON column: { features: [{title, description}] }
  const features = (() => {
    try {
      const s = JSON.parse(course.syllabus || "{}");
      return safeArray(s.features);
    } catch { return []; }
  })();
  if (!features.length) return null;

  return (
    <section style={{ padding:"80px 24px", maxWidth:1200, margin:"0 auto" }}>
      <SectionHeader title="Why Choose This Course" sub="Everything you need to build a real career" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20, marginTop:40 }}>
        {features.map((f, i) => {
          const title = typeof f === "object" ? f.title : f;
          const desc  = typeof f === "object" ? f.description : "";
          return (
            <div key={i}
              style={{ background:"rgba(255,255,255,0.6)", backdropFilter:"blur(12px)", border:"1px solid rgba(255,255,255,0.5)", borderRadius:20, padding:24, transition:"all 0.2s", cursor:"default" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor="#CEDC36"; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 32px rgba(206,220,54,0.15)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(255,255,255,0.5)"; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}>
              <div style={{ width:40, height:40, borderRadius:12, background:"linear-gradient(135deg,#CEDC36,#a8c200)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12, fontSize:18 }}>
                {["🎯","💡","🚀","🎨","⚡","🌟","🔥","✨"][i % 8]}
              </div>
              <div style={{ fontSize:15, fontWeight:700, color:"#1a1a1a", marginBottom:6 }}>{title}</div>
              {desc && <div style={{ fontSize:13, color:"#6B7280", lineHeight:1.6 }}>{desc}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ── Curriculum ───────────────────────────────────────────────────────────────
function Curriculum({ modules }) {
  const [open, setOpen] = useState(0);
  if (!modules.length) return null;

  return (
    <section style={{ padding:"80px 24px", background:"rgba(255,255,255,0.3)", backdropFilter:"blur(8px)" }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <SectionHeader title="Course Curriculum" sub="What you'll learn week by week" />
        <div style={{ marginTop:40, display:"flex", flexDirection:"column", gap:12 }}>
          {modules.map((mod, i) => {
            const title  = mod.title || mod.module_title || mod.week_title || `Module ${i + 1}`;
            const topics = safeArray(mod.topics || mod.lessons);
            const tag    = mod.week || mod.module_number || (i + 1);
            const isOpen = open === i;
            return (
              <div key={i} style={{ background:"rgba(255,255,255,0.7)", border:`1px solid ${isOpen ? "#CEDC36" : "rgba(255,255,255,0.6)"}`, borderRadius:16, overflow:"hidden", transition:"border-color 0.2s" }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)}
                  style={{ width:"100%", padding:"18px 24px", display:"flex", alignItems:"center", justifyContent:"space-between", background:"none", border:"none", cursor:"pointer", textAlign:"left" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:16 }}>
                    <span style={{ width:36, height:36, borderRadius:10, background: isOpen ? "#CEDC36" : "rgba(206,220,54,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color: isOpen ? "#5a6300" : "#8B9424", flexShrink:0 }}>{tag}</span>
                    <span style={{ fontSize:15, fontWeight:700, color:"#1a1a1a" }}>{title}</span>
                  </div>
                  <span style={{ fontSize:18, color:"#8B9424", transform: isOpen ? "rotate(180deg)" : "none", transition:"transform 0.2s", display:"inline-block" }}>▾</span>
                </button>
                {isOpen && topics.length > 0 && (
                  <div style={{ padding:"0 24px 20px" }}>
                    <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:8 }}>
                      {topics.map((t, j) => (
                        <li key={j} style={{ display:"flex", alignItems:"flex-start", gap:10, fontSize:14, color:"#374151" }}>
                          <span style={{ color:"#CEDC36", fontWeight:800, marginTop:2, flexShrink:0 }}>→</span>
                          {typeof t === "object" ? (t.title || t.name || JSON.stringify(t)) : t}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Outcomes / Careers ───────────────────────────────────────────────────────
function Outcomes({ course }) {
  // what_you_learn is a real DB column (comma-separated string)
  // syllabus may contain { career_options: [...] } if saved via admin panel
  const fromSyllabus = (() => {
    try {
      const s = JSON.parse(course.syllabus || "{}");
      return safeArray(s.career_options);
    } catch { return []; }
  })();

  const fromWhatYouLearn = course.what_you_learn
    ? course.what_you_learn.split(",").map(s => s.trim()).filter(Boolean)
    : [];

  const items = fromSyllabus.length > 0 ? fromSyllabus : fromWhatYouLearn;
  if (!items.length) return null;

  return (
    <section style={{ padding:"80px 24px", maxWidth:1200, margin:"0 auto" }}>
      <SectionHeader title="Career Outcomes" sub="Where this course can take you" />
      <div style={{ marginTop:40, display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:16 }}>
        {items.map((item, i) => {
          const label = typeof item === "object" ? (item.title || item.outcome || item.role) : item;
          return (
            <div key={i}
              style={{ background:"rgba(255,255,255,0.6)", border:"1px solid rgba(255,255,255,0.5)", borderRadius:16, padding:"20px 18px", display:"flex", alignItems:"center", gap:14, transition:"all 0.2s", cursor:"default" }}
              onMouseEnter={e => { e.currentTarget.style.background="rgba(206,220,54,0.1)"; e.currentTarget.style.borderColor="#CEDC36"; }}
              onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.6)"; e.currentTarget.style.borderColor="rgba(255,255,255,0.5)"; }}>
              <span style={{ fontSize:22 }}>{"🎯💼🖥️🎨🚀📸🎬✏️".split("")[i % 8]}</span>
              <span style={{ fontSize:14, fontWeight:600, color:"#1a1a1a" }}>{label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ── Instructors ──────────────────────────────────────────────────────────────
function Instructors({ instructors }) {
  if (!instructors.length) return null;
  return (
    <section style={{ padding:"80px 24px", background:"rgba(255,255,255,0.3)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionHeader title="Meet Your Instructors" sub="Learn from industry professionals" />
        <div style={{ marginTop:40, display:"flex", flexWrap:"wrap", gap:24, justifyContent:"center" }}>
          {instructors.map((ins, i) => (
            <div key={i} style={{ background:"rgba(255,255,255,0.7)", border:"1px solid rgba(255,255,255,0.6)", borderRadius:20, padding:24, textAlign:"center", width:200 }}>
              {ins.profile_image ? (
                <img src={ins.profile_image} alt={ins.name} style={{ width:72, height:72, borderRadius:"50%", objectFit:"cover", marginBottom:12 }} />
              ) : (
                <div style={{ width:72, height:72, borderRadius:"50%", background:"linear-gradient(135deg,#7b5cfa,#fa5c8a)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, color:"white", margin:"0 auto 12px" }}>
                  {(ins.name || "?")[0]}
                </div>
              )}
              <div style={{ fontSize:15, fontWeight:700, color:"#1a1a1a" }}>{ins.name}</div>
              <div style={{ fontSize:13, color:"#6B7280", marginTop:4 }}>{ins.designation || ins.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ({ course }) {
  // faqs stored in syllabus JSON column: { faqs: [{question, answer}] }
  const faqs = (() => {
    try {
      const s = JSON.parse(course.syllabus || "{}");
      return safeArray(s.faqs);
    } catch { return []; }
  })();
  const [open, setOpen] = useState(null);
  if (!faqs.length) return null;

  return (
    <section style={{ padding:"80px 24px", maxWidth:900, margin:"0 auto" }}>
      <SectionHeader title="Frequently Asked Questions" sub="Everything you want to know" />
      <div style={{ marginTop:40, display:"flex", flexDirection:"column", gap:12 }}>
        {faqs.map((f, i) => {
          const q = typeof f === "object" ? f.question : f;
          const a = typeof f === "object" ? f.answer : "";
          const isOpen = open === i;
          return (
            <div key={i} style={{ background:"rgba(255,255,255,0.7)", border:`1px solid ${isOpen ? "#CEDC36" : "rgba(255,255,255,0.6)"}`, borderRadius:16, overflow:"hidden" }}>
              <button onClick={() => setOpen(isOpen ? null : i)}
                style={{ width:"100%", padding:"18px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", background:"none", border:"none", cursor:"pointer", textAlign:"left" }}>
                <span style={{ fontSize:15, fontWeight:600, color:"#1a1a1a", flex:1, paddingRight:16 }}>{q}</span>
                <span style={{ fontSize:20, color:"#8B9424", flexShrink:0, lineHeight:1 }}>{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && a && (
                <div style={{ padding:"0 24px 20px", fontSize:14, color:"#4B5563", lineHeight:1.7 }}>{a}</div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ── CTA Banner ───────────────────────────────────────────────────────────────
function CTABanner({ course, onEnquiry }) {
  return (
    <section style={{ padding:"80px 24px" }}>
      <div style={{ maxWidth:900, margin:"0 auto", background:"linear-gradient(135deg, #CEDC36 0%, #a8c200 100%)", borderRadius:28, padding:"56px 48px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.15)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-30, left:-30, width:140, height:140, borderRadius:"50%", background:"rgba(255,255,255,0.1)", pointerEvents:"none" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <h2 style={{ fontSize:"clamp(24px,4vw,40px)", fontFamily:"'Bebas Neue', sans-serif", letterSpacing:2, color:"#3d4800", marginBottom:12 }}>
            Ready to Start Your Journey?
          </h2>
          <p style={{ fontSize:16, color:"#5a6300", marginBottom:32 }}>
            Join hundreds of students already learning {course.name} at PrismMedia
          </p>
          <button onClick={onEnquiry}
            style={{ background:"rgba(255,255,255,0.95)", color:"#5a6300", border:"none", borderRadius:14, padding:"14px 36px", fontSize:16, fontWeight:800, cursor:"pointer", fontFamily:"'DM Sans', sans-serif", boxShadow:"0 8px 24px rgba(0,0,0,0.12)", transition:"all 0.2s" }}
            onMouseEnter={e => { e.target.style.transform="translateY(-2px)"; e.target.style.boxShadow="0 12px 32px rgba(0,0,0,0.18)"; }}
            onMouseLeave={e => { e.target.style.transform="translateY(0)"; e.target.style.boxShadow="0 8px 24px rgba(0,0,0,0.12)"; }}>
            Enquire Now — It's Free
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function safeArray(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    try { const p = JSON.parse(val); return Array.isArray(p) ? p : []; } catch { return []; }
  }
  return [];
}

function SectionHeader({ title, sub }) {
  return (
    <div style={{ textAlign:"center" }}>
      <h2 style={{ fontSize:"clamp(28px,4vw,44px)", fontFamily:"'Bebas Neue', sans-serif", letterSpacing:2, color:"#1a1a1a", marginBottom:10 }}>{title}</h2>
      {sub && <p style={{ fontSize:16, color:"#6B7280", maxWidth:520, margin:"0 auto" }}>{sub}</p>}
    </div>
  );
}

function NotFound({ navigate }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"60vh", gap:16, padding:24, textAlign:"center" }}>
      <div style={{ fontSize:64 }}>📚</div>
      <h2 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:40, letterSpacing:2, color:"#1a1a1a" }}>Course Not Found</h2>
      <p style={{ color:"#6B7280", fontSize:16 }}>This course doesn't exist or has been removed.</p>
      <button onClick={() => navigate("/")} style={{ background:"#CEDC36", color:"#5a6300", border:"none", borderRadius:12, padding:"12px 28px", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"'DM Sans', sans-serif" }}>
        Back to Home
      </button>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
export default function DynamicCoursePage({ onOpenEnquiry }) {
  const { slug }    = useParams();
  const navigate    = useNavigate();

  const [course,      setCourse]      = useState(null);
  const [details,     setDetails]     = useState({ curriculum:[], instructors:[] });
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [modalIntent, setModalIntent] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetchCourse(slug)
      .then(async (c) => {
        setCourse(c);
        const d = await fetchCourseDetail(c.id);
        setDetails(d);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleEnquiry = () => {
    setModalIntent({ type:"enquiry", source:`course_${slug}`, timestamp:new Date().toISOString() });
    setMobileOpen(true);
  };

  if (loading) return <Spinner />;
  if (error || !course) return <NotFound navigate={navigate} />;

  return (
    <>
      <SEO
        title={`${course.name} | Prism Media - Best Animation Institute in Bhubaneswar`}
        description={course.short_description || course.description?.slice(0, 160) || `Learn ${course.name} at PrismMedia.`}
        canonical={`https://prismmedia.org/courses/${course.slug}`}
        ogImage={course.image_url || "https://prismmedia.org/assets/images/og-default.jpg"}
        ogType="article"
        pageType="course"
        courseData={{ title:course.name, description:course.short_description, category:course.category_name || "Design" }}
      />

      <CourseHero   course={course}              onEnquiry={handleEnquiry} />
      <StatsBar     course={course} />
      <WhyChoose    course={course} />
      <Curriculum   modules={details.curriculum} />
      <Outcomes     course={course} />
      <Instructors  instructors={details.instructors} />
      <FAQ          course={course} />
      <CTABanner    course={course}              onEnquiry={handleEnquiry} />

      <StudentEnquiryBanner onClick={handleEnquiry} />
      <StudentEnquiryModal
        open={mobileOpen}
        onClose={() => { setMobileOpen(false); setModalIntent(null); }}
        initialIntent={modalIntent}
      />
      <Footer />
      <FloatingButton />
    </>
  );
}