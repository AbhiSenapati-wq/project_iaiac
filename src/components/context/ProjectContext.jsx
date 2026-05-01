import { createContext, useContext, useState, useEffect } from "react";
const ProjectContext = createContext();
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const fetchSubmissions = () => {
    const token = localStorage.getItem("teacherToken") || localStorage.getItem("token");
    const isTeacher = !!localStorage.getItem("teacherToken");

    // Don't fetch if no token at all
    if (!token && !isTeacher) return;

    let url = `${API}/api/v1/submissions`;
    if (!isTeacher) {
      try {
        const u = JSON.parse(localStorage.getItem("currentUser") || "{}");
        const pid = u.prism_id || u.student_profile?.prism_id || u.studentId || u.roll;
        if (pid) url = `${API}/api/v1/submissions/student/${pid}`;
        else return; // No prism_id, don't fetch all submissions
      } catch {}
    }
    fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then(r => r.json())
      .then(d => {
        const list = d.submissions || d.projects || [];
        setProjects(list);
      })
      .catch(err => console.error("Failed to load submissions:", err));
  };
  useEffect(() => {
    fetchSubmissions();
    const interval = setInterval(fetchSubmissions, 10000);
    return () => clearInterval(interval);
  }, []);
  const addProject = (project) => {
    setProjects(prev => {
      const exists = prev.some(p => String(p.id) === String(project.id));
      return exists ? prev : [...prev, project];
    });
  };
  const deleteProject = async (id) => {
    setProjects(prev => prev.filter(p => String(p.id) !== String(id)));
    try {
      const token = localStorage.getItem("teacherToken") || localStorage.getItem("token");
      await fetch(`${API}/api/v1/submissions/${id}`, { method: "DELETE", headers: token ? { Authorization: `Bearer ${token}` } : {} });
    } catch (err) { console.error("Delete failed:", err); }
  };
  const updateProject = (updated) => setProjects(prev => prev.map(p => p.slug === updated.slug ? updated : p));
  const updateProjectStatus = (id, status, feedback = "") => {
    setProjects(prev => prev.map(p => String(p.id) === String(id) ? { ...p, status, feedback } : p));
  };
  const getVerifiedProjects = (studentId = null) => {
    const verified = projects.filter(p => p.status === "verified");
    if (!studentId) return verified;
    return verified.filter(p => String(p.prism_id) === String(studentId) || String(p.studentId) === String(studentId));
  };
  return (
    <ProjectContext.Provider value={{ projects, addProject, deleteProject, updateProject, updateProjectStatus, getVerifiedProjects }}>
      {children}
    </ProjectContext.Provider>
  );
}
export function useProjects() {
  return useContext(ProjectContext);
}
