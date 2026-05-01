import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../common/auth/AuthContext";
import DashboardLayout from "../../layout/DashboardLayout";
import { User, Mail, Lock, GraduationCap, Phone, CreditCard } from "lucide-react";
import api from "../../../api/axios";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    studentId: "",
    name: "",
    phone: "",
    email: "",
    education: "", // Holds selected course NAME
    password: "",
    confirmPassword: "",
  });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ? Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get("/courses");
        // ? Your API: courses are in res.data.data
        const courseList = res.data?.data || res.data?.courses || (Array.isArray(res.data) ? res.data : []);
        console.log("? Loaded courses:", courseList);
        setCourses(courseList);
      } catch (err) {
        console.error("? Failed to load courses:", err);
        setError("Could not load courses. Using fallback.");
        // Fallback courses
        setCourses([
          { id: 1, name: "Bachelor of Interior Design (BID)" },
          { id: 2, name: "BSc in Animation and Multimedia (BVOC)" },
          { id: 3, name: "Diploma in Animation & Digital Media (DAD)" },
          { id: 4, name: "Advanced Diploma in Multimedia & Animation (DAM)" },
          { id: 5, name: "Certification in Graphics Design (CGD)" },
        ]);
      }
    };
    fetchCourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      alert("Phone number must be 10 digits");
      return;
    }
    if (!form.education) {
      alert("Please select a course");
      return;
    }
    setLoading(true);
    const result = await register({
      student_id: form.studentId,
      name: form.name,
      phone: form.phone,
      email: form.email,
      password: form.password,
      education: form.education,
      course_name: form.education, // ? Send course name explicitly
    });
    setLoading(false);
    if (!result.success) {
      alert(result.message || "Registration failed");
      return;
    }
    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <DashboardLayout>
      <div className="flex justify-center items-center bg-gradient-to-br from-[#FAFAFA] via-[#F3F0F7] to-[#E8E0F0] px-4 py-8 min-h-screen relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-[rgba(74,21,128,0.08)] to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-gradient-to-tr from-[rgba(200,144,48,0.06)] to-transparent rounded-full blur-3xl"></div>

        <div className="bg-white/95 shadow-2xl backdrop-blur-xl p-10 border border-[rgba(74,21,128,0.15)] rounded-3xl w-full max-w-md relative z-10">
{/* Logo Section */}
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="relative w-28 h-28 mb-4 group">
              {/* Logo Glow - Animated */}
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(74,21,128,0.25)] to-[rgba(200,144,48,0.15)] rounded-full blur-2xl animate-pulse"></div>
              {/* Logo Image - Enhanced */}
              <img 
                src="/assets/content/LOGO/Logo.png" 
                alt="IAIAC Learning Logo"
                className="w-full h-full object-contain relative z-10 drop-shadow-lg transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#4A1580] via-[#8050C0] to-[#C89030] bg-clip-text text-transparent text-center">
              IAIAC Learning
            </h1>
            <p className="text-sm text-[#907890] text-center mt-1">Student Portal</p>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#4A1580] to-transparent mb-6"></div>

          <h2 className="mb-6 font-bold text-[#1E0A30] text-xl text-center">
            Student Registration
          </h2>
          {error && (
            <div className="bg-[#FDF6E4] mb-4 p-3 border border-[rgba(200,144,48,0.3)] rounded-xl text-[#7A5210] text-sm text-center">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Student ID */}
            <div className="relative">
              <CreditCard className="top-3 left-3 absolute text-[#907890]" size={20} />
              <input
                type="text"
                placeholder="Student ID / Roll Number"
                required
                value={form.studentId}
                onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                className="bg-[#F3F0F7] p-3 pl-10 border border-[rgba(74,21,128,0.12)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4A1580] focus:border-[#4A1580] w-full text-[#1E0A30] placeholder:text-[#907890] transition-all duration-200"
              />
            </div>

            {/* Full Name */}
            <div className="relative">
              <User className="top-3 left-3 absolute text-[#907890]" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-[#F3F0F7] p-3 pl-10 border border-[rgba(74,21,128,0.12)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4A1580] focus:border-[#4A1580] w-full text-[#1E0A30] placeholder:text-[#907890] transition-all duration-200"
              />
            </div>

            {/* Phone */}
            <div className="relative">
              <Phone className="top-3 left-3 absolute text-[#907890]" size={20} />
              <input
                type="tel"
                placeholder="Phone Number (10 digits)"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
                className="bg-[#F3F0F7] p-3 pl-10 border border-[rgba(74,21,128,0.12)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4A1580] focus:border-[#4A1580] w-full text-[#1E0A30] placeholder:text-[#907890] transition-all duration-200"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="top-3 left-3 absolute text-[#907890]" size={20} />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-[#F3F0F7] p-3 pl-10 border border-[rgba(74,21,128,0.12)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4A1580] focus:border-[#4A1580] w-full text-[#1E0A30] placeholder:text-[#907890] transition-all duration-200"
              />
            </div>

            {/* Course Dropdown - Dynamic */}
            <div className="relative">
              <GraduationCap className="top-3 left-3 absolute text-[#907890]" size={20} />
              <select
                required
                value={form.education}
                onChange={(e) => setForm({ ...form, education: e.target.value })}
                disabled={courses.length === 0}
                className="bg-[#F3F0F7] disabled:opacity-50 p-3 pl-10 border border-[rgba(74,21,128,0.12)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4A1580] focus:border-[#4A1580] w-full text-[#1E0A30] transition-all duration-200 cursor-pointer"
              >
                <option value="" className="text-[#907890]">
                  {courses.length === 0 ? "Loading courses..." : "-- Choose a Course --"}
                </option>
                {courses.map((course) => (
                  <option key={course.id} value={course.name} className="text-[#1E0A30]">
                    {course.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="top-3 left-3 absolute text-[#907890]" size={20} />
              <input
                type="password"
                placeholder="Create Password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="bg-[#F3F0F7] p-3 pl-10 border border-[rgba(74,21,128,0.12)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4A1580] focus:border-[#4A1580] w-full text-[#1E0A30] placeholder:text-[#907890] transition-all duration-200"
              />
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <Lock className="top-3 left-3 absolute text-[#907890]" size={20} />
              <input
                type="password"
                placeholder="Confirm Password"
                required
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                className="bg-[#F3F0F7] p-3 pl-10 border border-[rgba(74,21,128,0.12)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4A1580] focus:border-[#4A1580] w-full text-[#1E0A30] placeholder:text-[#907890] transition-all duration-200"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`bg-gradient-to-r from-[#4A1580] to-[#28084A] shadow-lg py-3 rounded-2xl w-full font-bold text-white transition duration-300 ${
                loading ? "opacity-70 cursor-not-allowed" : "hover:shadow-xl hover:shadow-[rgba(74,21,128,0.3)] transform hover:scale-105 active:scale-95"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Creating Account...
                </span>
              ) : (
                "CREATE ACCOUNT"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#4A1580] to-transparent my-6"></div>

          {/* Login Link */}
          <p className="text-[#4A3060] text-sm text-center">
            Already have an account?{" "}
            <Link to="/project-studio" className="font-semibold text-[#4A1580] hover:text-[#8050C0] transition-colors">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}