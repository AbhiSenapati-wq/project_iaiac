import { useState, useRef, useEffect } from "react";
import { Search, Plus, X, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../Layout/DashboardLayout";
import AnimatedBackground from "../../common/AnimatedBackground";
import PostCard from "../../common/posts/PostCard";
import { useProjects } from "../../context/ProjectContext";
import { COURSE_CATEGORIES } from "../../../../config/constants";

const DUMMY_POSTS = [
  {
    id: "d1",
    roll: "IA001",
    name: "Arjun Sharma",
    course: "AI & Machine Learning",
    software: ["ChatGPT", "Python", "TensorFlow"],
    postImage: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    description: "Built a sentiment analysis model that classifies customer reviews with 94% accuracy using BERT and fine-tuning techniques.",
    tags: ["NLP", "AI", "MachineLearning", "Python"],
    date: "12 Apr 2026",
    time: "10:30 AM"
  },
  {
    id: "d2",
    roll: "IA002",
    name: "Priya Das",
    course: "Data Science & Analytics",
    software: ["Power BI", "Excel AI", "Python"],
    postImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    description: "Created an interactive sales dashboard for a retail chain tracking 50+ KPIs in real-time with AI-powered forecasting.",
    tags: ["DataScience", "PowerBI", "Analytics", "Dashboard"],
    date: "11 Apr 2026",
    time: "3:15 PM"
  },
  {
    id: "d3",
    roll: "IA003",
    name: "Rahul Nair",
    course: "AI for Business",
    software: ["Make", "ChatGPT", "Zapier"],
    postImage: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&q=80",
    description: "Automated entire customer onboarding workflow saving 15 hours/week using Make.com with ChatGPT integration.",
    tags: ["Automation", "AI", "Business", "NoCode"],
    date: "10 Apr 2026",
    time: "6:00 PM"
  },
  {
    id: "d4",
    roll: "IA004",
    name: "Sneha Patel",
    course: "AI for Marketing",
    software: ["Canva AI", "ChatGPT", "HeyGen"],
    postImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    description: "Produced a full 30-day AI-powered content calendar for a D2C brand generating 3x engagement using AI tools.",
    tags: ["Marketing", "ContentAI", "SocialMedia", "Canva"],
    date: "9 Apr 2026",
    time: "11:45 AM"
  },
  {
    id: "d5",
    roll: "IA005",
    name: "Vikram Joshi",
    course: "AI for Content Creators",
    software: ["CapCut AI", "Midjourney", "ElevenLabs"],
    postImage: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80",
    description: "Grew YouTube channel from 0 to 25K subscribers in 3 months using AI-generated thumbnails, scripts and voiceovers.",
    tags: ["YouTube", "ContentCreation", "AIVideo", "Growth"],
    date: "8 Apr 2026",
    time: "9:00 AM"
  },
  {
    id: "d6",
    roll: "IA006",
    name: "Meena Krishnan",
    course: "Computer Vision",
    software: ["OpenCV", "Python", "YOLOv8"],
    postImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    description: "Built a real-time object detection system for a warehouse that reduced inventory errors by 80% using YOLOv8.",
    tags: ["ComputerVision", "ObjectDetection", "YOLO", "Python"],
    date: "7 Apr 2026",
    time: "2:30 PM"
  },
];

export default function ShowcaseWall() {
  const { projects } = useProjects();
  const verifiedPosts = projects
    .filter(p => p.status === "verified")
    .map(p => ({
      id: p.id,
      roll: p.prism_id || "",
      name: p.student_name || "Student",
      course: p.course || "",
      software: p.software ? [p.software] : [],
      postImage: p.content?.find(b => b.type === "image")?.url || "",
      description: p.description || "",
      tags: typeof p.tags === "string" ? p.tags.split(",").map(t => t.trim()).filter(Boolean) : p.tags || [],
      date: "Recent",
      time: "",
    }));

  const allPosts = [...verifiedPosts, ...DUMMY_POSTS];
  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("");
  const [visiblePosts, setVisiblePosts] = useState(6);
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;
    const handleWheel = e => {
      e.preventDefault();
      slider.scrollLeft += e.deltaY;
    };
    slider.addEventListener("wheel", handleWheel, { passive: false });
    return () => slider.removeEventListener("wheel", handleWheel);
  }, []);

  const scrollLeft = () => scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  const scrollRight = () => scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });

  const studentsData = [
    { roll: "IA001", name: "Arjun Sharma", course: "AI & ML", image: "https://randomuser.me/api/portraits/men/32.jpg" },
    { roll: "IA002", name: "Priya Das", course: "Data Science", image: "https://randomuser.me/api/portraits/women/68.jpg" },
    { roll: "IA003", name: "Rahul Nair", course: "AI for Business", image: "https://randomuser.me/api/portraits/men/44.jpg" },
    { roll: "IA004", name: "Sneha Patel", course: "AI Marketing", image: "https://randomuser.me/api/portraits/women/12.jpg" },
    { roll: "IA005", name: "Vikram Joshi", course: "Content AI", image: "https://randomuser.me/api/portraits/men/55.jpg" },
    { roll: "IA006", name: "Meena Krishnan", course: "Computer Vision", image: "https://randomuser.me/api/portraits/women/33.jpg" },
    { roll: "IA007", name: "Karan Singh", course: "Deep Learning", image: "https://randomuser.me/api/portraits/men/67.jpg" },
    { roll: "IA008", name: "Ananya Roy", course: "NLP", image: "https://randomuser.me/api/portraits/women/45.jpg" },
  ];

  const filteredStudents = studentsData.filter(s => {
    const matchesQuery = s.name.toLowerCase().includes(query.toLowerCase()) || s.roll.toLowerCase().includes(query.toLowerCase());
    const matchesCourse = courseFilter === "" || s.course === courseFilter;
    return matchesQuery && matchesCourse;
  });

  const filteredPosts = allPosts.filter(p =>
    courseFilter === "" || p.course?.toLowerCase().includes(courseFilter.toLowerCase())
  );

  return (
    <DashboardLayout>
      <AnimatedBackground />
      <div style={{ background: "transparent", minHeight: "100vh", padding: "0 0 60px" }}>
        {/* Hero Banner */}
        <div style={{ background: "linear-gradient(135deg, #08395D, #0d2a4a)", padding: "48px 24px 40px", textAlign: "center", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <span style={{ display: "inline-block", background: "rgba(201,151,58,0.12)", border: "1px solid rgba(201,151,58,0.3)", color: "#C9973A", fontSize: "16px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "5px 14px", borderRadius: "999px", marginBottom: "16px" }}>
            IAIAC Community
          </span>
          <h1 style={{ color: "#ffffff", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: "12px" }}>
            Showcase Wall
          </h1>
          <p style={{ color: "#ADB7CB", fontSize: "1rem", maxWidth: "500px", margin: "0 auto 24px" }}>
            Explore AI projects built by IAIAC learners. Get inspired, like, share and comment.
          </p>
          <button onClick={() => navigate("/project-studio")} style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#C9973A", color: "#fff", fontWeight: 700, padding: "12px 28px", borderRadius: "999px", border: "none", cursor: "pointer", fontSize: "0.9rem" }}>
            <Plus size={18} /> Submit Your Project
          </button>
        </div>

        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "32px 16px 0" }}>
          {/* Search + Filter */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "28px" }}>
            <div style={{ position: "relative", flex: 1 }}>
              <Search size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#ADB7CB" }} />
              <input
                type="text"
                placeholder="Search learners..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                style={{ width: "100%", padding: "11px 14px 11px 40px", background: "#1e1e20", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", color: "#fff", fontSize: "0.88rem", outline: "none", boxSizing: "border-box" }}
              />
            </div>
            <button
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              style={{ display: "flex", alignItems: "center", gap: "6px", background: showFilterMenu ? "#C9973A" : "#1e1e20", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", padding: "11px 18px", cursor: "pointer", color: showFilterMenu ? "#fff" : "#ADB7CB", fontSize: "0.85rem", fontWeight: 600 }}
            >
              <Filter size={15} /> Filter
            </button>
          </div>

          {/* Filter dropdown */}
          {showFilterMenu && (
            <div style={{ background: "#1e1e20", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "16px", marginBottom: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.9rem" }}>Filter by Course</span>
                <button
                  onClick={() => { setCourseFilter(""); setShowFilterMenu(false); }}
                  style={{ background: "none", border: "none", color: "#ADB7CB", cursor: "pointer", display: "flex" }}
                >
                  <X size={16} />
                </button>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {["", ...COURSE_CATEGORIES].map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => setCourseFilter(cat)}
                    style={{ padding: "6px 14px", borderRadius: "999px", border: courseFilter === cat ? "none" : "1px solid rgba(255,255,255,0.1)", background: courseFilter === cat ? "#C9973A" : "rgba(255,255,255,0.05)", color: courseFilter === cat ? "#fff" : "#ADB7CB", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer" }}
                  >
                    {cat === "" ? "All" : cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Student Profiles Slider */}
          <div style={{ marginBottom: "32px" }}>
            <h2 style={{ color: "#ffffff", fontWeight: 700, fontSize: "1rem", marginBottom: "14px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Featured Learners
            </h2>
            <div style={{ position: "relative" }}>
              <button
                onClick={scrollLeft}
                style={{ position: "absolute", left: "-12px", top: "50%", transform: "translateY(-50%)", zIndex: 10, background: "#1e1e20", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", padding: "6px", cursor: "pointer", display: "flex" }}
              >
                <ChevronLeft size={18} color="#C9973A" />
              </button>
              <button
                onClick={scrollRight}
                style={{ position: "absolute", right: "-12px", top: "50%", transform: "translateY(-50%)", zIndex: 10, background: "#1e1e20", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", padding: "6px", cursor: "pointer", display: "flex" }}
              >
                <ChevronRight size={18} color="#C9973A" />
              </button>
              <div ref={scrollRef} style={{ overflowX: "auto", scrollBehavior: "smooth" }} className="no-scrollbar">
                <div style={{ display: "flex", gap: "12px", padding: "4px 16px" }}>
                  {filteredStudents.map(student => (
                    <div
                      key={student.roll}
                      onClick={() => navigate(`/student/${student.roll}`)}
                      style={{ flexShrink: 0, textAlign: "center", cursor: "pointer", width: "72px" }}
                    >
                      <div style={{ position: "relative", display: "inline-block", marginBottom: "6px" }}>
                        <img src={student.image} alt={student.name} style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", border: "2.5px solid #C9973A" }} />
                      </div>
                      <div style={{ color: "#ffffff", fontSize: "0.7rem", fontWeight: 600, lineHeight: 1.3 }}>{student.name.split(" ")[0]}</div>
                      <div style={{ color: "#ADB7CB", fontSize: "0.65rem" }}>{student.roll}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Posts Feed */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ color: "#ffffff", fontWeight: 700, fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Latest Projects
              </h2>
              <span style={{ color: "#ADB7CB", fontSize: "0.8rem" }}>{filteredPosts.length} projects</span>
            </div>
            {filteredPosts.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0", color: "#ADB7CB" }}>
                <p>No projects found.</p>
              </div>
            ) : (
              <>
                {filteredPosts.slice(0, visiblePosts).map((post, i) => (
                  <PostCard key={`${post.id}-${i}`} post={post} />
                ))}
                {visiblePosts < filteredPosts.length && (
                  <div style={{ textAlign: "center", marginTop: "24px" }}>
                    <button
                      onClick={() => setVisiblePosts(prev => prev + 6)}
                      style={{ background: "#1e1e20", border: "1px solid rgba(201,151,58,0.3)", color: "#C9973A", fontWeight: 700, padding: "12px 32px", borderRadius: "999px", cursor: "pointer", fontSize: "0.9rem" }}
                    >
                      Load More Projects
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}