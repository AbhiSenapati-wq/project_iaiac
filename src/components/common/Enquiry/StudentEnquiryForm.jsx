import { useState, useEffect, useRef } from "react";
import { sendEnquiryOTP, verifyEnquiryOTP, resendEnquiryOTP } from "../../../../services/contactService";
import api from "../../../api/axios";

// Map internal course values → Maglo display labels
const COURSE_LABEL_MAP = {
  "ai": "AI",
  "graphic-design": "Graphic Design",
  "film-making": "Film Making",
  "animation": "Animation",
  "photography": "Photography",
  "game-design": "Game Design",
  "3d-animation": "3D Animation",
  "video-editing": "Video Editing",
  "vfx": "VFX",
  "ui-ux": "UI/UX Design",
  "2d-animation": "2D Animation",
  "3d-architect": "3D Architect",
  "digital-marketing": "Digital Marketing",
  "degree": "Degree",
  "diploma": "Diploma",
};

// → Proxied through Flask backend using configured axios (fixes 404)
const sendMagloLead = async ({ name, email, phone, course }) => {
  try {
    const payload = {
      lead_data: {
        name,
        email,
        whatsapp_number: phone,
      },
      lead_source_dataset: {
        channel: "iframe",
        campaign: "iframe",
        adset: "iframe",
      },
      custom_fields: [
        { "courses-profile-details-Prism-Media-354": COURSE_LABEL_MAP[course] || course },
      ],
    };
    // → Use axios instance instead of raw fetch
    await api.post("/contact/enquiry/maglo-lead", payload);
  } catch (err) {
    // Silently fail ✗ don't block the user flow
    console.warn("Maglo lead push failed:", err?.message);
  }
};

const COURSES = [
  { value: "ai", label: "AI" },
  { value: "graphic-design", label: "GRAPHIC DESIGN" },
  { value: "film-making", label: "FILM MAKING" },
  { value: "animation", label: "ANIMATION" },
  { value: "photography", label: "PHOTOGRAPHY" },
  { value: "game-design", label: "GAME DESIGN" },
  { value: "3d-animation", label: "3D ANIMATION" },
  { value: "video-editing", label: "VIDEO EDITING" },
  { value: "vfx", label: "VFX" },
  { value: "ui-ux", label: "UI/UX DESIGN" },
  { value: "2d-animation", label: "2D ANIMATION" },
  { value: "3d-architect", label: "3D ARCHITECT" },
  { value: "digital-marketing", label: "DIGITAL MARKETING" },
  { value: "degree", label: "DEGREE" },
  { value: "diploma", label: "DIPLOMA" },
];

export default function StudentEnquiryForm() {
  const [formData, setFormData] = useState({ name: "", course: "", email: "", phone: "" });
  const [courseOpen, setCourseOpen] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [enquiryId, setEnquiryId] = useState(null);
  const [timer, setTimer] = useState(30);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const inputsRef = useRef([]);
  const dropdownRef = useRef(null);

  const glassInput =
    "w-full px-4 py-3 rounded-lg bg-background-light/20 backdrop-blur-md border border-white/30 " +
    "text-white placeholder-white/60 outline-none transition-all duration-300 " +
    "focus:bg-background-light focus:text-black focus:placeholder-gray-400 focus:border-[#1A6FD8] focus:ring-2 focus:ring-[#1A6FD8]/40";

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setCourseOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    let interval;
    if (showOtp && timer > 0) interval = setInterval(() => setTimer((p) => p - 1), 1000);
    return () => clearInterval(interval);
  }, [showOtp, timer]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) inputsRef.current[index - 1]?.focus();
  };

  // Step 1 ✗ Submit form → push lead to Maglo (via proxy) + send OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConfirmed) return;
    if (!formData.course) {
      setError("Please select a course.");
      return;
    }
    if (!formData.email) {
      setError("Please enter your email address.");
      return;
    }
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setLoading(true);
    setError("");

    // Push lead to Maglo via backend proxy (fire-and-forget ✗ doesn't block OTP flow)
    sendMagloLead({
      name: formData.name,
      email: formData.email,
      phone: cleanPhone,
      course: formData.course,
    });

    try {
      const res = await sendEnquiryOTP({
        name: formData.name,
        email: formData.email,
        phone: cleanPhone,
        course_interest: formData.course,
        message: `Enquiry for ${formData.course}`,
      });
      if (res?.status === 200 || res?.data?.success || res?.data?.status === "ok") {
        setEnquiryId(res?.data?.enquiry_id);
        setShowOtp(true);
        setTimer(30);
      } else {
        setError(res?.data?.message || "Failed to send OTP. Please try again.");
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2 ✗ Verify OTP
  const handleVerify = async () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) return;
    setLoading(true);
    setError("");
    try {
      const res = await verifyEnquiryOTP({ enquiry_id: enquiryId, otp: otpString });
      if (res?.status === 200 || res?.data?.success || res?.data?.status === "ok") {
        setSuccess(true);
        setShowOtp(false);
        setOtp(["", "", "", "", "", ""]);
      } else {
        setError(res?.data?.message || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const resendOtp = async () => {
    if (timer > 0 || !enquiryId) return;
    setLoading(true);
    setError("");
    try {
      const res = await resendEnquiryOTP({ enquiry_id: enquiryId });
      if (res?.status === 200 || res?.data?.success || res?.data?.status === "ok") {
        setTimer(30);
        setOtp(["", "", "", "", "", ""]);
        inputsRef.current[0]?.focus();
      } else {
        setError(res?.data?.message || "Failed to resend OTP.");
      }
    } catch {
      setError("Failed to resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="py-12 text-white text-center">
        <div className="mb-4 text-6xl">✅</div>
        <h4 className="mb-2 font-bold text-2xl">Thank You, {formData.name}!</h4>
        <p className="text-white/80">Our team will contact you within 24 hours.</p>
      </div>
    );
  }

  return (
    <>
      <form className="gap-4 grid" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name *"
          required
          className={glassInput}
        />

        {/* Course Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setCourseOpen((o) => !o)}
            className={`${glassInput} flex items-center justify-between text-left`}
          >
            <span className={formData.course ? "text-white font-medium" : "text-white/70"}>
              {formData.course
                ? COURSES.find((c) => c.value === formData.course)?.label
                : "Select Your Course *"}
            </span>
            <svg
              className={`w-4 h-4 shrink-0 transition-transform duration-200 ${courseOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {courseOpen && (
            <div className="z-50 absolute bg-background-light shadow-2xl mt-1 border border-border-light rounded-xl w-full max-h-52 overflow-y-auto">
              {COURSES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, course: c.value });
                    setCourseOpen(false);
                    setError("");
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                    formData.course === c.value
                      ? "bg-[#1A6FD8]/40 text-[#003D64]"
                      : "text-text-primary hover:bg-[#1A6FD8]/20 hover:text-[#003D64]"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Email */}
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email Address *"
          required
          className={glassInput}
        />
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="WhatsApp Number *"
          required
          className={glassInput}
        />

        {error && !showOtp && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex items-start gap-3 text-white text-sm">
          <input
            type="checkbox"
            checked={isConfirmed}
            onChange={(e) => setIsConfirmed(e.target.checked)}
            className="mt-1 w-4 h-4 accent-[#1A6FD8] cursor-pointer"
          />
          <label>
            I confirm I can attend offline classes in Bhubaneswar.
            <span className="text-[#1A6FD8]"> (Hostel available)</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={!isConfirmed || loading}
          className={`mt-2 font-bold py-3 rounded-lg transition-all duration-300 ${
            isConfirmed && !loading
              ? "bg-[#1A6FD8] text-black hover:scale-[1.02]"
              : "bg-gray-400 text-text-secondary cursor-not-allowed"
          }`}
        >
          {loading ? "Sending OTP..." : "Submit"}
        </button>
      </form>

      {/* OTP POPUP */}
      {showOtp && (
        <div className="z-[999] fixed inset-0 flex justify-center items-center bg-black/70">
          <div className="bg-background-light shadow-2xl p-8 rounded-2xl w-[90%] max-w-md text-center">
            <h2 className="mb-2 font-bold text-2xl">Enter OTP</h2>
            <p className="mb-6 text-text-muted">
              OTP sent to your WhatsApp: <strong>{formData.phone}</strong>
            </p>
            <div className="flex justify-center gap-3 mb-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={digit}
                  ref={(el) => (inputsRef.current[index] = el)}
                  onChange={(e) => handleOtpChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="border-2 border-primary-200 focus:border-[#1A6FD8] rounded-lg outline-none w-12 h-12 text-xl text-center transition-colors"
                />
              ))}
            </div>
            {error && <p className="mb-3 text-red-500 text-sm">{error}</p>}
            <button
              onClick={handleVerify}
              disabled={otp.join("").length !== 6 || loading}
              className={`w-full py-3 rounded-lg font-bold transition ${
                otp.join("").length === 6 && !loading
                  ? "bg-[#1A6FD8] text-black hover:scale-[1.02]"
                  : "bg-gray-300 text-text-muted cursor-not-allowed"
              }`}
            >
              {loading ? "Verifying..." : "Verify & Submit"}
            </button>
            <div className="mt-4 text-text-secondary text-sm">
              {timer > 0 ? (
                <span>Resend OTP in {timer}s</span>
              ) : (
                <button onClick={resendOtp} disabled={loading} className="font-semibold text-[#003D64] hover:underline">
                  Resend OTP
                </button>
              )}
            </div>
            <button
              onClick={() => {
                setShowOtp(false);
                setOtp(["", "", "", "", "", ""]);
                setError("");
              }}
              className="mt-3 text-text-muted hover:text-text-secondary text-sm"
            >
              ✕ Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}