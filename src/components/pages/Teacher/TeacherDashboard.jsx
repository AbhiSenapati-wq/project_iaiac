// src/components/pages/Teacher/TeacherDashboard.jsx
// ============================================================================
// IMPORTS
// ============================================================================
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle,
  XCircle,
  LogOut,
  Eye,
  Clock,
  BookOpen,
  Users,
  AlertCircle,
  X,
} from "lucide-react";
import { useProjects } from "../../context/ProjectContext";
import DashboardLayout from "../../layout/DashboardLayout";

// ============================================================================
// CONFIGURATION & API UTILS
// ============================================================================
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const V1 = `${API}/api/v1`;

function getAuthHeader() {
  const token = localStorage.getItem("teacherToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function apiRequest(method, endpoint, body = null) {
  const opts = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${V1}${endpoint}`, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || res.statusText);
  return data;
}

// ============================================================================
// CUSTOM HOOKS
// ============================================================================
// -- Toast -------------------------------------------------------------------
function useToast() {
  const [toasts, setToasts] = useState([]);

  const add = (msg, type = "success") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  };

  return {
    toasts,
    success: (m) => add(m, "success"),
    error: (m) => add(m, "error"),
  };
}

// ============================================================================
// UI COMPONENTS
// ============================================================================
// -- Status Badge ------------------------------------------------------------
function StatusBadge({ status }) {
  const map = {
    pending: {
      bg: "bg-yellow-500/10",
      text: "text-yellow-600",
      border: "border-yellow-500/30",
      label: "Pending",
    },
    verified: {
      bg: "bg-[#665D1E]/10",
      text: "text-[#854D0E]",
      border: "border-[#C9973A]/30",
      label: "Verified",
    },
    rejected: {
      bg: "bg-red-500/10",
      text: "text-primary-700",
      border: "border-red-500/30",
      label: "Rejected",
    },
  };
  const s = map[status] || map.pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${s.bg} ${s.text} ${s.border}`}
    >
      {s.label}
    </span>
  );
}

// -- Project Detail Modal ----------------------------------------------------
function ProjectModal({ project, onClose, onVerify, onReject, loading }) {
  if (!project) return null;

  return (
    <div
      className="z-50 fixed inset-0 flex justify-center items-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-background-light/30 shadow-2xl backdrop-blur-lg border border-white/40 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="top-0 sticky flex justify-between items-center bg-background-light/40 backdrop-blur-lg px-6 py-4 border-white/30 border-b rounded-t-3xl">
          <div>
            <h2 className="font-bold text-text-primary text-xl">
              {project.title}
            </h2>
            <p className="mt-1 text-text-secondary text-sm">
              {" "}
              by {project.student_name || "Unknown"} · {project.software}{" "}
            </p>
          </div>
          <button
            onClick={onClose}
            className="hover:bg-background-light/50 p-2 rounded-full text-text-muted hover:text-text-secondary transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Media Preview */}
          {project.content?.length > 0 && (
            <div className="space-y-3">
              {project.content.map((block, i) => (
                <div
                  key={i}
                  className="bg-background-light/20 border border-white/30 rounded-2xl overflow-hidden"
                >
                  {block.type === "image" ? (
                    <img
                      src={
                        block.url?.startsWith("http")
                          ? block.url
                          : `${API}${block.url}`
                      }
                      alt=""
                      className="w-full max-h-72 object-cover"
                    />
                  ) : block.type === "video" ? (
                    <video src={block.url} controls className="w-full max-h-72" />
                  ) : null}
                </div>
              ))}
            </div>
          )}

          {/* Info Grid */}
          <div className="gap-3 grid grid-cols-2">
            {[
              ["Student ID", project.prism_id || "—"],
              ["Course", project.course || "—"],
              ["Software", project.software || "—"],
              ["Submitted", project.submittedAt || "—"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="bg-background-light/40 p-3 border border-white/30 rounded-xl"
              >
                <p className="text-text-muted text-xs uppercase tracking-wide">
                  {label}
                </p>
                <p className="font-medium text-text-primary text-sm">{value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          {project.description && (
            <div className="bg-background-light/40 p-4 border border-white/30 rounded-xl">
              <p className="mb-1 text-text-muted text-xs uppercase tracking-wide">
                Description
              </p>
              <p className="text-text-secondary text-sm leading-relaxed">
                {project.description}
              </p>
            </div>
          )}

          {/* Tags */}
          {project.tags && (
            <div className="flex flex-wrap gap-2">
              {(
                typeof project.tags === "string"
                  ? project.tags.split(",")
                  : project.tags
              )
                .filter(Boolean)
                .map((tag, i) => (
                  <span
                    key={i}
                    className="bg-[#665D1E]/20 px-3 py-1 border border-[#665D1E]/40 rounded-full font-medium text-[#8B9424] text-xs"
                  >
                    #{tag.trim()}
                  </span>
                ))}
            </div>
          )}

          {/* Action Buttons */}
          {project.status === "pending" ? (
            <div className="flex gap-3 pt-3 border-white/30 border-t">
              <button
                onClick={() => onReject(project.id)}
                disabled={loading}
                className="flex flex-1 justify-center items-center gap-2 hover:bg-red-500/10 disabled:opacity-50 py-3 border border-red-400/40 rounded-xl font-semibold text-primary-700 transition"
              >
                <XCircle size={18} /> Reject
              </button>
              <button
                onClick={() => onVerify(project.id)}
                disabled={loading}
                className="flex flex-1 justify-center items-center gap-2 bg-[#665D1E] hover:bg-[#d4f55c] disabled:opacity-50 rounded-xl font-bold text-black transition"
              >
                <CheckCircle size={18} />{" "}
                {loading ? "Saving…" : "Verify & Approve"}
              </button>
            </div>
          ) : (
            <div
              className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border ${
                project.status === "verified"
                  ? "bg-[#665D1E]/10 text-[#854D0E] border-[#C9973A]/30"
                  : "bg-red-500/10 text-primary-700 border-red-500/30"
              }`}
            >
              {project.status === "verified" ? (
                <CheckCircle size={16} />
              ) : (
                <XCircle size={16} />
              )}
              This project has been {project.status}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function TeacherDashboard() {
  // ─── Hooks & Context ──────────────────────────────────────────────────────
  const navigate = useNavigate();
  const toast = useToast();
  const { projects: ctxProjects, updateProjectStatus } = useProjects();

  // ─── Auth & User ──────────────────────────────────────────────────────────
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("teacherUser") || "null");
    } catch {
      return null;
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem("teacherToken");
    localStorage.removeItem("teacherUser");
    navigate("/teacher-login");
  };

  // ─── State ────────────────────────────────────────────────────────────────
  const [filter, setFilter] = useState("pending");
  const [selected, setSelected] = useState(null);
  const [feedbacks, setFeedbacks] = useState({});
  const [actionLoading, setActionLoading] = useState(false);

  // ─── Auth Guard ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (!user) {
      navigate("/teacher-login");
      return;
    }
    if (user.role !== "staff") {
      navigate("/");
      return;
    }
  }, [user, navigate]);

  if (!user || user.role !== "staff") return null;

  // ─── Actions ──────────────────────────────────────────────────────────────
  // Verify Project
  const handleVerify = async (id) => {
    setActionLoading(true);
    const feedback = feedbacks[id] || "";
    updateProjectStatus(id, "verified", feedback);
    setSelected((prev) =>
      prev?.id === id ? { ...prev, status: "verified" } : prev
    );
    try {
      await apiRequest("PATCH", `/submissions/${id}/verify`, { feedback });
    } catch {}
    toast.success("Project verified ?");
    setActionLoading(false);
  };

  // Reject Project
  const handleReject = async (id) => {
    setActionLoading(true);
    const feedback = feedbacks[id] || "";
    updateProjectStatus(id, "rejected", feedback);
    setSelected((prev) =>
      prev?.id === id ? { ...prev, status: "rejected" } : prev
    );
    try {
      await apiRequest("PATCH", `/submissions/${id}/reject`, { feedback });
    } catch {}
    toast.success("Project rejected");
    setActionLoading(false);
  };

  // ─── Derived Data ─────────────────────────────────────────────────────────
  const filtered =
    filter === "all"
      ? ctxProjects
      : ctxProjects.filter((p) => p.status === filter);

  const stats = {
    total: ctxProjects.length,
    pending: ctxProjects.filter((p) => p.status === "pending").length,
    verified: ctxProjects.filter((p) => p.status === "verified").length,
    rejected: ctxProjects.filter((p) => p.status === "rejected").length,
  };

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <>
      {/* Toast Notifications */}
      <div className="right-5 bottom-5 z-[9999] fixed flex flex-col gap-2">
        {toast.toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-center gap-3 px-5 py-3 rounded-xl text-sm font-medium shadow-lg border backdrop-blur-lg ${
              t.type === "success"
                ? "bg-background-light/40 border-[#C9973A]/40 text-[#C9973A]"
                : "bg-background-light/40 border-red-400/40 text-red-700"
            }`}
          >
            {t.type === "success" ? (
              <CheckCircle size={16} />
            ) : (
              <AlertCircle size={16} />
            )}
            {t.msg}
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
          onVerify={handleVerify}
          onReject={handleReject}
          loading={actionLoading}
        />
      )}

      {/* ? WRAPPED WITH DashboardLayout FOR BLUE BACKGROUND */}
      <DashboardLayout>
        <div className="bg-background-light/30 shadow-2xl backdrop-blur-lg mx-auto p-6 sm:p-8 border border-white/40 rounded-3xl w-full max-w-5xl">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 pb-4 border-white/30 border-b">
            <div>
              <h1 className="font-bold text-text-primary text-2xl">
                Project Submissions
              </h1>
              <p className="mt-1 text-text-secondary text-sm">
                Review and verify student project submissions
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="font-semibold text-text-primary text-sm">
                  {user.name}
                </p>
                <p className="text-text-muted text-xs">Staff · Reviewer</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-background-light/40 hover:bg-background-light/60 px-4 py-2 border border-white/40 hover:border-red-400/50 rounded-xl text-text-secondary hover:text-primary-700 text-sm transition"
              >
                <LogOut size={15} /> Logout
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="gap-3 grid grid-cols-2 sm:grid-cols-4 mb-6">
            {[
              {
                label: "Total",
                value: stats.total,
                color: "text-text-primary",
                icon: <BookOpen size={18} className="text-text-muted" />,
              },
              {
                label: "Pending",
                value: stats.pending,
                color: "text-yellow-600",
                icon: <Clock size={18} className="text-yellow-500" />,
              },
              {
                label: "Verified",
                value: stats.verified,
                color: "text-[#854D0E]",
                icon: <CheckCircle size={18} className="text-[#665D1E]" />,
              },
              {
                label: "Rejected",
                value: stats.rejected,
                color: "text-primary-700",
                icon: <XCircle size={18} className="text-red-500" />,
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-background-light/40 p-4 border border-white/30 rounded-xl text-center"
              >
                <div className="flex justify-center mb-2">{s.icon}</div>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="mt-1 text-text-muted text-xs uppercase tracking-wide">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 pb-4 border-white/30 border-b">
            {["pending", "verified", "rejected", "all"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition border ${
                  filter === tab
                    ? "bg-[#665D1E] text-black border-[#665D1E]"
                    : "bg-background-light/40 text-text-secondary border-white/40 hover:border-[#665D1E]/50 hover:text-[#8B9424]"
                }`}
              >
                {tab}
                {tab !== "all" && (
                  <span className="opacity-70 ml-1.5">
                    ({stats[tab] ?? 0})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          {filtered.length === 0 ? (
            <div className="flex flex-col justify-center items-center gap-3 py-16 text-text-muted">
              <Users size={40} className="opacity-40" />
              <p className="text-sm">
                No {filter === "all" ? "" : filter} submissions yet
              </p>
            </div>
          ) : (
            <div className="gap-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => {
                const thumb = project.content?.find(
                  (b) => b.type === "image"
                );
                return (
                  <div
                    key={project.id}
                    className="group bg-background-light/40 shadow-sm hover:shadow-md border border-white/40 hover:border-[#665D1E]/50 rounded-2xl overflow-hidden transition"
                  >
                    {/* Thumbnail */}
                    <div className="relative bg-background-light/30 h-40 overflow-hidden">
                      {thumb ? (
                        <img
                          src={
                            thumb.url?.startsWith("http")
                              ? thumb.url
                              : `${API}${thumb.url}`
                          }
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      ) : (
                        <div className="flex justify-center items-center h-full text-text-muted text-sm">
                          No Preview
                        </div>
                      )}
                      <div className="top-3 right-3 absolute">
                        <StatusBadge status={project.status} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-3 p-4">
                      <div>
                        <h3 className="font-semibold text-text-primary text-sm leading-tight">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-text-muted text-xs">
                          {" "}
                          {project.student_name || "Student"} ·{" "}
                          {project.software}{" "}
                        </p>
                      </div>
                      <p className="text-text-secondary text-sm line-clamp-2">
                        {project.description}
                      </p>

                      {/* Feedback Input - Only for Pending */}
                      {project.status === "pending" && (
                        <input
                          type="text"
                          placeholder="Add feedback (optional)…"
                          value={feedbacks[project.id] || ""}
                          onChange={(e) =>
                            setFeedbacks((prev) => ({
                              ...prev,
                              [project.id]: e.target.value,
                            }))
                          }
                          className="bg-background-light/50 px-3 py-2 border border-white/40 focus:border-[#665D1E] rounded-xl focus:outline-none focus:ring-[#665D1E] focus:ring-1 w-full text-text-secondary text-xs placeholder-gray-400"
                          onClick={(e) => e.stopPropagation()}
                        />
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => setSelected(project)}
                          className="flex flex-1 justify-center items-center gap-1.5 bg-background-light/40 hover:bg-background-light/60 py-2 border border-white/40 hover:border-[#665D1E]/50 rounded-xl font-medium text-text-secondary hover:text-[#8B9424] text-xs transition"
                        >
                          <Eye size={13} /> View
                        </button>
                        {project.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleReject(project.id)}
                              disabled={actionLoading}
                              className="flex flex-1 justify-center items-center gap-1.5 hover:bg-red-500/10 disabled:opacity-40 py-2 border border-red-400/40 rounded-xl font-medium text-primary-700 text-xs transition"
                            >
                              <XCircle size={13} /> Reject
                            </button>
                            <button
                              onClick={() => handleVerify(project.id)}
                              disabled={actionLoading}
                              className="flex flex-1 justify-center items-center gap-1.5 bg-[#665D1E] hover:bg-[#d4f55c] disabled:opacity-40 py-2 rounded-xl font-bold text-black text-xs transition"
                            >
                              <CheckCircle size={13} /> Verify
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </DashboardLayout>
    </>
  );
}