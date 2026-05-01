import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const desktopLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded transition font-semibold ${
    isActive
      ? "text-primary-700 bg-primary-50"
      : "text-text-secondary hover:text-primary-700 hover:bg-primary-50"
  }`;

const mobileLinkClass = ({ isActive }) =>
  `block w-full px-4 py-3 transition border-b border-border-light ${
    isActive
      ? "text-primary-700 bg-primary-50"
      : "text-text-secondary hover:text-primary-700 hover:bg-primary-50"
  }`;

const mobileExternalLinkClass =
  "block w-full px-4 py-3 transition border-b border-border-light text-text-secondary hover:text-primary-700 hover:bg-primary-50";

const courseCategories = [
  {
    key: "diploma",
    label: "Diploma Courses",
    items: [
      { label: "AI and Machine Learning",    to: "/courses/ai-machine-learning" },
      { label: "Data Science and Analytics", to: "/courses/data-science-analytics" },
      { label: "Robotics and Automation",    to: "/courses/robotics-automation" },
    ],
  },
  {
    key: "professional",
    label: "Professional Courses",
    items: [
      { label: "Deep Learning",      to: "/courses/deep-learning" },
      { label: "Computer Vision",    to: "/courses/computer-vision-image-processing" },
      { label: "Cloud AI and MLOps", to: "/courses/cloud-ai-mlops" },
      { label: "AI for Entrepreneurs",        to: "/courses/ai-for-entrepreneurs" },
      { label: "AI for Everyone",             to: "/courses/ai-for-everyone" },
      { label: "AI for Business Owners",      to: "/courses/ai-for-business" },
      { label: "AI for Marketing",            to: "/courses/ai-for-marketing" },
      { label: "AI for HR & Recruitment",     to: "/courses/ai-for-hr" },
      { label: "AI for Finance",              to: "/courses/ai-for-finance" },
      { label: "AI for Healthcare",           to: "/courses/ai-for-healthcare" },
      { label: "AI for Students & Freshers",  to: "/courses/ai-for-students" },
      { label: "AI for Content Creators",     to: "/courses/ai-for-content-creators" },
      { label: "AI for Project Managers",     to: "/courses/ai-for-project-management" },
    ],
  },
  {
    key: "certification",
    label: "Certification Courses",
    items: [
      { label: "Natural Language Processing", to: "/courses/natural-language-processing" },
      { label: "AI in Cybersecurity",         to: "/courses/ai-cybersecurity" },
      { label: "Software Development and AI", to: "/courses/full-stack-software-development" },
    ],
  },
];

const CampusZoneItems = [
  { label: "Learners Hub",           to: "/LearnersHub" },
  { label: "Showcase Wall",     to: "/showcase-wall" },
  { label: "Students Certificate", to: "/students-certificates" },
  { label: "Project Studio",  to: "/project-studio" },
];

export default function Header({ onOpenEnquiry }) {
  const [menuOpen,           setMenuOpen]           = useState(false);
  const [mobileCoursesOpen,  setMobileCoursesOpen]  = useState(false);
  const [mobileStudentsOpen, setMobileStudentsOpen] = useState(false);
  const [mobileSubMenu,      setMobileSubMenu]      = useState(null);

  const { pathname } = useLocation();

  const isCoursesActive = courseCategories
    .flatMap((c) => c.items)
    .some((i) => pathname.startsWith(i.to));

  const isStudentsActive =
    pathname.startsWith("/showcase-wall") ||
    pathname.startsWith("/students-certificates") ||
    pathname.startsWith("/project-studio");

  return (
    <header className="top-0 z-50 sticky">

      {/* TOP BANNER */}
      <div className="bg-gradient-to-r from-primary-50 via-background-secondary to-primary-50">
        <div className="items-center grid grid-cols-1 md:grid-cols-2 mx-auto px-4 py-2 max-w-4xl">
          <p className="font-semibold text-primary-700 text-sm md:text-left text-center">
            Admissions Open Now 2026-2027
          </p>
          <div className="flex justify-center md:justify-end mt-2 md:mt-0">
            <a
              href="tel:+919437152172"
              className="inline-flex items-center gap-2 bg-transparent hover:bg-primary-700 shadow-md hover:shadow-lg px-4 py-2 border border-primary-300 rounded-full font-semibold text-primary-700 hover:text-white text-sm transition"
            >
              <span className="inline-flex justify-center items-center bg-primary-100 rounded-full w-6 h-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-primary-700"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.37 1.77.73 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.25a2 2 0 0 1 2.11-.45c.83.36 1.7.61 2.6.73A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span>Call Us Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="bg-background-light shadow-sm border-border-light border-b">
        <div className="mx-auto px-4 max-w-8xl">
          <div className="relative flex items-center h-[70px] md:h-[80px]">

<NavLink to="/index" className="flex-shrink-0 flex items-center group">
              <div className="relative animate-logo-float">
                <img
                  src="/assets/content/LOGO/Logo.png"
                  alt="IAIAC"
                  className="drop-shadow-lg h-16 md:h-24 object-contain cursor-pointer transition-transform duration-500 group-hover:scale-110"
                />
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-full bg-[#4A1580]/25 blur-xl scale-110 animate-pulse"></div>
                  <div className="absolute inset-0 rounded-full bg-[#C89030]/15 blur-2xl scale-125"></div>
                </div>
              </div>
            </NavLink>

            {/* DESKTOP MENU */}
            <ul className="hidden left-1/2 absolute lg:flex items-center gap-6 -translate-x-1/2">

              <li><NavLink to="/index" end className={desktopLinkClass}>Home</NavLink></li>
              <li><NavLink to="/about-us" className={desktopLinkClass}>About</NavLink></li>

              {/* COURSES DROPDOWN */}
              <li className="group relative">
                <div
                  className={`px-3 py-2 rounded cursor-pointer flex items-center gap-1 transition font-semibold ${
                    isCoursesActive
                      ? "text-primary-700 bg-primary-50"
                      : "text-text-secondary hover:text-primary-700 hover:bg-primary-50"
                  }`}
                >
                  Courses <span className="opacity-70 text-xs">▼</span>
                </div>

                <div className="invisible group-hover:visible top-full left-0 z-50 absolute bg-background-light opacity-0 group-hover:opacity-100 shadow-lg mt-2 border border-border-light rounded-xl w-64 transition-all duration-200">
                  <ul className="py-2">
                    {courseCategories.map((cat) => (
                      <li key={cat.key} className="group/sub relative">
                        <div
                          className="flex justify-between items-center hover:bg-primary-50 px-4 py-2 font-medium text-text-secondary hover:text-primary-700 transition cursor-pointer"
                        >
                          {cat.label}
                          <span className="opacity-60 text-xs">►</span>
                        </div>

                        {/* FLYOUT */}
                        <div className="invisible group-hover/sub:visible top-0 left-full z-50 absolute bg-background-light opacity-0 group-hover/sub:opacity-100 shadow-lg border border-border-light rounded-xl w-72 transition-all duration-150">
                          {cat.items.map((item) => (
                            <NavLink
                              key={item.to}
                              to={item.to}
                              className="block hover:bg-primary-50 px-4 py-2 text-text-secondary hover:text-primary-700 transition"
                            >
                              {item.label}
                            </NavLink>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>

              {/* Campus Zone DROPDOWN */}
              <li className="group relative">
                <div
                  className={`px-3 py-2 rounded cursor-pointer flex items-center gap-1 transition font-semibold whitespace-nowrap ${
                    isStudentsActive
                      ? "text-primary-700 bg-primary-50"
                      : "text-text-secondary hover:text-primary-700 hover:bg-primary-50"
                  }`}
                >
                  Campus Zone <span className="opacity-70 text-xs">▼</span>
                </div>

                <div className="invisible group-hover:visible top-full left-0 z-50 absolute bg-background-light opacity-0 group-hover:opacity-100 shadow-lg mt-2 border border-border-light rounded-xl w-64 transition-all duration-200">
                  <ul className="py-2">
                    {CampusZoneItems.map((item) =>
                      item.external ? (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block hover:bg-primary-50 px-4 py-2 text-text-secondary hover:text-primary-700 transition"
                          >
                            {item.label}
                          </a>
                        </li>
                      ) : (
                        <li key={item.label}>
                          <NavLink
                            to={item.to}
                            className="block hover:bg-primary-50 px-4 py-2 text-text-secondary hover:text-primary-700 transition"
                          >
                            {item.label}
                          </NavLink>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </li>

              <li><NavLink to="/gallery" className={desktopLinkClass}>AI Studio</NavLink></li>
              <li><NavLink to="/contact-us" className={desktopLinkClass}>Contact</NavLink></li>

            </ul>

            {/* MOBILE TOGGLE */}
            <button
              className="lg:hidden ml-auto text-text-primary text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="lg:hidden bg-background-secondary pb-4 border-border-light border-t max-h-[calc(100vh-100px)] overflow-y-auto">
            <NavLink to="/index" end className={mobileLinkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/about-us" className={mobileLinkClass} onClick={() => setMenuOpen(false)}>About</NavLink>

            {/* Mobile Courses Accordion */}
            <button
              className={`w-full px-4 py-3 border-b border-border-light flex justify-between items-center font-semibold transition ${
                isCoursesActive ? "text-primary-700 bg-primary-50" : "text-text-secondary hover:text-primary-700"
              }`}
              onClick={() => { setMobileCoursesOpen(!mobileCoursesOpen); setMobileStudentsOpen(false); }}
            >
              Courses <span>{mobileCoursesOpen ? "−" : "+"}</span>
            </button>

            {mobileCoursesOpen && (
              <div className="bg-primary-50/50">
                {courseCategories.map((cat) => (
                  <div key={cat.key}>
                    <button
                      onClick={() => setMobileSubMenu(mobileSubMenu === cat.key ? null : cat.key)}
                      className="flex justify-between items-center hover:bg-primary-100 px-6 py-3 border-border-light border-b w-full font-medium text-primary-700 transition"
                    >
                      {cat.label}
                      <span className="text-text-muted">{mobileSubMenu === cat.key ? "−" : "+"}</span>
                    </button>
                    {mobileSubMenu === cat.key && (
                      <div>
                        {cat.items.map((item) => (
                          <NavLink
                            key={item.to}
                            to={item.to}
                            className={mobileLinkClass}
                            onClick={() => setMenuOpen(false)}
                          >
                            {item.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Mobile Campus Zone Accordion */}
            <button
              className={`w-full px-4 py-3 border-b border-border-light flex justify-between items-center font-semibold transition ${
                isStudentsActive ? "text-primary-700 bg-primary-50" : "text-text-secondary hover:text-primary-700"
              }`}
              onClick={() => { setMobileStudentsOpen(!mobileStudentsOpen); setMobileCoursesOpen(false); }}
            >
              Campus Zone <span>{mobileStudentsOpen ? "−" : "+"}</span>
            </button>

            {mobileStudentsOpen && (
              <div className="bg-primary-50/50">
                {CampusZoneItems.map((item) =>
                  item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className={mobileExternalLinkClass}
                      onClick={() => setMenuOpen(false)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      className={mobileLinkClass}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  )
                )}
              </div>
            )}

            <NavLink to="/gallery" className={mobileLinkClass} onClick={() => setMenuOpen(false)}>AI Studio</NavLink>
            <NavLink to="/contact-us" className={mobileLinkClass} onClick={() => setMenuOpen(false)}>Contact</NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}