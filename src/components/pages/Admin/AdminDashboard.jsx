// src/components/pages/Admin/AdminDashboard.jsx
// PrismMedia CMS - wired to real Flask backend routes
import { useState, useRef, useEffect } from "react";
import { LogOut, Menu } from "lucide-react";
import DashboardLayout from "../../layout/DashboardLayout";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const V1  = `${API}/api/v1`;

// ? FIXED: Support both token keys for compatibility
function getAuthHeader() {
  const token = localStorage.getItem("access_token") || localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function apiUpload(endpoint, formData) {
  const res = await fetch(`${V1}${endpoint}`, {
    method: "POST",
    headers: { ...getAuthHeader() },
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || res.statusText);
  return data;
}

async function apiRequest(method, endpoint, body = null) {
  const opts = {
    method,
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${V1}${endpoint}`, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || res.statusText);
  return data;
}

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function useToast() {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type = "success") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  };
  return { toasts, success: (m) => add(m, "success"), error: (m) => add(m, "error") };
}

function UploadZone({ label, accept = "image/*,video/*", multiple = false, icon, onFiles, hint }) {
  const [dragging, setDragging] = useState(false);
  const [previews, setPreviews] = useState([]);
  const inputRef = useRef();
  
  const process = (files) => {
    const arr = Array.from(files);
    onFiles(arr);
    const imgs = arr.filter((f) => f.type.startsWith("image/")).slice(0, 6).map((f) => URL.createObjectURL(f));
    setPreviews((p) => [...p, ...imgs]);
  };
  
  return (
    <div>
      <div
        className={`upload-zone ${dragging ? "drag-active" : ""}`}
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); process(e.dataTransfer.files); }}
      >
        <input ref={inputRef} type="file" accept={accept} multiple={multiple} style={{ display: "none" }}
          onChange={(e) => process(e.target.files)} />
        <div className="uz-icon">{icon || ""}</div>
        <div className="uz-title">{label}</div>
        {hint && <div className="uz-hint">{hint}</div>}
      </div>
      {previews.length > 0 && (
        <div className="preview-strip">
          {previews.map((src, i) => (
            <div key={`${src}-${i}`} className="preview-thumb">
              <img src={src} alt="" />
              <button className="preview-rm" onClick={(e) => {
                e.stopPropagation();
                URL.revokeObjectURL(src);
                setPreviews((p) => p.filter((_, j) => j !== i));
              }}>x</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const Field = ({ label, children, hint }) => (
  <div className="field-group">
    <label className="field-label">{label}</label>
    {children}
    {hint && <span className="field-hint">{hint}</span>}
  </div>
);

const Input = (props) => <input className="field-input" {...props} />;
const Textarea = (props) => <textarea className="field-textarea" {...props} />;

function Select({ options, ...rest }) {
  return (
    <select className="field-select" {...rest}>
      {options.map((o, i) =>
        typeof o === "object"
          ? <option key={`${o.value}-${i}`} value={o.value}>{o.label}</option>
          : <option key={`${o}-${i}`} value={o}>{o}</option>
      )}
    </select>
  );
}

function TagInput({ tags, setTags, placeholder }) {
  const [val, setVal] = useState("");
  return (
    <div className="tag-input" onClick={(e) => e.currentTarget.querySelector("input").focus()}>
      {tags.map((t, i) => (
        <span key={`${t}-${i}`} className="tag-chip">{t}
          <span onClick={() => setTags(tags.filter((x) => x !== t))}>x</span>
        </span>
      ))}
      <input value={val} placeholder={placeholder || "Add & press Enter..."}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && val.trim()) {
            e.preventDefault();
            if (!tags.includes(val.trim())) setTags([...tags, val.trim()]);
            setVal("");
          }
        }} />
    </div>
  );
}

function Toggle({ value, onChange, label, sub }) {
  return (
    <div className="toggle-row">
      <div>
        <div className="toggle-label">{label}</div>
        {sub && <div className="toggle-sub">{sub}</div>}
      </div>
      <div className={`toggle ${value ? "on" : ""}`} onClick={() => onChange(!value)} />
    </div>
  );
}

function SaveBar({ onDraft, onPublish, loading, publishLabel = "Publish" }) {
  return (
    <div className="save-bar">
      {onDraft && <button className="btn btn-ghost" onClick={onDraft} disabled={loading}>{loading ? "Saving..." : "Save Draft"}</button>}
      <button className="btn btn-primary" onClick={onPublish} disabled={loading}>{loading ? "Working..." : publishLabel}</button>
    </div>
  );
}

function useRemoteOptions(endpoint, transform) {
  const [options, setOptions] = useState([]);
  useEffect(() => {
    apiRequest("GET", endpoint).then((res) => setOptions(transform(res))).catch(() => {});
  }, [endpoint]);
  return options;
}

const COURSES = [
  "Photography","Graphic Design","Videography","3D Animation","Motion Graphics",
  "VFX & Visual Effects","UI/UX Design","Digital Marketing","Interior Design",
  "Game Development","Video Editing","Architecture Visualization","Post-Production",
  "Generative AI","Agentic AI","Ethical AI",
];

// ============================================
// GALLERY PANEL - WITH DELETE
// ============================================
function GalleryPanel({ toast }) {
  const catOptions = useRemoteOptions(
    "/gallery/categories",
    (res) => (res.categories || []).map((c) => ({ value: String(c.id), label: `${c.name} (${c.count})` }))
  );
  const blank = { title:"", category_id:"1", description:"", student_name:"", course_name:"", tags:[], is_featured:false };
  const [form, setForm] = useState(blank);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [galleryItems, setGalleryItems] = useState([]);
  const [fetchingItems, setFetchingItems] = useState(false);
  
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  
  useEffect(() => {
    const fetchItems = async () => {
      setFetchingItems(true);
      try {
        const res = await apiRequest("GET", "/gallery/items");
        setGalleryItems(res.items || res.data || []);
      } catch(e) { /* silent fail */ }
      setFetchingItems(false);
    };
    fetchItems();
  }, []);
  
  const submit = async () => {
    if (!files.length) return toast.error("Select at least one file");
    setLoading(true);
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("title", form.title || file.name);
        fd.append("description", form.description);
        fd.append("category_id", form.category_id);
        fd.append("student_name", form.student_name);
        fd.append("course_name", form.course_name);
        fd.append("tags", form.tags.join(","));
        fd.append("is_featured", form.is_featured ? "true" : "false");
        await apiUpload("/gallery/items", fd);
      }
      toast.success(`${files.length} item(s) added to Gallery!`);
      setFiles([]); setForm(blank);
      const res = await apiRequest("GET", "/gallery/items");
      setGalleryItems(res.items || res.data || []);
    } catch (e) { toast.error(e.message); }
    setLoading(false);
  };
  
  const deleteGalleryItem = async (itemId) => {
    if (!confirm("Delete this gallery item? This cannot be undone.")) return;
    try {
      await apiRequest("DELETE", `/gallery/items/${itemId}`);
      toast.success("Gallery item deleted!");
      setGalleryItems(prev => prev.filter(item => item.id !== itemId));
    } catch (e) {
      toast.error(e.message || "Failed to delete item");
    }
  };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-green"/><h2>Upload to Gallery</h2></div>
      <div className="panel-body">
        <div className="form-row">
          <Field label="Title"><Input value={form.title} onChange={setE("title")} placeholder="e.g. Urban Geometry Series"/></Field>
          <Field label="Category" hint="from /gallery/categories">
            <Select value={form.category_id} onChange={setE("category_id")}
              options={[{value:"1",label:"Select category"},...catOptions]}/>
          </Field>
          <Field label="Student Name"><Input value={form.student_name} onChange={setE("student_name")} placeholder="Who created this?"/></Field>
          <Field label="Course Name">
            <Select value={form.course_name} onChange={setE("course_name")} options={["",...COURSES]}/>
          </Field>
        </div>
        <Field label="Description"><Textarea value={form.description} onChange={setE("description")} rows={2} placeholder="Brief description..."/></Field>
        <Field label="Tags"><TagInput tags={form.tags} setTags={set("tags")} placeholder="Add tag & press Enter..."/></Field>
        <UploadZone label="Drop images / videos here" accept="image/webp,video/*" multiple hint="WEBP images only (Max 1 MB) - MP4 - MOV" onFiles={setFiles} toast={toast}/>
        {files.length > 0 && <div className="file-badge">{files.length} file(s) selected</div>}
        <Toggle value={form.is_featured} onChange={set("is_featured")} label="Mark as Featured" sub="Appears in homepage featured section"/>
        <SaveBar onPublish={submit} loading={loading} publishLabel="Upload to Gallery"/>
        
        <div className="section-divider">Existing Gallery Items</div>
        {fetchingItems ? <div className="loading-text">Loading...</div> :
          galleryItems.length === 0 ? <div className="loading-text">No items yet.</div> :
          galleryItems.map(item => (
            <div key={item.id} className="list-item">
              <div>
                <div className="list-title">{item.title || item.file_url?.split('/').pop()}</div>
                <div className="list-sub">{item.category_name || 'Uncategorized'} • {item.student_name || 'Anonymous'}</div>
              </div>
              <button onClick={() => deleteGalleryItem(item.id)} className="btn-delete">Delete</button>
            </div>
          ))}
      </div>
    </div>
  );
}

// ============================================
// STUDENTS PANEL
// ============================================
function StudentsPanel({ toast }) {
  const blank = { title:"", description:"", category:"Photography", student_name:"", is_featured:false };
  const [form, setForm] = useState(blank);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  
  const submit = async () => {
    if (!files.length) return toast.error("Select at least one file");
    if (!form.student_name) return toast.error("Student name is required");
    setLoading(true);
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("title", form.title || file.name);
        fd.append("description", form.description);
        fd.append("category", form.category);
        fd.append("student_name", form.student_name);
        fd.append("is_featured", form.is_featured ? "true" : "false");
        await apiUpload("/student-zone/talents", fd);
      }
      toast.success("Student work uploaded to Students Zone!");
      setFiles([]); setForm(blank);
    } catch (e) { toast.error(e.message); }
    setLoading(false);
  };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-pink"/><h2>Add Student Work</h2></div>
      <div className="panel-body">
        <div className="form-row">
          <Field label="Student Name *"><Input value={form.student_name} onChange={setE("student_name")} placeholder="Full name"/></Field>
          <Field label="Course / Program">
            <Select value={form.category} onChange={setE("category")} options={COURSES}/>
          </Field>
        </div>
        <Field label="Project Title"><Input value={form.title} onChange={setE("title")} placeholder="Project name"/></Field>
        <Field label="Description"><Textarea value={form.description} onChange={setE("description")} rows={3} placeholder="Brief description..."/></Field>
        <UploadZone label="Drop student work images / videos" accept="image/webp,video/*" multiple hint="WEBP images only (Max 1 MB)" onFiles={setFiles} toast={toast}/>
        {files.length > 0 && <div className="file-badge">{files.length} file(s) selected</div>}
        <Toggle value={form.is_featured} onChange={set("is_featured")} label="Feature this work" sub="Appears in featured talent section"/>
        <SaveBar onPublish={submit} loading={loading} publishLabel="Upload Student Work"/>
      </div>
    </div>
  );
}

// ============================================================
// ENHANCED COURSES PANEL — BACKEND-COMPATIBLE VERSION
// ============================================================
function CoursesPanel({ toast }) {
  const catOptions = useRemoteOptions(
    "/courses/categories",
    (res) => (res.data || res.categories || []).map((c) => ({ value: String(c.id), label: c.name }))
  );

  const blankBasic = {
    name:"", slug:"", category_id:"", price:"", discount_price:"",
    duration:"", level:"Beginner", language:"English",
    short_description:"", description:"", image_url:"",
    is_featured:false, is_popular:false, certificate_available:true,
  };

  const [basic,    setBasic]    = useState(blankBasic);
  const [tab,      setTab]      = useState("basic");
  const [loading,  setLoading]  = useState(false);
  const [courses,  setCourses]  = useState([]);
  const [fetching, setFetching] = useState(false);

  const [highlights,  setHighlights]  = useState([]);
  const [stats,       setStats]       = useState([]);
  const [features,    setFeatures]    = useState([]);
  const [careers,     setCareers]     = useState([]);
  const [faqs,        setFaqs]        = useState([]);
  const [curriculum,  setCurriculum]  = useState([]);

  const [statBuf,    setStatBuf]    = useState({ value:"", label:"" });
  const [featBuf,    setFeatBuf]    = useState({ title:"", description:"" });
  const [faqBuf,     setFaqBuf]     = useState({ question:"", answer:"" });
  const [modBuf,     setModBuf]     = useState({ week:"", title:"", topicText:"" });

  const set  = (k) => (v) => setBasic((f) => ({ ...f, [k]: v }));
  const setE = (k) => (e) => setBasic((f) => ({ ...f, [k]: e.target.value }));
  const handleName = (e) => {
    const name = e.target.value;
    setBasic((f) => ({ ...f, name, slug: slugify(name) }));
  };

  useEffect(() => {
    const fetchCourses = async () => {
      setFetching(true);
      try {
        const res = await apiRequest("GET", "/courses");
        setCourses(res.data || res.courses || []);
      } catch { /* silent */ }
      setFetching(false);
    };
    fetchCourses();
  }, []);

  const refreshList = async () => {
    const res = await apiRequest("GET", "/courses");
    setCourses(res.data || res.courses || []);
  };

  const resetAll = () => {
    setBasic(blankBasic);
    setHighlights([]); setStats([]); setFeatures([]);
    setCareers([]); setFaqs([]); setCurriculum([]);
    setTab("basic");
  };

  const submit = async (is_active) => {
    if (!basic.name)        return toast.error("Course name is required");
    if (!basic.category_id) return toast.error("Category is required");
    if (!basic.price)       return toast.error("Price is required");
    setLoading(true);
    try {
      const syllabusJSON = JSON.stringify({ features, faqs, stats });
      const keyPointsJSON = highlights.length > 0 ? JSON.stringify(highlights) : null;
      const whatYouLearn  = careers.length > 0 ? careers.join(", ") : basic.description || "";

      const courseRes = await apiRequest("POST", "/courses", {
        name:                  basic.name,
        slug:                  basic.slug || slugify(basic.name),
        category_id:           parseInt(basic.category_id, 10),
        price:                 parseFloat(basic.price),
        discount_price:        basic.discount_price ? parseFloat(basic.discount_price) : null,
        duration:              basic.duration || "",
        level:                 basic.level.toLowerCase(),
        language:              basic.language,
        short_description:     basic.short_description,
        description:           basic.description,
        image_url:             basic.image_url || null,
        is_featured:           basic.is_featured,
        is_popular:            basic.is_popular,
        certificate_available: basic.certificate_available,
        is_active,
        key_points:    keyPointsJSON,
        what_you_learn: whatYouLearn,
        syllabus:       syllabusJSON,
      });

      const courseId = courseRes?.id || courseRes?.data?.id;
      if (curriculum.length > 0 && courseId) {
        for (let i = 0; i < curriculum.length; i++) {
          const mod = curriculum[i];
          await apiRequest("POST", `/courses/sections/course/${courseId}`, {
            title:     mod.title,
            order:     parseInt(mod.week) || (i + 1),
            duration:  mod.topics.length > 0 ? `${mod.topics.length} topics` : "",
            is_active: true,
          }).catch(() => {});
        }
      }

      const finalSlug = basic.slug || slugify(basic.name);
      toast.success(
        is_active
          ? `Course published! Live at /courses/${finalSlug}`
          : "Draft saved!"
      );
      resetAll();
      await refreshList();
    } catch (e) { toast.error(e.message); }
    setLoading(false);
  };

  const deleteCourse = async (courseId) => {
    if (!confirm("Delete this course? All related data will be removed.")) return;
    try {
      await apiRequest("DELETE", `/courses/${courseId}`);
      toast.success("Course deleted successfully!");
      setCourses(prev => prev.filter(c => c.id !== courseId));
    } catch (e) { toast.error(e.message || "Failed to delete course"); }
  };

  const tabStyle = (id) => ({
    padding:"8px 18px", borderRadius:10, border:"none", cursor:"pointer",
    fontFamily:"'DM Sans', sans-serif", fontSize:13, fontWeight:600,
    background: tab === id ? "#CEDC36" : "rgba(255,255,255,0.2)",
    color:      tab === id ? "#5a6300" : "#ffffff",
    transition:"all 0.2s",
  });

  return (
    <div className="panel">
      <div className="panel-head">
        <div className="dot dot-purple"/>
        <h2>Add New Course</h2>
        <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
          <button style={tabStyle("basic")} onClick={() => setTab("basic")}>Basic Info</button>
          <button style={tabStyle("page")}  onClick={() => setTab("page")}>Page Content</button>
        </div>
      </div>

      <div className="panel-body">
        {tab === "basic" && (
          <>
            <div className="info-box">
              Fill in the basic details here. Switch to <strong>Page Content</strong> tab to add
              curriculum, features, FAQs and career outcomes.
            </div>

            <div className="form-row">
              <Field label="Course Title *">
                <Input value={basic.name} onChange={handleName} placeholder="e.g. Advanced Photography"/>
              </Field>
              <Field label="Slug" hint="Auto-generated, editable">
                <Input value={basic.slug} onChange={setE("slug")}/>
              </Field>
              <Field label="Category *" hint="from /courses/categories">
                <Select value={basic.category_id} onChange={setE("category_id")}
                  options={[{value:"",label:"Select"},...catOptions]}/>
              </Field>
              <Field label="Level">
                <Select value={basic.level} onChange={setE("level")} options={["Beginner","Intermediate","Advanced"]}/>
              </Field>
              <Field label="Price (₹) *">
                <Input type="number" value={basic.price} onChange={setE("price")} placeholder="15000"/>
              </Field>
              <Field label="Discount Price (₹)">
                <Input type="number" value={basic.discount_price} onChange={setE("discount_price")} placeholder="Optional"/>
              </Field>
              <Field label="Duration">
                <Input value={basic.duration} onChange={setE("duration")} placeholder="e.g. 8 Weeks"/>
              </Field>
              <Field label="Language">
                <Input value={basic.language} onChange={setE("language")}/>
              </Field>
            </div>

            <Field label="Short Description">
              <Input value={basic.short_description} onChange={setE("short_description")} placeholder="One-line summary shown on course card"/>
            </Field>
            <Field label="Full Description">
              <Textarea value={basic.description} onChange={setE("description")} rows={4} placeholder="Full course description…"/>
            </Field>
            <Field label="Thumbnail Image URL" hint="Upload via Gallery first, paste URL here">
              <Input value={basic.image_url} onChange={setE("image_url")} placeholder="https://…"/>
            </Field>

            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              <Toggle value={basic.is_featured}           onChange={set("is_featured")}           label="Featured Course"        sub="Show on homepage"/>
              <Toggle value={basic.is_popular}            onChange={set("is_popular")}            label="Mark as Popular"        sub="Badge on course card"/>
              <Toggle value={basic.certificate_available} onChange={set("certificate_available")} label="Certificate Available"/>
            </div>
          </>
        )}

        {tab === "page" && (
          <>
            <div className="info-box">
              This data powers the auto-generated course page. Stored in existing DB columns.
            </div>

            <div className="section-divider">Hero Highlights (bullet points under title)</div>
            <Field label="Add Highlight" hint="e.g. 'Live projects with real clients'">
              <TagInput tags={highlights} setTags={setHighlights} placeholder="Type & press Enter…"/>
            </Field>

            <div className="section-divider">Stats Bar (shown under hero)</div>
            <div className="form-row">
              <Field label="Value"><Input value={statBuf.value} onChange={e => setStatBuf(s=>({...s,value:e.target.value}))} placeholder="e.g. 92%"/></Field>
              <Field label="Label"><Input value={statBuf.label} onChange={e => setStatBuf(s=>({...s,label:e.target.value}))} placeholder="e.g. Placement Rate"/></Field>
            </div>
            <button className="btn btn-ghost" onClick={() => {
              if (!statBuf.value || !statBuf.label) return;
              setStats(s => [...s, { value:statBuf.value, label:statBuf.label }]);
              setStatBuf({ value:"", label:"" });
            }}>+ Add Stat</button>
            {stats.map((s, i) => (
              <div key={i} className="list-item" style={{ marginTop:6 }}>
                <div><div className="list-title">{s.value}</div><div className="list-sub">{s.label}</div></div>
                <button className="btn-delete" onClick={() => setStats(prev => prev.filter((_,j)=>j!==i))}>Remove</button>
              </div>
            ))}

            <div className="section-divider">Why Choose This Course (feature cards)</div>
            <div className="form-row">
              <Field label="Feature Title"><Input value={featBuf.title} onChange={e => setFeatBuf(f=>({...f,title:e.target.value}))} placeholder="e.g. Industry Expert Mentors"/></Field>
              <Field label="Feature Description"><Input value={featBuf.description} onChange={e => setFeatBuf(f=>({...f,description:e.target.value}))} placeholder="Short description (optional)"/></Field>
            </div>
            <button className="btn btn-ghost" onClick={() => {
              if (!featBuf.title) return;
              setFeatures(f => [...f, { title:featBuf.title, description:featBuf.description }]);
              setFeatBuf({ title:"", description:"" });
            }}>+ Add Feature</button>
            {features.map((f, i) => (
              <div key={i} className="list-item" style={{ marginTop:6 }}>
                <div><div className="list-title">{f.title}</div>{f.description && <div className="list-sub">{f.description}</div>}</div>
                <button className="btn-delete" onClick={() => setFeatures(prev => prev.filter((_,j)=>j!==i))}>Remove</button>
              </div>
            ))}

            <div className="section-divider">Curriculum Modules</div>
            <div className="form-row">
              <Field label="Week / Module No."><Input value={modBuf.week} onChange={e => setModBuf(m=>({...m,week:e.target.value}))} placeholder="e.g. 1 or W1"/></Field>
              <Field label="Module Title"><Input value={modBuf.title} onChange={e => setModBuf(m=>({...m,title:e.target.value}))} placeholder="e.g. Introduction to Design"/></Field>
            </div>
            <Field label="Topics" hint="Comma-separated topics for this module">
              <Textarea value={modBuf.topicText} onChange={e => setModBuf(m=>({...m,topicText:e.target.value}))} rows={2} placeholder="e.g. Figma basics, Wireframing, Color theory"/>
            </Field>
            <button className="btn btn-ghost" onClick={() => {
              if (!modBuf.title) return;
              const topics = modBuf.topicText.split(",").map(t=>t.trim()).filter(Boolean);
              setCurriculum(c => [...c, { week:modBuf.week, title:modBuf.title, topics }]);
              setModBuf({ week:"", title:"", topicText:"" });
            }}>+ Add Module</button>
            {curriculum.map((m, i) => (
              <div key={i} className="list-item" style={{ marginTop:6 }}>
                <div>
                  <div className="list-title">Week {m.week} — {m.title}</div>
                  <div className="list-sub">{m.topics.join(" · ")}</div>
                </div>
                <button className="btn-delete" onClick={() => setCurriculum(prev => prev.filter((_,j)=>j!==i))}>Remove</button>
              </div>
            ))}

            <div className="section-divider">Career Outcomes</div>
            <Field label="Add Career Options" hint="Each tag = one career role">
              <TagInput tags={careers} setTags={setCareers} placeholder="e.g. UI Designer, Product Designer…"/>
            </Field>

            <div className="section-divider">FAQs</div>
            <Field label="Question">
              <Input value={faqBuf.question} onChange={e => setFaqBuf(f=>({...f,question:e.target.value}))} placeholder="e.g. Do I need prior experience?"/>
            </Field>
            <Field label="Answer">
              <Textarea value={faqBuf.answer} onChange={e => setFaqBuf(f=>({...f,answer:e.target.value}))} rows={2} placeholder="Answer…"/>
            </Field>
            <button className="btn btn-ghost" onClick={() => {
              if (!faqBuf.question || !faqBuf.answer) return;
              setFaqs(f => [...f, { question:faqBuf.question, answer:faqBuf.answer }]);
              setFaqBuf({ question:"", answer:"" });
            }}>+ Add FAQ</button>
            {faqs.map((f, i) => (
              <div key={i} className="list-item" style={{ marginTop:6 }}>
                <div>
                  <div className="list-title">{f.question}</div>
                  <div className="list-sub">{f.answer.slice(0, 80)}{f.answer.length > 80 ? "…" : ""}</div>
                </div>
                <button className="btn-delete" onClick={() => setFaqs(prev => prev.filter((_,j)=>j!==i))}>Remove</button>
              </div>
            ))}
          </>
        )}

        <SaveBar onDraft={() => submit(false)} onPublish={() => submit(true)} loading={loading}/>

        <div className="section-divider">Existing Courses</div>
        {fetching ? <div className="loading-text">Loading…</div> :
          courses.length === 0 ? <div className="loading-text">No courses yet.</div> :
            courses.map(course => (
              <div key={course.id} className="list-item">
                <div>
                  <div className="list-title">{course.name}</div>
                  <div className="list-sub">
                    ₹{course.price} · {course.level} · {course.category_name || "Uncategorized"}
                    {" · "}
                    <a href={`/courses/${course.slug}`} target="_blank" rel="noreferrer"
                      style={{ color:"#8B9424", textDecoration:"underline", fontSize:11 }}>
                      /courses/{course.slug} ↗
                    </a>
                  </div>
                </div>
                <button onClick={() => deleteCourse(course.id)} className="btn-delete">Delete</button>
              </div>
            ))}
      </div>
    </div>
  );
}

// ============================================
// BLOG PANEL - WITH DELETE
// ============================================
function BlogPanel({ toast }) {
  const catOptions = useRemoteOptions(
    "/blog/categories",
    (res) => (res.categories || []).map((c) => ({ value: c.slug, label: c.name }))
  );
  const blank = { title:"", slug:"", excerpt:"", content:"", featured_image:"", category:"", tags:[] };
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [fetchingPosts, setFetchingPosts] = useState(false);
  
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const handleTitle = (e) => { const title = e.target.value; setForm((f) => ({ ...f, title, slug: slugify(title) })); };
  
  useEffect(() => {
    const fetchPosts = async () => {
      setFetchingPosts(true);
      try {
        const res = await apiRequest("GET", "/blog/posts");
        setPosts(res.posts || res.data || []);
      } catch(e) { /* silent fail */ }
      setFetchingPosts(false);
    };
    fetchPosts();
  }, []);
  
  const submit = async (is_published) => {
    if (!form.title || !form.content) return toast.error("Title and content are required");
    setLoading(true);
    try {
      const res = await apiRequest("POST", "/blog/posts", {
        title: form.title, slug: form.slug || slugify(form.title),
        content: form.content, excerpt: form.excerpt,
        featured_image: form.featured_image || null,
        category: form.category || null,
        tags: form.tags, is_published,
      });
      toast.success(is_published ? `Post published! Slug: ${res.slug}` : "Draft saved!");
      setForm(blank);
      const res2 = await apiRequest("GET", "/blog/posts");
      setPosts(res2.posts || res2.data || []);
    } catch (e) { toast.error(e.message); }
    setLoading(false);
  };
  
  const deleteBlogPost = async (postId) => {
    if (!confirm("Delete this blog post? This cannot be undone.")) return;
    try {
      await apiRequest("DELETE", `/blog/posts/${postId}`);
      toast.success("Blog post deleted!");
      setPosts(prev => prev.filter(p => p.id !== postId));
    } catch (e) {
      toast.error(e.message || "Failed to delete post");
    }
  };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-yellow"/><h2>Write New Post</h2></div>
      <div className="panel-body">
        <Field label="Post Title *">
          <Input value={form.title} onChange={handleTitle} placeholder="Enter a compelling title..."/>
        </Field>
        <div className="form-row">
          <Field label="Slug" hint="Auto-generated"><Input value={form.slug} onChange={setE("slug")}/></Field>
          <Field label="Category" hint="from /blog/categories">
            <Select value={form.category} onChange={setE("category")}
              options={[{value:"",label:"No category"},...catOptions]}/>
          </Field>
        </div>
        <Field label="Excerpt"><Textarea value={form.excerpt} onChange={setE("excerpt")} rows={2} placeholder="Short summary for listing pages..."/></Field>
        <Field label="Featured Image URL" hint="Upload via Gallery, paste URL here">
          <Input value={form.featured_image} onChange={setE("featured_image")} placeholder="https://..."/>
        </Field>
        <Field label="Content *" hint="Markdown supported">
          <Textarea value={form.content} onChange={setE("content")} rows={12} placeholder="Write your post here..."/>
        </Field>
        <Field label="Tags"><TagInput tags={form.tags} setTags={set("tags")} placeholder="Add tag & press Enter..."/></Field>
        <SaveBar onDraft={() => submit(false)} onPublish={() => submit(true)} loading={loading}/>
        
        <div className="section-divider">Existing Posts</div>
        {fetchingPosts ? <div className="loading-text">Loading...</div> :
          posts.length === 0 ? <div className="loading-text">No posts yet.</div> :
          posts.map(post => (
            <div key={post.id} className="list-item">
              <div>
                <div className="list-title">{post.title}</div>
                <div className="list-sub">{post.category || 'Uncategorized'} • {post.is_published ? 'Published' : 'Draft'}</div>
              </div>
              <button onClick={() => deleteBlogPost(post.id)} className="btn-delete">Delete</button>
            </div>
          ))}
      </div>
    </div>
  );
}

// ============================================
// TEAM PANEL - WITH DELETE
// ============================================
function TeamPanel({ toast }) {
  const deptOptions = useRemoteOptions(
    "/team/departments",
    (res) => (res.data || []).map((d) => ({ value: String(d.id), label: d.name }))
  );
  const blank = { name:"", designation:"", role:"", bio:"", profile_image:"", department_id:"", email:"", phone:"", experience:"", order:"0", is_featured:false, social_links:{instagram:"",linkedin:"",twitter:"",youtube:""}, qualifications:[], specializations:[], achievements:[] };
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(false);
  const [members, setMembers] = useState([]);
  const [fetchingMembers, setFetchingMembers] = useState(false);
  
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const setSL = (k) => (e) => setForm((f) => ({ ...f, social_links: { ...f.social_links, [k]: e.target.value } }));
  
  useEffect(() => {
    const fetchMembers = async () => {
      setFetchingMembers(true);
      try {
        const res = await apiRequest("GET", "/team/members");
        setMembers(res.data || res.members || []);
      } catch(e) { /* silent fail */ }
      setFetchingMembers(false);
    };
    fetchMembers();
  }, []);
  
  const submit = async () => {
    if (!form.name || !form.designation || !form.role) return toast.error("Name, designation and role required");
    setLoading(true);
    try {
      const sl = Object.fromEntries(Object.entries(form.social_links).filter(([,v]) => v));
      await apiRequest("POST", "/team/members", {
        name: form.name, designation: form.designation, role: form.role,
        bio: form.bio || null, profile_image: form.profile_image || null,
        department_id: form.department_id ? parseInt(form.department_id, 10) : null,
        email: form.email || null, phone: form.phone || null,
        social_links: Object.keys(sl).length ? sl : null,
        qualifications: form.qualifications, experience: form.experience || null,
        specializations: form.specializations, achievements: form.achievements,
        order: parseInt(form.order, 10) || 0, is_featured: form.is_featured,
      });
      toast.success("Team member added!");
      setForm(blank);
      const res = await apiRequest("GET", "/team/members");
      setMembers(res.data || res.members || []);
    } catch (e) { toast.error(e.message); }
    setLoading(false);
  };
  
  const deleteTeamMember = async (memberId) => {
    if (!confirm("Delete this team member? This cannot be undone.")) return;
    try {
      await apiRequest("DELETE", `/team/members/${memberId}`);
      toast.success("Team member deleted!");
      setMembers(prev => prev.filter(m => m.id !== memberId));
    } catch (e) {
      toast.error(e.message || "Failed to delete member");
    }
  };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-green"/><h2>Add Team Member</h2></div>
      <div className="panel-body">
        <div className="form-row">
          <Field label="Full Name *"><Input value={form.name} onChange={setE("name")} placeholder="Full name"/></Field>
          <Field label="Designation *"><Input value={form.designation} onChange={setE("designation")} placeholder="e.g. Senior Photographer"/></Field>
          <Field label="Role *" hint="e.g. instructor, admin, staff"><Input value={form.role} onChange={setE("role")} placeholder="instructor"/></Field>
          <Field label="Department" hint="from /team/departments">
            <Select value={form.department_id} onChange={setE("department_id")}
              options={[{value:"",label:"Select"},...deptOptions]}/>
          </Field>
          <Field label="Email"><Input type="email" value={form.email} onChange={setE("email")}/></Field>
          <Field label="Phone"><Input value={form.phone} onChange={setE("phone")}/></Field>
          <Field label="Display Order"><Input type="number" value={form.order} onChange={setE("order")} placeholder="0"/></Field>
        </div>
        <Field label="Profile Image URL" hint="Upload via Gallery, paste URL">
          <Input value={form.profile_image} onChange={setE("profile_image")} placeholder="https://..."/>
        </Field>
        <Field label="Bio"><Textarea value={form.bio} onChange={setE("bio")} rows={3} placeholder="Short bio..."/></Field>
        <Field label="Experience"><Input value={form.experience} onChange={setE("experience")} placeholder="e.g. 10+ years in photography"/></Field>
        
        <div className="section-divider">Social Links</div>
        <div className="form-row">
          <Field label="Instagram"><Input value={form.social_links.instagram} onChange={setSL("instagram")} placeholder="@handle"/></Field>
          <Field label="LinkedIn"><Input value={form.social_links.linkedin} onChange={setSL("linkedin")} placeholder="Profile URL"/></Field>
          <Field label="Twitter / X"><Input value={form.social_links.twitter} onChange={setSL("twitter")} placeholder="@handle"/></Field>
          <Field label="YouTube"><Input value={form.social_links.youtube} onChange={setSL("youtube")} placeholder="Channel URL"/></Field>
        </div>
        
        <Field label="Qualifications"><TagInput tags={form.qualifications} setTags={set("qualifications")}/></Field>
        <Field label="Specializations"><TagInput tags={form.specializations} setTags={set("specializations")}/></Field>
        <Field label="Achievements"><TagInput tags={form.achievements} setTags={set("achievements")}/></Field>
        
        <Toggle value={form.is_featured} onChange={set("is_featured")} label="Featured Member" sub="Highlighted on team page"/>
        <SaveBar onPublish={submit} loading={loading} publishLabel="Add Member"/>
        
        <div className="section-divider">Existing Team Members</div>
        {fetchingMembers ? <div className="loading-text">Loading...</div> :
          members.length === 0 ? <div className="loading-text">No members yet.</div> :
          members.map(member => (
            <div key={member.id} className="list-item">
              <div>
                <div className="list-title">{member.name}</div>
                <div className="list-sub">{member.designation} • {member.department_name || 'No dept'}</div>
              </div>
              <button onClick={() => deleteTeamMember(member.id)} className="btn-delete">Delete</button>
            </div>
          ))}
      </div>
    </div>
  );
}

// ============================================
// TESTIMONIALS PANEL
// ============================================
function TestimonialsPanel({ toast }) {
  const blank = { student_name:"", student_image:"", course_id:"", rating:"5", testimonial:"", video_url:"" };
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(false);
  
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  
  const submit = async () => {
    if (!form.student_name || !form.testimonial) return toast.error("Name and testimonial text required");
    setLoading(true);
    try {
      await apiRequest("POST", "/content/testimonials", {
        student_name: form.student_name,
        student_image: form.student_image || null,
        course_id: form.course_id ? parseInt(form.course_id, 10) : null,
        rating: parseInt(form.rating, 10),
        testimonial: form.testimonial,
        video_url: form.video_url || null,
      });
      toast.success("Testimonial submitted - pending admin approval");
      setForm(blank);
    } catch (e) { toast.error(e.message); }
    setLoading(false);
  };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-green"/><h2>Add Testimonial</h2></div>
      <div className="panel-body">
        <div className="form-row">
          <Field label="Student / Client Name *"><Input value={form.student_name} onChange={setE("student_name")} placeholder="Full name"/></Field>
          <Field label="Course ID" hint="Numeric ID - optional"><Input type="number" value={form.course_id} onChange={setE("course_id")} placeholder="e.g. 3"/></Field>
          <Field label="Rating"><Select value={form.rating} onChange={setE("rating")} options={["5","4","3","2","1"]}/></Field>
        </div>
        <Field label="Student Photo URL" hint="Upload via Gallery, paste URL">
          <Input value={form.student_image} onChange={setE("student_image")} placeholder="https://..."/>
        </Field>
        <Field label="Testimonial *">
          <Textarea value={form.testimonial} onChange={setE("testimonial")} rows={5} placeholder="What did they say?"/>
        </Field>
        <Field label="Video Testimonial URL" hint="YouTube / Vimeo - optional">
          <Input value={form.video_url} onChange={setE("video_url")} placeholder="https://youtube.com/..."/>
        </Field>
        <div className="info-box">Testimonials need admin approval before going live.</div>
        <SaveBar onPublish={submit} loading={loading} publishLabel="Submit Testimonial"/>
      </div>
    </div>
  );
}

// ============================================
// HERO / ABOUT / EVENTS / SETTINGS / TEACHERS
// ============================================
function HeroPanel({ toast }) {
  const [form, setForm] = useState({ headline:"", subheadline:"", cta_text:"", cta_link:"/courses", bg_url:"" });
  const [loading, setLoading] = useState(false);
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const save = async () => { setLoading(true); try { await apiRequest("PUT", "/settings/hero", form); toast.success("Hero section saved!"); } catch (e) { toast.error(e.message); } setLoading(false); };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-green"/><h2>Hero Section</h2></div>
      <div className="panel-body">
        <Field label="Headline"><Input value={form.headline} onChange={setE("headline")} placeholder="Capture the Extraordinary"/></Field>
        <Field label="Sub-headline"><Input value={form.subheadline} onChange={setE("subheadline")} placeholder="Supporting text..."/></Field>
        <div className="form-row">
          <Field label="CTA Text"><Input value={form.cta_text} onChange={setE("cta_text")} placeholder="Explore Courses"/></Field>
          <Field label="CTA Link"><Input value={form.cta_link} onChange={setE("cta_link")} placeholder="/courses"/></Field>
        </div>
        <Field label="Background Image/Video URL" hint="Upload via Gallery, paste URL">
          <Input value={form.bg_url} onChange={setE("bg_url")} placeholder="https://..."/>
        </Field>
        <SaveBar onPublish={save} loading={loading} publishLabel="Save Changes"/>
      </div>
    </div>
  );
}

function AboutPanel({ toast }) {
  const [form, setForm] = useState({ heading:"About PrismMedia", text:"", experience:"", students:"", image_url:"" });
  const [loading, setLoading] = useState(false);
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const save = async () => { setLoading(true); try { await apiRequest("PUT", "/settings/about", form); toast.success("About section saved!"); } catch (e) { toast.error(e.message); } setLoading(false); };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-green"/><h2>About Section</h2></div>
      <div className="panel-body">
        <Field label="Heading"><Input value={form.heading} onChange={setE("heading")}/></Field>
        <Field label="About Text"><Textarea value={form.text} onChange={setE("text")} rows={5} placeholder="Tell your story..."/></Field>
        <div className="form-row">
          <Field label="Years of Experience"><Input type="number" value={form.experience} onChange={setE("experience")}/></Field>
          <Field label="Students Trained"><Input type="number" value={form.students} onChange={setE("students")}/></Field>
        </div>
        <Field label="Image URL" hint="Upload via Gallery, paste URL"><Input value={form.image_url} onChange={setE("image_url")} placeholder="https://..."/></Field>
        <SaveBar onPublish={save} loading={loading} publishLabel="Save Changes"/>
      </div>
    </div>
  );
}

function EventsPanel({ toast }) {
  const blank = { title:"", date:"", time:"", location:"", type:"Workshop", description:"", banner_url:"" };
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(false);
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = async (is_active) => {
    if (!form.title || !form.date) return toast.error("Title and date required");
    setLoading(true);
    try { await apiRequest("POST", "/events", { ...form, is_active }); toast.success(is_active ? "Event published!" : "Draft saved!"); setForm(blank); }
    catch (e) { toast.error(e.message); }
    setLoading(false);
  };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-pink"/><h2>Add Event</h2></div>
      <div className="panel-body">
        <Field label="Event Title *"><Input value={form.title} onChange={setE("title")}/></Field>
        <div className="form-row">
          <Field label="Date *"><Input type="date" value={form.date} onChange={setE("date")}/></Field>
          <Field label="Time"><Input type="time" value={form.time} onChange={setE("time")}/></Field>
          <Field label="Location"><Input value={form.location} onChange={setE("location")} placeholder="Venue / Online"/></Field>
          <Field label="Type"><Select value={form.type} onChange={setE("type")} options={["Workshop","Exhibition","Webinar","Competition","Open Day"]}/></Field>
        </div>
        <Field label="Description"><Textarea value={form.description} onChange={setE("description")} rows={4}/></Field>
        <Field label="Banner URL" hint="Upload via Gallery, paste URL"><Input value={form.banner_url} onChange={setE("banner_url")} placeholder="https://..."/></Field>
        <SaveBar onDraft={() => submit(false)} onPublish={() => submit(true)} loading={loading}/>
      </div>
    </div>
  );
}

function SettingsPanel({ toast }) {
  const [form, setForm] = useState({ site_name:"PrismMedia", tagline:"", email:"", phone:"", address:"" });
  const [toggles, setToggles] = useState({ maintenance:false, show_gallery:true, contact_form:true });
  const [loading, setLoading] = useState(false);
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const tog = (k) => (v) => setToggles((t) => ({ ...t, [k]: v }));
  const save = async () => { setLoading(true); try { await apiRequest("PUT", "/settings", { ...form, ...toggles }); toast.success("Settings saved!"); } catch (e) { toast.error(e.message); } setLoading(false); };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-green"/><h2>Site Settings</h2></div>
      <div className="panel-body">
        <div className="form-row">
          <Field label="Site Name"><Input value={form.site_name} onChange={setE("site_name")}/></Field>
          <Field label="Tagline"><Input value={form.tagline} onChange={setE("tagline")}/></Field>
          <Field label="Email"><Input type="email" value={form.email} onChange={setE("email")}/></Field>
          <Field label="Phone"><Input value={form.phone} onChange={setE("phone")}/></Field>
        </div>
        <Field label="Address"><Input value={form.address} onChange={setE("address")}/></Field>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          <Toggle value={toggles.maintenance} onChange={tog("maintenance")} label="Maintenance Mode" sub="Show maintenance page to visitors"/>
          <Toggle value={toggles.show_gallery} onChange={tog("show_gallery")} label="Show Gallery on Homepage"/>
          <Toggle value={toggles.contact_form} onChange={tog("contact_form")} label="Contact Form Active"/>
        </div>
        <SaveBar onPublish={save} loading={loading} publishLabel="Save Settings"/>
      </div>
    </div>
  );
}

function TeachersPanel({ toast }) {
  const blank = { name:"", phone:"", email:"", password:"" };
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(false);
  const [teachers, setTeachers] = useState([]);
  
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  
  useEffect(() => {
    apiRequest("GET", "/team/members").then((res) => setTeachers((res.data || []).filter((m) => m.role === "staff" || m.role === "instructor"))).catch(() => {});
  }, []);
  
  const submit = async () => {
    if (!form.name || !form.phone || !form.password) return toast.error("Name, phone and password required");
    if (form.phone.length !== 10) return toast.error("Phone must be 10 digits");
    setLoading(true);
    try {
      const res = await apiRequest("POST", "/auth/create-teacher", { name:form.name, phone:form.phone, email:form.email||null, password:form.password });
      toast.success("Teacher account created! Login at /teacher-login using name: " + form.name);
      setForm(blank);
      setTeachers((prev) => [...prev, res.teacher]);
    } catch (e) { toast.error(e.message); }
    setLoading(false);
  };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-purple"/><h2>Create Teacher Account</h2></div>
      <div className="panel-body">
        <div className="info-box">Teachers log in at <code>/teacher-login</code> using their <strong>full name</strong> as username. They can only see student submissions.</div>
        <div className="form-row">
          <Field label="Full Name *"><Input value={form.name} onChange={setE("name")} placeholder="e.g. Rajesh Kumar"/></Field>
          <Field label="Phone * (10 digits)"><Input value={form.phone} onChange={setE("phone")} placeholder="9876543210" maxLength={10}/></Field>
          <Field label="Email (optional)"><Input type="email" value={form.email} onChange={setE("email")} placeholder="teacher@prismmedia.com"/></Field>
          <Field label="Password *"><Input type="password" value={form.password} onChange={setE("password")} placeholder="Min 6 characters"/></Field>
        </div>
        <SaveBar onPublish={submit} loading={loading} publishLabel="Create Teacher Account"/>
        {teachers.length > 0 && (
          <>
            <div className="section-divider">Existing Teachers</div>
            {teachers.map((t) => (
              <div key={t.id} className="list-item">
                <div>
                  <div className="list-title">{t.name}</div>
                  <div className="list-sub">{t.designation||t.role}</div>
                </div>
                <span className="badge-staff">staff</span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// ============================================
// STUDENT VERIFICATION PANEL - WITH DELETE
// ============================================
function StudentVerificationPanel({ toast }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const fetchUnverified = async () => {
    setLoading(true);
    try {
      const res = await fetch(API + '/api/admin/students?is_verified=false&per_page=50', {method:'GET', headers:{'Content-Type':'application/json', ...getAuthHeader()}});
      const data = await res.json();
      setStudents(data.data || []);
    } catch (e) {
      toast.error('Failed to load students: ' + e.message);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchUnverified(); }, []);

  const handleVerify = async (studentId) => {
    setVerifying(studentId);
    try {
      await fetch(API + '/api/admin/students/' + studentId + '/verify', {method:'POST', headers:{'Content-Type':'application/json', ...getAuthHeader()}});
      toast.success('Student verified successfully!');
      setStudents(s => s.filter(x => x.id !== studentId));
    } catch (e) {
      toast.error('Verification failed: ' + e.message);
    } finally { setVerifying(null); }
  };

  const handleDelete = async (studentId) => {
    if (!confirm("Delete this student? This action cannot be undone.")) return;
    setDeleting(studentId);
    try {
      await fetch(API + '/api/admin/students/' + studentId, {method:'DELETE', headers:{'Content-Type':'application/json', ...getAuthHeader()}});
      toast.success('Student deleted successfully!');
      setStudents(s => s.filter(x => x.id !== studentId));
    } catch (e) {
      toast.error('Delete failed: ' + e.message);
    } finally { setDeleting(null); }
  };

  return (
    <div className='panel'>
      <div className='panel-head'>
        <div className='dot dot-yellow' />
        <h2 className='panel-title'>Student Verification</h2>
        <button className='btn-save' style={{marginLeft:'auto'}} onClick={fetchUnverified}>Refresh</button>
      </div>
      {loading ? (
        <div className='loading-text'>Loading pending students...</div>
      ) : students.length === 0 ? (
        <div className='info-box'>No pending verifications. All students are verified.</div>
      ) : (
        <table style={{width:'100%', borderCollapse:'collapse', fontSize:'13px'}}>
          <thead>
            <tr style={{borderBottom:'1px solid rgba(255,255,255,0.1)', color:'#9CA3AF'}}>
              <th style={{padding:'10px 8px', textAlign:'left'}}>PRISM ID</th>
              <th style={{padding:'10px 8px', textAlign:'left'}}>Name</th>
              <th style={{padding:'10px 8px', textAlign:'left'}}>Phone</th>
              <th style={{padding:'10px 8px', textAlign:'left'}}>Course</th>
              <th style={{padding:'10px 8px', textAlign:'left'}}>Registered</th>
              <th style={{padding:'10px 8px', textAlign:'left'}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id} style={{borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
                <td style={{padding:'10px 8px', color:'#CEDC36', fontWeight:600}}>{s.prism_id}</td>
                <td style={{padding:'10px 8px', color:'#fff'}}>{s.name}</td>
                <td style={{padding:'10px 8px', color:'#9CA3AF'}}>{s.phone}</td>
                <td style={{padding:'10px 8px', color:'#9CA3AF', fontSize:'12px'}}>{s.education || '-'}</td>
                <td style={{padding:'10px 8px', color:'#9CA3AF', fontSize:'12px'}}>{s.created_at ? new Date(s.created_at).toLocaleDateString() : '-'}</td>
                <td style={{padding:'10px 8px', display:'flex', gap:'8px'}}>
                  <button 
                    className='btn-save' 
                    style={{padding:'5px 14px', fontSize:'12px', background:'#CEDC36', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:600}} 
                    disabled={verifying === s.id} 
                    onClick={() => handleVerify(s.id)}
                  >
                    {verifying === s.id ? 'Verifying...' : 'Verify'}
                  </button>
                  <button 
                    className='btn-delete' 
                    style={{padding:'5px 14px', fontSize:'12px'}} 
                    disabled={deleting === s.id} 
                    onClick={() => handleDelete(s.id)}
                  >
                    {deleting === s.id ? 'Deleting...' : 'Delete'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ============================================
// CERTIFICATES PANEL - WITH DELETE
// ============================================
function CertificatesPanel({ toast }) {
  const blank = { certificate_number:"", prism_id:"", student_name:"", course_name:"", issue_date:"", grade:"", score:"" };
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(false);
  const [certs, setCerts] = useState([]);
  const [search, setSearch] = useState("");
  const [fetching, setFetching] = useState(false);
  
  const setE = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  
  const fetchCerts = async (q = "") => {
    setFetching(true);
    try {
      const res = await apiRequest("GET", `/auth/certificates${q ? "?q=" + q : ""}`);
      setCerts(res.certificates || []);
    } catch(e) { toast.error("Failed to load certificates"); }
    setFetching(false);
  };
  
  useEffect(() => { fetchCerts(); }, []);
  
  const submit = async () => {
    if (!form.certificate_number || !form.prism_id || !form.student_name || !form.course_name || !form.issue_date)
      return toast.error("Certificate No, PRISM ID, Student Name, Course and Issue Date are required");
    setLoading(true);
    try {
      await apiRequest("POST", "/auth/certificates", {
        ...form,
        score: form.score ? parseFloat(form.score) : null
      });
      toast.success("Certificate created successfully!");
      setForm(blank);
      fetchCerts();
    } catch(e) { toast.error(e.message); }
    setLoading(false);
  };
  
  const deleteCert = async (id) => {
    if (!confirm("Delete this certificate?")) return;
    try {
      await apiRequest("DELETE", `/auth/certificates/${id}`);
      toast.success("Certificate deleted");
      setCerts(prev => prev.filter(c => c.id !== id));
    } catch(e) { toast.error("Failed to delete"); }
  };
  
  return (
    <div className="panel">
      <div className="panel-head"><div className="dot dot-purple"/><h2>Certificates</h2></div>
      <div className="panel-body">
        <div className="info-box">Issue certificates to students. They can verify using their certificate number at <code>/student-certificate</code>.</div>
        <div className="form-row">
          <Field label="Certificate Number *"><Input value={form.certificate_number} onChange={setE("certificate_number")} placeholder="e.g. CERT-ABC123DEF456"/></Field>
          <Field label="PRISM ID *"><Input value={form.prism_id} onChange={setE("prism_id")} placeholder="e.g. PRM2024001"/></Field>
          <Field label="Student Name *"><Input value={form.student_name} onChange={setE("student_name")} placeholder="Full name"/></Field>
          <Field label="Course Name *"><Input value={form.course_name} onChange={setE("course_name")} placeholder="e.g. AutoCAD"/></Field>
          <Field label="Issue Date *"><Input type="date" value={form.issue_date} onChange={setE("issue_date")}/></Field>
          <Field label="Grade"><Input value={form.grade} onChange={setE("grade")} placeholder="e.g. A+, A, B+"/></Field>
          <Field label="Score (%)"><Input type="number" value={form.score} onChange={setE("score")} placeholder="e.g. 92.5"/></Field>
        </div>
        <SaveBar onPublish={submit} loading={loading} publishLabel="Issue Certificate"/>
        
        <div className="section-divider">Issued Certificates</div>
        <div style={{marginBottom:12}}>
          <Input value={search} onChange={e => { setSearch(e.target.value); fetchCerts(e.target.value); }} placeholder="Search by name, PRISM ID or certificate number..."/>
        </div>
        {fetching ? <div className="loading-text">Loading...</div> :
          certs.length === 0 ? <div className="loading-text">No certificates found.</div> :
          certs.map(c => (
            <div key={c.id} className="list-item">
              <div>
                <div className="list-title">{c.student_name} <span className="list-sub-inline">- {c.prism_id}</span></div>
                <div className="list-sub">{c.course_name} - {c.certificate_number}</div>
                <div className="list-sub">{c.issue_date} {c.grade ? "- Grade: "+c.grade : ""} {c.score ? "- "+c.score+"%" : ""}</div>
              </div>
              <button onClick={() => deleteCert(c.id)} className="btn-delete">Delete</button>
            </div>
          ))}
      </div>
    </div>
  );
}

// ============================================
// MAIN APP CONFIG
// ============================================
const SECTIONS = [
  {id:"students",     label:"Student Works", group:"Content"},
  {id:"courses",      label:"Courses",       group:"Content"},
  {id:"gallery",      label:"Gallery",       group:"Content"},
  {id:"blog",         label:"Blog",          group:"Content"},
  {id:"team",         label:"Team",          group:"Content"},
  {id:"testimonials", label:"Testimonials",  group:"Content"},
  {id:"events",       label:"Events",        group:"Content"},
  {id:"certificates", label:"Certificates",  group:"Content"},
  {id:"verification",  label:"Verify Students", group:"Content"},
  {id:"hero",         label:"Hero Section",  group:"Site"},
  {id:"about",        label:"About Section", group:"Site"},
  {id:"teachers",     label:"Teachers",      group:"Site"},
  {id:"settings",     label:"Settings",      group:"Site"},
];

const PANELS = {
  gallery:GalleryPanel,
  students:StudentsPanel,
  courses:CoursesPanel,
  blog:BlogPanel,
  team:TeamPanel,
  testimonials:TestimonialsPanel,
  events:EventsPanel,
  certificates:CertificatesPanel,
  verification:StudentVerificationPanel,
  teachers:TeachersPanel,
  hero:HeroPanel,
  about:AboutPanel,
  settings:SettingsPanel
};

export default function AdminDashboard() {
  useEffect(() => {
    if (!localStorage.getItem("access_token") && !localStorage.getItem("token")) {
      window.location.replace("/admin-login");
    }
  }, []);
  
  const [active, setActive] = useState("gallery");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toast = useToast();
  const ActivePanel = PANELS[active];
  
  // ✅ ENHANCED LOGOUT WITH CONFIRMATION
  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("admin_user");
      localStorage.removeItem("token"); // Also remove this if present
      window.location.replace("/admin-login");
    }
  };
  
  return (
    <DashboardLayout>
      <style>{CSS}</style>
      
      {/* Toast Notifications */}
      <div className="toast-wrap">
        {toast.toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            <span className="toast-icon">{t.type === "success" ? "✓" : "!"}</span>
            {t.msg}
          </div>
        ))}
      </div>
      
      {/* Main Dashboard Container */}
      <div className="admin-dash">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? "open" : "collapsed"}`}>
          {["Content","Site"].map((group) => (
            <div key={group} className="nav-group">
              <div className="nav-group-label">{group}</div>
              {SECTIONS.filter((s) => s.group === group).map((s) => (
                <button key={s.id} className={`nav-item ${active === s.id ? "active" : ""}`} onClick={() => setActive(s.id)}>
                  <span className="nav-label">{s.label}</span>
                </button>
              ))}
            </div>
          ))}
          <div className="sidebar-foot">
            <div className="user-pill">
              <div className="user-av">PM</div>
              <div className="user-info">
                <div className="user-name">Admin</div>
                <div className="user-role">Super Editor</div>
              </div>
            </div>
            {/* 🔧 FIXED: Sidebar Logout Button */}
            <button onClick={handleLogout} className="sidebar-logout-btn" title="Click to Logout">
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className={`main-content ${sidebarOpen ? "sidebar-open" : "sidebar-collapsed"}`}>
          {/* Top Header */}
          <header className="admin-header">
            <div className="header-left">
              <button className="btn-menu" onClick={() => setSidebarOpen((v) => !v)}>
                <Menu size={20} />
              </button>
              <div className="brand-inline" onClick={(e) => e.preventDefault()}>
                <div className="brand-name">PRISMMEDIA</div>
                <div className="brand-sub">Admin Dashboard</div>
              </div>
            </div>
            <div className="header-right">
              <a href="/" target="_blank" rel="noreferrer" className="btn-preview" onClick={(e) => e.stopPropagation()}>Preview Site</a>
              <button onClick={handleLogout} className="btn-logout" title="Click to Logout">
                <LogOut size={16} /> Logout
              </button>
            </div>
          </header>
          
          <div className="topbar">
            <h1 className="topbar-title">{SECTIONS.find((s) => s.id === active)?.label.toUpperCase()}</h1>
          </div>
          <div className="content-area">
            <ActivePanel toast={toast} key={active}/>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

const CSS = `
/* Admin Dashboard Styles - Matching Student/Teacher Design */
.admin-dash {
  display: flex;
  min-height: calc(100vh - 80px);
  position: relative;
}
/* Header */
.admin-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  z-index: 100;
}
.header-left, .header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.btn-menu {
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 10px;
  padding: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #374151;
  transition: all 0.2s;
}
.btn-menu:hover {
  background: rgba(255,255,255,0.25);
  border-color: #CEDC36;
}
.brand-inline {
  display: flex;
  flex-direction: column;
}
.brand-name {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 22px;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #CEDC36, #7b5cfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
}
.brand-sub {
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #ffffff;
  font-family: 'DM Mono', monospace;
  margin-top: 2px;
}
.btn-preview {
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 10px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  text-decoration: none;
  transition: all 0.2s;
}
.btn-preview:hover {
  background: rgba(206,220,54,0.2);
  border-color: #CEDC36;
  color: #8B9424;
}
.btn-logout {
  background: rgba(239,68,68,0.1);
  border: 1px solid rgba(239,68,68,0.3);
  border-radius: 10px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  color: #DC2626;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
}
.btn-logout:hover {
  background: rgba(239,68,68,0.2);
  border-color: #DC2626;
}
/* Sidebar */
.sidebar {
  width: 260px;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(16px);
  border-right: 1px solid rgba(255,255,255,0.2);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 64px; /* 🔧 FIXED: Moved sidebar to start below header */
  left: 0;
  bottom: 0;
  overflow-y: auto;
  z-index: 50;
  transition: width 0.3s ease;
}
.sidebar.collapsed {
  width: 70px;
}
.sidebar.collapsed .nav-label,
.sidebar.collapsed .nav-group-label,
.sidebar.collapsed .user-info,
.sidebar.collapsed .sidebar-logout-btn span {
  display: none;
}
.sidebar.collapsed .nav-item {
  justify-content: center;
  padding: 12px;
}
.sidebar.collapsed .sidebar-logout-btn {
  width: 38px;
  height: 38px;
  padding: 0;
  margin: 12px auto 16px;
  border-radius: 50%;
}
.nav-group { padding: 60px 16px 8px; }
.nav-group-label {
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #ffffff;
  font-family: 'DM Mono', monospace;
  padding: 0 12px;
  margin-bottom: 8px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 11px 16px;
  border: none;
  background: transparent;
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
  margin-bottom: 4px;
}
.nav-item:hover {
  background: rgba(255,255,255,0.15);
  color: #CEDC36;
}
.nav-item.active {
  background: rgba(206,220,54,0.15);
  color: #CEDC36;
  border: 1px solid rgba(206,220,54,0.3);
}
.sidebar-foot {
  margin-top: auto;
  padding: 16px;
  border-top: 1px solid rgba(255,255,255,0.2);
}
.user-pill {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: rgba(255,255,255,0.15);
  border-radius: 12px;
}
.user-av {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #7b5cfa, #fa5c8a);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}
.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #8B9424;
}
.user-role {
  font-size: 11px;
  color: #ffffff;
}
/* Sidebar Logout Button */
.sidebar-logout-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: calc(100% - 32px);
  margin: 12px 16px 16px;
  padding: 10px 16px;
  background: rgba(220, 38, 38, 0.15);
  border: 1px solid rgba(220, 38, 38, 0.4);
  border-radius: 10px;
  color: #DC2626;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.sidebar-logout-btn:hover {
  background: rgba(220, 38, 38, 0.25);
  border-color: #DC2626;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
}
/* Main Content */
.main-content {
  margin-left: 260px;
  margin-top: 64px; /* 🔧 FIXED: Matches header height */
  flex: 1;
  display: flex;
  flex-direction: column;
  transition: margin-left 0.3s ease;
}
.main-content.sidebar-collapsed {
  margin-left: 70px;
}
.topbar {
  position: sticky;
  top: 0;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255,255,255,0.2);
  padding: 16px 28px;
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 40;
}
.topbar-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 24px;
  letter-spacing: 2px;
  color: #CEDC36;
  flex: 1;
}
.content-area {
  padding: 28px;
  max-width: 1200px;
}
/* Panel Styles */
.panel {
  background: rgba(255,255,255,0.3);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 24px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.08);
  overflow: hidden;
  margin-bottom: 24px;
}
.panel-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255,255,255,0.2);
  background: rgba(255,255,255,0.1);
}
.panel-head h2 {
  font-size: 16px;
  font-weight: 700;
  color: #CEDC36;
  margin: 0;
}
.panel-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}
.dot-green { background: #10B981; box-shadow: 0 0 8px #10B981; }
.dot-purple { background: #8B5CF6; box-shadow: 0 0 8px #8B5CF6; }
.dot-pink { background: #EC4899; box-shadow: 0 0 8px #EC4899; }
.dot-yellow { background: #F59E0B; box-shadow: 0 0 8px #F59E0B; }
/* Form Styles */
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.field-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-label {
  font-size: 16px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #ffffff;
  font-family: 'DM Mono', monospace;
}
.field-hint {
  font-size: 14px;
  color: #e5e5e5;
  font-family: 'DM Mono', monospace;
  margin-top: 2px;
}
.field-input, .field-select, .field-textarea {
  background: rgba(255,255,255,0.5);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 12px;
  padding: 11px 14px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  color: #8B9424;
  outline: none;
  transition: all 0.2s;
  width: 100%;
}
.field-input:focus, .field-select:focus, .field-textarea:focus {
  border-color: #CEDC36;
  box-shadow: 0 0 0 3px rgba(206,220,54,0.15);
  background: rgba(255,255,255,0.9);
}
.field-textarea {
  resize: vertical;
  min-height: 90px;
}
.field-select option {
  background: white;
  color: #000000;
}
.section-divider {
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #ffffff;
  font-family: 'DM Mono', monospace;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255,255,255,0.2);
  margin-top: 8px;
}
/* Upload Zone */
.upload-zone {
  border: 2px dashed rgba(255,255,255,0.3);
  border-radius: 14px;
  padding: 36px 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background: rgba(255,255,255,0.08);
}
.upload-zone:hover, .upload-zone.drag-active {
  border-color: #CEDC36;
  background: rgba(206,220,54,0.08);
}
.uz-icon { font-size: 36px; margin-bottom: 10px; }
.uz-title { font-size: 15px; font-weight: 600; margin-bottom: 6px; color: #ffffff; }
.uz-hint { font-size: 14px; color: #ececec; font-family: 'DM Mono', monospace; }
.preview-strip { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.preview-thumb {
  width: 76px; height: 76px;
  border-radius: 10px;
  overflow: hidden;
  background: rgba(255,255,255,0.3);
  border: 1px solid rgba(255,255,255,0.3);
  position: relative;
}
.preview-thumb img { width: 100%; height: 100%; object-fit: cover; }
.preview-rm {
  position: absolute;
  top: 4px; right: 4px;
  width: 20px; height: 20px;
  background: rgba(239,68,68,0.9);
  border: none;
  border-radius: 50%;
  color: white;
  font-size: 11px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.file-badge {
  background: rgba(255,255,255,0.3);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 10px;
  padding: 9px 16px;
  font-size: 13px;
  font-family: 'DM Mono', monospace;
  color: #ffffff;
}
/* Tag Input */
.tag-input {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 9px 12px;
  background: rgba(255,255,255,0.5);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 12px;
  min-height: 44px;
  cursor: text;
  transition: border-color 0.2s;
}
.tag-input:focus-within {
  border-color: #CEDC36;
  box-shadow: 0 0 0 3px rgba(206,220,54,0.15);
}
.tag-chip {
  background: rgba(139,92,246,0.15);
  color: #7C3AED;
  border: 1px solid rgba(139,92,246,0.3);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.tag-chip span { cursor: pointer; opacity: 0.7; }
.tag-input input {
  background: none;
  border: none;
  outline: none;
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  color: #8B9424;
  flex: 1;
  min-width: 100px;
}
/* Toggle */
.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: rgba(255,255,255,0.15);
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.2);
}
.toggle-label { font-size: 14px; font-weight: 600; margin-bottom: 3px; color: #ffffff; }
.toggle-sub { font-size: 12px; color: #ececec; }
.toggle {
  width: 44px; height: 24px;
  background: rgba(255,255,255,0.3);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 12px;
  position: relative;
  cursor: pointer;
  transition: background 0.2s;
  flex-shrink: 0;
}
.toggle.on {
  background: #CEDC36;
  border-color: #CEDC36;
}
.toggle::after {
  content: '';
  position: absolute;
  top: 3px; left: 3px;
  width: 18px; height: 18px;
  background: white;
  border-radius: 50%;
  transition: transform 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.2);
}
.toggle.on::after { transform: translateX(20px); }
/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
  text-decoration: none;
}
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-primary {
  background: #CEDC36;
  color: #8B9424;
}
.btn-primary:hover:not(:disabled) {
  background: #d4f55c;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(206,220,54,0.3);
}
.btn-ghost {
  background: rgba(255,255,255,0.15);
  color: #374151;
  border: 1px solid rgba(255,255,255,0.2);
}
.btn-ghost:hover {
  border-color: #CEDC36;
  color: #8B9424;
  background: rgba(206,220,54,0.1);
}
.save-bar {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 6px;
  border-top: 1px solid rgba(255,255,255,0.2);
  margin-top: 6px;
}
/* Info Box */
.info-box {
  background: rgba(206,220,54,0.08);
  border: 1px solid rgba(206,220,54,0.25);
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 13px;
  color: #ffffff;
  font-family: 'DM Mono', monospace;
  line-height: 1.6;
}
.info-box code {
  background: rgba(255,255,255,0.3);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
}
/* List Items */
.list-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 8px;
  transition: all 0.2s;
}
.list-item:hover {
  background: rgba(255,255,255,0.25);
  border-color: rgba(206,220,54,0.3);
}
.list-title {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}
.list-sub {
  font-size: 12px;
  color: #ececec;
  margin-top: 2px;
}
.list-sub-inline {
  color: #9CA3AF;
  font-weight: 400;
}
.btn-delete {
  background: rgba(239,68,68,0.1);
  color: #DC2626;
  border: 1px solid rgba(239,68,68,0.3);
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-delete:hover {
  background: rgba(239,68,68,0.2);
  border-color: #DC2626;
}
.badge-staff {
  background: rgba(206,220,54,0.15);
  color: #8B9424;
  border: 1px solid rgba(206,220,54,0.3);
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.loading-text {
  color: #9CA3AF;
  font-size: 13px;
  padding: 12px 0;
}
/* Toast */
.toast-wrap {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.toast {
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 12px;
  padding: 14px 20px;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 8px 32px rgba(0,0,0,0.12);
  animation: toastIn 0.3s ease;
  min-width: 280px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #8B9424;
}
.toast-icon {
  font-size: 16px;
  font-weight: 700;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.toast-success {
  border-color: #10B981;
}
.toast-success .toast-icon {
  background: rgba(16,185,129,0.15);
  color: #10B981;
}
.toast-error {
  border-color: #EF4444;
}
.toast-error .toast-icon {
  background: rgba(239,68,68,0.15);
  color: #EF4444;
}
@keyframes toastIn {
  from { transform: translateX(80px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
/* Scrollbar */
.sidebar::-webkit-scrollbar { width: 5px; }
.sidebar::-webkit-scrollbar-thumb {
  background: rgba(255,255,255,0.3);
  border-radius: 3px;
}
/* Responsive */
@media (max-width: 768px) {
  .form-row { grid-template-columns: 1fr; }
  .sidebar { width: 70px; }
  .sidebar .nav-label, .sidebar .nav-group-label, .sidebar .user-info, .sidebar .sidebar-logout-btn span { display: none; }
  .sidebar .nav-item { justify-content: center; padding: 12px; }
  .sidebar .sidebar-logout-btn { width: 38px; height: 38px; padding: 0; margin: 12px auto 16px; border-radius: 50%; }
  .main-content { margin-left: 70px; }
  .brand-sub { display: none; }
  .admin-header { padding: 0 16px; }
  .content-area { padding: 16px; }
}
`;