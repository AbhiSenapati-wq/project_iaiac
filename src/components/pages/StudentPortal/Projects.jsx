import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  PlusCircle,
  Image,
  LayoutGrid,
  Video,
  Play,
  X,
} from "lucide-react";
import DashboardLayout from "../../layout/DashboardLayout";
import { useProjects } from "../../context/ProjectContext";
import { useAuth } from "../../common/auth/AuthContext";

// Image upload restrictions
const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1 MB
const ALLOWED_IMAGE_TYPE = "image/webp";
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Projects() {
  const location = useLocation();
  const preSelectedSoftware = location.state?.selectedSoftware || "";
  const { user } = useAuth();
  const { addProject } = useProjects();
  const navigate = useNavigate();

  const [blocks, setBlocks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [software] = useState(preSelectedSoftware);

  // Video URL modal state
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  const imageInputRef = useRef(null);

  // Cleanup object URLs on unmount (prevent memory leaks)
  useEffect(() => {
    return () => {
      blocks.forEach((block) => {
        if (block.url?.startsWith("blob:")) {
          URL.revokeObjectURL(block.url);
        }
      });
    };
  }, [blocks]);

  // Redirect if no software selected
  if (!software) {
    navigate("/student-dashboard");
    return null;
  }

  const showToast = (message, type = "error") => {
    if (window.toast?.[type]) {
      window.toast[type](message);
    } else if (window.alert && type === "error") {
      window.alert(`⚠️ ${message}`);
    } else {
      console.warn(`[${type.toUpperCase()}] ${message}`);
    }
  };

  const validateFile = (file) => {
    if (!file) return false;
    
    // Check file size (1 MB limit)
    if (file.size > MAX_FILE_SIZE) {
      showToast(
        `${file.name} exceeds 1 MB limit (${(file.size / 1024 / 1024).toFixed(2)} MB)`,
        "error"
      );
      return false;
    }
    
    // Check if image is WEBP format
    if (file.type.startsWith("image/") && file.type !== ALLOWED_IMAGE_TYPE) {
      showToast(`${file.name} is not WEBP format. Only WEBP images are allowed.`, "error");
      return false;
    }
    
    return true;
  };

  const addFileBlock = (type, file) => {
    if (!file || !validateFile(file)) return;
    
    const fileURL = URL.createObjectURL(file);
    setBlocks((prev) => [
      ...prev,
      { id: Date.now(), type, url: fileURL, file },
    ]);
  };

  const addVideoUrlBlock = () => {
    if (!videoUrl.trim()) return;
    
    setBlocks((prev) => [
      ...prev,
      { id: Date.now(), type: "embed", url: videoUrl.trim() },
    ]);
    setVideoUrl("");
    setShowVideoModal(false);
  };

  const removeBlock = (id) => {
    setBlocks((prev) => {
      const block = prev.find((b) => b.id === id);
      if (block?.url?.startsWith("blob:")) {
        URL.revokeObjectURL(block.url);
      }
      return prev.filter((block) => block.id !== id);
    });
  };

  const isValid = title.trim() && description.trim() && blocks.length > 0;

  const getEmbedUrl = (url) => {
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
    if (youtubeMatch?.[1]) {
      return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
    }
    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch?.[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }
    return url;
  };

  const handleSubmit = async () => {
    if (!isValid || !user) return;

    const newProject = {
      id: Date.now(),
      title,
      slug:
        title
          .toLowerCase()
          .replace(/[^a-z0-9 ]/g, "")
          .replace(/\s+/g, "-") +
        "-" +
        Date.now(),
      description,
      tags,
      course: user.course || "",
      software,
      studentId: user.studentId || "",
      content: blocks.map(({ id, type, url }) => ({ id, type, url })), // Don't send File objects
      status: "pending",
      submittedAt: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };

    // POST to backend
    const fd = new FormData();
    fd.append("prism_id", user?.prism_id || user?.roll || "UNKNOWN");
    fd.append("student_name", user?.name || "Student");
    fd.append("title", title);
    fd.append("description", description);
    fd.append("software", software);
    fd.append("course", user?.course || "");
    fd.append("tags", tags);
    
    // Only append actual files (not blob URLs)
    blocks.forEach((block, i) => {
      if (block.file instanceof File) {
        fd.append(`file_${i}`, block.file);
      }
    });

    try {
      const res = await fetch(`${API_BASE}/api/v1/submissions`, {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (data?.id) newProject.id = data.id;
    } catch (err) {
      console.error("Submission API failed:", err);
      showToast("Submission saved locally. Server sync failed.", "error");
    }

    addProject(newProject);
    navigate("/student-dashboard");
  };

  return (
    <DashboardLayout>
      <div className="px-4 sm:px-8 lg:px-16 py-12">
        {/* ================= HEADER ================= */}
        <div className="mb-16">
          <div className="flex lg:flex-row flex-col justify-between items-start lg:items-center gap-8 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.4)] p-10 border border-white/10 rounded-3xl">
            <div>
              <h1 className="font-bold text-white text-4xl tracking-tight">
                Build Your Portfolio
              </h1>
              <p className="mt-4 text-white/60 text-sm">Creating project for:</p>
              <span className="inline-flex items-center gap-2 bg-gradient-to-r from-[#665D1E] to-[#A3B61C] shadow-md mt-3 px-5 py-2 rounded-full font-semibold text-black">
                {software}
              </span>
            </div>
            <Link
              to="/student-dashboard"
              className="flex items-center gap-2 bg-background-light/10 hover:bg-background-light/20 px-6 py-3 border border-white/20 rounded-xl text-white transition"
            >
              <ArrowLeft size={18} /> My Submissions
            </Link>
          </div>
        </div>

        <div className="gap-10 grid grid-cols-1 xl:grid-cols-3">
          {/* ================= LEFT BUILDER ================= */}
          <div className="xl:col-span-2 bg-background-light/15 shadow-[0_20px_50px_rgba(0,0,0,0.4)] shadow-2xl p-8 border border-white/10 rounded-3xl">
            <h2 className="flex items-center gap-3 mb-8 font-semibold text-white text-xl">
              <PlusCircle size={20} /> Add Content
            </h2>

            {/* Hidden Input - WEBP images only, 1 MB limit */}
            <input
              type="file"
              accept="image/webp,video/*"
              ref={imageInputRef}
              className="hidden"
              onChange={(e) => addFileBlock("image", e.target.files?.[0])}
            />

            {/* Upload Blocks */}
            <div className="gap-5 grid grid-cols-2 md:grid-cols-4 mb-10">
              <ContentBlock
                icon={<Image size={50} />}
                label="Upload WEBP"
                sublabel="Max 1 MB"
                onClick={() => imageInputRef.current?.click()}
              />
              <ContentBlock
                icon={<LayoutGrid size={50} />}
                label="Upload Grid"
                sublabel="WEBP only"
                onClick={() => imageInputRef.current?.click()}
              />
              <ContentBlock
                icon={<Video size={50} />}
                label="Upload Video"
                sublabel="MP4 / MOV"
                onClick={() => setShowVideoModal(true)}
              />
              <ContentBlock
                icon={<Play size={50} />}
                label="Embed Media"
                sublabel="YouTube / Vimeo"
                onClick={() => setShowVideoModal(true)}
              />
            </div>

            {/* Preview Section */}
            <div className="space-y-6">
              {blocks.length === 0 ? (
                <div className="bg-background-light/5 p-12 border border-white/20 border-dashed rounded-2xl text-white/70 text-center">
                  <p className="mb-2">Uploaded content will appear here.</p>
                  <p className="text-white/40 text-xs">
                    📁 Images: WEBP only (Max 1 MB) | 🎥 Videos: MP4, MOV, or embed links
                  </p>
                </div>
              ) : (
                blocks.map((block) => (
                  <div
                    key={block.id}
                    className="group relative bg-background-light/5 hover:bg-background-light/10 p-4 border border-white/10 rounded-2xl transition"
                  >
                    <button
                      type="button"
                      onClick={() => removeBlock(block.id)}
                      className="top-2 right-2 z-10 absolute bg-red-500/80 hover:bg-red-700 opacity-0 group-hover:opacity-100 p-1.5 rounded-full text-white transition"
                    >
                      <X size={16} />
                    </button>
                    {block.type === "image" && (
                      <img
                        src={block.url}
                        alt="Uploaded content"
                        className="rounded-xl w-full object-cover"
                      />
                    )}
                    {block.type === "video" && (
                      <video src={block.url} controls className="rounded-xl w-full" />
                    )}
                    {block.type === "embed" && (
                      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                        <iframe
                          src={getEmbedUrl(block.url)}
                          className="top-0 left-0 absolute rounded-xl w-full h-full"
                          frameBorder="0"
                          allow="autoplay; fullscreen; picture-in-picture"
                          allowFullScreen
                          title="Embedded video"
                        />
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* ================= RIGHT PANEL ================= */}
          <div className="bg-background-light/15 shadow-[0_20px_50px_rgba(0,0,0,0.4)] shadow-2xl p-8 border border-white/10 rounded-3xl h-fit">
            <h3 className="mb-8 font-semibold text-white text-xl">Project Details</h3>
            <div className="space-y-6">
              <input
                type="text"
                placeholder="Project Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-background-light/10 px-4 py-3 border border-white/20 rounded-xl focus:outline-none focus:ring-[#665D1E] focus:ring-2 w-full text-white placeholder-white/50"
              />
              <textarea
                placeholder="Project Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-background-light/10 px-4 py-3 border border-white/20 rounded-xl focus:outline-none focus:ring-[#665D1E] focus:ring-2 w-full h-28 text-white resize-none placeholder-white/50"
              />
              <input
                type="text"
                placeholder="Tags (comma separated)"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="bg-background-light/10 px-4 py-3 border border-white/20 rounded-xl focus:outline-none focus:ring-[#665D1E] focus:ring-2 w-full text-white placeholder-white/50"
              />
              <button
                type="button"
                disabled={!isValid}
                onClick={handleSubmit}
                className={`w-full py-4 rounded-2xl font-bold transition-all duration-300 ${
                  isValid
                    ? "bg-[#665D1E] text-black shadow-[0_5px_20px_rgba(206,220,54,0.4)] hover:scale-105 hover:shadow-[0_5px_50px_rgba(206,220,54,0.6)] active:scale-95"
                    : "bg-gray-700 text-text-muted cursor-not-allowed"
                }`}
              >
                Submit for Review
              </button>
              {!isValid && (
                <p className="text-red-300 text-xs">
                  Fill all fields and upload at least one file.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ================= VIDEO URL MODAL ================= */}
        {showVideoModal && (
          <div className="z-50 fixed inset-0 flex justify-center items-center bg-black/70 backdrop-blur-sm p-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.5)] p-8 border border-white/20 rounded-3xl w-full max-w-lg">
              <div className="flex justify-between items-center mb-6">
                <h3 className="flex items-center gap-3 font-bold text-white text-2xl">
                  <Video size={24} className="text-[#665D1E]" /> Add Video URL
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowVideoModal(false);
                    setVideoUrl("");
                  }}
                  className="text-white/60 hover:text-white transition"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 font-medium text-white/80 text-sm">
                    Video URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=... or https://vimeo.com/..."
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    className="bg-background-light/10 px-4 py-3 border border-white/20 rounded-xl focus:outline-none focus:ring-[#665D1E] focus:ring-2 w-full text-white placeholder-white/50"
                    autoFocus
                  />
                </div>
                <div className="bg-background-light/5 p-4 border border-white/10 rounded-xl">
                  <p className="text-white/70 text-sm">
                    <span className="font-semibold text-[#665D1E]">Supported platforms:</span>
                  </p>
                  <ul className="space-y-1 mt-2 text-white/60 text-sm">
                    <li>• YouTube (youtube.com/watch?v=... or youtu.be/...)</li>
                    <li>• Vimeo (vimeo.com/...)</li>
                    <li>• Direct video URLs</li>
                  </ul>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowVideoModal(false);
                      setVideoUrl("");
                    }}
                    className="flex-1 bg-background-light/10 hover:bg-background-light/20 px-6 py-3 border border-white/20 rounded-xl font-semibold text-white transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={addVideoUrlBlock}
                    disabled={!videoUrl.trim()}
                    className={`flex-1 px-6 py-3 rounded-xl font-bold transition ${
                      videoUrl.trim()
                        ? "bg-[#665D1E] text-black shadow-[0_5px_20px_rgba(206,220,54,0.4)] hover:scale-105"
                        : "bg-gray-700 text-text-muted cursor-not-allowed"
                    }`}
                  >
                    Add Video
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

/* ================= REUSABLE BLOCK ================= */
function ContentBlock({ icon, label, sublabel, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col justify-center items-center gap-3 bg-background-light/5 hover:bg-[#F9FFD5]/30 backdrop-blur-md p-6 border border-white/20 rounded-2xl text-white hover:scale-[1.03] transition"
    >
      <div className="text-[#665D1E] group-hover:scale-110 transition">{icon}</div>
      <span className="font-medium text-sm text-center">{label}</span>
      {sublabel && (
        <span className="text-[10px] text-white/50 uppercase tracking-wide">
          {sublabel}
        </span>
      )}
    </button>
  );
}