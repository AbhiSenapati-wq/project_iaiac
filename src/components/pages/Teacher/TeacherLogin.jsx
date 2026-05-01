// src/components/pages/Teacher/TeacherLogin.jsx
// ============================================================================
// IMPORTS
// ============================================================================
import { useState, useEffect } from "react";
import { useAuth } from "../../common/auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, AlertCircle, User } from "lucide-react";
import DashboardLayout from "../../layout/DashboardLayout";

// ============================================================================
// CONFIGURATION
// ============================================================================
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function TeacherLogin() {
  // ─── Hooks ────────────────────────────────────────────────────────────────
  const navigate = useNavigate();
  const { setUser } = useAuth();

  // ─── State ────────────────────────────────────────────────────────────────
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ─── Auth Redirect ────────────────────────────────────────────────────────
  // If already logged in as staff, skip login
  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("teacherUser") || "null");
      if (u?.role === "staff") navigate("/teacher/dashboard");
    } catch {}
  }, []);

  // ─── Form Handler ─────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!username.trim() || !password.trim()) {
      setError("Username and password are required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API}/api/v1/auth/teacher-login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = await res.json();

      // Handle API errors
      if (!res.ok || data.status !== "success") {
        setError(data.message || "Invalid credentials");
        setLoading(false);
        return;
      }

      // Must be staff role
      if (data.user?.role !== "staff") {
        setError("Access denied. This portal is for teachers only.");
        setLoading(false);
        return;
      }

      // Store teacher session separately from student session
      localStorage.setItem("teacherToken", data.access_token);
      localStorage.setItem("teacherUser", JSON.stringify(data.user));
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("currentUser", JSON.stringify(data.user));

      setUser(data.user);
      navigate("/teacher/dashboard");
    } catch (err) {
      setError("Server error. Please try again.");
    }

    setLoading(false);
  };

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <DashboardLayout>
      <div className="flex justify-center items-center bg-[#F8F9FA] min-h-screen">
        <div className="flex md:flex-row flex-col shadow-xl border border-gray-200 rounded-xl w-full max-w-5xl overflow-hidden min-h-[600px] bg-white">
          {/* Informative Side */}
          <div className="md:flex flex-col justify-center hidden bg-[#28084A] p-12 w-1/2 text-white">
            <div className="mb-8 w-20 h-20">
              <img 
                src="/assets/images/logo/logo-icon.png" 
                alt="IAIAC Logo"
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <h1 className="mb-4 font-serif font-bold text-4xl">
              Faculty Portal
            </h1>
            <p className="mb-8 text-lg text-purple-100 leading-relaxed">
              Managing the future of AI education. Access your teaching resources, student analytics, and course management tools.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex justify-center items-center bg-white/10 rounded-full w-10 h-10">
                  <span className="font-bold text-sm">01</span>
                </div>
                <p className="text-sm">Comprehensive Course Management</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex justify-center items-center bg-white/10 rounded-full w-10 h-10">
                  <span className="font-bold text-sm">02</span>
                </div>
                <p className="text-sm">Student Progress Tracking & Analytics</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex justify-center items-center bg-white/10 rounded-full w-10 h-10">
                  <span className="font-bold text-sm">03</span>
                </div>
                <p className="text-sm">Interactive Teaching Resources</p>
              </div>
            </div>
          </div>

          {/* Login Form Side */}
          <div className="flex flex-col justify-center p-8 sm:p-12 w-full md:w-1/2">
            <div className="md:hidden flex justify-center mb-6">
              <img 
                src="/assets/images/logo/logo-icon.png" 
                alt="IAIAC Logo"
                className="w-16 h-16 object-contain"
              />
            </div>
            
            <div className="mb-8">
              <div className="inline-block bg-purple-100 mb-3 px-3 py-1 rounded-full font-semibold text-[#4A1580] text-xs uppercase tracking-wider">
                Faculty Access
              </div>
              <h2 className="font-bold text-[#1E0A30] text-3xl">Staff Sign In</h2>
              <p className="mt-2 text-gray-500">Welcome back, educator. Please enter your faculty credentials.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2 font-medium text-gray-700 text-sm">Username</label>
                <div className="relative">
                  <User className="top-3 left-3 absolute text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Enter your username"
                    required
                    className="border-gray-200 focus:border-[#4A1580] bg-gray-50 p-3 pl-10 border rounded-lg focus:ring-1 focus:ring-[#4A1580] w-full text-gray-900 focus:outline-none transition-colors"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium text-gray-700 text-sm">Password</label>
                <div className="relative">
                  <Eye className="top-3 left-3 absolute text-gray-400" size={18} />
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    className="border-gray-200 focus:border-[#4A1580] bg-gray-50 p-3 pr-10 pl-10 border rounded-lg focus:ring-1 focus:ring-[#4A1580] w-full text-gray-900 focus:outline-none transition-colors"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="top-3 right-3 absolute text-gray-400 hover:text-[#4A1580] transition"
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-50 p-3 border border-red-100 rounded-lg text-red-600 text-sm">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`bg-[#4A1580] py-3 rounded-lg w-full font-bold text-white transition-all duration-200 ${
                  loading ? "opacity-70 cursor-not-allowed" : "hover:bg-[#3A1068] active:transform active:scale-[0.98]"
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Verifying...
                  </span>
                ) : (
                  "Access Faculty Dashboard"
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-100">
              <p className="text-gray-600 text-sm text-center">
                Not a faculty member?{" "}
                <Link to="/login" className="font-semibold text-[#4A1580] hover:underline">
                  Student login →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}