export const COURSE_CATEGORIES = [
  { id: "aiml",           label: "AI & Machine Learning",        slug: "ai-machine-learning" },
  { id: "datascience",    label: "Data Science & Analytics",     slug: "data-science-analytics" },
  { id: "robotics",       label: "Robotics & Automation",        slug: "robotics-automation" },
  { id: "softwaredev",    label: "Software Development & AI",    slug: "software-development-ai" },
  { id: "computervision", label: "Computer Vision",              slug: "computer-vision" },
  { id: "nlp",            label: "Natural Language Processing",  slug: "natural-language-processing" },
  { id: "deeplearning",   label: "Deep Learning",                slug: "deep-learning" },
  { id: "cloudai",        label: "Cloud & AI Infrastructure",    slug: "cloud-ai-infrastructure" },
  { id: "cybersecurity",  label: "AI in Cybersecurity",          slug: "ai-cybersecurity" },
];

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";
export const SITE_NAME = "IAIAC";
export const SITE_TAGLINE = "Launch Your Career in AI & Machine Learning";
export const SITE_EMAIL = "info@iaiac.in";
export const SITE_PHONE = "+91 XXXXX XXXXX";
export const SITE_ADDRESS = "Bhubaneswar, Odisha, India";
export const ROLES = { STUDENT: "student", TEACHER: "staff", ADMIN: "admin" };
export const ENROLLMENT_STATUS = { PENDING: "pending", ACTIVE: "active", COMPLETED: "completed", CANCELLED: "cancelled" };

export const NAV_LINKS = [
  { label: "Home",        path: "/index" },
  { label: "About",       path: "/about-us" },
  { label: "Courses",     path: "#", hasDropdown: true },
  { label: "Gallery",     path: "/gallery" },
  { label: "Talent Hub",  path: "/talenthub" },
  { label: "Blog",        path: "/blog" },
  { label: "Contact",     path: "/contact-us" },
];
