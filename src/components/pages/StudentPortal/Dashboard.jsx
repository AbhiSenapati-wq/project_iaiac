import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Folder, CheckCircle, XCircle, LogOut, Eye, Trash2 } from "lucide-react";
import { useAuth } from "../../common/auth/AuthContext";
import { useProjects } from "../../context/ProjectContext";
import { courseSoftwareMap } from "../../../data/courseSoftware";
import DashboardLayout from "../../layout/DashboardLayout";

export default function Dashboard() {
  const [selectedSoftware, setSelectedSoftware] = useState("");
  const { projects, deleteProject } = useProjects();
  const { user, loading, logout, updateProfileImage } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const userSoftware = courseSoftwareMap[user?.education] || [];

  const handleProfileUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      updateProfileImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveProfile = () => {
    updateProfileImage(null);
  };

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    }
  }, [user, loading, navigate]);

  if (loading || !user) return null;

  const submissions = projects;
  const stats = {
    total: submissions.length,
    pending: submissions.filter((p) => p.status === "pending").length,
    verified: submissions.filter((p) => p.status === "verified").length,
    rejected: submissions.filter((p) => p.status === "rejected").length,
  };

  return (
    <DashboardLayout>
      <div className="px-4 sm:px-8 lg:px-16 py-10 min-h-screen">
        {/* ================= HERO PROFILE ================= */}
        <div className="relative mb-16">
          <div className="relative flex lg:flex-row flex-col justify-between items-start lg:items-center gap-10 bg-gradient-to-br from-white/10 to-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.4)] p-10 border border-white/10 rounded-3xl">
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={(e) => handleProfileUpload(e.target.files?.[0])}
            />
            
            <div className="flex items-center gap-6">
              {/* Profile Image */}
              <div className="group relative cursor-pointer">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="relative rounded-full ring-[#665D1E]/40 ring-4 group-hover:ring-[#665D1E] w-20 lg:w-24 h-20 lg:h-24 overflow-hidden transition-all duration-300"
                >
                  {user?.profileImage ? (
                    <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex justify-center items-center bg-gradient-to-br from-[#665D1E] to-[#8fae1b] w-full h-full font-semibold text-black text-2xl">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="absolute inset-0 flex justify-center items-center bg-black/50 opacity-0 group-hover:opacity-100 font-medium text-white text-xs transition">
                    Change
                  </div>
                </div>
                
                {user?.profileImage && (
                  <button
                    onClick={handleRemoveProfile}
                    className="-right-2 -bottom-2 absolute bg-red-500 hover:bg-red-700 shadow-lg px-2 py-1 rounded-full text-white text-xs transition"
                  >
                    Remove
                  </button>
                )}
              </div>

              {/* User Info */}
              <div className="text-white">
                <h2 className="font-bold text-4xl tracking-tight">{user?.name}</h2>
                <p className="mt-4 text-white/70 text-sm">ID: {user?.prism_id || "N/A"}</p>
                <p className="mt-2 text-white/70 text-sm">Course: {user?.education || "Not Assigned"}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <p className="text-white/70 text-sm">Software :</p>
                  {userSoftware.map((soft, index) => (
                    <span key={index} className="bg-background-light/10 px-3 py-1 rounded-full text-sm">
                      {soft}
                    </span>
                  ))}
                </div>
                <Link to="/portfolio" className="inline-flex items-center gap-2 mt-6 font-medium text-[#665D1E] text-sm hover:underline">
                  <Folder size={18} /> View All Projects
                </Link>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="flex items-center gap-2 bg-background-light/10 hover:bg-[#FF0033]/40 backdrop-blur-md px-6 py-3 border border-white/20 rounded-xl text-white transition"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>

        {/* ================= STATS ================= */}
        <div className="gap-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 mb-14">
          <ModernStatCard label="Total Projects" value={stats.total} />
          <ModernStatCard label="Pending Review" value={stats.pending} />
          <ModernStatCard label="Verified" value={stats.verified} />
          <ModernStatCard label="Rejected" value={stats.rejected} />
        </div>

        {/* ================= ACTION ================= */}
        <div className="flex lg:flex-row flex-col justify-end items-center gap-4 mb-10">
          <select
            value={selectedSoftware}
            onChange={(e) => setSelectedSoftware(e.target.value)}
            className="bg-background-light/10 px-4 py-3 border border-white/20 rounded-xl text-white"
          >
            <option value="">Select Software</option>
            {userSoftware.map((software, index) => (
              <option key={index} value={software} className="text-black">
                {software}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              if (!selectedSoftware) {
                alert("Please select a software first.");
                return;
              }
              navigate("/projects", { state: { selectedSoftware } });
            }}
            className="bg-[#665D1E] hover:bg-[#5a5018] px-10 py-4 rounded-2xl font-bold text-black transition"
          >
            + Create New Project
          </button>
        </div>

        {/* ================= SUBMISSIONS ================= */}
        <div className="bg-black/20 backdrop-blur-xl p-8 border border-white/20 rounded-3xl">
          <h3 className="mb-10 font-semibold text-white text-2xl">My Submissions</h3>
          
          {submissions.length === 0 ? (
            <div className="py-16 text-white/50 text-center">No submissions yet.</div>
          ) : (
            <div className="gap-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {submissions.map((project) => {
                const thumbnail = project.content?.find((block) => block.type === "image");
                return (
                  <div key={project.id} className="group bg-background-light/10 border border-white/10 hover:border-white/20 rounded-2xl overflow-hidden transition">
                    {thumbnail ? (
                      <img src={thumbnail.url} alt={project.title} className="w-full h-48 object-cover" />
                    ) : (
                      <div className="flex justify-center items-center bg-background-light/5 h-48 text-white/30">No Preview</div>
                    )}
                    <div className="p-5">
                      <h4 className="font-semibold text-white text-lg">{project.title}</h4>
                      <StatusBadge status={project.status} />
                      <div className="flex justify-between items-center pt-4">
                        <Link to={`/project/${project.slug}`} className="flex items-center gap-2 text-white hover:text-[#665D1E] transition">
                          <Eye size={16} /> View Details
                        </Link>
                        <button
                          onClick={() => deleteProject(project.id)}
                          className="hover:bg-white/5 p-2 rounded-lg text-red-400 hover:text-red-300 transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

/* ================= HELPER COMPONENTS ================= */
function ModernStatCard({ label, value }) {
  return (
    <div className="bg-background-light/5 hover:bg-background-light/10 p-8 border border-white/10 rounded-2xl transition">
      <p className="text-white/50 text-xs uppercase">{label}</p>
      <p className="mt-4 font-bold text-white text-4xl">{value}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    pending: "text-yellow-300",
    verified: "text-[#C9973A]",
    rejected: "text-red-300",
  };
  const icons = {
    verified: <CheckCircle size={14} />,
    rejected: <XCircle size={14} />,
  };

  return (
    <span className={`inline-flex items-center gap-2 text-xs mt-2 font-medium ${styles[status] || "text-white/50"}`}>
      {icons[status] || null} {status}
    </span>
  );
}