import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Pencil,
  Trash2,
  Save,
  Plus,
} from "lucide-react";
import DashboardLayout from "../../layout/DashboardLayout";
import { useProjects } from "../../context/ProjectContext";

export default function ProjectDetails() {
  const { slug } = useParams();
  const { projects, updateProject } = useProjects();
  const project = projects.find((p) => p.slug === slug);

  const [isEditing, setIsEditing] = useState(false);
  const [editedProject, setEditedProject] = useState(null);
  const imageInputRef = useRef(null);

  // Sync project data when route changes
  useEffect(() => {
    if (project) {
      setEditedProject({ ...project, content: project.content || [] });
    }
  }, [project, slug]);

  const addImageBlock = (file) => {
    if (!file || !editedProject) return;
    const fileURL = URL.createObjectURL(file);
    setEditedProject({
      ...editedProject,
      content: [...editedProject.content, { type: "image", url: fileURL }],
    });
  };

  const handleSave = () => {
    updateProject(editedProject);
    setIsEditing(false);
  };

  const deleteBlock = (index) => {
    if (!editedProject) return;
    const updated = editedProject.content.filter((_, i) => i !== index);
    setEditedProject({ ...editedProject, content: updated });
  };

  const addTextBlock = () => {
    if (!editedProject) return;
    setEditedProject({
      ...editedProject,
      content: [
        ...editedProject.content,
        { type: "text", value: "Write your new section here..." },
      ],
    });
  };

  if (!project || !editedProject) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center py-20 text-white">
          Project not found.
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="px-6 lg:px-16 py-16">
        <div className="relative space-y-20 mx-auto max-w-5xl">
          {/* Hidden File Input */}
          {isEditing && (
            <input
              type="file"
              accept="image/*"
              ref={imageInputRef}
              className="hidden"
              onChange={(e) => {
                addImageBlock(e.target.files?.[0]);
                e.target.value = null;
              }}
            />
          )}

          {/* ===== HEADER ===== */}
          <div className="flex md:flex-row flex-col justify-between items-start gap-6">
            <div className="space-y-4 w-full">
              {isEditing ? (
                <input
                  value={editedProject.title}
                  onChange={(e) =>
                    setEditedProject({ ...editedProject, title: e.target.value })
                  }
                  className="bg-background-light/5 px-4 py-3 border border-white/10 rounded-xl w-full font-bold text-white text-3xl"
                />
              ) : (
                <h1 className="font-bold text-white text-4xl leading-tight">
                  {editedProject.title}
                </h1>
              )}
              <div className="flex items-center gap-6 text-white/50 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  {editedProject.submittedAt}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} />
                  {editedProject.time}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="bg-background-light/5 hover:bg-background-light/10 p-3 rounded-xl transition"
              >
                <Pencil size={16} className="text-white" />
              </button>
              <Link
                to="/student-dashboard"
                className="bg-background-light/5 hover:bg-background-light/10 p-3 rounded-xl transition"
              >
                <ArrowLeft size={16} className="text-white" />
              </Link>
            </div>
          </div>

          {/* ===== META GRID ===== */}
          <div className="flex flex-wrap justify-between gap-8 bg-background-light/5 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-md px-8 py-6 border border-white/10 rounded-3xl">
            <MetaField
              label="Course"
              value={editedProject.course}
              isEditing={isEditing}
              onChange={(val) =>
                setEditedProject({ ...editedProject, course: val })
              }
            />
            <MetaField
              label="Software"
              value={editedProject.software}
              isEditing={isEditing}
              onChange={(val) =>
                setEditedProject({ ...editedProject, software: val })
              }
            />
            {editedProject.tags && (
              <MetaField
                label="Tags"
                value={editedProject.tags}
                isEditing={isEditing}
                onChange={(val) =>
                  setEditedProject({ ...editedProject, tags: val })
                }
              />
            )}
          </div>

          {/* ===== DESCRIPTION ===== */}
          <div className="space-y-4">
            <h3 className="text-white/40 text-sm uppercase tracking-wider">
              Description
            </h3>
            {isEditing ? (
              <textarea
                value={editedProject.description || ""}
                onChange={(e) =>
                  setEditedProject({
                    ...editedProject,
                    description: e.target.value,
                  })
                }
                className="bg-background-light/5 p-4 border border-white/10 rounded-xl w-full min-h-[120px] text-white resize-none"
              />
            ) : (
              <p className="text-white/70 text-lg leading-relaxed">
                {editedProject.description || "No description provided."}
              </p>
            )}
          </div>

          {/* ===== CONTENT BLOCKS ===== */}
          <div className="space-y-10">
            {editedProject.content.map((block, index) => (
              <div
                key={index}
                className="group relative bg-background-light/5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.4)] border border-white/10 rounded-2xl overflow-hidden transition"
              >
                <ContentRenderer
                  block={block}
                  isEditing={isEditing}
                  imageInputRef={imageInputRef}
                />
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => deleteBlock(index)}
                    className="top-4 right-4 absolute bg-red-500 hover:bg-red-600 opacity-0 group-hover:opacity-100 p-2 rounded-lg text-white transition"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* ===== ADD BLOCKS (Edit Mode) ===== */}
          {isEditing && (
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => imageInputRef.current?.click()}
                className="flex items-center gap-2 bg-background-light/5 hover:bg-background-light/10 px-6 py-3 rounded-xl text-white transition"
              >
                <Plus size={16} /> Add Image
              </button>
              <button
                type="button"
                onClick={addTextBlock}
                className="flex items-center gap-2 bg-background-light/5 hover:bg-background-light/10 px-6 py-3 rounded-xl text-white transition"
              >
                <Plus size={16} /> Add Text Section
              </button>
            </div>
          )}

          {/* ===== SAVE BUTTON ===== */}
          {isEditing && (
            <button
              type="button"
              onClick={handleSave}
              className="flex justify-center items-center gap-2 bg-[#665D1E] shadow-[0_5px_20px_rgba(206,220,54,0.4)] py-4 rounded-2xl w-full font-bold text-black hover:scale-[1.02] transition"
            >
              <Save size={18} /> Save Changes
            </button>
          )}

          {/* ===== STATUS ===== */}
          <div className="pt-10 border-white/10 border-t">
            <StatusBadge status={editedProject.status} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

/* ================= HELPER COMPONENTS ================= */
function MetaField({ label, value, isEditing, onChange }) {
  return (
    <div className="space-y-2 text-sm">
      <p className="text-white/40 text-xs uppercase">{label}</p>
      {isEditing ? (
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="bg-background-light/5 px-3 py-2 border border-white/10 rounded-lg w-full text-white"
        />
      ) : (
        <p className="font-medium text-white/70">{value || "Not specified"}</p>
      )}
    </div>
  );
}

function ContentRenderer({ block, isEditing, imageInputRef }) {
  switch (block.type) {
    case "image":
      return (
        <div className="group relative">
          <img
            src={block.url}
            alt="Project content"
            className="rounded-2xl w-full max-h-[600px] object-contain"
          />
          {isEditing && (
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="right-4 bottom-4 absolute bg-background-light/20 hover:bg-background-light/30 backdrop-blur-sm px-4 py-2 rounded-lg text-white text-sm transition"
            >
              Add More
            </button>
          )}
        </div>
      );
    case "video":
      return (
        <video controls className="rounded-2xl w-full max-h-[600px]">
          <source src={block.url} type="video/mp4" />
        </video>
      );
    case "text":
      return (
        <div className="p-8 text-white/80 text-lg leading-relaxed">
          {block.value}
        </div>
      );
    default:
      return null;
  }
}

function StatusBadge({ status }) {
  const styles = {
    pending: "bg-yellow-400/20 text-yellow-300",
    verified: "bg-[#C9973A]/20 text-[#C9973A]", // Fixed invalid Tailwind syntax
    rejected: "bg-red-400/20 text-red-300",
  };
  const icons = {
    verified: <CheckCircle size={16} />,
    rejected: <XCircle size={16} />,
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium ${
        styles[status] || "bg-white/10 text-white/70"
      }`}
    >
      {icons[status]} {status}
    </span>
  );
}