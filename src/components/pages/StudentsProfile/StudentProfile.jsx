import { useParams, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { Share2, Copy, Maximize2, X, CheckCircle } from "lucide-react";
import { FaFacebook, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import DashboardLayout from "../../layout/DashboardLayout";
import { useProjects } from "../../context/ProjectContext";
import { useAuth } from "../../common/auth/AuthContext";

export default function ShowcaseWall() {
  const { roll } = useParams();
  const navigate = useNavigate();
  const { projects } = useProjects();
  const { user } = useAuth();

  const targetId = roll || user?.prism_id;

  // Only verified projects for this student
  const verifiedProjects = projects.filter((p) => {
    if (p.status !== "verified") return false;
    if (!targetId) return true;
    return (
      String(p.prism_id) === String(targetId) ||
      String(p.studentId) === String(targetId)
    );
  });

  const isOwnProfile = !roll || roll === user?.prism_id;
  const profile = isOwnProfile && user
    ? {
        name: user.name || "Student",
        course: user.education || "—",
        session: "2024-25",
        bio: "Creative professional building a strong portfolio.",
        image: user.profileImage || null,
        software: [
          ...new Set(verifiedProjects.map((p) => p.software).filter(Boolean)),
        ],
      }
    : {
        name: "Student",
        course: "—",
        session: "2024-25",
        bio: "",
        image: null,
        software: [
          ...new Set(verifiedProjects.map((p) => p.software).filter(Boolean)),
        ],
      };

  /* FILTER STATE */
  const softwareList = [
    "All",
    ...new Set(verifiedProjects.map((p) => p.software).filter(Boolean)),
  ];
  const [softwareFilter, setSoftwareFilter] = useState("All");
  const filteredProjects =
    softwareFilter === "All"
      ? verifiedProjects
      : verifiedProjects.filter((p) => p.software === softwareFilter);

  const [shareOpen, setShareOpen] = useState(null);
  const [fullscreenImage, setFullscreenImage] = useState(null);
  const shareRef = useRef(null);

  const pageUrl = window.location.href;
  const shareUrl = encodeURIComponent(pageUrl);
  const copyLink = () => navigator.clipboard.writeText(pageUrl);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (shareRef.current && !shareRef.current.contains(e.target)) {
        setShareOpen(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <DashboardLayout>
      <div className="px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-5xl">
          {/* BACK BUTTON */}
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 mb-8 font-medium text-text-muted hover:text-text-primary text-sm transition"
          >
            <span className="flex justify-center items-center bg-background-light shadow group-hover:shadow-md rounded-full w-8 h-8 transition">
              &#8592;
            </span>
            Go Back
          </button>

          {/* PROFILE HEADER */}
          <div className="flex md:flex-row flex-col items-center gap-6 bg-background-light shadow-md mb-12 p-8 rounded-xl">
            {/* PROFILE IMAGE */}
            {profile.image ? (
              <img
                src={profile.image}
                className="rounded-full w-32 h-32 object-cover"
                alt={profile.name}
              />
            ) : (
              <div className="flex flex-shrink-0 justify-center items-center bg-gradient-to-br from-[#665D1E] to-[#8fae1b] rounded-full w-32 h-32 font-bold text-black text-4xl">
                {profile.name.charAt(0).toUpperCase()}
              </div>
            )}

            {/* PROFILE INFO */}
            <div className="flex-1 md:text-left text-center">
              <h1 className="font-bold text-3xl">{profile.name}</h1>
              <p className="mt-1 text-text-muted">
                Roll Number: {roll || user?.prism_id || "—"}
              </p>
              <p className="mt-2 text-text-secondary">
                {profile.course} • Session {profile.session}
              </p>
              {profile.bio && (
                <p className="mt-3 text-text-secondary">{profile.bio}</p>
              )}

              {/* SOFTWARE USED */}
              {profile.software.length > 0 && (
                <div className="mt-4">
                  <p className="mb-2 font-semibold text-text-secondary text-sm">
                    Software
                  </p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2">
                    {profile.software.map((tool, i) => (
                      <span
                        key={i}
                        className="bg-[#F9FFD5] px-3 py-1 rounded-full font-medium text-[#003D64] text-xs"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Verified count badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#C9973A]/10 mt-4 px-3 py-1.5 border border-[#C9973A] rounded-full font-semibold text-[#C9973A] text-xs">
                <CheckCircle size={13} />
                {verifiedProjects.length} Verified Project
                {verifiedProjects.length !== 1 ? "s" : ""}
              </div>
            </div>
          </div>

          {/* PROJECT SECTION */}
          <h2 className="mb-6 font-bold text-2xl">Student Projects</h2>

          {/* Empty state */}
          {verifiedProjects.length === 0 && (
            <div className="py-20 text-text-muted text-center">
              <CheckCircle size={40} className="opacity-20 mx-auto mb-4" />
              <p className="font-medium text-sm">No verified projects yet.</p>
              <p className="mt-1 text-xs">
                Projects appear here once a teacher verifies them.
              </p>
            </div>
          )}

          {/* SOFTWARE FILTER */}
          {verifiedProjects.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-10">
              {softwareList.map((software) => (
                <button
                  key={software}
                  onClick={() => setSoftwareFilter(software)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    softwareFilter === software
                      ? "bg-[#665D1E] text-black"
                      : "bg-background-secondary hover:bg-background-tertiary"
                  }`}
                >
                  {software}
                </button>
              ))}
            </div>
          )}

          {/* PROJECT GRID */}
          <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2">
            {filteredProjects.map((project) => {
              const thumb = project.content?.find((b) => b.type === "image");
              const imageUrl = thumb?.url || null;
              const tagList =
                typeof project.tags === "string"
                  ? project.tags
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean)
                  : project.tags || [];

              return (
                <div
                  key={project.id}
                  className="bg-background-light shadow-md rounded-xl overflow-hidden"
                >
                  {/* IMAGE */}
                  <div className="relative">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        className="w-full h-60 object-cover"
                        alt={project.title}
                      />
                    ) : (
                      <div className="flex justify-center items-center bg-background-secondary w-full h-60 text-text-muted text-sm">
                        No Preview
                      </div>
                    )}
                    {imageUrl && (
                      <button
                        onClick={() => setFullscreenImage(imageUrl)}
                        className="right-3 bottom-3 absolute bg-black/70 hover:bg-black p-2 rounded-lg text-white"
                      >
                        <Maximize2 size={18} />
                      </button>
                    )}
                    {/* Verified badge on image */}
                    <div className="top-3 left-3 absolute flex items-center gap-1 bg-[#665D1E]/90 px-2.5 py-1 rounded-full font-semibold text-white text-xs">
                      <CheckCircle size={11} /> Verified
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="space-y-3 p-4">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-lg">{project.title}</h3>
                      {/* SHARE */}
                      <div className="relative" ref={shareRef}>
                        <button
                          onClick={() =>
                            setShareOpen(
                              shareOpen === project.id ? null : project.id
                            )
                          }
                          className="hover:bg-background-secondary p-2 border rounded-full"
                        >
                          <Share2 size={16} />
                        </button>
                        {shareOpen === project.id && (
                          <div className="top-10 right-0 z-10 absolute flex gap-2 bg-background-light shadow-lg p-2 border rounded-lg">
                            <button onClick={copyLink}>
                              <Copy size={18} />
                            </button>
                            <a
                              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <FaFacebook size={20} color="#1877F2" />
                            </a>
                            <a
                              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <FaLinkedin size={20} color="#0A66C2" />
                            </a>
                            <a
                              href={`https://wa.me/?text=${shareUrl}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <FaWhatsapp size={20} color="#25D366" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* DATE */}
                    <p className="text-text-muted text-xs">
                      Posted on {project.submittedAt}
                      {project.time && ` • ${project.time}`}
                    </p>

                    {/* SOFTWARE */}
                    <div>
                      <p className="font-medium text-sm">Software Used:</p>
                      <span className="inline-block bg-background-secondary mt-1 px-2 py-1 rounded-md text-xs">
                        {project.software}
                      </span>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-text-secondary text-sm">
                      {project.description}
                    </p>

                    {/* Teacher feedback */}
                    {project.feedback && (
                      <div className="bg-[#C9973A]/10 px-3 py-2 border border-[#C9973A] rounded-lg">
                        <p className="mb-0.5 font-semibold text-[#C9973A] text-xs">
                          Teacher Feedback
                        </p>
                        <p className="text-[#C9973A] text-sm">
                          {project.feedback}
                        </p>
                      </div>
                    )}

                    {/* TAGS */}
                    {tagList.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t">
                        {tagList.map((tag, i) => (
                          <span
                            key={i}
                            className="bg-[#F9FFD5] px-2 py-1 rounded-md text-xs"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FULLSCREEN IMAGE */}
        {fullscreenImage && (
          <div
            className="z-[999] fixed inset-0 flex justify-center items-center bg-black/90"
            onClick={() => setFullscreenImage(null)}
          >
            <button className="top-6 right-6 absolute text-white">
              <X size={32} />
            </button>
            <img
              src={fullscreenImage}
              className="max-w-[90vw] max-h-[90vh] object-contain"
            />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}