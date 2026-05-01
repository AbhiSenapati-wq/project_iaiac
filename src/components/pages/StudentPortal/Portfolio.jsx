import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  X,
  Share2,
  Link2,
  Linkedin,
  Twitter,
  MessageCircle,
  Instagram,
  Facebook,
} from "lucide-react";
import DashboardLayout from "../../layout/DashboardLayout";
import { useProjects } from "../../context/ProjectContext";

export default function Portfolio() {
  const navigate = useNavigate();
  const { projects } = useProjects();
  const [openShareId, setOpenShareId] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const shareRef = useRef(null);

  // Close share dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (shareRef.current && !shareRef.current.contains(event.target)) {
        setOpenShareId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Only approved projects
  const approvedProjects = projects.filter(
    (project) => project.status === "verified"
  );

  // Get unique software list
  const softwareList = [
    ...new Set(approvedProjects.map((p) => p.software)),
  ].filter(Boolean);

  const [activeTab, setActiveTab] = useState(softwareList[0] || "");
  const filteredProjects = approvedProjects.filter(
    (project) => project.software === activeTab
  );

  const copyLink = (slug) => {
    const link = `${window.location.origin}/project/${slug}`;
    navigator.clipboard.writeText(link);
    alert("Link copied!");
  };

  return (
    <DashboardLayout>
      <div className="px-6 lg:px-16 py-12 min-h-screen">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="bg-background-light/5 hover:bg-background-light/10 p-3 rounded-xl transition"
            >
              <ArrowLeft size={18} className="text-white" />
            </button>
            <h1 className="font-bold text-white text-4xl tracking-tight">
              My Portfolio
            </h1>
          </div>
        </div>

        {/* Software Tabs */}
        <div className="flex flex-wrap gap-4 mb-10">
          {softwareList.map((software) => (
            <button
              key={software}
              onClick={() => setActiveTab(software)}
              className={`px-5 py-2 rounded-xl transition ${
                activeTab === software
                  ? "bg-[#665D1E] text-black"
                  : "bg-background-light/10 text-white hover:bg-background-light/20"
              }`}
            >
              {software}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <p className="text-white/60">No approved projects for this software.</p>
        ) : (
          <div className="gap-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-background-light/10 shadow-xl p-6 border border-white/20 rounded-2xl"
              >
                <img
                  src={project.content?.[0]?.url}
                  alt={project.title}
                  className="mb-4 rounded-xl w-full h-48 object-cover"
                />

                {/* Preview Button */}
                <button
                  onClick={() => setPreviewImage(project.content?.[0]?.url)}
                  className="bg-background-light/10 hover:bg-background-light/20 my-4 px-3 py-1 border border-white/20 hover:border-[#665D1E] rounded-full text-[#665D1E] text-lg hover:scale-105 transition"
                >
                  Preview
                </button>

                <h3 className="font-semibold text-white text-lg">
                  {project.title}
                </h3>
                <p className="mt-2 text-white/70 text-sm line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4 text-white/60 text-xs">
                  {project.tags && (
                    <span className="bg-background-light/10 px-2 py-1 rounded-full">
                      {project.tags}
                    </span>
                  )}
                </div>

                {/* Share Section */}
                <div ref={shareRef} className="relative flex justify-between items-center mt-6">
                  {/* Share Button */}
                  <button
                    onClick={() =>
                      setOpenShareId(openShareId === project.id ? null : project.id)
                    }
                    className="flex items-center gap-2 text-white hover:text-[#665D1E] transition"
                  >
                    <Share2 size={16} />
                    Share
                  </button>

                  {/* Copy Link */}
                  <button
                    onClick={() => copyLink(project.slug)}
                    className="flex items-center gap-2 text-white hover:text-[#665D1E] transition"
                  >
                    <Link2 size={16} />
                    Copy Link
                  </button>

                  {/* Share Dropdown */}
                  {openShareId === project.id && (
                    <div className="bottom-14 left-0 absolute flex gap-4 bg-[#0F172A] shadow-2xl p-4 border border-white/10 rounded-2xl animate-fadeIn">
                      {/* LinkedIn */}
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.origin}/project/${project.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-background-light/5 hover:bg-[#665D1E] p-3 rounded-xl text-white hover:text-black transition"
                      >
                        <Linkedin size={18} />
                      </a>
                      {/* Twitter */}
                      <a
                        href={`https://twitter.com/intent/tweet?url=${window.location.origin}/project/${project.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-background-light/5 hover:bg-[#665D1E] p-3 rounded-xl text-white hover:text-black transition"
                      >
                        <Twitter size={18} />
                      </a>
                      {/* WhatsApp */}
                      <a
                        href={`https://wa.me/?text=${window.location.origin}/project/${project.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-background-light/5 hover:bg-[#665D1E] p-3 rounded-xl text-white hover:text-black transition"
                      >
                        <MessageCircle size={18} />
                      </a>
                      {/* Facebook */}
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.origin}/project/${project.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-background-light/5 hover:bg-[#665D1E] p-3 rounded-xl text-white hover:text-black transition"
                      >
                        <Facebook size={18} />
                      </a>
                      {/* Instagram */}
                      <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="bg-background-light/5 hover:bg-[#665D1E] p-3 rounded-xl text-white hover:text-black transition"
                      >
                        <Instagram size={18} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Image Preview Modal */}
        {previewImage && (
          <div
            className="z-50 fixed inset-0 flex justify-center items-center bg-black/80 backdrop-blur-md animate-fadeIn"
            onClick={() => setPreviewImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setPreviewImage(null)}
              className="top-6 right-6 absolute bg-background-light/10 hover:bg-background-light/20 p-3 rounded-full text-white transition"
            >
              <X size={22} />
            </button>
            {/* Image Container */}
            <div
              className="p-4 max-w-[92vw] max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={previewImage}
                alt="Preview"
                className="shadow-[0_30px_80px_rgba(0,0,0,0.6)] rounded-3xl max-w-full max-h-[85vh] object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}